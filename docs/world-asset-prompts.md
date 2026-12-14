# 諸天世界專屬素材提示詞（背景＋核彈 CG，3D 漫劇風）

W02–W20 目前借用都市的背景，Tier 3 也只顯示一張「大人物」立繪。這份檔案給每個世界一張**專屬背景**，以及男女主線各一張**核彈打臉 CG**。

| 類型 | 數量 | 存放位置 |
|---|---|---|
| 世界專屬背景 | 每世界 1 張，共 19 | `public/images/backgrounds/bg_{世界ID}.jpg` |
| 核彈打臉 CG | 每世界男女各 1 張，共 38 | `public/images/{male\|female}/3d_anime/{世界ID}_ep01_slap_nuke.jpg` |

例：娛樂圈背景是 `bg_w03_entertainment.jpg`，男主線 CG 是 `male/3d_anime/w03_entertainment_ep01_slap_nuke.jpg`。

**建議先做已開放的 10 個世界**（標 ✅ 的，共 30 張）。標 🔒 的 9 個世界除了背景和 CG，還需要換成古裝、賽博等造型的反派和搭檔立繪才能開放，提示詞在最後的「四、鎖住世界的專屬立繪」。

圖做好後壓縮成 zip 給我。我會檢查圖片，再把劇本的背景和 Tier 3 改成用這些新圖。

---

## 一、共用規格

**畫風（每張都加在最前面）**
```
High-quality 3D anime / semi-realistic CG style like a premium Chinese short-drama poster, cinematic lighting, sharp facial detail.
```

**背景規格（背景圖加在場景描述後面）**
```
Vertical 9:16 empty establishing shot, eye-level camera, no people in focus (at most a few distant, heavily blurred silhouettes). Leave open floor space in the center of the frame for a character to stand in front of. Slight depth of field so it reads as a backdrop. The artwork must fill the entire frame edge to edge — no black bars, no borders.
```

**CG 規格（CG 加在場景描述後面）**
```
Vertical 9:16 cinematic climax scene. The artwork must fill the entire frame edge to edge — no black bars, no borders. Keep the lower part of the composition uncluttered (floor or out-of-focus background).
```

**所有圖的結尾都加：**
```
Absolutely no text, captions, labels, file names, logos or watermark anywhere in the image.
```

## 二、主角與搭檔（CG 用）

CG 裡的 `{主角}`、`{搭檔}` 依路線替換。臉要和遊戲立繪一致，**建議把 `protagonist_calm.png`、`partner_determined.png` 當參考圖上傳**。服裝依各世界的說明，沒寫就穿立繪的招牌服裝。

| 路線 | {主角} | {搭檔} |
|---|---|---|
| 男主線 | `林辰 (East Asian man, mid-20s, short neat black hair, handsome calm face)` | `沈清歡 (East Asian woman, mid-20s, long dark wavy hair, elegant face, gold drop earrings)` |
| 女主線 | `林汐 (East Asian woman, mid-20s, chin-length straight black bob, sharp cool eyes)` | `顧沉舟 (East Asian man, late 20s, tall, thin silver-rimmed round glasses, gentle resolute face)` |

**CG 的固定構圖：** 世界裡的頂級大人物向 {主角} 恭敬行禮，反派當場崩潰，{搭檔} 在 {主角} 身旁一臉震驚欣喜。每個世界的 CG 提示詞都已經寫好這個構圖，只要替換 `{主角}`、`{搭檔}`。

---

## 三、各世界提示詞

### ✅ W03 娛樂圈：過氣頂流逆襲（`w03_entertainment`）
**背景** `bg_w03_entertainment`
```
A glamorous red-carpet film gala at night, a long red carpet leading to a grand theater entrance, photographers' flash bulbs frozen as bokeh, gold stanchions with velvet ropes, giant blank LED screens, spotlights sweeping the sky.
```
**CG** `w03_entertainment_ep01_slap_nuke`
```
On the red carpet of a film gala, a silver-haired legendary film-studio chairman in a black tuxedo bows respectfully to {主角}, who stands calmly in a sharp black suit; beside {主角}, {搭檔} in an elegant evening outfit looks amazed and overjoyed; in the foreground a young idol star with dyed hair and a flashy sequined jacket stumbles back in shock, his face pale, as a wall of camera flashes turns toward {主角}. Dramatic spotlights, gold confetti in the air.
```

### ✅ W08 電競傳奇：退役戰神歸來（`w08_esports`）
**背景** `bg_w08_esports`
```
A huge esports arena stage, two rows of gaming booths with glowing RGB keyboards facing each other, giant curved blank screens overhead, blue and purple stage lights, haze, empty audience seats fading into darkness.
```
**CG** `w08_esports_ep01_slap_nuke`
```
On a packed esports arena stage, the commissioner of the world esports league, a composed man in a navy suit with a lanyard badge, bows respectfully to {主角}, who wears a black team jersey jacket and holds a gaming headset at the side; {搭檔} beside {主角} looks amazed and proud; in the foreground a smug team captain in a bright red team jersey drops his trophy-shaped microphone in shock as confetti cannons fire. Blue and purple stage lights, cheering crowd in soft focus.
```

### ✅ W09 校園學神：重回高三逆襲（`w09_campus_genius`）
**背景** `bg_w09_campus_genius`
```
A large high-school assembly hall in Taiwan, a wooden stage with a podium and a red curtain, rows of folding chairs, tall windows with afternoon sunlight streaming in, a blank notice board on the side.
```
**CG** `w09_campus_genius_ep01_slap_nuke`
```
In a high-school assembly hall, the elderly president of a top national university in a grey academic suit bows respectfully to {主角}, who wears a crisp white school uniform shirt and holds a perfect-score exam paper (no readable writing); {搭檔} in school uniform beside {主角} looks amazed; in the foreground a balding middle-aged school dean in a brown suit and glasses stumbles back pale with shock, students in soft focus rising from their seats. Warm sunlight beams through tall windows.
```

### ✅ W10 食神降臨：米其林暗黑料理王（`w10_culinary_god`）
**背景** `bg_w10_culinary_god`
```
A high-end televised cooking competition stage, polished steel cooking stations with copper pots, a long judges' table with white tablecloth under spotlights, warm amber stage lights, faint steam in the air.
```
**CG** `w10_culinary_god_ep01_slap_nuke`
```
On a cooking competition stage, a legendary grandmaster chef with a white beard and a tall chef's hat bows respectfully to {主角}, who wears a crisp black chef's jacket and presents a glowing plate of golden egg fried rice; {搭檔} beside {主角} looks amazed; in the foreground an arrogant food critic in a burgundy blazer and silk scarf drops his fork, frozen in shock, with tears in his eyes after tasting. Warm golden light, steam and sparkles rising from the plate.
```

### ✅ W11 黃金瞳：古玩撿漏之王（`w11_antique_eye`）
**背景** `bg_w11_antique_eye`
```
A traditional antique street market at dusk, wooden stalls crowded with porcelain vases, bronze ware, jade and old scrolls, red paper lanterns overhead, old Chinese shopfronts with tiled roofs, warm lantern light on stone pavement.
```
**CG** `w11_antique_eye_ep01_slap_nuke`
```
At an antique market stall at dusk, the white-haired chief curator of the national palace museum in a dark Chinese tunic bows respectfully to {主角}, who holds up a blue-and-white porcelain vase glowing with a faint golden light, eyes shining gold; {搭檔} beside {主角} looks amazed; in the foreground a sly middle-aged antique dealer in a silk tang jacket and prayer beads falls to his knees in shock, a fake vase shattering beside him. Red lanterns, warm golden rim light.
```

### ✅ W12 華爾街之狼：做空華爾街（`w12_wall_street`）
**背景** `bg_w12_wall_street`
```
A cocktail party on the top floor of a Manhattan skyscraper at night, floor-to-ceiling windows over a glittering New York skyline, dark wood and brass bar, wall of blank stock-ticker screens glowing green and red, champagne towers.
```
**CG** `w12_wall_street_ep01_slap_nuke`
```
At a Manhattan skyscraper cocktail party at night, the silver-haired chairman of the world's largest investment bank in a pinstriped suit bows respectfully to {主角}, who stands in a sharp navy suit with one hand in a pocket; {搭檔} beside {主角} looks amazed; in the foreground a heavyset Wall Street tycoon in a three-piece suit with slicked-back grey hair clutches his chest in shock, his champagne glass shattering, ticker screens behind him all plunging red. Glittering skyline, cinematic contrast.
```

### ✅ W14 矽谷神話：AI 獨角獸創辦人（`w14_tech_founder`）
**背景** `bg_w14_tech_founder`
```
A sleek Silicon Valley venture-capital office, glass walls, minimalist white furniture, a long conference table, a giant blank display wall, a server room glowing blue behind a glass partition, California sunset outside.
```
**CG** `w14_tech_founder_ep01_slap_nuke`
```
In a sleek tech conference room, the legendary founder of a global tech giant, a lean grey-haired man in a black turtleneck, bows respectfully to {主角}, who wears a dark hoodie under a blazer, a holographic AI neural network glowing above the table; {搭檔} beside {主角} looks amazed; in the foreground an arrogant venture capitalist in a quilted vest over a blue shirt drops his tablet in shock. Cool blue light mixed with warm sunset glow.
```

### ✅ W16 直播帶貨：百億銷冠傳奇（`w16_live_commerce`）
**背景** `bg_w16_live_commerce`
```
A professional livestream shopping studio, ring lights and softboxes, a long white product table with cosmetics and gadgets, shelves of boxed goods, several phones on tripods, pink and gold accent lighting.
```
**CG** `w16_live_commerce_ep01_slap_nuke`
```
In a livestream shopping studio, the chairwoman of the country's biggest e-commerce platform, an elegant woman in a white suit, bows respectfully to {主角}, who stands confidently in front of a ring light holding a wireless microphone, floating hologram hearts and sales sparkles all around; {搭檔} beside {主角} looks amazed; in the foreground a scheming talent agent with a sleek low ponytail and a fitted black blazer collapses in shock, her contract papers scattering. Bright pink and gold light.
```

### ✅ W17 秋名車神：地下賽車帝王（`w17_racing_god`）
**背景** `bg_w17_racing_god`
```
A winding mountain pass road at night, the starting line of an underground street race, guardrails and pine trees, streetlights glowing orange, distant city lights in the valley below, light mist over the asphalt.
```
**CG** `w17_racing_god_ep01_slap_nuke`
```
At the finish line of a mountain-pass street race at night, the legendary owner of a world-class racing team, a weathered man in a black racing jacket, bows respectfully to {主角}, who leans against a battered vintage white hatchback with smoking tires; {搭檔} beside {主角} looks amazed; in the foreground a spoiled racing-team heir with bleached hair and a flashy red racing suit drops to his knees beside his crashed red supercar. Headlights glare, smoke and sparks, orange streetlights.
```

### ✅ W18 地產大亨：舊城改造之王（`w18_real_estate`）
**背景** `bg_w18_real_estate`
```
An old historic street in a Chinese city at dusk, two-story shophouses with arcades, faded painted signboards (no readable text), hanging laundry and potted plants, a construction crane and modern skyscrapers looming behind, warm sunset light.
```
**CG** `w18_real_estate_ep01_slap_nuke`
```
On an old historic street at dusk, the city's planning-commission director, a dignified man in a dark suit, bows respectfully to {主角}, who holds a rolled-up deed and stands in front of the old shophouses; elderly residents in soft focus cheer behind; {搭檔} beside {主角} looks amazed; in the foreground a greedy developer in a gold-buttoned blazer with a hard hat falls back in shock as his demolition bulldozer stops short. Warm sunset light, dust in the air.
```

### 🔒 W02 都市修仙：重返金丹期（`w02_cultivation`）
**背景** `bg_w02_cultivation`
```
A grand traditional Chinese cultivation-clan hall on a misty mountain, red lacquered pillars, a jade dais with a bronze incense cauldron, floating talismans and glowing spirit-light motes, clouds drifting past the open doors.
```
**CG** `w02_cultivation_ep01_slap_nuke`
```
In a misty cultivation-clan hall, an ancient immortal sect master with flowing white hair and robes bows respectfully to {主角}, who wears white-and-black Daoist robes and is surrounded by a swirling golden spiritual aura with a sword of light hovering behind; {搭檔} in pale blue robes beside {主角} looks amazed; in the foreground a haughty elder in grey alchemist robes falls to his knees in shock, a torn red marriage contract fluttering to the floor. Golden light beams, floating spirit motes.
```
服裝：{主角}、{搭檔} 改穿道袍。

### 🔒 W04 古代商賈：江南第一皇商（`w04_ancient_merchant`）
**背景** `bg_w04_ancient_merchant`
```
A grand merchant guild hall in ancient Jiangnan, Ming-dynasty architecture, carved wooden screens, an abacus and silver ingots on a long counter, bolts of silk on shelves, a canal with boats visible through round moon windows.
```
**CG** `w04_ancient_merchant_ep01_slap_nuke`
```
In an ancient Jiangnan merchant guild hall, an imperial envoy in a crimson official robe with a black gauze hat bows respectfully to {主角}, who wears an elegant dark-blue silk hanfu and holds an imperial golden token; {搭檔} in a light hanfu beside {主角} looks amazed; in the foreground a fat money-house shopkeeper in a brown silk robe drops his abacus in shock, silver ingots spilling. Warm lantern light.
```
服裝：漢服。

### 🔒 W05 神醫下山：絕世聖手（`w05_medical_god`）
**背景** `bg_w05_medical_god`
```
A luxurious VIP hospital suite, a high-tech hospital bed with monitors, a traditional wooden acupuncture kit open on a side table, large windows over the city, soft clean light mixed with warm wood tones.
```
**CG** `w05_medical_god_ep01_slap_nuke`
```
In a VIP hospital suite, the elderly president of the national medical association in a white coat bows respectfully to {主角}, who wears a simple white Chinese tunic and holds golden acupuncture needles glowing with light, a wealthy patient sitting up healthy in the bed behind; {搭檔} beside {主角} looks amazed; in the foreground an arrogant overseas-trained surgeon in a designer white coat stumbles back in shock, his medical report falling. Clean bright light with golden glow.
```

### 🔒 W06 賽博財閥：霓虹夜城之王（`w06_cyberpunk`）
**背景** `bg_w06_cyberpunk`
```
A cyberpunk megacity lower district at night, towering neon-lit buildings, holographic advertisements with abstract shapes (no readable text), wet streets reflecting magenta and cyan light, flying cars streaking overhead, steam vents.
```
**CG** `w06_cyberpunk_ep01_slap_nuke`
```
In a neon-lit cyberpunk street at night, the chrome-augmented CEO of the city's mega-corporation in a sleek white high-collar suit bows respectfully to {主角}, who wears a black techwear coat with glowing circuit lines and has data streams flowing around one hand; {搭檔} in a cyber jacket beside {主角} looks amazed; in the foreground a corporate enforcer in a black armored suit with a glowing visor collapses as his cybernetic arm sparks and shuts down. Magenta and cyan neon, rain.
```
服裝：科技風機能服。

### 🔒 W07 末日囤貨：百億安全屋（`w07_apocalypse`）
**背景** `bg_w07_apocalypse`
```
The interior of a fortified luxury survival bunker during an endless winter, shelves stacked to the ceiling with food and supplies, warm lights and a glowing heater, a thick armored door with a frosted window showing a frozen ruined city outside.
```
**CG** `w07_apocalypse_ep01_slap_nuke`
```
At the armored door of a warm survival bunker during a deadly blizzard, the commander of the city's survivor alliance in frosted military winter gear bows respectfully to {主角}, who wears a thick black down parka and stands before shelves of supplies; {搭檔} beside {主角} looks amazed; in the foreground a shivering snobbish neighbor in a torn fur coat, frost on his face, kneels in the snow begging. Warm interior light contrasts with icy blue outside.
```
服裝：防寒羽絨裝。

### 🔒 W13 宮鬥權謀：冷宮逆襲掌權（`w13_palace_scheme`）
**背景** `bg_w13_palace_scheme`
```
An imperial palace banquet hall in ancient China, golden dragon pillars, red lacquered walls, low banquet tables with gold dishes, silk curtains and hanging palace lanterns, a raised throne platform in the distance.
```
**CG** `w13_palace_scheme_ep01_slap_nuke`
```
In an imperial palace banquet hall, the empress dowager in magnificent gold-embroidered robes inclines her head respectfully to {主角}, who wears regal court hanfu with a golden phoenix (or dragon) hairpiece and holds an imperial edict scroll; {搭檔} in court attire beside {主角} looks amazed; in the foreground an arrogant palace steward in a dark court robe kneels trembling, his tray of tea overturned. Golden lantern light.
```
服裝：宮廷華服。

### 🔒 W15 武道宗師：國術無雙（`w15_martial_arts`）
**背景** `bg_w15_martial_arts`
```
A traditional Chinese martial arts hall, wooden floor and a raised sparring ring, weapon racks with spears and swords, a large blank calligraphy plaque above (no readable characters), incense smoke drifting in shafts of light.
```
**CG** `w15_martial_arts_ep01_slap_nuke`
```
In a traditional martial arts hall, the white-bearded grandmaster of the national martial alliance in a grey tang suit bows with a fist-and-palm salute to {主角}, who wears a black tang suit and stands in a calm fighting stance with a shockwave of energy rippling the air; {搭檔} beside {主角} looks amazed; in the foreground a muscular arrogant foreign boxing champion with a tattooed body and boxing gloves is thrown flat on the floor, cracks radiating in the wood. Dust and light shafts.
```
服裝：唐裝。

### 🔒 W19 星際艦長：銀河貿易帝國（`w19_interstellar`）
**背景** `bg_w19_interstellar`
```
A vast starport customs hall, a huge window showing docked starships and a ringed planet, polished metal floor, holographic control consoles, blue and white sci-fi lighting.
```
**CG** `w19_interstellar_ep01_slap_nuke`
```
In a starport customs hall, the admiral of the galactic federation fleet in a white-and-gold uniform salutes respectfully to {主角}, who wears a dark starship-captain coat with silver insignia, a fleet of huge starships arriving in the window behind; {搭檔} in a sleek flight suit beside {主角} looks amazed; in the foreground a pompous customs director in a grey uniform with a peaked cap stumbles back in shock, his hologram tablet flickering out. Blue sci-fi light, lens flare from the starships.
```
服裝：星艦制服。

### 🔒 W20 重返八零：擺攤成首富（`w20_reborn_80s`）
**背景** `bg_w20_reborn_80s`
```
A bustling 1980s Chinese night market, rows of wooden stalls with clothes and cassette tapes, bare light bulbs strung overhead, old bicycles parked along the street, retro brick buildings, warm nostalgic film-like color.
```
**CG** `w20_reborn_80s_ep01_slap_nuke`
```
At a 1980s night market, a respected provincial trade official in a 1980s grey Mao suit shakes hands and bows respectfully to {主角}, who wears a 1980s white shirt with rolled sleeves and stands before a crowded best-selling stall; {搭檔} in a retro dress beside {主角} looks amazed; in the foreground a bullying wholesale boss in a leather jacket and gold watch drops his cigarette in shock as customers swarm past him. Bare bulb light, warm nostalgic tones.
```
服裝：八零年代穿著。

---

## 四、鎖住世界的專屬立繪（🔒 9 個世界，共 59 張）

鎖住的世界劇情裡會出現：反派 3 種表情，以及搭檔 2 種表情。現在用的是都市造型，這裡換成各世界的造型。Tier 3 改用上面的 CG 後就不需要大人物立繪，主角立繪在這一集也不會出現。

| 類型 | 每個世界 | 存放位置 |
|---|---|---|
| 反派 | 3 張（smug／shocked／defeated） | `public/images/portraits/shared/3d_anime/{世界ID}_villain_{表情}.png` |
| 搭檔 | 男女主線各 2 張（determined／amazed） | `public/images/portraits/{male\|female}/3d_anime/{世界ID}_partner_{表情}.png` |

W05 神醫是現代醫院，搭檔沿用現有立繪，只需要 3 張反派。所以總數是 8 個世界 × 7 張，加上 W05 的 3 張，共 59 張。

例：修仙世界的反派得意臉是 `portraits/shared/3d_anime/w02_cultivation_villain_smug.png`，男主線搭檔是 `portraits/male/3d_anime/w02_cultivation_partner_determined.png`。

### 怎麼組一張立繪
畫風 ＋ 立繪規格 ＋ 角色外貌 ＋ 表情 ＋ 結尾的禁止文字。

**立繪規格（每張都加）**
```
Vertical 2:3 character portrait, single character only, framed from mid-thigh up, standing, body turned slightly three-quarters toward the camera, face in the upper third of the image. Isolated on a plain solid pure white background with no shadows and no props, clean edges for background removal.
```

**一定要去背：** 和之前的立繪一樣，生成後要去背存成透明 PNG。

**臉要一致：**
- **搭檔：** 上傳現有的 `partner_determined.png` 當參考圖，只換服裝。
- **反派：** 先生出 `_smug`，滿意後再拿它當參考圖生其他表情。

**反派表情**

| 檔名結尾 | 表情提示詞 |
|---|---|
| `_villain_smug` | `smug mocking grin, looking down at the viewer, one hand gesturing dismissively` |
| `_villain_shocked` | `shocked wide eyes, mouth open, leaning back, sweat on the forehead` |
| `_villain_defeated` | `defeated and humiliated, shoulders slumped, head lowered, face pale` |

**搭檔表情**

| 檔名結尾 | 表情提示詞 |
|---|---|
| `_partner_determined` | `determined brave expression, fists lightly clenched, standing firm` |
| `_partner_amazed` | `amazed wide eyes, lips parted in disbelief, hand near the mouth` |

**搭檔的臉（每張搭檔立繪都加在服裝前面）**
- 男主線 沈清歡：`East Asian woman, mid-20s, long dark wavy hair, elegant determined face`
- 女主線 顧沉舟：`East Asian man, late 20s, tall, dark hair slightly longer on top, thin silver-rimmed round glasses, gentle but resolute face`

反派的外貌和 CG 裡是同一個人，生 CG 時也可以把反派立繪當參考圖。

### 🔒 W02 都市修仙（`w02_cultivation`）
- **反派 丹宗長老：** `East Asian man, 65, long grey hair tied in a topknot with a jade hairpin, long grey beard, haughty sharp eyes, grey alchemist robes with dark sleeves and a cloud-pattern sash, a gourd of pills at the waist.`
- **搭檔（男主線 沈清歡）：** `wearing flowing pale blue Daoist robes with white inner layers, a silver hair ornament, a jade pendant at the waist.`
- **搭檔（女主線 顧沉舟）：** `wearing pale blue-grey Daoist robes with white inner layers, hair tied up with a simple jade crown, glasses kept on.`

### 🔒 W04 古代商賈（`w04_ancient_merchant`）
- **反派 錢莊掌櫃：** `East Asian man, 50, plump, small moustache and goatee, sly greedy face, brown silk Ming-dynasty robe with a coin-pattern brocade vest, a black merchant cap, holding an abacus.`
- **搭檔（男主線 沈清歡）：** `wearing an elegant light peach Ming-style hanfu with a long skirt, hair in a graceful updo with gold hairpins.`
- **搭檔（女主線 顧沉舟）：** `wearing a refined light grey Ming-style scholar's hanfu with a dark sash, hair tied up under a small black cloth cap, glasses kept on.`

### 🔒 W05 神醫下山（`w05_medical_god`）
- **反派 海歸名醫：** `East Asian man, 40, slicked-back hair, rimless glasses, arrogant condescending face, designer white doctor's coat over a navy suit and tie, a stethoscope around the neck.`
- **搭檔：** 沿用現有立繪，不用生。

### 🔒 W06 賽博財閥（`w06_cyberpunk`）
- **反派 企業特派員：** `East Asian man, 30, undercut hair dyed silver, a glowing cyan cybernetic eye implant, cold arrogant face, black armored corporate suit with neon trim, a chrome cybernetic right arm.`
- **搭檔（男主線 沈清歡）：** `wearing a cropped black techwear jacket with glowing magenta lines over a fitted bodysuit, a small cyan earpiece implant, hair with a neon streak.`
- **搭檔（女主線 顧沉舟）：** `wearing a long dark techwear coat with glowing cyan circuit lines, glasses replaced by sleek AR-display round glasses.`

### 🔒 W07 末日囤貨（`w07_apocalypse`）
- **反派 勢利鄰居：** `East Asian man, 45, balding, smug greedy face, a flashy fur-collared coat over a gaudy sweater, a gold chain, frost on his eyebrows.`
- **搭檔（男主線 沈清歡）：** `wearing a thick cream-white down parka with a fur-lined hood down, a knitted scarf, insulated gloves.`
- **搭檔（女主線 顧沉舟）：** `wearing a thick dark-olive down parka with a fur-lined hood down, a knitted scarf, insulated gloves, glasses kept on.`

### 🔒 W13 宮鬥權謀（`w13_palace_scheme`）
- **反派 囂張管事：** `East Asian man, 45, thin face, sharp scheming eyes, dark blue palace steward's court robe with an embroidered square badge, a black official hat, holding a horsetail whisk.`
- **搭檔（男主線 沈清歡）：** `wearing an elegant court hanfu in deep rose and gold with layered sleeves, hair in an elaborate palace updo with gold phoenix hairpins.`
- **搭檔（女主線 顧沉舟）：** `wearing a dignified dark teal court official's robe with gold embroidery and a jade belt, hair tied up under a black official cap, glasses kept on.`

### 🔒 W15 武道宗師（`w15_martial_arts`）
- **反派 囂張拳王：** `Muscular man, 30, shaved sides with a short mohawk, scar on the eyebrow, tattooed arms, arrogant sneer, black sleeveless fight shirt and red boxing shorts, hand wraps, a championship belt over one shoulder.`
- **搭檔（男主線 沈清歡）：** `wearing a white silk tang-style jacket with frog buttons and black wide trousers, hair tied in a high ponytail.`
- **搭檔（女主線 顧沉舟）：** `wearing a light grey linen tang suit with frog buttons and black trousers, glasses kept on.`

### 🔒 W19 星際艦長（`w19_interstellar`）
- **反派 星際海關總長：** `East Asian man, 55, grey hair cropped short, pompous stern face, grey sci-fi customs uniform with silver epaulettes and a peaked cap, a glowing hologram tablet in hand.`
- **搭檔（男主線 沈清歡）：** `wearing a sleek white-and-silver starship flight suit with a blue glowing collar, hair tied back.`
- **搭檔（女主線 顧沉舟）：** `wearing a dark navy starship officer uniform with silver trim, glasses kept on.`

### 🔒 W20 重返八零（`w20_reborn_80s`）
- **反派 勢利批發商：** `East Asian man, 45, permed hair, thick moustache, smug bullying face, brown 1980s leather jacket over a striped shirt, a gold wristwatch, a cigarette behind the ear.`
- **搭檔（男主線 沈清歡）：** `wearing a 1980s style floral shirt-dress with a belt, hair in soft curls with a hairband.`
- **搭檔（女主線 顧沉舟）：** `wearing a 1980s white short-sleeve shirt tucked into high-waisted grey trousers, a simple watch, glasses kept on.`

---

## 檢查清單
- [ ] 19 張背景：畫面填滿、沒有清楚的人物、沒有文字
- [ ] 38 張 CG：男女主線臉和立繪一致、畫面填滿、沒有文字
- [ ] 59 張鎖住世界立繪：已去背成透明 PNG、搭檔的臉和現有立繪一致、沒有文字
- [ ] 檔名和資料夾跟上表完全一致（全小寫、底線）
