# CLAUDE_V3_INTEGRATION.md — EP05～EP07 擴充＋商業化底座整合指南

本擴充包包含兩大項目，請依下列步驟整合進現有專案：

## 1. 合併 EP05～EP07 劇本
- 將 `src/data/episodes_ep05_ep07.json` 的陣列元素合併至 `src/data/episodes.json`（接在 EP04 之後）。
- 對應的 6 張 Tier 3 核彈 CG 圖檔路徑：
  - `public/images/male/3d_anime/ep05_slap_nuke.jpg`
  - `public/images/female/3d_anime/ep05_slap_nuke.jpg`
  - `public/images/male/3d_anime/ep06_slap_nuke.jpg`
  - `public/images/female/3d_anime/ep06_slap_nuke.jpg`
  - `public/images/male/3d_anime/ep07_slap_nuke.jpg`
  - `public/images/female/3d_anime/ep07_slap_nuke.jpg`
- 執行 `python scripts/validate_episodes.py src/data/episodes.json src/data/assets-manifest.json` 確認全 7 集零斷鏈、零缺資產。

## 2. 擴充 `src/store/useGameStore.js` 狀態
新增以下欄位與 action（保留既有的 `localStorage` 持久化相容）：
- `unlockedCGs: []` — 當玩家在 `slap_choice` 選擇 `tier === 3`（或瀏覽到 `renderMode === 'cg'` 節點）時，自動將該集的 `cgAssetId`（如 `ep05_slap_nuke`）加入 `unlockedCGs`（去重）。
- `isMonthlyPassActive: false` — 提供 `toggleMonthlyPass()` 切換測試狀態。
  - 在 `calcIncomePerSec` 中，若 `isMonthlyPassActive` 為 `true`，總秒產額外 `× 1.5`。
- `boostUntil: 0`, `boostMult: 1` — 日常事件觸發的限時收益加速；`tick()` 檢查 `Date.now() < boostUntil` 時套用 `boostMult`。
- `dailyEventCooldownUntil: 0` — 控制日常隨機打臉事件冷卻（建議設為 3 分鐘，方便測試與留存）。

## 3. 整合 `AdService` 與三大新彈窗進 `src/App.jsx`
1. **替換原本的 5 秒假門廣告邏輯**：改呼叫 `showRewardedAd({ placement: AD_PLACEMENTS.TEMP_BLACK_CARD, isMonthlyPassActive: store.isMonthlyPassActive, onMockStart, onTrack: store.trackEvent })`。
   - 若玩家已開通月卡，直接免倒數解鎖 Tier 3 核彈打臉。
   - 離線收益彈窗也加上「免廣告 / 看廣告雙倍領取」按鈕（呼叫 `AD_PLACEMENTS.DOUBLE_OFFLINE`）。
2. **掛載三個新元件**（在 `IDLE` 頂部或功能列新增入口按鈕）：
   - `<GalleryModal />`：名場面 CG 圖鑑（顯示已解鎖數量角標）。
   - `<DailyEventModal />`：隨機從 `src/data/dailyEvents.json` 抽一則突發事件，完成後發放現金或 2x 限時加速。
   - `<VipPassModal />`：星河黑卡月卡特權視窗。

## 4. 驗證指令
```bash
npm run build
```
確認無 ESLint/Vite 編譯錯誤，且 EP01～EP07 與三個新彈窗皆可正常互動。
