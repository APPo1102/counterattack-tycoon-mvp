import React, { useState } from 'react';
import { Zap, X, Sparkles } from 'lucide-react';
import { getBackgroundCandidateUrls, getPortraitCandidateUrls } from '../utils/imageLoader';
import { FallbackImage } from './SceneRenderer';

export default function DailyEventModal({
  event,
  incomePerSec = 10,
  artStyle = '3d_anime',
  onComplete,
  onClose,
}) {
  const [selectedChoice, setSelectedChoice] = useState(null);

  if (!event) return null;

  const bgUrls = getBackgroundCandidateUrls(event.bgId);
  const emotion = selectedChoice ? selectedChoice.emotion : 'smug';
  const portraitUrls = getPortraitCandidateUrls(event.villainId, emotion, 'male', artStyle);

  const handleSelect = (choice) => {
    setSelectedChoice(choice);
  };

  const handleClaim = () => {
    if (!selectedChoice) return;
    if (selectedChoice.rewardType === 'boost') {
      onComplete({
        type: 'boost',
        boostSec: selectedChoice.boostSec || 180,
        boostMult: selectedChoice.boostMult || 2,
      });
    } else {
      onComplete({
        type: 'cash',
        amount: Math.max(500, incomePerSec * (selectedChoice.cashSec || 120)),
      });
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-sm">
      <div className="relative flex-1 overflow-hidden">
        <FallbackImage
          candidates={bgUrls}
          alt={event.title}
          placeholderLabel={event.bgId}
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />

        <div className="relative z-10 flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-black/70 px-3 py-1 text-xs font-bold text-amber-300">
            <Zap className="h-3.5 w-3.5 fill-amber-400" />
            <span>突發日常打臉 · {event.title}</span>
          </div>
          <button onClick={onClose} className="rounded-full bg-black/60 p-1.5 text-zinc-300">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-44 flex justify-center">
          <FallbackImage
            candidates={portraitUrls}
            alt={event.villainName}
            placeholderLabel={`${event.villainId}_${emotion}`}
            className={`h-[44vh] w-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)] transition-transform duration-300 ${
              selectedChoice ? 'scale-95 translate-y-2' : 'scale-100'
            }`}
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 space-y-3 bg-gradient-to-t from-black via-black/95 to-transparent px-4 pb-6 pt-8">
          <div className="rounded-xl border border-amber-500/35 bg-zinc-950/90 p-3.5">
            <div className="text-xs font-bold text-amber-400">{event.villainName}</div>
            <p className="mt-1 text-sm leading-relaxed text-amber-50">
              {selectedChoice ? selectedChoice.reaction : event.opening}
            </p>
          </div>

          {!selectedChoice ? (
            <div className="space-y-2">
              {event.choices.map((c, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(c)}
                  className="w-full rounded-xl border border-amber-400/50 bg-amber-500/15 p-3 text-left text-xs leading-relaxed text-amber-100 active:scale-[0.98]"
                >
                  <div>{c.label}</div>
                  <div className="mt-1 text-[10px] font-bold text-emerald-400">
                    {c.rewardType === 'boost'
                      ? `獎勵：全產業 ${c.boostMult || 2}x 收益加速 ${Math.round((c.boostSec || 180) / 60)} 分鐘`
                      : `獎勵：立刻獲得 ${c.cashSec || 120} 秒財力現金`}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <button
              onClick={handleClaim}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-3 text-sm font-bold text-black active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              <span>爽快收尾 · 領取獎勵</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
