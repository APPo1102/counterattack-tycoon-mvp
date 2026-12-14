import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';
import {
  getCandidateImageUrls,
  getBackgroundCandidateUrls,
  getPortraitCandidateUrls,
} from '../utils/imageLoader';

export function FallbackImage({ candidates, alt, className, placeholderLabel }) {
  const [idx, setIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setIdx(0);
    setFailed(false);
  }, [candidates.join('|')]);

  if (failed || candidates.length === 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1a140a] via-[#0d0c10] to-[#050507] p-6 text-center">
        <div className="mb-2 rounded-full border border-amber-500/30 bg-amber-500/10 p-3">
          <ImageIcon className="h-6 w-6 text-amber-400" />
        </div>
        <p className="font-mono text-[11px] text-amber-200/80 break-all">{placeholderLabel}</p>
      </div>
    );
  }

  return (
    <img
      key={`${candidates[idx]}-${idx}`}
      src={candidates[idx]}
      alt={alt}
      onError={() => {
        if (idx + 1 < candidates.length) setIdx(idx + 1);
        else setFailed(true);
      }}
      className={className}
    />
  );
}

/**
 * 雙軌場景渲染器：
 * - 若節點有 `renderMode === 'layered'`（或有 `bgId` 且無 `shotId`），渲染「共用背景＋去背立繪＋表情震動」。
 * - 否則渲染「全螢幕 9:16 名場面 CG」（向下相容 EP01~EP03 與未來所有 Tier 3 核彈打臉）。
 */
export default function SceneRenderer({ node, route, artStyle, cinemaMode }) {
  const isLayered = node?.renderMode === 'layered' || (Boolean(node?.bgId) && !node?.shotId);

  const cgCandidates = useMemo(
    () => getCandidateImageUrls(node?.shotId, route, artStyle),
    [node?.shotId, route, artStyle]
  );
  const bgCandidates = useMemo(
    () => getBackgroundCandidateUrls(node?.bgId),
    [node?.bgId]
  );
  const portraitCandidates = useMemo(
    () => getPortraitCandidateUrls(node?.characterId, node?.emotion || 'calm', route, artStyle),
    [node?.characterId, node?.emotion, route, artStyle]
  );

  // 全螢幕 9:16 CG 模式
  if (!isLayered) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-black">
        <FallbackImage
          candidates={cgCandidates}
          alt={node?.shotId || 'scene'}
          className={`h-full w-full object-cover ${cinemaMode ? 'animate-ken-burns' : ''}`}
          placeholderLabel={`public/images/${route}/${artStyle}/${node?.shotId}.jpg`}
        />
      </div>
    );
  }

  // 分層渲染模式（背景 + 去背角色立繪）
  const isShocked = node?.emotion === 'shocked' || node?.emotion === 'defeated';

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* 底層：共用場景背景 */}
      <div className="absolute inset-0">
        <FallbackImage
          candidates={bgCandidates}
          alt={node?.bgId || 'bg'}
          className={`h-full w-full object-cover brightness-90 ${cinemaMode ? 'animate-ken-burns' : ''}`}
          placeholderLabel={`public/images/backgrounds/${node?.bgId}.webp`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
      </div>

      {/* 中層：去背角色立繪（支援震動與淡入切換） */}
      {node?.characterId && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${node.characterId}_${node.emotion}`}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={
              isShocked
                ? { opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0], scale: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: isShocked ? 0.42 : 0.28 }}
            className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[82%] items-end justify-center"
          >
            <FallbackImage
              candidates={portraitCandidates}
              alt={`${node.characterId}_${node.emotion}`}
              className="max-h-full max-w-[95%] object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
              placeholderLabel={`public/images/portraits/.../${node.characterId}_${node.emotion}.png`}
            />
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
