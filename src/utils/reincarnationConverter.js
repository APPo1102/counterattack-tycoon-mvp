/**
 * 跨世界輪迴資源轉換器
 * 將當前世界的財力（wealth）依平滑對數曲線＋目標世界匯率，轉換為新世界的「帶資進組初始資源」。
 */
export function calculateConvertedResource(currentWealth, targetWorld, reincarnationCount = 0) {
  const safeWealth = Math.max(0, Number(currentWealth) || 0);
  const rate = targetWorld?.currency?.conversionRate ?? 0.1;

  const scaledBase =
    safeWealth <= 100000
      ? safeWealth
      : 100000 + Math.pow(safeWealth - 100000, 0.72) * 15;

  const loopBonus = 1 + reincarnationCount * 0.15;
  const converted = Math.floor(scaledBase * rate * loopBonus);

  return Math.max(500, converted);
}

export function formatWorldCurrency(amount, currency) {
  const val = Math.floor(Number(amount) || 0);
  const unit = currency?.unit || '$';
  let numStr = val.toLocaleString('zh-TW');
  if (val >= 1e8) numStr = `${(val / 1e8).toFixed(2)}億`;
  else if (val >= 1e4) numStr = `${(val / 1e4).toFixed(1)}萬`;

  return unit === '$' || unit === 'USD' || unit === 'CR'
    ? `${unit} ${numStr}`
    : `${numStr} ${unit}`;
}

export const HOME_WORLD_ID = 'w01_urban_tycoon';

/**
 * Starting resource after reincarnating into targetWorld.
 * The home world keeps the original rule (150 + 8% of current wealth);
 * every other world uses the cross-world conversion curve.
 */
export function getStartingResource(currentWealth, targetWorld, reincarnationCount = 0) {
  if (!targetWorld || targetWorld.id === HOME_WORLD_ID) {
    return Math.floor(150 + Math.max(0, Number(currentWealth) || 0) * 0.08);
  }
  return calculateConvertedResource(currentWealth, targetWorld, reincarnationCount);
}

// Tier thresholds stay non-consuming; in other worlds they scale with the starting resource
// so a large carry-over cannot clear Tier 2/3 the moment the player arrives.
export function getEffectiveReqWealth(option, worldStartResource = 0) {
  const base = option.reqWealth || 0;
  if (!base || !option.reqWealthStartMult) return base;
  return Math.max(base, Math.ceil(worldStartResource * option.reqWealthStartMult));
}
