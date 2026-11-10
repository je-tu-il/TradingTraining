// src/types/index.ts
// Central type definitions for the Time Travel Investing Simulator

export type AssetCategory = 'us_stock' | 'eu_stock' | 'index' | 'crypto' | 'commodity' | 'asian_stock';
export type Currency = 'USD' | 'EUR' | 'CHF' | 'HKD';
export type GameMode = 'adventure' | 'crisis';
export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export interface Asset {
  symbol: string;
  name: string;
  nameFr: string;
  category: AssetCategory;
  currency: Currency;
  description: string;
  sector?: string;
  country: string;
  emoji: string;
}

export interface OHLCVPoint {
  d: string; // date YYYY-MM-DD
  o: number; // open
  h: number; // high
  l: number; // low
  c: number; // close
  v: number; // volume
}

export interface Position {
  symbol: string;
  shares: number;
  buyPrice: number;
  totalCost: number;
  type?: 'long' | 'short'; // Permet de shorter le marché
}

export interface PositionResult extends Position {
  sellPrice: number;
  gainLoss: number;
  gainLossPercent: number;
  type?: 'long' | 'short';
}

export interface CrisisLevel {
  id: number;
  name: string;
  subtitle: string;
  sundayDate: string; // YYYY-MM-DD (the Sunday to read newspapers)
  tradingWeekStart: string; // Monday
  tradingWeekEnd: string; // Friday
  description: string;
  difficulty: DifficultyLevel;
  hint: string;
  marketContext: string;
  keyAssets: string[]; // symbols most impacted
  expectedOutcome: 'crash' | 'rally' | 'volatile' | 'mixed';
  historicalNote: string;
}

export interface NewsArticle {
  headline: string;
  subheadline?: string;
  body: string[];
  byline?: string;
  importance: 'major' | 'secondary' | 'brief';
}

export interface NewsPaper {
  name: string;
  edition: string;
  articleMain: NewsArticle;
  articleSecondary: NewsArticle;
  articleBrief1: NewsArticle;
  articleBrief2: NewsArticle;
  marketBrief: string;
  weather?: string;
}

export interface DayNewspaper {
  date: string;
  financial: NewsPaper;
  international: NewsPaper;
  tech: NewsPaper;
}

export interface SessionResult {
  id: string;
  date: string;
  mode: GameMode;
  crisisLevel?: number;
  initialCapital: number;
  finalCapital: number;
  gainLoss: number;
  gainLossPercent: number;
  positions: PositionResult[];
  skillScore: number;
  skillScoreDetails?: string[];
  sp500Return: number;
  buffettBenchmark: number;
  rank: string;
  timestamp: number;
  weekDates: {
    sunday: string;
    mondayOpen: string;
    fridayClose: string;
  };
}

export interface LeaderboardEntry {
  id: string;
  pseudo: string;
  totalScore: number;
  gamesPlayed: number;
  bestGain: number;
  averageGain: number;
  rank: string;
  timestamp: number;
}

export interface BenchmarkData {
  name: string;
  nameFr: string;
  averageAnnualReturn: number;
  description: string;
  color: string;
  icon: string;
}
