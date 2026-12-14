import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Play,
  Film,
  MessageSquare,
  BarChart3,
  RotateCcw,
  Crown,
  Heart,
  CreditCard,
  ArrowLeft,
  TrendingUp,
  CheckCircle2,
  X,
  Images,
  Zap,
} from 'lucide-react';
import dailyEvents from './data/dailyEvents.json';
import {
  useGameStore,
  ROUTE_PROFILES,
  getUpgradeCost,
  calcIncomePerSec,
  calcLiveIncomePerSec,
  getCgId,
  getWorld,
  getActiveEpisodes,
} from './store/useGameStore';
import { HOME_WORLD_ID, formatWorldCurrency, getEffectiveReqWealth } from './utils/reincarnationConverter';
import { preloadShotImage } from './utils/imageLoader';
import { showRewardedAd, AD_PLACEMENTS } from './services/adService';
import SceneRenderer from './components/SceneRenderer';
import GalleryModal from './components/GalleryModal';
import DailyEventModal from './components/DailyEventModal';
import VipPassModal from './components/VipPassModal';
import ReincarnationModal from './components/ReincarnationModal';

const MOCK_AD_SECONDS = 5;

const AD_COPY = {
  [AD_PLACEMENTS.TEMP_BLACK_CARD]: { title: '正在調用星河百億黑卡', desc: '倒數結束立即免費解鎖本集核彈級打臉！' },
  [AD_PLACEMENTS.DOUBLE_OFFLINE]: { title: '離線收益雙倍領取', desc: '倒數結束，本次離線收益 ×2 入帳！' },
  [AD_PLACEMENTS.DAILY_EVENT_REFRESH]: { title: '立即刷新突發事件', desc: '倒數結束，馬上觸發下一則日常打臉！' },
};

function formatCountdown(ms) {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function formatMoney(num) {
  if (num >= 1e8) return `${(num / 1e8).toFixed(2)} 億`;
  if (num >= 1e4) return `${(num / 1e4).toFixed(2)} 萬`;
  return Math.floor(num).toLocaleString();
}

function interpolateText(text, route) {
  const p = ROUTE_PROFILES[route] || ROUTE_PROFILES.male;
  return (text || '')
    .replaceAll('{protagonist}', p.protagonist)
    .replaceAll('{partner}', p.partner)
    .replaceAll('{pronoun}', p.pronoun);
}

export default function App() {
  const store = useGameStore();
  const profile = ROUTE_PROFILES[store.route];
  const world = getWorld(store.currentWorldId);
  const isHomeWorld = world.id === HOME_WORLD_ID;
  const activeEpisodes = getActiveEpisodes(world.id);
  // Only the home world has Tier 3 CGs, so the gallery lists its episodes.
  const galleryEpisodes = getActiveEpisodes(HOME_WORLD_ID);
  const currentEpisode = activeEpisodes[store.currentEpisodeIndex] || activeEpisodes[0];
  const money = (n) => (isHomeWorld ? `$${formatMoney(n)}` : formatWorldCurrency(n, world.currency));
  const now = Date.now();
  const incomePerSec = calcLiveIncomePerSec(store, now);
  const baseIncomePerSec = calcIncomePerSec(
    store.businesses,
    store.storyMultiplier,
    store.bondLevel,
    store.reincarnationBonus,
    store.isMonthlyPassActive
  );
  const boostActive = now < store.boostUntil;
  const dailyCooldownMs = Math.max(0, store.dailyEventCooldownUntil - now);

  const [showAnalytics, setShowAnalytics] = useState(false);
  const [mockAd, setMockAd] = useState(null); // { placement, resolve }
  const [adCountdown, setAdCountdown] = useState(MOCK_AD_SECONDS);
  const [selectedIntroRoute, setSelectedIntroRoute] = useState(store.route);
  const [showGallery, setShowGallery] = useState(false);
  const [showVipPass, setShowVipPass] = useState(false);
  const [activeDailyEvent, setActiveDailyEvent] = useState(null);
  const [showReincarnation, setShowReincarnation] = useState(false);

  useEffect(() => {
    store.checkOfflineEarnings();
    const timer = setInterval(() => useGameStore.getState().tick(), 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock rewarded-ad countdown; AdService resolves once it reaches zero or the player gives up.
  useEffect(() => {
    if (!mockAd) return;
    if (adCountdown <= 0) {
      mockAd.resolve(true);
      setMockAd(null);
      return;
    }
    const t = setTimeout(() => setAdCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [mockAd, adCountdown]);

  const runRewardedAd = (placement) =>
    showRewardedAd({
      placement,
      isMonthlyPassActive: store.isMonthlyPassActive,
      onTrack: store.trackEvent,
      onMockStart: (resolve) => {
        setAdCountdown(MOCK_AD_SECONDS);
        setMockAd({ placement, resolve });
      },
    });

  const unlockTier3WithBlackCard = async (opt) => {
    const episode = currentEpisode;
    store.trackEvent('ad_started_temp_card', { episodeId: episode.id });
    const { granted } = await runRewardedAd(AD_PLACEMENTS.TEMP_BLACK_CARD);
    if (!granted) return;
    store.activateTempCard(episode.id);
    if (!episode.worldId) store.unlockCG(getCgId(episode));
    store.setCurrentNodeId(opt.next);
  };

  const claimOfflineDouble = async () => {
    const { granted } = await runRewardedAd(AD_PLACEMENTS.DOUBLE_OFFLINE);
    if (granted) store.claimOfflineEarnings(2);
  };

  const openDailyEvent = async () => {
    if (dailyEvents.length === 0) return;
    if (dailyCooldownMs > 0) {
      const { granted } = await runRewardedAd(AD_PLACEMENTS.DAILY_EVENT_REFRESH);
      if (!granted) return;
    }
    const event = dailyEvents[Math.floor(Math.random() * dailyEvents.length)];
    store.trackEvent('daily_event_opened', { eventId: event.id });
    setActiveDailyEvent(event);
  };

  const currentNode = useMemo(() => {
    if (!store.currentNodeId) return null;
    return currentEpisode.nodes.find((n) => n.id === store.currentNodeId) || null;
  }, [currentEpisode, store.currentNodeId]);

  // Choice nodes carry no artwork; keep showing the nearest earlier scene behind the overlay.
  const visualNode = useMemo(() => {
    if (!currentNode) return null;
    if (currentNode.shotId || currentNode.bgId) return currentNode;
    const idx = currentEpisode.nodes.findIndex((n) => n.id === currentNode.id);
    for (let i = idx - 1; i >= 0; i--) {
      const n = currentEpisode.nodes[i];
      if (n.shotId || n.bgId) return n;
    }
    return currentNode;
  }, [currentEpisode, currentNode]);

  useEffect(() => {
    if (store.viewMode !== 'STORY' || !currentNode) return;
    if (currentNode.next) {
      const nextObj = currentEpisode.nodes.find((n) => n.id === currentNode.next);
      if (nextObj?.shotId) preloadShotImage(nextObj.shotId, store.route, store.artStyle);
    }
  }, [store.viewMode, currentNode, currentEpisode, store.route, store.artStyle]);

  useEffect(() => {
    if (
      store.viewMode !== 'STORY' ||
      store.storyDisplayMode !== 'cinema' ||
      !currentNode ||
      currentNode.type === 'bond_choice' ||
      currentNode.type === 'slap_choice' ||
      store.lastEpisodeResult
    )
      return;
    const duration = Math.max(2600, Math.min(5200, (currentNode.text?.length || 20) * 95));
    const timer = setTimeout(() => advanceNode(), duration);
    return () => clearTimeout(timer);
  }, [store.viewMode, store.storyDisplayMode, currentNode, store.lastEpisodeResult]);

  const advanceNode = () => {
    if (!currentNode || currentNode.type === 'bond_choice' || currentNode.type === 'slap_choice') return;
    if (currentNode.next) store.setCurrentNodeId(currentNode.next);
    else store.finishEpisode(currentEpisode, '完美逆襲');
  };

  const allCompleted = store.completedEpisodes.length >= activeEpisodes.length;

  if (!store.hasSeenIntro) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#050507]">
        <div className="relative flex h-full w-full max-w-[430px] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#1a1408] via-[#0A0A0D] to-black px-6 sm:aspect-[9/16] sm:h-auto sm:max-h-full">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-500/20 blur-3xl" />
          <Crown className="z-10 h-12 w-12 text-amber-400" />
          <div className="z-10 mt-3 text-[11px] font-bold tracking-[0.35em] text-amber-400/80">REINCARNATION SYSTEM</div>
          <h1 className="z-10 mt-2 text-center text-2xl font-black text-amber-100">逆襲財團：輪迴累積系統</h1>
          <p className="z-10 mt-4 rounded-xl border border-amber-500/30 bg-black/50 p-4 text-center text-xs leading-relaxed text-amber-50/90">
            「恭喜宿主覺醒輪迴累積系統。每次都會轉世到新的世界，累積資源越多，下次轉世會獲得更多起始資源。」
          </p>
          <div className="z-10 mt-6 grid w-full grid-cols-2 gap-3">
            <button
              onClick={() => setSelectedIntroRoute('male')}
              className={`rounded-xl border p-3 text-left transition ${selectedIntroRoute === 'male' ? 'border-amber-400 bg-amber-500/20 text-amber-100' : 'border-zinc-800 bg-zinc-900/70 text-zinc-400'}`}
            >
              <div className="text-sm font-bold">男主線</div>
              <div className="mt-1 text-[11px]">林辰 × 沈清歡</div>
            </button>
            <button
              onClick={() => setSelectedIntroRoute('female')}
              className={`rounded-xl border p-3 text-left transition ${selectedIntroRoute === 'female' ? 'border-amber-400 bg-amber-500/20 text-amber-100' : 'border-zinc-800 bg-zinc-900/70 text-zinc-400'}`}
            >
              <div className="text-sm font-bold">女主線</div>
              <div className="mt-1 text-[11px]">林汐 × 顧沉舟</div>
            </button>
          </div>
          <button
            onClick={() => store.completeIntro(selectedIntroRoute)}
            className="z-10 mt-6 w-full rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-3.5 text-sm font-bold tracking-widest text-black shadow-[0_0_25px_rgba(212,164,60,0.45)] active:scale-[0.98]"
          >
            覺醒系統 · 進入第 1 世
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#050507]">
      <div className="relative flex h-full w-full max-w-[430px] flex-col overflow-hidden bg-obsidian text-white sm:aspect-[9/16] sm:h-auto sm:max-h-full">
        <header className="z-40 flex items-center justify-between border-b border-amber-500/20 bg-black/80 px-4 py-2.5 backdrop-blur">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-amber-400" />
            <div className="leading-tight">
              <div className="text-[11px] text-amber-300/80">第 {store.reincarnationCount} 世 · {isHomeWorld ? '總財力' : world.currency.name}</div>
              <div className="flex items-baseline gap-2">
                <span className="text-base font-extrabold text-amber-200">{money(store.wealth)}</span>
                <span className="text-[11px] font-medium text-emerald-400">+{money(incomePerSec)}/秒</span>
                {boostActive && (
                  <span className="rounded bg-emerald-500/15 px-1 text-[10px] font-bold text-emerald-300">
                    ×{store.boostMult} {formatCountdown(store.boostUntil - now)}
                  </span>
                )}
                {store.isMonthlyPassActive && <Crown className="h-3 w-3 text-amber-300" />}
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowAnalytics(true)}
            className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-amber-300 hover:bg-amber-500/20"
          >
            <BarChart3 className="h-4 w-4" />
          </button>
        </header>

        <main className="relative flex-1 overflow-hidden">
          {store.viewMode === 'IDLE' ? (
            <div className="flex h-full flex-col space-y-4 overflow-y-auto px-4 py-4">
              <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#19140b] to-[#0d0d12] p-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 fill-rose-400/30 text-rose-400" />
                    <span className="text-xs font-semibold text-amber-200">
                      搭檔：{profile.partner}（{profile.partnerTitle}）
                    </span>
                  </div>
                  <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[11px] text-rose-300">
                    羈絆 {store.bondLevel} (+{(store.bondLevel * 0.5).toFixed(1)}%)
                  </span>
                </div>
                <div className="mt-3 rounded-xl border border-white/5 bg-black/50 p-3">
                  {!isHomeWorld && (
                    <div className="mb-1 text-[10px] font-bold tracking-wider text-emerald-300">{world.name}</div>
                  )}
                  <div className="text-[11px] text-amber-400/90">{currentEpisode.subtitle}</div>
                  <div className="mt-0.5 text-base font-bold text-white">{currentEpisode.title}</div>
                  <p className="mt-1 text-xs text-zinc-400">{interpolateText(currentEpisode.nextHint, store.route)}</p>
                </div>
                <button
                  onClick={() => store.enterStory(currentEpisode.id, currentEpisode.nodes[0].id)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-3 text-sm font-bold text-black active:scale-[0.98]"
                >
                  <Play className="h-4 w-4 fill-black" />
                  {store.currentNodeId ? '財力已備齊 · 回去繼續打臉！' : `進入 ${currentEpisode.subtitle}`}
                </button>
                {allCompleted && (
                  <button
                    onClick={() => setShowReincarnation(true)}
                    className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/15 py-2.5 text-xs font-bold text-amber-200"
                  >
                    <Sparkles className="h-4 w-4" />
                    啟動輪迴轉世（帶著更高起始資源與倍率重開）
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setShowGallery(true)}
                  className="relative flex flex-col items-center gap-1 rounded-xl border border-amber-500/30 bg-[#121217] py-2.5 text-[11px] font-bold text-amber-200"
                >
                  <Images className="h-4 w-4 text-amber-400" />
                  名場面圖鑑
                  <span className="absolute right-1.5 top-1.5 rounded-full bg-amber-500/20 px-1.5 text-[9px] text-amber-300">
                    {store.unlockedCGs.length}/{galleryEpisodes.length}
                  </span>
                </button>
                <button
                  onClick={openDailyEvent}
                  className={`flex flex-col items-center gap-1 rounded-xl border py-2.5 text-[11px] font-bold ${dailyCooldownMs > 0 ? 'border-zinc-700 bg-zinc-900/80 text-zinc-400' : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'}`}
                >
                  <Zap className={`h-4 w-4 ${dailyCooldownMs > 0 ? 'text-zinc-500' : 'fill-emerald-400 text-emerald-400'}`} />
                  {dailyCooldownMs > 0 ? `${formatCountdown(dailyCooldownMs)} · 刷新` : '日常打臉'}
                </button>
                <button
                  onClick={() => setShowVipPass(true)}
                  className={`flex flex-col items-center gap-1 rounded-xl border py-2.5 text-[11px] font-bold ${store.isMonthlyPassActive ? 'border-amber-400/70 bg-amber-500/20 text-amber-100' : 'border-amber-500/30 bg-[#121217] text-amber-200'}`}
                >
                  <Crown className="h-4 w-4 text-amber-400" />
                  {store.isMonthlyPassActive ? '月卡生效中' : '星河黑卡'}
                </button>
              </div>

              <div>
                <h2 className="mb-2 flex items-center gap-1.5 px-1 text-xs font-bold tracking-wider text-amber-300">
                  <TrendingUp className="h-3.5 w-3.5" />
                  財團產業佈局（總倍率 ×{(store.storyMultiplier * store.reincarnationBonus).toFixed(2)}）
                </h2>
                <div className="space-y-2.5 pb-6">
                  {store.businesses.map((biz) => {
                    const cost = getUpgradeCost(biz);
                    const canAfford = store.wealth >= cost;
                    return (
                      <div key={biz.id} className="flex items-center justify-between rounded-xl border border-amber-500/20 bg-[#121217] p-3.5">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-amber-100">{biz.name}</span>
                            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-300">Lv.{biz.level}</span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-zinc-400">{biz.desc}</p>
                          <p className="mt-1 text-[11px] text-emerald-400">每級 +${biz.baseIncome}/秒</p>
                        </div>
                        <button
                          disabled={!canAfford}
                          onClick={() => store.upgradeBusiness(biz.id)}
                          className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${canAfford ? 'bg-amber-400 text-black active:scale-95' : 'cursor-not-allowed bg-zinc-800 text-zinc-500'}`}
                        >
                          <div>升級</div>
                          <div className="text-[10px] font-normal">{money(cost)}</div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div
              className="relative h-full w-full select-none bg-black"
              onClick={() => {
                if (store.storyDisplayMode === 'dialogue') advanceNode();
              }}
            >
              <SceneRenderer
                node={visualNode}
                route={store.route}
                artStyle={store.artStyle}
                cinemaMode={store.storyDisplayMode === 'cinema'}
              />
              {store.storyDisplayMode === 'cinema' && (
                <>
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black via-black/80 to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/90 to-transparent" />
                </>
              )}
              <div className="absolute inset-x-0 top-3 z-20 flex items-center justify-between px-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    store.retreatToIdle(currentEpisode.id);
                  }}
                  className="flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-3 py-1.5 text-xs text-amber-100 backdrop-blur"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> 返回賺錢
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    store.setStoryDisplayMode(store.storyDisplayMode === 'cinema' ? 'dialogue' : 'cinema');
                  }}
                  className="flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-black/65 px-3 py-1.5 text-xs text-amber-300 backdrop-blur"
                >
                  {store.storyDisplayMode === 'cinema' ? (
                    <>
                      <Film className="h-3.5 w-3.5" /> 電影模式
                    </>
                  ) : (
                    <>
                      <MessageSquare className="h-3.5 w-3.5" /> 對話模式
                    </>
                  )}
                </button>
              </div>

              {currentNode && !currentNode.type && (
                <div className="absolute inset-x-0 bottom-6 z-20 px-4">
                  {store.storyDisplayMode === 'cinema' ? (
                    <div className="text-center">
                      <span className="inline-block rounded border border-amber-400/50 bg-red-950/80 px-2.5 py-0.5 text-xs font-bold tracking-widest text-amber-200">
                        {interpolateText(currentNode.speaker, store.route)}
                      </span>
                      <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                        {interpolateText(currentNode.text, store.route)}
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-amber-500/35 bg-black/85 p-4 backdrop-blur-md">
                      <div className="text-xs font-bold text-amber-400">{interpolateText(currentNode.speaker, store.route)}</div>
                      <p className="mt-1.5 text-sm leading-relaxed text-amber-50">{interpolateText(currentNode.text, store.route)}</p>
                      <div className="mt-2 text-right text-[10px] text-amber-400/70">點擊畫面繼續 ▶</div>
                    </div>
                  )}
                </div>
              )}

              {currentNode?.type === 'bond_choice' && (
                <div onClick={(e) => e.stopPropagation()} className="absolute inset-0 z-30 flex flex-col justify-center bg-black/75 px-5 backdrop-blur-sm">
                  <div className="mb-3 flex items-center gap-1.5 text-xs font-bold text-rose-300">
                    <Heart className="h-4 w-4 fill-rose-400" /> 羈絆抉擇
                  </div>
                  <p className="mb-4 text-sm font-medium text-white">{interpolateText(currentNode.prompt, store.route)}</p>
                  <div className="space-y-3">
                    {currentNode.options.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          store.addBond(opt.bondGain, opt.id);
                          store.setCurrentNodeId(opt.next);
                        }}
                        className="w-full rounded-xl border border-rose-400/40 bg-rose-950/40 p-3.5 text-left text-xs leading-relaxed text-rose-50"
                      >
                        <div>{interpolateText(opt.label, store.route)}</div>
                        <div className="mt-1 text-[10px] text-rose-300">搭檔羈絆 +{opt.bondGain}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentNode?.type === 'slap_choice' && (
                <div onClick={(e) => e.stopPropagation()} className="absolute inset-0 z-30 flex flex-col justify-center bg-black/80 px-4 backdrop-blur-sm">
                  <div className="mb-2 text-xs font-bold tracking-widest text-amber-400">⚡ 高潮反擊抉擇（門檻檢定・不扣錢）</div>
                  <p className="mb-4 text-sm font-medium text-white">{interpolateText(currentNode.prompt, store.route)}</p>
                  <div className="space-y-3">
                    {currentNode.options.map((opt) => {
                      const req = getEffectiveReqWealth(opt, store.worldStartResource);
                      const unlocked =
                        req === 0 || store.wealth >= req || (opt.tier === 3 && store.isTempCardActive);
                      const deficit = Math.max(0, req - store.wealth);
                      return (
                        <div
                          key={opt.tier}
                          className={`rounded-xl border p-3.5 ${unlocked ? 'border-amber-400/60 bg-amber-500/15' : 'border-zinc-700 bg-zinc-900/85'}`}
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-bold text-amber-300">
                              Tier {opt.tier} · {opt.style}
                            </span>
                            <span className={unlocked ? 'text-emerald-400' : 'text-rose-400'}>
                              {req === 0
                                ? '無門檻'
                                : unlocked
                                  ? '已達標'
                                  : `需 ${money(req)}（差 ${money(deficit)}）`}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-amber-50">{interpolateText(opt.label, store.route)}</p>
                          {unlocked ? (
                            <button
                              onClick={() => {
                                store.trackEvent('choice_selected', {
                                  episodeId: currentEpisode.id,
                                  tier: opt.tier,
                                  usedTempCard: opt.tier === 3 && store.isTempCardActive,
                                });
                                if (opt.tier === 3 && !currentEpisode.worldId) store.unlockCG(getCgId(currentEpisode));
                                store.setCurrentNodeId(opt.next);
                              }}
                              className="mt-2.5 w-full rounded-lg bg-amber-400 py-2 text-xs font-bold text-black"
                            >
                              立即執行此反擊
                            </button>
                          ) : (
                            <div className="mt-2.5 flex gap-2">
                              <button
                                onClick={() => store.retreatToIdle(currentEpisode.id)}
                                className="flex-1 rounded-lg border border-zinc-600 bg-zinc-800 py-2 text-[11px] font-semibold text-zinc-200"
                              >
                                回去升級賺錢
                              </button>
                              {opt.tier === 3 && (
                                <button
                                  onClick={() => unlockTier3WithBlackCard(opt)}
                                  className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-400 py-2 text-[11px] font-bold text-black"
                                >
                                  <CreditCard className="h-3.5 w-3.5" />
                                  {store.isMonthlyPassActive ? '月卡免廣告解鎖' : `借百億黑卡(${MOCK_AD_SECONDS}秒)`}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        <AnimatePresence>
          {store.pendingOfflineEarnings > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
            >
              <div className="w-full rounded-2xl border border-amber-400/50 bg-[#121116] p-5 text-center">
                <Sparkles className="mx-auto h-8 w-8 text-amber-400" />
                <h3 className="mt-2 text-base font-bold text-amber-200">離線產業收益結算</h3>
                <p className="mt-2 text-2xl font-extrabold text-emerald-400">+{money(store.pendingOfflineEarnings)}</p>
                <button
                  onClick={claimOfflineDouble}
                  className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-2.5 text-sm font-bold text-black"
                >
                  {store.isMonthlyPassActive ? (
                    <>
                      <Crown className="h-4 w-4" /> 月卡特權 · 2 倍入帳
                    </>
                  ) : (
                    '看廣告 · 2 倍領取'
                  )}
                </button>
                <button
                  onClick={() => store.claimOfflineEarnings(1)}
                  className="mt-2 w-full rounded-xl border border-amber-400/40 py-2 text-xs font-bold text-amber-200"
                >
                  直接入帳
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {showGallery && (
          <GalleryModal
            episodes={galleryEpisodes}
            unlockedCGs={store.unlockedCGs}
            route={store.route}
            artStyle={store.artStyle}
            onClose={() => setShowGallery(false)}
          />
        )}

        {activeDailyEvent && (
          <DailyEventModal
            key={activeDailyEvent.id}
            event={activeDailyEvent}
            incomePerSec={baseIncomePerSec}
            artStyle={store.artStyle}
            onComplete={(reward) => {
              store.completeDailyEvent(activeDailyEvent.id, reward);
              setActiveDailyEvent(null);
            }}
            onClose={() => setActiveDailyEvent(null)}
          />
        )}

        {showReincarnation && (
          <ReincarnationModal
            currentWorldId={world.id}
            currentWealth={store.wealth}
            reincarnationCount={store.reincarnationCount}
            onConfirmReincarnate={(targetWorld) => {
              store.reincarnateToWorld(targetWorld.id);
              setShowReincarnation(false);
            }}
            onClose={() => setShowReincarnation(false)}
          />
        )}

        {showVipPass && (
          <VipPassModal
            isMonthlyPassActive={store.isMonthlyPassActive}
            onToggleTestPass={store.toggleMonthlyPass}
            onClose={() => setShowVipPass(false)}
          />
        )}

        {mockAd && (
          <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/90 p-6">
            <div className="w-full rounded-2xl border border-amber-400/60 bg-[#141218] p-6 text-center">
              <CreditCard className="mx-auto h-10 w-10 text-amber-400" />
              <h3 className="mt-3 text-base font-bold text-amber-200">
                {(AD_COPY[mockAd.placement] || AD_COPY[AD_PLACEMENTS.TEMP_BLACK_CARD]).title}（MVP 假門測試）
              </h3>
              <p className="mt-2 text-xs text-zinc-400">
                模擬激勵廣告播放中，{(AD_COPY[mockAd.placement] || AD_COPY[AD_PLACEMENTS.TEMP_BLACK_CARD]).desc}
              </p>
              <div className="mt-4 text-3xl font-black text-amber-400">{adCountdown}s</div>
              <button
                onClick={() => {
                  mockAd.resolve(false);
                  setMockAd(null);
                }}
                className="mt-4 text-[11px] text-zinc-500 hover:text-zinc-300"
              >
                放棄獎勵
              </button>
            </div>
          </div>
        )}

        {store.lastEpisodeResult && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/85 p-6">
            <div className="w-full rounded-2xl border border-amber-400/60 bg-[#141218] p-5 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
              <h3 className="mt-2 text-lg font-bold text-amber-200">{store.lastEpisodeResult.title} · 通關！</h3>
              <div className="mt-3 space-y-1 text-xs text-zinc-300">
                <div>財富獎勵：+{money(store.lastEpisodeResult.rewardWealth)}</div>
                {store.lastEpisodeResult.rewardMultiplier > 0 && (
                  <div className="text-amber-300">
                    永久秒產倍率：+{Math.round(store.lastEpisodeResult.rewardMultiplier * 100)}%
                  </div>
                )}
              </div>
              <button
                onClick={() => store.closeEpisodeResult(activeEpisodes.length)}
                className="mt-5 w-full rounded-xl bg-amber-400 py-3 text-sm font-bold text-black"
              >
                領取獎勵並返回財團
              </button>
            </div>
          </div>
        )}

        {showAnalytics && (
          <div className="absolute inset-0 z-50 flex flex-col bg-[#0a0a0e]/95 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-amber-300">MVP 測試設定與埋點紀錄</h3>
              <button onClick={() => setShowAnalytics(false)} className="p-1 text-zinc-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => store.setRoute(store.route === 'male' ? 'female' : 'male')}
                className="rounded-lg border border-amber-500/30 bg-amber-500/10 py-2 text-amber-200"
              >
                路線：{store.route === 'male' ? '男主線' : '女主線'}
              </button>
              <button
                onClick={() => store.setArtStyle(store.artStyle === '3d_anime' ? 'realistic' : '3d_anime')}
                className="rounded-lg border border-amber-500/30 bg-amber-500/10 py-2 text-amber-200"
              >
                圖庫：{store.artStyle === '3d_anime' ? '3D漫劇風' : '真人短劇風'}
              </button>
            </div>
            <div className="mt-4 flex-1 overflow-y-auto rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-[11px]">
              {store.analytics.length === 0 ? (
                <div className="text-zinc-500">尚無埋點紀錄</div>
              ) : (
                store.analytics.map((ev) => (
                  <div key={ev.id} className="border-b border-white/5 py-1.5 text-zinc-300">
                    <span className="text-amber-400">[{ev.time}]</span> {ev.event}
                  </div>
                ))
              )}
            </div>
            <button
              onClick={() => {
                store.resetAllData();
                setShowAnalytics(false);
              }}
              className="mt-3 flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/15 py-2.5 text-xs font-bold text-rose-300"
            >
              <RotateCcw className="h-3.5 w-3.5" /> 重置所有存檔（重新測試）
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
