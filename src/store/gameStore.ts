// src/store/gameStore.ts
// Zustand global store for Time Travel Investing Simulator
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  GameMode,
  Position,
  SessionResult,
} from '@/types';

// ════════════════════════════════════════
// State Interface
// ════════════════════════════════════════
interface GameState {
  // ── Progression & Mode ──────────────────
  mode: GameMode | null;
  crisisLevel: number;                    // current crisis level (1-25)
  crisisLevelsUnlocked: number;           // max unlocked
  gamesPlayed: number;
  totalSkillScore: number;

  // ── Current Session ─────────────────────
  currentSundayDate: string;              // YYYY-MM-DD (dimanche lecture presse)
  tradingOpenDate: string;                // YYYY-MM-DD (lundi ouverture)
  tradingCloseDate: string;               // YYYY-MM-DD (vendredi clôture)

  // ── Capital ─────────────────────────────
  initialCapital: number;                 // Capital choisi en début de session
  availableCapital: number;               // Capital restant non investi
  carryForward: boolean;                  // Reporter le capital à la session suivante

  // ── Portfolio courant ────────────────────
  portfolio: Record<string, Position>;   // Symbol → Position

  // ── Historique des sessions ──────────────
  sessionHistory: SessionResult[];

  // ── UI State ─────────────────────────────
  isComputerOpen: boolean;
  selectedAsset: string | null;
  activeNewspaper: string | null;         // 'financial' | 'international' | 'tech' | null

  // ════════════════════════════════════════
  // Actions
  // ════════════════════════════════════════

  // Mode & Navigation
  setMode: (mode: GameMode) => void;
  startCrisisLevel: (level: number) => void;
  startAdventureMode: (sundayDate: string) => void;
  
  // Capital
  setInitialCapital: (capital: number) => void;
  setCarryForward: (carry: boolean) => void;

  // Dates
  setGameDates: (sunday: string, monday: string, friday: string) => void;

  // Portfolio
  addPosition: (symbol: string, shares: number, buyPrice: number, type?: 'long' | 'short') => void;
  updatePosition: (symbol: string, shares: number, buyPrice: number) => void;
  removePosition: (symbol: string) => void;
  clearPortfolio: () => void;

  // Session Results
  finalizeSession: (result: SessionResult) => void;
  
  // UI
  openComputer: () => void;
  closeComputer: () => void;
  setSelectedAsset: (symbol: string | null) => void;
  setActiveNewspaper: (paper: string | null) => void;

  // Reset
  resetCurrentSession: () => void;
  fullReset: () => void;
}

// ════════════════════════════════════════
// Computed helpers
// ════════════════════════════════════════
function computeAvailableCapital(
  initialCapital: number,
  portfolio: Record<string, Position>
): number {
  const invested = Object.values(portfolio).reduce(
    (sum, pos) => sum + pos.totalCost,
    0
  );
  return Math.max(0, initialCapital - invested);
}

// ════════════════════════════════════════
// Store
// ════════════════════════════════════════
export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      // Initial state
      mode: null,
      crisisLevel: 1,
      crisisLevelsUnlocked: 1,
      gamesPlayed: 0,
      totalSkillScore: 0,

      currentSundayDate: '',
      tradingOpenDate: '',
      tradingCloseDate: '',

      initialCapital: 10000,
      availableCapital: 10000,
      carryForward: false,

      portfolio: {},
      sessionHistory: [],

      isComputerOpen: false,
      selectedAsset: null,
      activeNewspaper: null,

      // ── Actions ──────────────────────────────

      setMode: (mode) => set({ mode }),

      startCrisisLevel: (level) =>
        set((state) => ({
          mode: 'crisis',
          crisisLevel: level,
          portfolio: {},
          availableCapital: state.initialCapital,
          isComputerOpen: false,
          selectedAsset: null,
          activeNewspaper: null,
        })),

      startAdventureMode: (sundayDate) =>
        set((state) => ({
          mode: 'adventure',
          currentSundayDate: sundayDate,
          portfolio: {},
          availableCapital: state.carryForward && state.sessionHistory.length > 0
            ? state.sessionHistory[state.sessionHistory.length - 1].finalCapital
            : state.initialCapital,
          isComputerOpen: false,
          selectedAsset: null,
          activeNewspaper: null,
        })),

      setInitialCapital: (capital) =>
        set({ initialCapital: capital, availableCapital: capital }),

      setCarryForward: (carry) => set({ carryForward: carry }),

      setGameDates: (sunday, monday, friday) =>
        set({
          currentSundayDate: sunday,
          tradingOpenDate: monday,
          tradingCloseDate: friday,
        }),

      addPosition: (symbol, shares, buyPrice, type = 'long') =>
        set((state) => {
          const totalCost = shares * buyPrice;
          const currentInvested = Object.values(state.portfolio).reduce(
            (s, p) => s + p.totalCost,
            0
          );
          const available = state.initialCapital - currentInvested;

          if (totalCost > available + 0.01) return state; // Not enough capital

          const existing = state.portfolio[symbol];
          let newPortfolio: Record<string, Position>;

          if (existing) {
            // Merge positions (weighted average price)
            const totalShares = existing.shares + shares;
            const totalCostMerged = existing.totalCost + totalCost;
            newPortfolio = {
              ...state.portfolio,
              [symbol]: {
                symbol,
                shares: totalShares,
                buyPrice: totalCostMerged / totalShares,
                totalCost: totalCostMerged,
                type: existing.type ?? type,
              },
            };
          } else {
            newPortfolio = {
              ...state.portfolio,
              [symbol]: { symbol, shares, buyPrice, totalCost, type },
            };
          }

          return {
            portfolio: newPortfolio,
            availableCapital: computeAvailableCapital(state.initialCapital, newPortfolio),
          };
        }),

      updatePosition: (symbol, shares, buyPrice) =>
        set((state) => {
          if (shares <= 0) {
            // Remove position
            const { [symbol]: _removed, ...rest } = state.portfolio;
            return {
              portfolio: rest,
              availableCapital: computeAvailableCapital(state.initialCapital, rest),
            };
          }
          const totalCost = shares * buyPrice;
          const newPortfolio = {
            ...state.portfolio,
            [symbol]: { symbol, shares, buyPrice, totalCost },
          };
          return {
            portfolio: newPortfolio,
            availableCapital: computeAvailableCapital(state.initialCapital, newPortfolio),
          };
        }),

      removePosition: (symbol) =>
        set((state) => {
          const { [symbol]: _removed, ...rest } = state.portfolio;
          return {
            portfolio: rest,
            availableCapital: computeAvailableCapital(state.initialCapital, rest),
          };
        }),

      clearPortfolio: () =>
        set((state) => ({
          portfolio: {},
          availableCapital: state.initialCapital,
        })),

      finalizeSession: (result) =>
        set((state) => {
          const newUnlocked =
            state.mode === 'crisis' && result.gainLossPercent > -50
              ? Math.min(25, Math.max(state.crisisLevelsUnlocked, state.crisisLevel + 1))
              : state.crisisLevelsUnlocked;

          const nextCapital = state.carryForward ? result.finalCapital : state.initialCapital;

          return {
            sessionHistory: [result, ...state.sessionHistory].slice(0, 50), // keep last 50
            gamesPlayed: state.gamesPlayed + 1,
            totalSkillScore: state.totalSkillScore + result.skillScore,
            crisisLevelsUnlocked: newUnlocked,
            portfolio: {},
            availableCapital: nextCapital,
            isComputerOpen: false,
          };
        }),

      openComputer: () => set({ isComputerOpen: true }),
      closeComputer: () => set({ isComputerOpen: false, selectedAsset: null }),
      setSelectedAsset: (symbol) => set({ selectedAsset: symbol }),
      setActiveNewspaper: (paper) => set({ activeNewspaper: paper }),

      resetCurrentSession: () =>
        set((state) => ({
          portfolio: {},
          availableCapital: state.initialCapital,
          isComputerOpen: false,
          selectedAsset: null,
        })),

      fullReset: () =>
        set({
          mode: null,
          crisisLevel: 1,
          crisisLevelsUnlocked: 1,
          gamesPlayed: 0,
          totalSkillScore: 0,
          currentSundayDate: '',
          tradingOpenDate: '',
          tradingCloseDate: '',
          initialCapital: 10000,
          availableCapital: 10000,
          carryForward: false,
          portfolio: {},
          sessionHistory: [],
          isComputerOpen: false,
          selectedAsset: null,
          activeNewspaper: null,
        }),
    }),
    {
      name: 'time-travel-game-state',
      storage: createJSONStorage(() => localStorage),
      // Only persist progression data, not UI state
      partialize: (state) => ({
        crisisLevelsUnlocked: state.crisisLevelsUnlocked,
        gamesPlayed: state.gamesPlayed,
        totalSkillScore: state.totalSkillScore,
        sessionHistory: state.sessionHistory,
        carryForward: state.carryForward,
        initialCapital: state.initialCapital,
      }),
    }
  )
);

// ════════════════════════════════════════
// Selectors (for performance)
// ════════════════════════════════════════
export const selectPortfolioValue = (state: GameState) =>
  Object.values(state.portfolio).reduce((sum, p) => sum + p.totalCost, 0);

export const selectAverageSkillScore = (state: GameState) =>
  state.gamesPlayed > 0 ? state.totalSkillScore / state.gamesPlayed : 0;

export const selectPositionCount = (state: GameState) =>
  Object.keys(state.portfolio).length;
