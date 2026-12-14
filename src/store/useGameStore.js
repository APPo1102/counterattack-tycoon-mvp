import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import worldsData from '../data/worlds.json';
import episodesData from '../data/episodes.json';
import { HOME_WORLD_ID, getStartingResource } from '../utils/reincarnationConverter';

export const INITIAL_BUSINESSES = [
  { id: 'cafe', name: '星河咖啡館', desc: '隱於鬧市的秘密據點', level: 1, baseCost: 100, baseIncome: 3 },
  { id: 'tech', name: '星河科技', desc: '掌握核心演算法的新創', level: 0, baseCost: 1200, baseIncome: 22 },
  { id: 'holdings', name: '星河控股', desc: '橫跨江城的資本巨鱷', level: 0, baseCost: 12000, baseIncome: 180 },
];

export const ROUTE_PROFILES = {
  male: { protagonist: '林辰', partner: '沈清歡', partnerTitle: '新銳策展總監', pronoun: '他' },
  female: { protagonist: '林汐', partner: '顧沉舟', partnerTitle: '獨立建築設計總監', pronoun: '她' },
};

export function getUpgradeCost(biz) {
  return Math.floor(biz.baseCost * Math.pow(biz.growthRate || 1.45, biz.level));
}

export function getWorld(worldId) {
  return worldsData.find((w) => w.id === worldId) || worldsData.find((w) => w.id === HOME_WORLD_ID);
}

// Episodes without a worldId belong to the home world.
export function getActiveEpisodes(worldId) {
  const id = worldId || HOME_WORLD_ID;
  return episodesData.filter((ep) => (ep.worldId || HOME_WORLD_ID) === id);
}

function buildBusinesses(world) {
  if (!world || world.id === HOME_WORLD_ID) return INITIAL_BUSINESSES;
  return world.industries.map((ind, i) => ({
    id: ind.id,
    name: ind.name,
    desc: world.genre,
    level: i === 0 ? 1 : 0,
    baseCost: ind.baseCost,
    baseIncome: ind.baseIncome,
    growthRate: ind.growthRate,
  }));
}

export const MONTHLY_PASS_MULT = 1.5;
export const DAILY_EVENT_COOLDOWN_MS = 3 * 60 * 1000;

export function getCgId(episode) {
  return episode.cgAssetId || `${episode.id}_slap_nuke`;
}

// Base income per second; the monthly pass is a permanent x1.5 while active.
export function calcIncomePerSec(businesses, storyMultiplier, bondLevel, reincarnationBonus, isMonthlyPassActive = false) {
  const base = businesses.reduce((sum, b) => sum + b.level * b.baseIncome, 0);
  const bondMult = 1 + bondLevel * 0.005;
  const passMult = isMonthlyPassActive ? MONTHLY_PASS_MULT : 1;
  return Math.max(1, Math.floor(base * storyMultiplier * bondMult * reincarnationBonus * passMult));
}

// Live income including a running daily-event boost (offline earnings ignore boosts).
export function calcLiveIncomePerSec(state, now = Date.now()) {
  const inc = calcIncomePerSec(
    state.businesses,
    state.storyMultiplier,
    state.bondLevel,
    state.reincarnationBonus,
    state.isMonthlyPassActive
  );
  return now < (state.boostUntil || 0) ? Math.floor(inc * (state.boostMult || 1)) : inc;
}

export const useGameStore = create(
  persist(
    (set, get) => ({
      hasSeenIntro: false,
      route: 'male',
      artStyle: '3d_anime',
      storyDisplayMode: 'cinema',
      reincarnationCount: 1,
      reincarnationBonus: 1,
      startingWealthBonus: 0,
      wealth: 150,
      storyMultiplier: 1,
      bondLevel: 10,
      businesses: INITIAL_BUSINESSES,
      lastSavedAt: Date.now(),
      pendingOfflineEarnings: 0,
      viewMode: 'IDLE',
      currentEpisodeIndex: 0,
      currentNodeId: null,
      isTempCardActive: false,
      completedEpisodes: [],
      lastEpisodeResult: null,
      analytics: [],
      unlockedCGs: [],
      isMonthlyPassActive: false,
      boostUntil: 0,
      boostMult: 1,
      dailyEventCooldownUntil: 0,
      currentWorldId: HOME_WORLD_ID,
      visitedWorlds: [HOME_WORLD_ID],
      worldStartResource: 0,

      trackEvent: (eventName, payload = {}) => {
        const entry = {
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          event: eventName,
          time: new Date().toLocaleTimeString(),
          ...payload,
        };
        set((state) => ({ analytics: [entry, ...state.analytics].slice(0, 80) }));
      },

      completeIntro: (selectedRoute) => {
        set({ hasSeenIntro: true, route: selectedRoute || get().route });
        get().trackEvent('intro_completed', { route: selectedRoute || get().route });
      },

      setRoute: (route) => set({ route }),
      setArtStyle: (artStyle) => set({ artStyle }),
      setStoryDisplayMode: (storyDisplayMode) => set({ storyDisplayMode }),

      tick: () => {
        const state = get();
        const now = Date.now();
        set({ wealth: state.wealth + calcLiveIncomePerSec(state, now), lastSavedAt: now });
      },

      checkOfflineEarnings: () => {
        const state = get();
        const now = Date.now();
        const diffSec = Math.floor((now - state.lastSavedAt) / 1000);
        if (diffSec >= 15) {
          const cappedSec = Math.min(diffSec, 4 * 3600);
          const inc = calcIncomePerSec(
            state.businesses,
            state.storyMultiplier,
            state.bondLevel,
            state.reincarnationBonus,
            state.isMonthlyPassActive
          );
          set({ pendingOfflineEarnings: cappedSec * inc, lastSavedAt: now });
        }
      },

      claimOfflineEarnings: (multiplier = 1) => {
        const { pendingOfflineEarnings, wealth } = get();
        if (pendingOfflineEarnings > 0) {
          const amount = pendingOfflineEarnings * multiplier;
          set({ wealth: wealth + amount, pendingOfflineEarnings: 0 });
          get().trackEvent('offline_claimed', { amount, multiplier });
        }
      },

      unlockCG: (cgId) => {
        if (!cgId || get().unlockedCGs.includes(cgId)) return;
        set((state) => ({ unlockedCGs: [...state.unlockedCGs, cgId] }));
        get().trackEvent('cg_unlocked', { cgId });
      },

      toggleMonthlyPass: () => {
        const next = !get().isMonthlyPassActive;
        set({ isMonthlyPassActive: next });
        get().trackEvent(next ? 'monthly_pass_activated' : 'monthly_pass_deactivated');
      },

      completeDailyEvent: (eventId, reward) => {
        const now = Date.now();
        const patch = { dailyEventCooldownUntil: now + DAILY_EVENT_COOLDOWN_MS };
        if (reward.type === 'boost') {
          patch.boostUntil = now + reward.boostSec * 1000;
          patch.boostMult = reward.boostMult;
        } else {
          patch.wealth = get().wealth + reward.amount;
        }
        set(patch);
        get().trackEvent('daily_event_completed', { eventId, ...reward });
      },

      upgradeBusiness: (id) => {
        const state = get();
        const target = state.businesses.find((b) => b.id === id);
        if (!target) return;
        const cost = getUpgradeCost(target);
        if (state.wealth < cost) return;
        set({
          wealth: state.wealth - cost,
          businesses: state.businesses.map((b) => (b.id === id ? { ...b, level: b.level + 1 } : b)),
        });
        get().trackEvent('business_upgraded', { id, newLevel: target.level + 1 });
      },

      enterStory: (episodeId, firstNodeId) => {
        const state = get();
        set({ viewMode: 'STORY', currentNodeId: state.currentNodeId || firstNodeId });
        get().trackEvent('episode_start', { episodeId, resumed: Boolean(state.currentNodeId) });
      },

      setCurrentNodeId: (nodeId) => set({ currentNodeId: nodeId }),

      addBond: (amount, choiceId) => {
        set((state) => ({ bondLevel: state.bondLevel + amount }));
        get().trackEvent('bond_choice_selected', { choiceId, amount });
      },

      // Keeps currentNodeId so the player resumes right at the choice gate.
      retreatToIdle: (episodeId) => {
        set({ viewMode: 'IDLE' });
        get().trackEvent('retreat_to_idle', { episodeId, nodeId: get().currentNodeId });
      },

      activateTempCard: (episodeId) => {
        set({ isTempCardActive: true });
        get().trackEvent('ad_completed_temp_card', { episodeId });
      },

      finishEpisode: (episode, slapStyle) => {
        const state = get();
        const alreadyDone = state.completedEpisodes.includes(episode.id);
        const newMult = alreadyDone
          ? state.storyMultiplier
          : Number((state.storyMultiplier + episode.rewardMultiplier).toFixed(2));
        const bonusWealth = alreadyDone ? Math.floor(episode.rewardWealth * 0.25) : episode.rewardWealth;
        set({
          wealth: state.wealth + bonusWealth,
          storyMultiplier: newMult,
          completedEpisodes: alreadyDone ? state.completedEpisodes : [...state.completedEpisodes, episode.id],
          lastEpisodeResult: {
            title: episode.title,
            slapStyle,
            rewardMultiplier: alreadyDone ? 0 : episode.rewardMultiplier,
            rewardWealth: bonusWealth,
          },
        });
        get().trackEvent('episode_completed', { episodeId: episode.id, slapStyle });
      },

      closeEpisodeResult: (totalEpisodes) => {
        const state = get();
        set({
          viewMode: 'IDLE',
          currentEpisodeIndex: Math.min(state.currentEpisodeIndex + 1, totalEpisodes - 1),
          currentNodeId: null,
          isTempCardActive: false,
          lastEpisodeResult: null,
        });
      },

      reincarnateToWorld: (targetWorldId) => {
        const state = get();
        const targetWorld = getWorld(targetWorldId);
        if (!targetWorld?.available) return;
        const nextCount = state.reincarnationCount + 1;
        const addedBonus = Number((Math.log10(Math.max(100, state.wealth)) * 0.25).toFixed(2));
        const nextBonus = Number((state.reincarnationBonus + addedBonus).toFixed(2));
        const startingResource = getStartingResource(state.wealth, targetWorld, state.reincarnationCount);
        const isHome = targetWorld.id === HOME_WORLD_ID;
        const firstEpisode = getActiveEpisodes(targetWorld.id)[0];
        set({
          currentWorldId: targetWorld.id,
          visitedWorlds: state.visitedWorlds.includes(targetWorld.id)
            ? state.visitedWorlds
            : [...state.visitedWorlds, targetWorld.id],
          worldStartResource: isHome ? 0 : startingResource,
          reincarnationCount: nextCount,
          reincarnationBonus: nextBonus,
          startingWealthBonus: startingResource,
          wealth: startingResource,
          storyMultiplier: 1,
          businesses: buildBusinesses(targetWorld),
          // Other worlds open straight into their first episode; the home world starts idle as before.
          viewMode: isHome || !firstEpisode ? 'IDLE' : 'STORY',
          currentEpisodeIndex: 0,
          currentNodeId: isHome || !firstEpisode ? null : firstEpisode.nodes[0].id,
          isTempCardActive: false,
          completedEpisodes: [],
          lastEpisodeResult: null,
        });
        get().trackEvent('reincarnation_triggered', {
          world: nextCount,
          worldId: targetWorld.id,
          nextBonus,
          startingResource,
        });
      },

      resetAllData: () => {
        set({
          hasSeenIntro: false,
          reincarnationCount: 1,
          reincarnationBonus: 1,
          startingWealthBonus: 0,
          wealth: 150,
          storyMultiplier: 1,
          bondLevel: 10,
          businesses: INITIAL_BUSINESSES,
          lastSavedAt: Date.now(),
          pendingOfflineEarnings: 0,
          viewMode: 'IDLE',
          currentEpisodeIndex: 0,
          currentNodeId: null,
          isTempCardActive: false,
          completedEpisodes: [],
          lastEpisodeResult: null,
          analytics: [],
          unlockedCGs: [],
          isMonthlyPassActive: false,
          boostUntil: 0,
          boostMult: 1,
          dailyEventCooldownUntil: 0,
          currentWorldId: HOME_WORLD_ID,
          visitedWorlds: [HOME_WORLD_ID],
          worldStartResource: 0,
        });
      },
    }),
    { name: 'counterattack-tycoon-mvp-storage' }
  )
);
