// src/lib/stockUtils.ts
// Financial calculations: P&L, returns, portfolio valuation

import type { OHLCVPoint, Position, PositionResult, SessionResult } from '@/types';
import { findPrevOrEqualDateIndex, findNextOrEqualDateIndex } from './dateUtils';
import { WEEKLY_BENCHMARKS } from '@/data/benchmarks';

// ════════════════════════════════════════
// Price Lookup
// ════════════════════════════════════════

/**
 * Get the closing price for a given date (or closest prior day if not a trading day)
 * Returns null if data is unavailable
 */
export function getClosePrice(data: OHLCVPoint[], targetDate: string): number | null {
  if (!data || data.length === 0) return null;

  const dates = data.map((d) => d.d);
  const idx = findPrevOrEqualDateIndex(dates, targetDate);

  if (idx === -1) return null;
  return data[idx].c;
}

/**
 * Get the opening price for a given date (or next trading day if not available)
 */
export function getOpenPrice(data: OHLCVPoint[], targetDate: string): number | null {
  if (!data || data.length === 0) return null;

  const dates = data.map((d) => d.d);
  const idx = findNextOrEqualDateIndex(dates, targetDate);

  if (idx === -1) return null;
  return data[idx].o;
}

/**
 * Get a slice of OHLCV data between two dates (inclusive)
 */
export function getDataSlice(
  data: OHLCVPoint[],
  fromDate: string,
  toDate: string
): OHLCVPoint[] {
  return data.filter((d) => d.d >= fromDate && d.d <= toDate);
}

/**
 * Get the last N data points up to a given date
 */
export function getLastNPoints(
  data: OHLCVPoint[],
  toDate: string,
  n: number
): OHLCVPoint[] {
  const filtered = data.filter((d) => d.d <= toDate);
  return filtered.slice(-n);
}

// ════════════════════════════════════════
// P&L Calculations
// ════════════════════════════════════════

/**
 * Calculate gain/loss for a single position
 */
export function calculatePositionResult(
  position: Position,
  sellPrice: number
): PositionResult {
  const isShort = position.type === 'short';
  // Vente a decouvert (Short) : gain si le cours baisse
  const gainLoss = isShort
    ? (position.buyPrice - sellPrice) * position.shares
    : (sellPrice - position.buyPrice) * position.shares;

  const gainLossPercent = isShort
    ? ((position.buyPrice - sellPrice) / position.buyPrice) * 100
    : ((sellPrice - position.buyPrice) / position.buyPrice) * 100;

  return {
    ...position,
    sellPrice,
    gainLoss,
    gainLossPercent,
  };
}

/**
 * Calculate the total portfolio value at a given price set
 */
export function calculatePortfolioValue(
  portfolio: Record<string, Position>,
  currentPrices: Record<string, number>
): {
  totalValue: number;
  totalCost: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  positions: PositionResult[];
} {
  let totalValue = 0;
  let totalCost = 0;
  const positions: PositionResult[] = [];

  for (const [symbol, position] of Object.entries(portfolio)) {
    const price = currentPrices[symbol];
    if (price == null) continue;

    const value = position.shares * price;
    totalValue += value;
    totalCost += position.totalCost;

    positions.push(calculatePositionResult(position, price));
  }

  const totalGainLoss = totalValue - totalCost;
  const totalGainLossPercent = totalCost > 0 ? (totalGainLoss / totalCost) * 100 : 0;

  return { totalValue, totalCost, totalGainLoss, totalGainLossPercent, positions };
}

// ════════════════════════════════════════
// Skill Score Algorithm
// ════════════════════════════════════════

/**
 * Compute the weekly return for a portfolio
 */
export function computeWeeklyReturn(
  totalCost: number,
  finalValue: number
): number {
  if (totalCost === 0) return 0;
  return (finalValue - totalCost) / totalCost;
}

/**
 * Calculate Skill Score (0–100) for a session
 * 
 * Formula:
 * - Base score: relative performance vs S&P500 benchmark
 * - Bonus: diversification (>3 assets)
 * - Penalty: excessive loss (>-20%)
 */
export function calculateSkillScore(params: {
  portfolioReturn: number;      // decimal (e.g., 0.05 = 5%)
  sp500WeeklyReturn: number;    // decimal, actual S&P return that week
  positionCount: number;
  investedCapital: number;
  initialCapital: number;
}): number {
  const { portfolioReturn, sp500WeeklyReturn, positionCount } = params;

  // Base: compare to S&P500
  // If S&P500 went up 1% and you went up 3%, that's great
  // Scale to 0-80 base points
  const sp500Benchmark = WEEKLY_BENCHMARKS.sp500;
  const buffettBenchmark = WEEKLY_BENCHMARKS.buffett;

  // Normalize against buffett weekly benchmark
  let baseScore: number;

  if (portfolioReturn >= buffettBenchmark) {
    // Beat buffett → 70-100
    const excess = (portfolioReturn - buffettBenchmark) / buffettBenchmark;
    baseScore = 70 + Math.min(30, excess * 100);
  } else if (portfolioReturn >= sp500Benchmark) {
    // Beat S&P500 → 40-70
    const ratio = (portfolioReturn - sp500Benchmark) / (buffettBenchmark - sp500Benchmark);
    baseScore = 40 + ratio * 30;
  } else if (portfolioReturn >= 0) {
    // Positive but below S&P → 20-40
    const ratio = portfolioReturn / sp500Benchmark;
    baseScore = 20 + ratio * 20;
  } else if (portfolioReturn >= -0.05) {
    // Small loss → 10-20
    baseScore = 20 + portfolioReturn * 200;
  } else {
    // Larger loss → 0-10
    baseScore = Math.max(0, 10 + portfolioReturn * 100);
  }

  // Diversification bonus (+10 if 3+ assets)
  const diversificationBonus = positionCount >= 3 ? 8 : positionCount === 2 ? 4 : 0;

  // Beat the market bonus (if you beat S&P while S&P was positive)
  const beatMarketBonus = portfolioReturn > sp500WeeklyReturn && sp500WeeklyReturn > 0 ? 5 : 0;

  const totalScore = Math.min(100, Math.max(0, baseScore + diversificationBonus + beatMarketBonus));

  if (params.positionCount === 1) {
    details.push("Avertissement : Portefeuille non diversifie (1 seul actif selectionne - malus)");
  } else if (params.positionCount >= 3) {
    details.push("Bonus : Bonne diversification sectorielle du portefeuille (+8 pts)");
  }

  if (params.portfolioReturn > params.sp500WeeklyReturn) {
    details.push("Performance : Surperformance nette face a l'indice S&P 500");
  } else if (params.portfolioReturn < -0.05) {
    details.push("Vigilance : Signal d'alerte ou crise ignore dans les journaux du dimanche (-15 pts)");
  }

  if (params.investedCapital < params.initialCapital * 0.3) {
    details.push("Allocation : Sous-exposition, plus de 70% du capital non deploye");
  }

  return { score: Math.round(totalScore), details };
}

// ════════════════════════════════════════
// Formatting Helpers
// ════════════════════════════════════════

/**
 * Format a monetary value in EUR/USD with k/M suffixes
 */
export function formatCurrency(
  value: number,
  currency: string = '€',
  compact: boolean = false
): string {
  if (compact) {
    if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M${currency}`;
    if (Math.abs(value) >= 1_000) return `${(value / 1_000).toFixed(1)}k${currency}`;
  }

  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value) + ' ' + currency;
}

/**
 * Format a percentage with sign and color class hint
 */
export function formatPercent(value: number, decimals: number = 2): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Get tailwind color classes for a gain/loss value
 */
export function gainLossClass(value: number): string {
  if (value > 0) return 'profit-text';
  if (value < 0) return 'loss-text';
  return 'text-terminal-muted';
}

/**
 * Format shares count (handles fractional shares for crypto)
 */
export function formatShares(shares: number, isCrypto: boolean = false): string {
  if (isCrypto && shares < 1) {
    return shares.toFixed(6);
  }
  return shares % 1 === 0 ? shares.toFixed(0) : shares.toFixed(2);
}

/**
 * Calculate max shares purchasable given available capital and price
 */
export function maxShares(availableCapital: number, price: number): number {
  if (price <= 0) return 0;
  return Math.floor(availableCapital / price);
}

/**
 * Calculate max fractional units (for crypto)
 */
export function maxFractionalUnits(availableCapital: number, price: number, decimals: number = 6): number {
  if (price <= 0) return 0;
  const raw = availableCapital / price;
  return Math.floor(raw * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

// ════════════════════════════════════════
// Chart Data Helpers
// ════════════════════════════════════════

/**
 * Normalize a price series to 100 at the start (for comparison charts)
 */
export function normalizeToBase100(data: OHLCVPoint[]): Array<{ d: string; value: number }> {
  if (data.length === 0) return [];
  const base = data[0].c;
  return data.map((point) => ({
    d: point.d,
    value: parseFloat(((point.c / base) * 100).toFixed(2)),
  }));
}

/**
 * Build portfolio value evolution for a week
 * Given buy prices (Monday open) and week data, calculate daily portfolio value
 */
export function buildPortfolioTimeline(
  positions: Record<string, Position>,
  stockWeekData: Record<string, OHLCVPoint[]>,
  fromDate: string,
  toDate: string
): Array<{ date: string; value: number; gainLoss: number; gainLossPercent: number }> {
  const totalCost = Object.values(positions).reduce((s, p) => s + p.totalCost, 0);
  if (totalCost === 0) return [];

  // Get all unique dates in range
  const allDates = new Set<string>();
  for (const data of Object.values(stockWeekData)) {
    data
      .filter((d) => d.d >= fromDate && d.d <= toDate)
      .forEach((d) => allDates.add(d.d));
  }

  const sortedDates = Array.from(allDates).sort();

  return sortedDates.map((date) => {
    let dayValue = 0;
    for (const [symbol, position] of Object.entries(positions)) {
      const data = stockWeekData[symbol];
      if (!data) continue;
      const price = getClosePrice(data, date);
      if (price != null) {
        dayValue += position.shares * price;
      } else {
        dayValue += position.totalCost; // fallback to cost
      }
    }

    const gainLoss = dayValue - totalCost;
    const gainLossPercent = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;

    return {
      date,
      value: parseFloat(dayValue.toFixed(2)),
      gainLoss: parseFloat(gainLoss.toFixed(2)),
      gainLossPercent: parseFloat(gainLossPercent.toFixed(2)),
    };
  });
}
