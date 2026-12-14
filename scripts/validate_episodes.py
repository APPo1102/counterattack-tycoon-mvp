#!/usr/bin/env python3
"""
驗證 episodes.json（或單集 JSON）是否符合遊戲引擎與資產庫規範：
1. 檢查節點 ID 唯一性與 next 指標無斷鏈
2. 檢查 bgId / characterId / emotion 是否皆存在於 assets-manifest.json
3. 檢查 slap_choice 是否具備 3 層且 Tier 1 門檻為 0（保證 Zero Bad Ending）
4. 統計需要額外生成的 9:16 核彈 CG 清單
"""
import json
import sys
from pathlib import Path

def load_json(path):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

def check_episodes(episodes, manifest):
    """Return (errors, cg_needed) for a list of episode dicts; no printing, no exit."""
    valid_bgs = {b["id"] for b in manifest["backgrounds"]}
    valid_chars = {c["id"]: set(c["emotions"]) for c in manifest["characters"]}

    errors = []
    cg_needed = []

    for ep in episodes:
        ep_id = ep.get("id", "UNKNOWN")
        nodes = ep.get("nodes", [])
        node_ids = [n.get("id") for n in nodes]
        if len(node_ids) != len(set(node_ids)):
            errors.append(f"[{ep_id}] 發現重複的 node id")
        node_set = set(node_ids)

        for n in nodes:
            nid = n.get("id")
            ntype = n.get("type")

            # 檢查 next 指標
            if "next" in n and n["next"] is not None and n["next"] not in node_set:
                errors.append(f"[{ep_id}/{nid}] next 指向不存在的節點: {n['next']}")

            # 分支選項檢查
            if ntype in ("bond_choice", "slap_choice"):
                opts = n.get("options", [])
                for opt in opts:
                    if opt.get("next") not in node_set:
                        errors.append(f"[{ep_id}/{nid}] 選項 next 不存在: {opt.get('next')}")
                if ntype == "slap_choice":
                    tiers = [o.get("tier") for o in opts]
                    if tiers != [1, 2, 3]:
                        errors.append(f"[{ep_id}/{nid}] slap_choice 必須包含 tier 1, 2, 3，目前為 {tiers}")
                    if opts and opts[0].get("reqWealth") != 0:
                        errors.append(f"[{ep_id}/{nid}] Tier 1 保底選項 reqWealth 必須為 0")
                    reqs = [o.get("reqWealth", 0) for o in opts]
                    if not (reqs[0] <= reqs[1] <= reqs[2]):
                        errors.append(f"[{ep_id}/{nid}] reqWealth 未遞增: {reqs}")
            else:
                # 視覺資源檢查
                is_layered = n.get("renderMode") == "layered" or (n.get("bgId") and not n.get("shotId"))
                if is_layered:
                    bg = n.get("bgId")
                    ch = n.get("characterId")
                    emo = n.get("emotion")
                    if bg not in valid_bgs:
                        errors.append(f"[{ep_id}/{nid}] 無效的 bgId: {bg}")
                    if ch not in valid_chars:
                        errors.append(f"[{ep_id}/{nid}] 無效的 characterId: {ch}")
                    elif emo not in valid_chars[ch]:
                        errors.append(f"[{ep_id}/{nid}] 角色 {ch} 不支援表情 {emo}")
                else:
                    if n.get("shotId"):
                        cg_needed.append(f"{ep_id} -> {n['shotId']}.jpg")

    return errors, cg_needed

def validate(episodes_path, manifest_path):
    manifest = load_json(manifest_path)
    raw = load_json(episodes_path)
    episodes = raw if isinstance(raw, list) else [raw]
    errors, cg_needed = check_episodes(episodes, manifest)

    if errors:
        print("❌ 驗證失敗，發現以下錯誤：")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    else:
        print(f"✅ 驗證通過！共檢查 {len(episodes)} 集。")
        print(f"🎨 本批需準備的專屬 9:16 CG 共 {len(cg_needed)} 張：")
        for c in cg_needed:
            print("  -", c)

if __name__ == "__main__":
    # Windows consoles default to a legacy code page that cannot print emoji
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ep_file = sys.argv[1] if len(sys.argv) > 1 else "src/data/ep04_sample.json"
    mf_file = sys.argv[2] if len(sys.argv) > 2 else "src/data/assets-manifest.json"
    validate(ep_file, mf_file)
