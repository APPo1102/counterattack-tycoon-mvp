# CLAUDE_V4_MULTIVERSE.md — 20 大輪迴世界與跨界資源轉換整合指南

請 Claude 依下列步驟將本 V4 升級包整合進現有專案：

## 1. 新增檔案
- `src/data/worlds.json`（含 20 種預寫逆襲世界：W01 沿用既有都市財團 EP01～EP07，W02～W20 各自內建專屬資源、3 個主題掛機產業、以及可直接遊玩的分層 EP01 劇本）
- `src/utils/reincarnationConverter.js`（跨世界資源轉換公式與單位格式化）
- `src/components/ReincarnationModal.jsx`（20 世界選擇＋即時資源轉換預覽視窗）

## 2. 更新 `src/store/useGameStore.js`
1. 新增持久化狀態：`currentWorldId: 'w01_urban_tycoon'`、`visitedWorlds: ['w01_urban_tycoon']`。
2. 修改 `reincarnate` 動作為 `reincarnateToWorld(targetWorldId)`：
   - 從 `worlds.json` 取得 `targetWorld`。
   - 呼叫 `calculateConvertedResource(state.wealth, targetWorld, state.reincarnationCount)` 算出新世界初始資源 `startingResource`。
   - 重置並切換狀態：
     - `currentWorldId: targetWorld.id`
     - `wealth: startingResource`（把上輩子的錢轉成新世界資源！）
     - `industries`: 依 `targetWorld.industries` 重新初始化（等級歸 0，第一項等級 1 起步）
     - `currentEpisodeIndex: 0`、`currentNodeId: null`、`completedEpisodes: []`
     - `reincarnationCount: state.reincarnationCount + 1`
     - `reincarnationMultiplier: Number((state.reincarnationMultiplier + 0.5).toFixed(2))`
     - `visitedWorlds`: 若尚未包含 `targetWorld.id` 則加入。
3. 提供輔助函式 `getActiveEpisodes(currentWorldId)`：
   - 若 `currentWorldId === 'w01_urban_tycoon'`，回傳原本的 `episodes.json`（EP01～EP07）。
   - 否則回傳 `worlds.json` 中對應世界的 `episodes` 陣列。

## 3. 更新 `src/App.jsx`
- 頂部資產顯示與按鈕門檻改用 `formatWorldCurrency(store.wealth, activeWorld.currency)`，讓修仙世界顯示「靈石」、古代顯示「兩」、賽博顯示「CR」等。
- 點擊原本的「輪迴轉世」按鈕時，改開啟 `<ReincarnationModal />`。
- 確認轉世後，呼叫 `store.reincarnateToWorld(targetWorld.id)`，並自動切回 `STORY` 模式立即開演新劇本！

## 4. 驗證
執行 `npm run build` 確認編譯無誤，並實際測試從 W01 轉世至 W02（修仙）與 W06（賽博），確認資源轉換數值、產業名稱與新劇本皆正常運作。
