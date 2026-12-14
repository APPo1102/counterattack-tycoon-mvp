/**
 * AdService — 統一廣告與月卡特權介面
 *
 * 預設使用 'mock' 模式（5 秒模擬倒數，方便 GitHub Pages 測試）。
 * 正式上線時，只要將 PROVIDER 切換為 'h5_ads' (Google H5 Games Ads) 或 'capacitor_admob'，
 * UI 元件完全不需要改動。
 */

const AD_PROVIDER = import.meta.env.VITE_AD_PROVIDER || 'mock';

export const AD_PLACEMENTS = {
  TEMP_BLACK_CARD: 'temp_black_card',     // 借百億黑卡（解鎖單集 Tier 3）
  DOUBLE_OFFLINE: 'double_offline',       // 離線收益雙倍領取
  INCOME_BOOST_2X: 'income_boost_2x',     // 全產業 2 倍速掛機 10 分鐘
  DAILY_EVENT_REFRESH: 'daily_refresh',   // 立即刷新日常隨機打臉事件
};

/**
 * 檢查是否可免廣告直接領獎（月卡特權）
 */
export function canBypassAd(isMonthlyPassActive) {
  return Boolean(isMonthlyPassActive);
}

/**
 * 觸發激勵廣告
 * @param {object} options
 * @param {string} options.placement - 廣告版位代碼
 * @param {boolean} options.isMonthlyPassActive - 玩家是否擁有月卡
 * @param {function} options.onMockStart - Mock 模式下通知 UI 開啟倒數視窗 (resolveFn) => void
 * @param {function} options.onTrack - 數據埋點回呼 (eventName, payload) => void
 * @returns {Promise<{ granted: boolean, bypassed: boolean, provider: string }>}
 */
export async function showRewardedAd({
  placement,
  isMonthlyPassActive = false,
  onMockStart,
  onTrack,
}) {
  onTrack?.('ad_request', { placement, provider: AD_PROVIDER, isMonthlyPassActive });

  // 月卡特權：免廣告直接發獎
  if (canBypassAd(isMonthlyPassActive)) {
    onTrack?.('ad_bypassed_by_vip', { placement });
    return { granted: true, bypassed: true, provider: 'monthly_pass' };
  }

  // 1. Google H5 Games Ads (Ad Placement API)
  if (AD_PROVIDER === 'h5_ads' && typeof window !== 'undefined' && typeof window.adBreak === 'function') {
    return new Promise((resolve) => {
      window.adBreak({
        type: 'reward',
        name: placement,
        beforeReward: (showAdFn) => showAdFn(),
        adDismissed: () => {
          onTrack?.('ad_dismissed', { placement, provider: 'h5_ads' });
          resolve({ granted: false, bypassed: false, provider: 'h5_ads' });
        },
        adViewed: () => {
          onTrack?.('ad_completed', { placement, provider: 'h5_ads' });
          resolve({ granted: true, bypassed: false, provider: 'h5_ads' });
        },
        adBreakDone: (info) => {
          if (info?.breakStatus !== 'viewed' && info?.breakStatus !== 'dismissed') {
            onTrack?.('ad_fallback_error', { placement, status: info?.breakStatus });
            resolve({ granted: false, bypassed: false, provider: 'h5_ads' });
          }
        },
      });
    });
  }

  // 2. Mock 模式（MVP / 網頁測試用 5 秒假門）
  return new Promise((resolve) => {
    if (typeof onMockStart === 'function') {
      onMockStart((completed) => {
        onTrack?.(completed ? 'ad_completed' : 'ad_dismissed', { placement, provider: 'mock' });
        resolve({ granted: Boolean(completed), bypassed: false, provider: 'mock' });
      });
    } else {
      resolve({ granted: true, bypassed: false, provider: 'mock_instant' });
    }
  });
}
