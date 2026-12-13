# 場景圖生成提示詞（真人短劇風 · 男女主線共用）

遊戲內「圖庫：真人短劇風」會讀取：
- 男主線 → `public/images/male/realistic/{shotId}.jpg`
- 女主線 → `public/images/female/realistic/{shotId}.jpg`

兩條線各 24 張，共 48 張。

## 使用方式
1. 每段場景提示詞裡的 `{主角}`、`{搭檔}` 換成該路線的名字（男主線：林辰／沈清歡；女主線：林汐／顧沉舟）。
2. 前面加上「共用風格」，再加上該場景出現角色的「角色設定」。
3. 先生出每條路線的 `ep01_partner_help`，挑滿意的演員臉當之後每張的參考圖上傳，同一角色才會是同一張臉。
4. 也可以上傳對應的 3D 版圖片作為構圖參考，並註明「convert to photorealistic live-action, keep composition」。

## 共用風格（每張都加）
```
Vertical 9:16 photorealistic film still from a high-budget Chinese live-action short drama. Shot on ARRI Alexa, 35mm or 85mm lens, shallow depth of field, cinematic color grading with warm gold highlights and deep teal-black shadows, natural skin texture, realistic fabric and lighting. Original characters, not resembling any real celebrity. The image must fill the entire frame edge to edge — no black bars, no letterboxing, no borders. Keep the lower part of the composition uncluttered (floor, table, or out-of-focus background). Absolutely no text, captions, labels, file names, logos or watermark anywhere in the image.
```

> 註：3D 版有些圖底部出現大片黑邊（例如女主線 `ep01_partner_help`），是因為之前寫「bottom 30% darker」被模型理解成留黑邊。這版已改寫成「畫面填滿、下方構圖簡單」。黑邊在電影模式下會被字幕漸層蓋掉一部分，但對話模式會看得到，有空可以重生那幾張。

## 角色設定 · 男主線
- **林辰（主角）**：East Asian man, 26, short neat black hair, clean-shaven, sharp jawline, calm eyes, understated confident half-smile. EP01: faded grey hoodie, black jeans, worn sneakers. EP02: black denim jacket over dark shirt. EP03: tailored black tuxedo, black bow tie.
- **沈清歡（搭檔）**：East Asian woman, 25, long dark wavy hair, natural elegant makeup, determined expressive eyes, gold drop earrings. EP01: champagne satin cocktail dress. EP02: white tailored pantsuit with black satin camisole. EP03: deep red silk evening gown.

## 角色設定 · 女主線
- **林汐（主角）**：East Asian woman, 25, chin-length straight black bob, minimal makeup, cool sharp eyes, composed subtle smile. EP01: oversized grey hoodie, jeans, sneakers. EP02: black leather jacket over dark silk blouse, slim black trousers. EP03: black off-shoulder gown with fine gold embroidery.
- **顧沉舟（搭檔）**：East Asian man, 28, tall, dark hair slightly longer on top, thin silver-rimmed round glasses, gentle but resolute face. EP01: charcoal turtleneck under camel wool overcoat. EP02: white shirt with rolled sleeves, light grey trousers, rolled blueprint. EP03: midnight-blue velvet tuxedo, black bow tie.

## 角色設定 · 兩線共用
- **趙少**：East Asian man, 27, slicked-back dark hair, single silver earring, arrogant smirk, burgundy velvet suit with gold embroidered lapels, black silk shirt, thin gold chain.
- **王經理**：East Asian man, 38, gelled side-parted hair, sly greedy expression, slim grey suit, showroom name badge.
- **蘇家代表**：East Asian man, 55, grey-streaked swept-back hair, stern haughty face, navy three-piece suit, gold pocket watch chain.
- **秦秘書**：East Asian woman, 32, sleek low bun, black rimless glasses, black power suit, holding a tablet.
- **酒店總經理／亞太區總裁**：distinguished East Asian men in their 50s, impeccable dark suits.

---

## EP01 · 雲頂私宴廳
（場景：rooftop luxury banquet hall at night, crystal chandeliers, black marble, floor-to-ceiling windows over a glittering city skyline）

**ep01_banquet_mock**
```
趙少 raising a champagne glass with a mocking smirk toward the camera; behind, {主角} in a plain grey hoodie stands calmly among glamorous guests who whisper and laugh. Medium shot, warm chandelier light, red and gold tones.
```

**ep01_partner_help**
```
{搭檔} steps in front of {主角} protectively, holding out a bank card toward 趙少 with a firm, angry expression; {主角} behind, surprised and moved. Medium shot, guests watching in soft focus.
```

**ep01_partner_blush**
```
Intimate close-up two-shot: {搭檔} looking at {主角}, cheeks slightly flushed, eyes soft and startled; {主角}'s hand gently resting on {搭檔}'s hand that holds the bank card. Warm chandelier bokeh.
```

**ep01_zhao_threat**
```
趙少 leaning over the dining table laughing cruelly, pointing at the camera with one hand and waving a contract in the other, spilled champagne on the tablecloth. Low angle, hard shadows across his face.
```

**ep01_zhao_shock**
```
趙少 frozen in shock, face pale, staring at a smartphone held up by {主角} in the foreground (screen shows an audio recording waveform, no readable text). Cool blue phone light on his face against the warm room.
```

**ep01_slap_wealth**
```
{主角}, still in a plain hoodie, casually taps a black metal card on a payment terminal held by a bowing waiter; 趙少 in the background stunned and sweating, {搭檔} staring in disbelief. Shallow focus on the card, warm rim light.
```

**ep01_slap_nuke**
```
{主角} stands tall holding a black-and-gold metal card; the hotel general manager bows deeply beside; two security guards escort a panicking 趙少 away in the background. Heroic low angle, strong golden backlight.
```

**ep01_epilogue**
```
{主角} and {搭檔} walking side by side out of the hotel onto a night street, city lights behind them; {搭檔} smiling with relief, glancing over. Wide shot, cool blue night with warm streetlights, light reflections on wet pavement.
```

## EP02 · 星輝超跑旗艦館
（場景：modern supercar showroom, black marble floor, linear track lighting, glass walls, glossy black and gold supercars）

**ep02_showroom_mock**
```
王經理 blocks {主角} from touching a glossy black limited-edition supercar, sneering and waving dismissively; salespeople snicker in the background. Medium shot, bright clean showroom light.
```

**ep02_partner_argue**
```
{搭檔} confronting 王經理 face to face, holding up a contract, brows furrowed in anger; {主角} just behind, hand reaching toward {搭檔}'s shoulder, calm and watchful. Supercars on both sides.
```

**ep02_partner_trust**
```
Over-the-shoulder shot from behind {搭檔}, looking at {主角}'s back as {主角} steps forward to face 王經理; {搭檔}'s profile shows anger turning into trust. Strong backlight, reflections on car paint.
```

**ep02_wang_arrogant**
```
王經理 standing with arms crossed in front of a row of supercars, chin raised, smug laugh, pieces of a torn receipt on the floor at his feet. Low angle, harsh overhead light.
```

**ep02_wang_defeat**
```
王經理 slumped and defeated, reluctantly handing an envelope to {搭檔}, who receives it with a cool satisfied look; {主角} stands beside, arms folded. Flat light on 王經理, flattering light on the pair.
```

**ep02_slap_car**
```
{主角} tosses a supercar key fob toward {搭檔}, who catches it in surprise; the scissor door of a black-gold supercar is raised behind them; 王經理 in the background with jaw dropped. Dynamic angle, slight motion blur on the key.
```

**ep02_slap_nuke**
```
A distinguished Asia-Pacific president bows to {主角} and {搭檔}, presenting a leather folder; ten supercars lined up in a V formation behind them; 王經理 on his knees in despair at the side. Epic wide shot, showroom lights blazing.
```

**ep02_epilogue**
```
秦秘書 standing beside a black luxury sedan at night, tablet in hand, speaking respectfully to {主角}, who gazes over the city with a calm knowing expression. Wet reflective ground, cool blue with gold accents.
```

## EP03 · 蘇氏莊園宴會廳
（場景：grand European-style manor ballroom, gilded columns, balconies, crystal chandeliers, red velvet curtains, elite guests in formal wear）

**ep03_gala_entrance**
```
蘇家代表 at the top of a grand staircase pointing down accusingly at {主角} and {搭檔}, who have just entered; elite guests turn to stare. High angle from behind the villain.
```

**ep03_partner_stand**
```
{搭檔} and {主角} in formal wear standing shoulder to shoulder, chins raised defiantly, facing the hostile crowd. Symmetrical heroic composition, chandelier glow.
```

**ep03_partner_smile**
```
Close-up of {搭檔} smiling warmly at {主角} with glistening eyes, their hands clasped; golden ballroom bokeh behind. Soft romantic light.
```

**ep03_su_mock**
```
蘇家代表 raising a wine glass with a condescending sneer, surrounded by laughing sycophantic guests; 趙少 in his burgundy suit lurking smugly behind. Warm light with sinister shadows.
```

**ep03_su_collapse**
```
蘇家代表 staggering back in horror, wine glass slipping from his hand and shattering, as a bank representative holds out a document; guests recoil. Freeze-frame moment, cold light on his face.
```

**ep03_slap_shares**
```
{主角} holding up an official share-transfer document with a red seal (no readable text) toward 蘇家代表, who has dropped to his knees begging; {搭檔} stands confidently at {主角}'s side. Low heroic angle, golden spotlight.
```

**ep03_slap_nuke**
```
{主角} stands at the center of the ballroom holding a black-and-gold metal card; behind, rows of executives led by 秦秘書 bow in unison; shocked guests rise holding champagne glasses. Heroic low angle, chandeliers blazing.
```

**ep03_finale**
```
{主角} and {搭檔} together on a moonlit manor balcony overlooking the glittering city, leaning close, one head resting on the other's shoulder; faint golden particles drifting in the night air hinting at reincarnation. Wide, peaceful, emotional shot.
```
