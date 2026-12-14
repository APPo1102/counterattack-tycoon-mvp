import React, { useState } from 'react';
import { X, Lock, Crown, Sparkles } from 'lucide-react';
import { getCandidateImageUrls } from '../utils/imageLoader';
import { FallbackImage } from './SceneRenderer';

export default function GalleryModal({
  episodes = [],
  unlockedCGs = [],
  route = 'male',
  artStyle = '3d_anime',
  onClose,
}) {
  const [previewItem, setPreviewItem] = useState(null);

  const cgItems = episodes.map((ep) => {
    const cgId = ep.cgAssetId || `${ep.id}_slap_nuke`;
    const unlocked = unlockedCGs.includes(cgId);
    const urls = getCandidateImageUrls(cgId, route, artStyle);
    return {
      epId: ep.id,
      episodeNumber: ep.episodeNumber,
      title: ep.title,
      subtitle: ep.subtitle,
      cgId,
      unlocked,
      urls,
    };
  });

  const unlockedCount = cgItems.filter((i) => i.unlocked).length;

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-[#09090d]/98 backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-amber-500/20 px-4 py-3">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold text-amber-300">
            <Crown className="h-4 w-4" />
            <span>名場面核彈 CG 圖鑑</span>
          </div>
          <p className="text-[11px] text-zinc-400">
            已收藏 {unlockedCount} / {cgItems.length} 張（達成各集 Tier 3 核彈打臉即可解鎖）
          </p>
        </div>
        <button onClick={onClose} className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3 p-4">
          {cgItems.map((item) => (
            <button
              key={item.cgId}
              disabled={!item.unlocked}
              onClick={() => setPreviewItem(item)}
              className={`group relative aspect-[9/16] overflow-hidden rounded-xl border text-left transition ${
                item.unlocked
                  ? 'border-amber-400/50 bg-zinc-900 active:scale-[0.98]'
                  : 'border-zinc-800 bg-zinc-950/90 cursor-not-allowed'
              }`}
            >
              {item.unlocked ? (
                <>
                  <FallbackImage
                    candidates={item.urls}
                    alt={item.title}
                    placeholderLabel={item.cgId}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-2.5">
                    <div className="text-[10px] font-bold text-amber-400">EP{String(item.episodeNumber).padStart(2, '0')}</div>
                    <div className="line-clamp-1 text-xs font-bold text-white">{item.title}</div>
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-3 text-center">
                  <div className="mb-2 rounded-full border border-zinc-700 bg-zinc-900 p-3">
                    <Lock className="h-5 w-5 text-zinc-500" />
                  </div>
                  <div className="text-[11px] font-bold text-zinc-400">EP{String(item.episodeNumber).padStart(2, '0')} 名場面</div>
                  <div className="mt-1 text-[10px] text-zinc-500">達成 Tier 3 核彈打臉解鎖</div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {previewItem && (
        <div
          onClick={() => setPreviewItem(null)}
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4"
        >
          <FallbackImage
            candidates={previewItem.urls}
            alt={previewItem.title}
            placeholderLabel={previewItem.cgId}
            className="max-h-[82vh] w-auto rounded-xl border border-amber-400/40 object-contain shadow-2xl"
          />
          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{previewItem.subtitle} · {previewItem.title}</span>
          </div>
          <p className="mt-1 text-[10px] text-zinc-500">點擊任意處關閉預覽</p>
        </div>
      )}
    </div>
  );
}
