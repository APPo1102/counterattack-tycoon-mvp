#!/usr/bin/env python3
"""
批量爽劇劇本生成器：讀取 tropes_template.csv，用 Claude（Anthropic 官方 Python SDK）
產出符合 V2 分層架構的單集 JSON 劇本，並用 validate_episodes.py 的規則逐集檢查。

安裝與登入：
  pip install -r scripts/requirements.txt
  ant auth login        # 或設定環境變數 ANTHROPIC_API_KEY

使用方式：
  python scripts/generate_episodes.py scripts/tropes_template.csv src/data/generated_episodes.json

產出的是待審稿檔，不會動到 src/data/episodes.json；確認內容後再合併進去。
"""
import csv
import json
import sys
from pathlib import Path

import anthropic

sys.path.insert(0, str(Path(__file__).resolve().parent))
from validate_episodes import check_episodes  # noqa: E402

MODEL = "claude-opus-5-5"
MAX_TOKENS = 32000

SYSTEM_PROMPT = """你是專寫爆款「都市逆襲打臉爽劇」的遊戲編劇，為一款「放置經營＋互動短劇」手機遊戲寫單集劇本。

輸出格式由 JSON schema 約束，請照以下規則填內容：
- 一般對話節點用分層渲染：renderMode 為 "layered"，bgId、characterId、emotion 只能用資產清單裡有的值，且 emotion 必須是該角色清單列出的表情。
- 只有 Tier 3 核彈級打臉結果節點（{id}_res_t3）用全螢幕 CG：renderMode 為 "cg"，shotId 為 "{id}_slap_nuke"，bgId 與 characterId 填 null。
- 台詞裡主角名字一律寫 {protagonist}、搭檔寫 {partner}、代名詞寫 {pronoun}，男女主線才能共用同一份劇本。
- 節點順序固定為：n1（反派嘲諷）→ n2（搭檔護短）→ mid_choice（bond_choice，2 個選項）→ n3（反派升級威脅）→ choice（slap_choice，tier 1/2/3）→ res_t1 / res_t2 / res_t3 → end。
- 節點 id 一律用「{集數id}_」開頭，例如 ep05_n1、ep05_mid_choice、ep05_res_t2、ep05_end；end 的 next 為 null。
- 所有結局都是好結局（Zero Bad Ending）：三個反擊層級都讓主角贏，只是爽度遞增。
- 台詞每句控制在 60 字內，短、狠、有畫面感；反派要囂張到讓玩家想打臉，打臉時反差要大。
- 使用繁體中文。"""

NODE_ID = {"type": "string"}
NEXT_ID = {"type": ["string", "null"]}


def build_schema(manifest):
    bg_ids = [b["id"] for b in manifest["backgrounds"]]
    char_ids = [c["id"] for c in manifest["characters"]]
    emotions = sorted({e for c in manifest["characters"] for e in c["emotions"]})

    scene_node = {
        "type": "object",
        "properties": {
            "id": NODE_ID,
            "renderMode": {"type": "string", "enum": ["layered", "cg"]},
            "bgId": {"type": ["string", "null"], "enum": bg_ids + [None]},
            "characterId": {"type": ["string", "null"], "enum": char_ids + [None]},
            "shotId": {"type": ["string", "null"]},
            "speaker": {"type": "string"},
            "speakerRole": {"type": "string", "enum": ["villain", "partner", "npc", "protagonist"]},
            "emotion": {"type": "string", "enum": emotions},
            "text": {"type": "string"},
            "next": NEXT_ID,
        },
        "required": ["id", "renderMode", "bgId", "characterId", "shotId",
                     "speaker", "speakerRole", "emotion", "text", "next"],
        "additionalProperties": False,
    }
    bond_choice = {
        "type": "object",
        "properties": {
            "id": NODE_ID,
            "type": {"type": "string", "enum": ["bond_choice"]},
            "prompt": {"type": "string"},
            "options": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "id": {"type": "string"},
                        "label": {"type": "string"},
                        "bondGain": {"type": "integer"},
                        "next": {"type": "string"},
                    },
                    "required": ["id", "label", "bondGain", "next"],
                    "additionalProperties": False,
                },
            },
        },
        "required": ["id", "type", "prompt", "options"],
        "additionalProperties": False,
    }
    slap_choice = {
        "type": "object",
        "properties": {
            "id": NODE_ID,
            "type": {"type": "string", "enum": ["slap_choice"]},
            "prompt": {"type": "string"},
            "options": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "tier": {"type": "integer", "enum": [1, 2, 3]},
                        "style": {"type": "string", "enum": ["保底智取流", "財力碾壓流", "核彈級打臉"]},
                        "label": {"type": "string"},
                        "reqWealth": {"type": "integer"},
                        "next": {"type": "string"},
                    },
                    "required": ["tier", "style", "label", "reqWealth", "next"],
                    "additionalProperties": False,
                },
            },
        },
        "required": ["id", "type", "prompt", "options"],
        "additionalProperties": False,
    }
    return {
        "type": "object",
        "properties": {
            "nextHint": {"type": "string"},
            "nodes": {"type": "array", "items": {"anyOf": [scene_node, bond_choice, slap_choice]}},
        },
        "required": ["nextHint", "nodes"],
        "additionalProperties": False,
    }


def clean_node(node):
    """Drop null placeholders so the node matches the hand-written episodes.json shape."""
    return {k: v for k, v in node.items() if v is not None or k == "next"}


def apply_row_fields(row, generated):
    """Fields the CSV decides are set here, not trusted to the model."""
    ep = {
        "id": row["id"],
        "episodeNumber": int(row["episodeNumber"]),
        "title": row["title"],
        "subtitle": row["subtitle"],
        "nextHint": generated["nextHint"],
        "rewardMultiplier": float(row["rewardMultiplier"]),
        "rewardWealth": int(row["rewardWealth"]),
        "nodes": [clean_node(n) for n in generated["nodes"]],
    }
    thresholds = {1: 0, 2: int(row["tier2Wealth"]), 3: int(row["tier3Wealth"])}
    for node in ep["nodes"]:
        if node.get("type") == "slap_choice":
            for opt in node["options"]:
                opt["reqWealth"] = thresholds.get(opt["tier"], opt["reqWealth"])
    return ep


def generate_one(client, row, schema, system_blocks):
    user_prompt = (
        f"請寫第 {row['episodeNumber']} 集（集數 id：{row['id']}）。\n"
        f"標題：{row['title']}\n副標：{row['subtitle']}\n"
        f"場景背景 bgId：{row['bgId']}\n"
        f"主反派：{row['villainName']}（characterId：{row['villainId']}）\n"
        f"核心衝突：{row['coreConflict']}\n"
        f"Tier 3 核彈打臉構想：{row['nukeSlapIdea']}\n"
        f"Tier 2 財力門檻：{row['tier2Wealth']}；Tier 3 財力門檻：{row['tier3Wealth']}；Tier 1 門檻固定為 0。\n"
        f"nextHint 寫一句預告下一集的鉤子。"
    )
    with client.beta.messages.stream(
        model=MODEL,
        max_tokens=MAX_TOKENS,
        betas=["server-side-fallback-2026-07-01"],
        fallbacks="default",  # 若 Claude Opus 5.5 拒答，伺服器自動改用合適的備援模型重跑
        thinking={"type": "adaptive"},
        output_config={"effort": "high", "format": {"type": "json_schema", "schema": schema}},
        cache_control={"type": "ephemeral"},
        system=system_blocks,
        messages=[{"role": "user", "content": user_prompt}],
    ) as stream:
        message = stream.get_final_message()

    if message.stop_reason == "refusal":
        category = message.stop_details.category if message.stop_details else None
        raise RuntimeError(f"模型拒絕生成（category={category}）")
    if message.stop_reason == "max_tokens":
        raise RuntimeError(f"輸出超過 max_tokens={MAX_TOKENS} 被截斷")

    # 備援模型接手時，部分輸出與續寫會分成多個 text block，依序串起來才是完整 JSON
    text = "".join(block.text for block in message.content if block.type == "text")
    return json.loads(text), message.model


def main():
    # Windows consoles default to a legacy code page that cannot print emoji
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    root = Path(__file__).resolve().parent.parent
    csv_path = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "scripts/tropes_template.csv"
    out_path = Path(sys.argv[2]) if len(sys.argv) > 2 else root / "src/data/generated_episodes.json"
    manifest_path = root / "src/data/assets-manifest.json"

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    schema = build_schema(manifest)
    system_blocks = [
        {"type": "text", "text": SYSTEM_PROMPT},
        {"type": "text", "text": "可用資產清單：\n" + json.dumps(manifest, ensure_ascii=False)},
    ]
    client = anthropic.Anthropic()  # 讀取 ANTHROPIC_API_KEY 或 `ant auth login` 的登入資訊

    with csv_path.open(encoding="utf-8") as f:
        rows = list(csv.DictReader(f))

    results, failed = [], []
    for row in rows:
        print(f"正在生成 {row['id']} - {row['title']} ...")
        try:
            generated, served_by = generate_one(client, row, schema, system_blocks)
        except (anthropic.APIError, RuntimeError, json.JSONDecodeError) as e:
            print(f"  ❌ 失敗：{e}")
            failed.append(row["id"])
            continue
        episode = apply_row_fields(row, generated)
        errors, _ = check_episodes([episode], manifest)
        note = "" if served_by == MODEL else f"（由備援模型 {served_by} 完成）"
        if errors:
            print(f"  ⚠️ 已生成但未通過驗證{note}：")
            for err in errors:
                print("     -", err)
        else:
            print(f"  ✅ 完成並通過驗證{note}")
        results.append(episode)

    out_path.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\n已輸出 {len(results)} 集至 {out_path}")
    if failed:
        print(f"生成失敗：{', '.join(failed)}")
    print("審稿後再合併進 src/data/episodes.json。")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
