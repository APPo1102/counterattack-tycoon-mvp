import React, { useState, useMemo } from 'react';
import { Sparkles, ArrowRight, RotateCcw, X, Globe2, Lock } from 'lucide-react';
import worldsData from '../data/worlds.json';
import { getStartingResource, formatWorldCurrency } from '../utils/reincarnationConverter';

export default function ReincarnationModal({
  currentWorldId = 'w01_urban_tycoon',
  currentWealth = 0,
  reincarnationCount = 0,
  onConfirmReincarnate,
  onClose,
}) {
  const currentWorld = useMemo(
    () => worldsData.find((w) => w.id === currentWorldId) || worldsData[0],
    [currentWorldId]
  );

  const [selectedId, setSelectedId] = useState(() => {
    const nextWorld = worldsData.find((w) => w.available && w.id !== currentWorldId);
    return nextWorld ? nextWorld.id : currentWorldId;
  });

  const targetWorld = useMemo(
    () => worldsData.find((w) => w.id === selectedId) || worldsData[0],
    [selectedId]
  );

  const convertedAmount = useMemo(
    () => getStartingResource(currentWealth, targetWorld, reincarnationCount),
    [currentWealth, targetWorld, reincarnationCount]
  );

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-[#08080c]/98 backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-amber-500/25 px-4 py-3">
        <div>
          <div className="flex items-center gap-1.5 text-sm font-bold text-amber-300">
            <Globe2 className="h-4 w-4" />
            <span>諸天輪迴轉世 · 20 大逆襲劇本</span>
          </div>
          <p className="text-[11px] text-zinc-400">
            選擇下一世世界，當前資源將自動轉換為目標劇本專屬資源（已開放 {worldsData.filter((w) => w.available).length} / {worldsData.length} 個世界）
          </p>
        </div>
        <button onClick={onClose} className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="mx-4 mt-3 rounded-xl border border-amber-400/40 bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-amber-500/15 p-3">
        <div className="text-[10px] font-bold tracking-wider text-amber-400">跨世資源轉換試算（第 {reincarnationCount + 1} 世）</div>
        <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
          <div className="rounded-lg bg-black/50 px-2.5 py-1.5 text-zinc-200">
            <div className="text-[10px] text-zinc-400">當前：{currentWorld.currency.name}</div>
            <div className="font-bold text-white">{formatWorldCurrency(currentWealth, currentWorld.currency)}</div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-amber-400" />
          <div className="rounded-lg border border-amber-400/50 bg-black/70 px-2.5 py-1.5 text-right">
            <div className="text-[10px] text-amber-300">轉世獲得：{targetWorld.currency.name}</div>
            <div className="font-extrabold text-amber-300">{formatWorldCurrency(convertedAmount, targetWorld.currency)}</div>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
        {worldsData.map((w) => {
          const isCurrent = w.id === currentWorldId;
          const isSelected = w.id === selectedId;
          const previewVal = getStartingResource(currentWealth, w, reincarnationCount);

          if (!w.available) {
            return (
              <div key={w.id} className="w-full rounded-xl border border-zinc-800/70 bg-zinc-950/70 p-3 opacity-60">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-bold text-zinc-400">
                    #{String(w.order).padStart(2, '0')} {w.genre}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-zinc-500">
                    <Lock className="h-3 w-3" /> 即將開放
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-zinc-400">{w.name}</div>
                <div className="mt-0.5 text-[11px] text-zinc-500">{w.tagline}</div>
              </div>
            );
          }

          return (
            <button
              key={w.id}
              onClick={() => setSelectedId(w.id)}
              className={`w-full rounded-xl border p-3 text-left transition ${
                isSelected
                  ? 'border-amber-400 bg-amber-500/15 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                  : 'border-zinc-800 bg-zinc-900/70 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                    #{String(w.order).padStart(2, '0')} {w.genre}
                  </span>
                  {isCurrent && (
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                      當前世界
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold text-amber-300">
                  開局 +{formatWorldCurrency(previewVal, w.currency)}
                </span>
              </div>
              <div className="mt-1.5 text-sm font-bold text-white">{w.name}</div>
              <div className="mt-0.5 text-[11px] text-zinc-400">{w.tagline}</div>
            </button>
          );
        })}
      </div>

      <div className="border-t border-amber-500/20 bg-black/80 p-4">
        <button
          onClick={() => onConfirmReincarnate(targetWorld, convertedAmount)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-3 text-sm font-black text-black shadow-[0_0_20px_rgba(245,158,11,0.4)] active:scale-[0.98]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>確認轉世至「{targetWorld.name.split('：')[0]}」並跳轉劇本</span>
          <Sparkles className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
