# 需重生的 3D 場景圖（15 張）

2026-12-13 檢查 48 張 3D 圖的結果：以下 15 張有黑邊或畫面印字，需要重生。

## 使用方式
1. 每張提示詞 = 「共用風格」＋ 該路線出場角色的「角色設定」＋ 場景背景 ＋ 場景提示詞。
2. 上傳同路線一張沒問題的圖當角色參考（例如男主線 `ep03_partner_stand`、女主線 `ep01_partner_blush`），臉和服裝才會一致。
3. 生成後確認：畫面填滿 9:16、沒有黑邊、沒有任何文字。
4. 存檔覆蓋原檔：`public/images/{male|female}/3d_anime/{shotId}.jpg`。

## 共用風格（已修正版，每張都加）
```
Vertical 9:16 portrait, high-quality 3D anime / semi-realistic CG style like a premium Chinese short-drama poster, cinematic lighting, shallow depth of field, rich gold and black luxury palette, sharp facial detail, dramatic expressions. The artwork must fill the entire frame edge to edge — no black bars, no letterboxing, no borders, no empty bands. Place characters' feet and the floor in the lower part of the frame so the lower area stays uncluttered. Absolutely no text, captions, labels, file names, logos, watermark or speech bubbles anywhere in the image.
```

---

## 男主線（2 張）

### 角色設定
- **林辰（主角）**：young East Asian man, mid-20s, short neat black hair, handsome calm face, confident subtle smile. EP01 outfit: plain grey hoodie and black jeans (looks like a delivery worker). EP02 outfit: black denim jacket over dark shirt. EP03 outfit: black tuxedo with embroidered lapels and black bow tie.
- **沈清歡（搭檔）**：young East Asian woman, mid-20s, long dark wavy hair, elegant determined face, gold drop earrings. EP01: champagne-colored satin cocktail dress. EP02: white tailored pantsuit with black satin camisole. EP03: deep red evening gown.
- **趙少（反派）**：young East Asian man, slicked-back dark hair, arrogant smirk, burgundy velvet suit with gold embroidered lapels, black shirt, gold chain.
- **王經理（反派）**：East Asian man, late 30s, gelled side-parted hair, sly greedy face, slim grey suit with showroom name badge.
- **蘇家代表（反派）**：East Asian man, 50s, grey-streaked hair, stern haughty face, navy three-piece suit, gold pocket watch chain.
- **秦秘書（NPC）**：East Asian woman, early 30s, sleek low bun, black rimless glasses, black power suit, holding a tablet.

### `ep03_su_collapse`　— 上下黑邊
存到 `public/images/male/3d_anime/ep03_su_collapse.jpg`

場景背景：`grand European-style manor ballroom, gold columns, balconies, crystal chandeliers, red curtains, elite guests in formal wear`

```
蘇家代表 staggering back in horror, dropping his wine glass which shatters mid-air, as a bank representative shows him a document; guests recoil in shock. Dramatic freeze-frame moment, cold light on his face.
```

### `ep03_finale`　— 地板印字「ep03_finale (Male Lead Line)」
存到 `public/images/male/3d_anime/ep03_finale.jpg`

場景背景：`moonlit manor balcony with stone balustrade overlooking the glittering city at night`

```
林辰 and 沈清歡 standing together on a moonlit manor balcony overlooking the glittering city, her head resting on his shoulder; faint golden particles and a subtle ethereal glow in the sky hinting at reincarnation. Peaceful, emotional, wide cinematic shot.
```

---

## 女主線（13 張）

### 角色設定
- **林汐（女主角）**：young East Asian woman, mid-20s, shoulder-length straight black hair, sharp elegant eyes, calm confident subtle smile, aura of hidden power. EP01 outfit: plain oversized grey hoodie and black jeans (looks like a delivery worker). EP02 outfit: black leather jacket over a dark silk blouse, slim black trousers. EP03 outfit: black off-shoulder evening gown with fine gold embroidery.
- **顧沉舟（搭檔）**：young East Asian man, late 20s, tall, neat dark hair slightly long on top, gentle but resolute face, thin silver-rimmed glasses, architect vibe. EP01: charcoal turtleneck under a camel wool coat. EP02: white shirt with rolled sleeves, light grey tailored trousers, rolled blueprint in hand. EP03: midnight-blue velvet tuxedo with black bow tie.
- **趙少（反派）**：young East Asian man, slicked-back dark hair, arrogant smirk, burgundy velvet suit with gold embroidered lapels, black shirt, gold chain.
- **王經理（反派）**：East Asian man, late 30s, gelled side-parted hair, sly greedy face, slim grey suit with showroom name badge.
- **蘇家代表（反派）**：East Asian man, 50s, grey-streaked hair, stern haughty face, navy three-piece suit, gold pocket watch chain.
- **秦秘書（NPC）**：East Asian woman, early 30s, sleek low bun, black rimless glasses, black power suit, holding a tablet.

### `ep01_banquet_mock`　— 底部黑邊＋印字「Simple for a subtitles.」
存到 `public/images/female/3d_anime/ep01_banquet_mock.jpg`

場景背景：`rooftop luxury banquet hall at night, crystal chandeliers, black marble, floor-to-ceiling windows with city skyline`

```
趙少 raising a champagne glass with a mocking smirk, looking down at the viewer; in the background 林汐 in a plain grey hoodie stands calmly among glamorous guests who whisper and laugh at her. Medium shot, chandelier glow, red and gold tones.
```

### `ep01_partner_help`　— 底部黑邊
存到 `public/images/female/3d_anime/ep01_partner_help.jpg`

場景背景：`rooftop luxury banquet hall at night, crystal chandeliers, black marble, floor-to-ceiling windows with city skyline`

```
顧沉舟 steps in front of 林汐 protectively, holding out a bank card toward 趙少 with a firm, angry expression; 林汐 behind him, surprised and touched. Medium shot, warm chandelier light, guests watching in the background.
```

### `ep01_zhao_threat`　— 印字「For felor subtitles」
存到 `public/images/female/3d_anime/ep01_zhao_threat.jpg`

場景背景：`rooftop luxury banquet hall at night, crystal chandeliers, black marble, floor-to-ceiling windows with city skyline`

```
趙少 leaning forward with a mocking laugh, pointing a finger at the viewer while holding a contract in his other hand, champagne glass on the table. Low angle, menacing shadows across his face, red and gold lighting.
```

### `ep01_zhao_shock`　— 底部黑邊＋印字「(Female Lead Line)」
存到 `public/images/female/3d_anime/ep01_zhao_shock.jpg`

場景背景：`rooftop luxury banquet hall at night, crystal chandeliers, black marble, floor-to-ceiling windows with city skyline`

```
趙少 frozen in shock, mouth open, face pale, staring at a smartphone held up by 林汐 in the foreground (screen shows an audio recording waveform, no readable text); her face cool and unbothered. Cold blue light contrasting with the warm room.
```

### `ep01_slap_nuke`　— 底部黑邊＋印字「ep01_slap_nuke (Female Lead Line)」
存到 `public/images/female/3d_anime/ep01_slap_nuke.jpg`

場景背景：`rooftop luxury banquet hall at night, crystal chandeliers, black marble, floor-to-ceiling windows with city skyline`

```
林汐 stands tall holding a glowing black-and-gold card; the hotel general manager in a suit bows deeply beside her; two security guards escort a panicked 趙少 away in the background. Heroic low angle, golden rim light, sparkling particles.
```

### `ep01_epilogue`　— 上下黑邊
存到 `public/images/female/3d_anime/ep01_epilogue.jpg`

場景背景：`rooftop luxury banquet hall at night, crystal chandeliers, black marble, floor-to-ceiling windows with city skyline`

```
林汐 and 顧沉舟 walking side by side out of the hotel onto a night street, city lights behind them; 顧沉舟 smiling with relief, glancing at her, draping his camel coat over her shoulders. Soft wide shot, cool blue night with warm streetlights.
```

### `ep02_partner_argue`　— 上下黑邊
存到 `public/images/female/3d_anime/ep02_partner_argue.jpg`

場景背景：`modern supercar showroom, black marble floor, track lighting, glass walls, glossy black and gold supercars`

```
顧沉舟 confronting 王經理, holding up a rolled blueprint and a contract, brows furrowed in anger; 林汐 behind him reaching out to his shoulder, calm and watchful. Supercars on both sides, dramatic showroom lighting.
```

### `ep02_partner_trust`　— 上下黑邊
存到 `public/images/female/3d_anime/ep02_partner_trust.jpg`

場景背景：`modern supercar showroom, black marble floor, track lighting, glass walls, glossy black and gold supercars`

```
View from behind 顧沉舟's shoulder looking at 林汐's back as she steps in front of him to face 王經理; his expression (visible in profile) shifts from anger to quiet trust. Dramatic backlight, lens flare off car surfaces.
```

### `ep02_slap_car`　— 上下黑邊
存到 `public/images/female/3d_anime/ep02_slap_car.jpg`

場景背景：`modern supercar showroom, black marble floor, track lighting, glass walls, glossy black and gold supercars`

```
林汐 tosses a supercar key fob toward 顧沉舟, who catches it in surprise, glasses slightly askew; the gull-wing door of a black-gold supercar is open behind them; 王經理 in the background with jaw dropped. Dynamic action angle, motion blur on the key, gold sparkles.
```

### `ep02_slap_nuke`　— 上下黑邊
存到 `public/images/female/3d_anime/ep02_slap_nuke.jpg`

場景背景：`modern supercar showroom, black marble floor, track lighting, glass walls, glossy black and gold supercars`

```
An imposing Asia-Pacific president in an expensive suit bows to 林汐 and 顧沉舟, presenting a folder of documents; ten supercars lined up in a dramatic V formation behind them; 王經理 kneeling in despair on the side. Epic wide shot, showroom lights blazing.
```

### `ep02_epilogue`　— 上下黑邊
存到 `public/images/female/3d_anime/ep02_epilogue.jpg`

場景背景：`modern supercar showroom, black marble floor, track lighting, glass walls, glossy black and gold supercars`

```
秦秘書 standing beside a black luxury sedan at night, holding a tablet and speaking respectfully to 林汐, who looks out at the city with a calm, knowing expression. Moody night, wet reflective ground, cool blue with gold accents.
```

### `ep03_su_mock`　— 底部黑邊＋印字「ep03_su_mock (Female Lead Line)」
存到 `public/images/female/3d_anime/ep03_su_mock.jpg`

場景背景：`grand European-style manor ballroom, gold columns, balconies, crystal chandeliers, red curtains, elite guests in formal wear`

```
蘇家代表 raising a wine glass with a condescending sneer, surrounded by flattering guests laughing; 趙少 in his burgundy suit lurking smugly behind him. Medium shot, warm light with sinister shadows.
```

### `ep03_finale`　— 上下黑邊
存到 `public/images/female/3d_anime/ep03_finale.jpg`

場景背景：`moonlit manor balcony with stone balustrade overlooking the glittering city at night`

```
林汐 and 顧沉舟 standing together on a moonlit manor balcony overlooking the glittering city, his arm around her shoulders, her head resting against him; faint golden particles and a subtle ethereal glow in the sky hinting at reincarnation. Peaceful, emotional, wide cinematic shot.
```

---

## 檢查清單

| 路線 | shotId | 問題 | 已重生 |
|---|---|---|---|
| 男 | `ep03_su_collapse` | 上下黑邊 | ☐ |
| 男 | `ep03_finale` | 地板印字「ep03_finale (Male Lead Line)」 | ☐ |
| 女 | `ep01_banquet_mock` | 底部黑邊＋印字「Simple for a subtitles.」 | ☐ |
| 女 | `ep01_partner_help` | 底部黑邊 | ☐ |
| 女 | `ep01_zhao_threat` | 印字「For felor subtitles」 | ☐ |
| 女 | `ep01_zhao_shock` | 底部黑邊＋印字「(Female Lead Line)」 | ☐ |
| 女 | `ep01_slap_nuke` | 底部黑邊＋印字「ep01_slap_nuke (Female Lead Line)」 | ☐ |
| 女 | `ep01_epilogue` | 上下黑邊 | ☐ |
| 女 | `ep02_partner_argue` | 上下黑邊 | ☐ |
| 女 | `ep02_partner_trust` | 上下黑邊 | ☐ |
| 女 | `ep02_slap_car` | 上下黑邊 | ☐ |
| 女 | `ep02_slap_nuke` | 上下黑邊 | ☐ |
| 女 | `ep02_epilogue` | 上下黑邊 | ☐ |
| 女 | `ep03_su_mock` | 底部黑邊＋印字「ep03_su_mock (Female Lead Line)」 | ☐ |
| 女 | `ep03_finale` | 上下黑邊 | ☐ |
