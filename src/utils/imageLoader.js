/**
 * 雙軌靜態圖片解析器（V2）
 * 1. 全螢幕 CG / 舊版分鏡：getCandidateImageUrls(shotId, route, artStyle)
 * 2. 分層背景圖：getBackgroundUrl(bgId)
 * 3. 分層去背立繪：getPortraitUrl(characterId, emotion, route, artStyle)
 */

function getBasePrefix() {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

export function getCandidateImageUrls(shotId, route = 'male', artStyle = '3d_anime') {
  if (!shotId) return [];
  const prefix = getBasePrefix();
  return [
    `${prefix}images/${route}/${artStyle}/${shotId}.webp`,
    `${prefix}images/${route}/${artStyle}/${shotId}.png`,
    `${prefix}images/${route}/${artStyle}/${shotId}.jpg`,
    `${prefix}images/shared/${shotId}.webp`,
    `${prefix}images/shared/${shotId}.png`,
    `${prefix}images/shared/${shotId}.jpg`,
  ];
}

export function getBackgroundCandidateUrls(bgId) {
  if (!bgId) return [];
  const prefix = getBasePrefix();
  return [
    `${prefix}images/backgrounds/${bgId}.webp`,
    `${prefix}images/backgrounds/${bgId}.jpg`,
    `${prefix}images/backgrounds/${bgId}.png`,
  ];
}

export function getPortraitCandidateUrls(characterId, emotion = 'calm', route = 'male', artStyle = '3d_anime') {
  if (!characterId) return [];
  const prefix = getBasePrefix();
  const isRouteSpecific = characterId === 'protagonist' || characterId === 'partner';
  if (isRouteSpecific) {
    return [
      `${prefix}images/portraits/${route}/${artStyle}/${characterId}_${emotion}.png`,
      `${prefix}images/portraits/${route}/${artStyle}/${characterId}_${emotion}.webp`,
      `${prefix}images/portraits/${route}/${artStyle}/${characterId}_calm.png`,
    ];
  }
  return [
    `${prefix}images/portraits/shared/${artStyle}/${characterId}_${emotion}.png`,
    `${prefix}images/portraits/shared/${artStyle}/${characterId}_${emotion}.webp`,
    `${prefix}images/portraits/shared/${artStyle}/${characterId}_smug.png`,
  ];
}

export function preloadShotImage(shotId, route, artStyle) {
  const candidates = getCandidateImageUrls(shotId, route, artStyle);
  if (candidates.length > 0) {
    const img = new Image();
    img.src = candidates[0];
  }
}
