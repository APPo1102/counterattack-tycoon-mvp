# CLAUDE_V2_UPGRADE.md — 雙軌渲染與批量劇本產線整合指南

請 Claude 依以下步驟將本升級包整合進 `counterattack-tycoon-mvp-claude`：

1. **替換與新增檔案**
   - 覆蓋 `src/utils/imageLoader.js`
   - 新增 `src/components/SceneRenderer.jsx`
   - 新增 `src/data/assets-manifest.json`
   - 新增 `scripts/tropes_template.csv`、`scripts/generate_episodes.py`、`scripts/validate_episodes.py`

2. **更新 `src/App.jsx`**
   - 匯入 `SceneRenderer`：`import SceneRenderer from './components/SceneRenderer';`
   - 將劇情舞台中的 `<LocalShotImage ... />` 替換為：
     ```jsx
     <SceneRenderer
       node={currentNode}
       route={store.route}
       artStyle={store.artStyle}
       cinemaMode={store.storyDisplayMode === 'cinema'}
     />
     ```
   - 如此即可**完全向下相容**現有 EP01～EP03（全圖 CG），同時讓 EP04 之後的新集數自動啟用「共用背景＋去背立繪分層渲染」，僅在 Tier 3 核彈打臉時載入全螢幕 CG。

3. **產線測試指令**
   ```bash
   python scripts/validate_episodes.py src/data/ep04_sample.json src/data/assets-manifest.json
   ```
