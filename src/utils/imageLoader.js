export function getCandidateImageUrls(shotId, route = 'male', artStyle = '3d_anime') {
  if (!shotId) return [];
  const base = import.meta.env.BASE_URL || '/';
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return [
    `${prefix}images/${route}/${artStyle}/${shotId}.webp`,
    `${prefix}images/${route}/${artStyle}/${shotId}.png`,
    `${prefix}images/${route}/${artStyle}/${shotId}.jpg`,
    `${prefix}images/shared/${shotId}.webp`,
    `${prefix}images/shared/${shotId}.png`,
    `${prefix}images/shared/${shotId}.jpg`,
  ];
}

export function preloadShotImage(shotId, route, artStyle) {
  const candidates = getCandidateImageUrls(shotId, route, artStyle);
  if (candidates.length === 0) return;
  const img = new Image();
  img.src = candidates[0];
}
