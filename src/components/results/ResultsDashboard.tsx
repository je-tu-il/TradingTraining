'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  TrendingUp, TrendingDown, Award, RotateCcw,
  ChevronRight, Clock, Home, Target, Zap
} from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import PortfolioChart from '@/components/charts/PortfolioChart';
import SkillScoreCard from '@/components/results/SkillScoreCard';
import Leaderboard from '@/components/results/Leaderboard';
import { formatCurrency, formatPercent } from '@/lib/stockUtils';
import { formatDateShortFr, getRandomSunday, getWeekDates } from '@/lib/dateUtils';
import { WEEKLY_BENCHMARKS, getSkillRank } from '@/data/benchmarks';
import type { SessionResult, PositionResult } from '@/types';

// ════════════════════════════════════════
// Position Table Row
// ════════════════════════════════════════
function PositionResultRow({ pos }: { pos: PositionResult }) {
  const isPositive = pos.gainLossPercent >= 0;

  return (
    <tr className={`border-b border-white/5 hover:bg-white/3 transition-colors`}>
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm text-white font-medium">{pos.symbol}</span>
        </div>
      </td>
      <td className="py-3 px-4 font-mono text-sm text-gray-400 text-right">
        {pos.shares}
      </td>
      <td className="py-3 px-4 font-mono text-sm text-gray-400 text-right">
        {pos.buyPrice.toFixed(2)}
      </td>
      <td className="py-3 px-4 font-mono text-sm text-gray-300 text-right">
        {pos.sellPrice.toFixed(2)}
      </td>
      <td className={`py-3 px-4 font-mono text-sm text-right font-bold ${isPositive ? 'text-terminal-green' : 'text-red-400'}`}>
        {formatPercent(pos.gainLossPercent)}
      </td>
      <td className={`py-3 px-4 font-mono text-sm text-right ${isPositive ? 'text-terminal-green' : 'text-red-400'}`}>
        {isPositive ? '+' : ''}{formatCurrency(pos.gainLoss)}
      </td>
    </tr>
  );
}

// ════════════════════════════════════════
// Session History Item
// ════════════════════════════════════════
function SessionHistoryItem({ session, index }: { session: SessionResult; index: number }) {
  const isPositive = session.gainLossPercent >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
      className="flex items-center gap-4 p-3 rounded-lg bg-white/3 border border-white/5"
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 
        ${isPositive ? 'bg-terminal-green/20 text-terminal-green' : 'bg-red-400/20 text-red-400'}`}>
        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 font-mono">
          {session.mode === 'crisis' ? `Crise Niv. ${session.crisisLevel}` : 'Aventure'} · {formatDateShortFr(session.date)}
        </p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className={`font-mono text-sm font-bold ${isPositive ? 'text-terminal-green' : 'text-red-400'}`}>
          {formatPercent(session.gainLossPercent)}
        </p>
        <p className="text-xs text-gray-600 font-mono">Score: {session.skillScore}</p>
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════
// Benchmark Bar
// ════════════════════════════════════════
function BenchmarkBar({
  label,
  value,
  yourValue,
  color,
}: {
  label: string;
  value: number;
  yourValue: number;
  color: string;
}) {
  const max = Math.max(Math.abs(value), Math.abs(yourValue), 0.5) * 1.3;
  const pct = (Math.abs(value) / max) * 100;
  const beatsBenchmark = yourValue > value;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-gray-400">{label}</span>
        <div className="flex items-center gap-2">
          <span style={{ color }}>{formatPercent(value * 100)}</span>
          {beatsBenchmark && <span className="text-terminal-green text-xs">✓ Battu</span>}
        </div>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

// ════════════════════════════════════════
// Main Dashboard
// ════════════════════════════════════════
export default function ResultsDashboard() {
  const router = useRouter();
  const {
    sessionHistory,
    mode,
    crisisLevel,
    crisisLevelsUnlocked,
    startAdventureMode,
    startCrisisLevel,
    setGameDates,
    setMode,
  } = useGameStore();

  const [showHistory, setShowHistory] = useState(false);

  // Get latest session
  const session = sessionHistory[0];
  if (!session) {
    router.replace('/');
    return null;
  }

  const isPositive = session.gainLossPercent >= 0;
  const { rank, color, description } = getSkillRank(session.skillScore);

  const weeklyBenchmarks = {
    sp500: WEEKLY_BENCHMARKS.sp500,
    buffett: WEEKLY_BENCHMARKS.buffett,
    topHedge: WEEKLY_BENCHMARKS.topHedgeFund,
  };

  const yourWeeklyReturn = session.gainLossPercent / 100;

  const handleNewAdventure = () => {
    const sunday = getRandomSunday();
    const { mondayOpen, fridayClose } = getWeekDates(sunday);
    setMode('adventure');
    startAdventureMode(sunday);
    setGameDates(sunday, mondayOpen, fridayClose);
    router.push('/desk');
  };

  const handleBackToDesk = () => {
    router.push('/desk');
  };

  const handleNextCrisis = () => {
    const nextLevel = Math.min(25, crisisLevelsUnlocked);
    // Would need crisis dates here
    router.push('/');
  };

  // Build simple portfolio timeline for chart
  // Since we don't have day-by-day data in the session, we create a simple Mon-Fri line
  const portfolioTimeline = [
    { date: session.weekDates.mondayOpen, value: session.initialCapital, gainLossPercent: 0 },
    { date: session.weekDates.fridayClose, value: session.finalCapital, gainLossPercent: session.gainLossPercent },
  ];

  const sp500Timeline = [
    { date: session.weekDates.mondayOpen, value: 100 },
    { date: session.weekDates.fridayClose, value: 100 * (1 + weeklyBenchmarks.sp500) },
  ];

  return (
    <main className="min-h-screen bg-[#050810] text-white">
      {/* Header */}
      <div className="border-b border-white/8 bg-black/40 backdrop-blur-sm px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-terminal-green" />
            <span className="font-mono text-sm text-terminal-green tracking-wider">BILAN DE SESSION</span>
          </div>
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-300 text-sm transition-colors"
          >
            <Home size={14} />
            Accueil
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

        {/* ── HERO: P&L ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <h1 className="font-serif text-3xl text-white mb-2">LE VERDICT</h1>
          <p className="text-gray-500 text-sm font-mono mb-6">
            Semaine du {formatDateShortFr(session.weekDates.mondayOpen)} au {formatDateShortFr(session.weekDates.fridayClose)}
          </p>

          {/* Big P&L number */}
          <div className={`text-7xl font-bold font-mono mb-2 ${isPositive ? 'text-terminal-green' : 'text-red-400'}`}
            style={{ textShadow: isPositive ? '0 0 30px rgba(0,255,136,0.3)' : '0 0 30px rgba(255,68,102,0.3)' }}
          >
            {isPositive ? '+' : ''}{session.gainLossPercent.toFixed(2)}%
          </div>

          <div className={`text-2xl font-mono ${isPositive ? 'text-terminal-green/70' : 'text-red-400/70'}`}>
            {isPositive ? '+' : ''}{formatCurrency(session.gainLoss)}
          </div>

          <div className="flex items-center justify-center gap-8 mt-6 text-sm font-mono text-gray-500">
            <div>
              Capital initial: <span className="text-white">{formatCurrency(session.initialCapital)}</span>
            </div>
            <div>→</div>
            <div>
              Capital final: <span className={isPositive ? 'text-terminal-green' : 'text-red-400'}>{formatCurrency(session.finalCapital)}</span>
            </div>
          </div>
        </motion.div>

        {/* ── MAIN CONTENT GRID ── */}
        <div className="grid grid-cols-2 gap-6">

          {/* Left: Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/3 border border-white/8 rounded-2xl p-6"
          >
            <h3 className="text-white font-medium mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-terminal-green" />
              Évolution du portefeuille
            </h3>
            <PortfolioChart
              portfolioTimeline={portfolioTimeline}
              sp500Timeline={sp500Timeline}
            />
          </motion.div>

          {/* Right: Position breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-white/8">
              <h3 className="text-white font-medium">Détail des positions</h3>
            </div>

            {session.positions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="py-2 px-4 text-left text-xs text-gray-500 font-mono uppercase">Actif</th>
                      <th className="py-2 px-4 text-right text-xs text-gray-500 font-mono uppercase">Actions</th>
                      <th className="py-2 px-4 text-right text-xs text-gray-500 font-mono uppercase">Achat</th>
                      <th className="py-2 px-4 text-right text-xs text-gray-500 font-mono uppercase">Vente</th>
                      <th className="py-2 px-4 text-right text-xs text-gray-500 font-mono uppercase">%</th>
                      <th className="py-2 px-4 text-right text-xs text-gray-500 font-mono uppercase">P&L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {session.positions.map((pos) => (
                      <PositionResultRow key={pos.symbol} pos={pos} />
                    ))}
                  </tbody>
                  {/* Total row */}
                  <tfoot>
                    <tr className="border-t border-white/10 bg-white/3">
                      <td colSpan={4} className="py-3 px-4 text-xs text-gray-500 font-mono uppercase">Total</td>
                      <td className={`py-3 px-4 text-right font-mono font-bold text-sm ${isPositive ? 'text-terminal-green' : 'text-red-400'}`}>
                        {formatPercent(session.gainLossPercent)}
                      </td>
                      <td className={`py-3 px-4 text-right font-mono font-bold text-sm ${isPositive ? 'text-terminal-green' : 'text-red-400'}`}>
                        {isPositive ? '+' : ''}{formatCurrency(session.gainLoss)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-gray-500 text-sm">Aucune position clôturée</div>
            )}
          </motion.div>
        </div>

        {/* ── SKILL SCORE + BENCHMARKS ── */}
        <div className="grid grid-cols-3 gap-6">

          {/* Skill Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/3 border border-white/8 rounded-2xl p-6 flex flex-col items-center"
          >
            <h3 className="text-white font-medium mb-6 flex items-center gap-2">
              <Award size={16} className="text-yellow-400" />
              Skill Score
            </h3>
            <SkillScoreCard score={session.skillScore} rank={rank} color={color} details={session.skillScoreDetails} />
            <p className="text-gray-500 text-xs text-center mt-4">{description}</p>
          </motion.div>

          {/* Benchmarks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="col-span-2 bg-white/3 border border-white/8 rounded-2xl p-6"
          >
            <h3 className="text-white font-medium mb-6 flex items-center gap-2">
              <Target size={16} className="text-blue-400" />
              Comparaison aux références
            </h3>

            <div className="space-y-4">
              {/* Your result */}
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <span className="text-white font-bold">Votre résultat</span>
                  <span className={isPositive ? 'text-terminal-green font-bold' : 'text-red-400 font-bold'}>
                    {formatPercent(session.gainLossPercent)}
                  </span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, Math.abs(yourWeeklyReturn) / (weeklyBenchmarks.topHedge * 2) * 100)}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full"
                    style={{ background: isPositive ? '#00ff88' : '#ff4466' }}
                  />
                </div>
              </div>

              <BenchmarkBar
                label="Warren Buffett (annuel ~20% → hebdo)"
                value={weeklyBenchmarks.buffett}
                yourValue={yourWeeklyReturn}
                color="#FFD700"
              />
              <BenchmarkBar
                label="S&P 500 (annuel ~10% → hebdo)"
                value={weeklyBenchmarks.sp500}
                yourValue={yourWeeklyReturn}
                color="#3B82F6"
              />
              <BenchmarkBar
                label="Top Hedge Fund (annuel ~30% → hebdo)"
                value={weeklyBenchmarks.topHedge}
                yourValue={yourWeeklyReturn}
                color="#A855F7"
              />
            </div>

            {/* Rank badge */}
            <div
              className="mt-6 p-4 rounded-xl text-center"
              style={{ background: `${color}15`, border: `1px solid ${color}30` }}
            >
              <p className="font-bold text-lg" style={{ color }}>{rank}</p>
              <p className="text-gray-400 text-sm mt-1">{description}</p>
            </div>
          </motion.div>
        </div>

        {/* ── LEADERBOARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Leaderboard currentScore={session.skillScore} />
        </motion.div>

        {/* ── SESSION HISTORY ── */}
        {sessionHistory.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden"
          >
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="w-full flex items-center justify-between p-4 hover:bg-white/3 transition-colors"
            >
              <h3 className="text-white font-medium flex items-center gap-2">
                <Clock size={16} className="text-gray-400" />
                Historique des sessions ({sessionHistory.length - 1} précédente{sessionHistory.length > 2 ? 's' : ''})
              </h3>
              <ChevronRight
                size={16}
                className={`text-gray-500 transition-transform ${showHistory ? 'rotate-90' : ''}`}
              />
            </button>

            {showHistory && (
              <div className="px-4 pb-4 space-y-2">
                {sessionHistory.slice(1, 6).map((s, i) => (
                  <SessionHistoryItem key={s.id} session={s} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* ── ACTION BUTTONS ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-2 gap-4 pb-8"
        >
          <button
            onClick={handleNewAdventure}
            className="flex items-center justify-center gap-2 py-4 rounded-xl
                       bg-terminal-green/10 border border-terminal-green/30 text-terminal-green
                       hover:bg-terminal-green/20 transition-all font-mono font-bold text-sm uppercase tracking-wider"
          >
            <Zap size={16} />
            Nouvelle Semaine Aléatoire
          </button>

          {mode === 'crisis' && crisisLevelsUnlocked > crisisLevel && (
            <button
              onClick={handleNextCrisis}
              className="flex items-center justify-center gap-2 py-4 rounded-xl
                         bg-orange-500/10 border border-orange-500/30 text-orange-400
                         hover:bg-orange-500/20 transition-all font-mono font-bold text-sm uppercase tracking-wider"
            >
              <ChevronRight size={16} />
              Niveau Suivant — Crise {crisisLevel + 1}
            </button>
          )}

          <button
            onClick={() => router.push('/')}
            className="flex items-center justify-center gap-2 py-4 rounded-xl
                       bg-white/5 border border-white/10 text-gray-400
                       hover:bg-white/10 transition-all font-mono text-sm uppercase tracking-wider"
          >
            <Home size={16} />
            Menu Principal
          </button>
        </motion.div>
      </div>
    </main>
  );
}
