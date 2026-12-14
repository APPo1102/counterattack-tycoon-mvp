# 分層素材生圖提示詞（背景＋角色立繪＋EP04 CG）

EP04 之後的新集數用「共用背景＋去背立繪」組成畫面，只有 Tier 3 核彈打臉用全螢幕 CG。
這份檔案列出 [assets-manifest.json](../src/data/assets-manifest.json) 需要的全部素材。

| 類型 | 數量（一種畫風） | 存放位置 |
|---|---|---|
| 共用背景 | 7 | `public/images/backgrounds/{bgId}.jpg` |
| 主角／搭檔立繪 | 每條路線 8，共 16 | `public/images/portraits/{male\|female}/{3d_anime\|realistic}/{角色}_{表情}.png` |
| 共用角色立繪 | 26 | `public/images/portraits/shared/{3d_anime\|realistic}/{角色}_{表情}.png` |
| EP04 核彈 CG | 每條路線 1，共 2 | `public/images/{male\|female}/{3d_anime\|realistic}/ep04_slap_nuke.jpg` |

> **背景不分畫風**：程式目前只會讀 `backgrounds/{bgId}`，3D 和真人共用同一張。只做一種畫風的話沒問題；兩種都要做，請先讓我改程式。

---

## 一、畫風（擇一，每張都加在最前面）

**3D 漫劇風**
```
High-quality 3D anime / semi-realistic CG style like a premium Chinese short-drama poster, cinematic lighting, rich gold and black luxury palette, sharp facial detail.
```

**真人短劇風**
```
Photorealistic film still from a high-budget Chinese live-action short drama, shot on ARRI Alexa, cinematic color grading with warm gold highlights and deep teal-black shadows, natural skin texture. Original characters, not resembling any real celebrity.
```

所有圖都加在最後：
```
Absolutely no text, captions, labels, file names, logos or watermark anywhere in the image.
```

---

## 二、共用背景（7 張）

背景是角色站在前面的舞台，所以**畫面裡不要有清楚的人物**。每張都加這段：
```
Vertical 9:16 empty establishing shot, eye-level camera, no people in focus (at most a few distant, heavily blurred silhouettes). Leave open floor space in the center of the frame for a character to stand in front of. Slight depth of field so the background reads as a backdrop. The artwork must fill the entire frame edge to edge — no black bars, no borders.
```

| 檔名 | 場景提示詞 |
|---|---|
| `bg_banquet_hall` | `Rooftop luxury private banquet hall at night, crystal chandeliers, black marble floor and gold pillars, floor-to-ceiling windows over a glittering city skyline, round tables with white linen in the background.` |
| `bg_supercar_showroom` | `Modern flagship supercar showroom, black marble floor with reflections, linear track lighting, glass walls, glossy black and gold supercars parked on both sides, a clear aisle in the middle.` |
| `bg_manor_ballroom` | `Grand European-style manor ballroom, gilded columns, upper balconies, huge crystal chandeliers, red velvet curtains, polished marble floor, warm golden light.` |
| `bg_auction_house` | `Top-tier auction house hall, rows of velvet seats facing a raised stage with a wooden podium and a glass display case holding a jade pendant under a spotlight, dark wood paneling, gold accents, dramatic stage lighting.` |
| `bg_luxury_mall` | `High-end luxury boutique interior, white marble floor, gold-framed display shelves with handbags and shoes, glass cases of jewelry, an evening-gown mannequin, bright elegant lighting, a wide open shop floor.` |
| `bg_vip_hospital` | `VIP floor of an upscale private hospital, quiet wide corridor with marble floor, warm wood panels, soft indirect lighting, a reception desk and a glass door to a luxurious private ward in the distance.` |
| `bg_night_street` | `City street at night after rain, neon signs in red, purple and gold reflecting on wet asphalt, luxury storefronts, cinematic bokeh of distant headlights.` |

---

## 三、角色立繪（42 張）

### 怎麼組一張立繪的提示詞
畫風 ＋ 立繪規格 ＋ 角色外貌 ＋ 表情 ＋ 結尾的禁止文字。

**立繪規格（每張都加）**
```
Vertical 2:3 character portrait, single character only, framed from mid-thigh up, standing, body turned slightly three-quarters toward the camera, face in the upper third of the image. Isolated on a plain solid pure white background with no shadows and no props, clean edges for background removal.
```

**一定要去背：** 遊戲需要透明背景的 PNG。大多數生圖工具只能輸出白底，生成後要再去背（例如 remove.bg、Photoshop「移除背景」、`rembg`），存成 PNG。

**同一個角色的服裝要固定：** 立繪會在每一集重複使用，所以每個角色只設定一套招牌服裝。先生出 `{角色}_calm`（或 `_smug`），把滿意的那張當之後每個表情的參考圖上傳，臉和衣服才會一致。

### 3-1 主角／搭檔（依路線，各 8 張）

**男主線**
- **林辰（protagonist）**：`East Asian man, mid-20s, short neat black hair, handsome calm face, understated rich look: charcoal unstructured blazer over a plain black crew-neck tee, black slim trousers, a simple steel watch.`
- **沈清歡（partner）**：`East Asian woman, mid-20s, long dark wavy hair, elegant determined face, gold drop earrings, ivory silk blouse tucked into a high-waisted black tailored skirt, thin gold necklace.`

**女主線**
- **林汐（protagonist）**：`East Asian woman, mid-20s, chin-length straight black bob, sharp cool eyes, understated rich look: black tailored blazer over a plain white tee, black slim trousers, a simple steel watch.`
- **顧沉舟（partner）**：`East Asian man, late 20s, tall, dark hair slightly longer on top, thin silver-rimmed round glasses, gentle but resolute face, white shirt with sleeves rolled up under a light grey waistcoat, grey trousers.`

| 檔名 | 表情提示詞 |
|---|---|
| `protagonist_calm` | `relaxed neutral expression, hands in pockets, composed and unbothered` |
| `protagonist_smirk` | `slight confident smirk at one corner of the mouth, eyes narrowed with amusement` |
| `protagonist_serious` | `serious cold stare, jaw set, arms crossed` |
| `protagonist_dominant` | `commanding powerful look, chin slightly raised, one hand adjusting the cuff, aura of a hidden tycoon` |
| `partner_determined` | `determined brave expression, fists lightly clenched, standing firm` |
| `partner_touched` | `moved expression, eyes slightly glistening, soft smile, hand over the heart` |
| `partner_angry` | `angry frown, glaring, one hand pointing forward in protest` |
| `partner_amazed` | `amazed wide eyes, lips parted in disbelief, hand near the mouth` |

存放：男主線 → `portraits/male/{畫風}/`，女主線 → `portraits/female/{畫風}/`。

### 3-2 共用角色（26 張）

存放：`portraits/shared/{畫風}/`。

**外貌設定**
- **趙少（zhao）**：`East Asian man, 27, slicked-back dark hair, single silver earring, burgundy velvet suit with gold embroidered lapels, black silk shirt, thin gold chain.`
- **王經理（wang）**：`East Asian man, 38, gelled side-parted hair, sly greedy face, slim grey suit with a showroom name badge.`
- **蘇家代表（su_elder）**：`East Asian man, 55, grey-streaked swept-back hair, stern haughty face, navy three-piece suit, gold pocket watch chain.`
- **秦秘書（qin_sec）**：`East Asian woman, 32, sleek low bun, black rimless glasses, black power suit, holding a tablet.`
- **勢利富二代（snob_rich）**：`East Asian man, 24, dyed ash-brown hair in a trendy undercut, flashy designer monogram jacket over a white tee, chunky gold watch, rings, arrogant spoiled face.`
- **勢利眼專員（snob_staff）**：`East Asian woman, 30, sleek high ponytail, heavy precise makeup, fitted black boutique uniform blazer with a gold name pin, white gloves, haughty upturned chin.`
- **頂級大人物（vip_boss）**：`Distinguished East Asian man, 60, silver hair neatly combed back, calm authoritative face, impeccable black double-breasted suit, dark tie, silver tie bar.`

**反派類表情**（zhao、wang、su_elder、snob_rich、snob_staff 共用，每人 4 張 = 20 張）

| 檔名 | 表情提示詞 |
|---|---|
| `{角色}_smug` | `smug mocking grin, looking down at the viewer, one hand gesturing dismissively` |
| `{角色}_shocked` | `shocked wide eyes, mouth open, leaning back, sweat on the forehead` |
| `{角色}_defeated` | `defeated and humiliated, shoulders slumped, head lowered, face pale` |
| `{角色}_flatter` | `nervous flattering smile, bowing slightly, hands clasped, eager to please` |

**秦秘書表情**（3 張）

| 檔名 | 表情提示詞 |
|---|---|
| `qin_sec_calm` | `calm professional expression, holding the tablet at her side` |
| `qin_sec_serious` | `serious focused look, pushing up her glasses with one finger` |
| `qin_sec_respectful` | `respectful bow of the head, tablet held against her chest` |

**頂級大人物表情**（3 張）

| 檔名 | 表情提示詞 |
|---|---|
| `vip_boss_calm` | `calm dignified expression, hands clasped in front` |
| `vip_boss_respectful` | `respectful bow toward the viewer, one hand on his chest` |
| `vip_boss_angry` | `cold furious glare, pointing sharply to the side as if ordering someone out` |

---

## 四、EP04 核彈打臉 CG（每條路線 1 張）

畫風之後加上：
```
Vertical 9:16 cinematic scene. The artwork must fill the entire frame edge to edge — no black bars, no borders. Keep the lower part of the composition uncluttered (floor or out-of-focus background).
```

**ep04_slap_nuke**（場景：bg_auction_house 的拍賣廳）
```
On the auction stage, 秦秘書 announces into a microphone while a glowing jade pendant is presented in a glass case; {主角} sits calmly in the front row with one leg crossed, {搭檔} beside them staring at the pendant in tears of joy; 勢利富二代 in the next seat is frozen in shock, his bidding paddle slipping from his hand. Dramatic spotlights, gold particles in the air.
```
- 男主線：`{主角}` 換成林辰、`{搭檔}` 換成沈清歡，存到 `public/images/male/{畫風}/ep04_slap_nuke.jpg`
- 女主線：`{主角}` 換成林汐、`{搭檔}` 換成顧沉舟，存到 `public/images/female/{畫風}/ep04_slap_nuke.jpg`
- 角色外貌沿用上面的設定，也可以上傳對應的立繪當參考。

---

## 檢查清單
- [ ] 7 張背景：畫面填滿、沒有清楚的人物、沒有文字
- [ ] 42 張立繪：已去背成透明 PNG、同角色服裝一致、沒有文字
- [ ] 2 張 EP04 CG：畫面填滿、沒有文字
- [ ] 檔名和資料夾跟上表完全一致（全小寫、底線）
