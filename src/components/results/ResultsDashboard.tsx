'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  TrendingUp,
  TrendingDown,
  Award,
  ChevronRight,
  Clock,
  Home,
  Target,
  Zap,
  CheckCircle2,
  ArrowRight,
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
    <tr className="border-b border-white/5 hover:bg-slate-800/40 transition-colors">
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm text-white font-semibold">{pos.symbol}</span>
          {pos.type === 'short' && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/15 text-[#FF4466] border border-red-500/30 font-mono">
              SHORT
            </span>
          )}
        </div>
      </td>
      <td className="py-3 px-4 font-mono text-sm text-slate-300 text-right tabular-nums">
        {pos.shares}
      </td>
      <td className="py-3 px-4 font-mono text-sm text-[var(--color-muted-foreground)] text-right tabular-nums">
        {pos.buyPrice.toFixed(2)}
      </td>
      <td className="py-3 px-4 font-mono text-sm text-slate-200 text-right tabular-nums">
        {pos.sellPrice.toFixed(2)}
      </td>
      <td
        className={`py-3 px-4 font-mono text-sm text-right font-bold tabular-nums ${
          isPositive ? 'text-[#00FF88]' : 'text-[#FF4466]'
        }`}
      >
        {formatPercent(pos.gainLossPercent)}
      </td>
      <td
        className={`py-3 px-4 font-mono text-sm text-right tabular-nums ${
          isPositive ? 'text-[#00FF88]' : 'text-[#FF4466]'
        }`}
      >
        {isPositive ? '+' : ''}
        {formatCurrency(pos.gainLoss)}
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
      transition={{ delay: index * 0.06 }}
      className="flex items-center gap-4 p-3.5 rounded-xl bg-[var(--color-primary)]/80 border border-[var(--color-border)]/50"
    >
      <div
        className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border ${
          isPositive
            ? 'bg-emerald-500/10 border-emerald-500/30 text-[#00FF88]'
            : 'bg-red-500/10 border-red-500/30 text-[#FF4466]'
        }`}
      >
        {isPositive ? <TrendingUp size={15} aria-hidden="true" /> : <TrendingDown size={15} aria-hidden="true" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs sm:text-sm text-slate-200 font-mono truncate">
          {session.mode === 'crisis' ? `Crise Niv. ${session.crisisLevel}` : 'Aventure'} ·{' '}
          {formatDateShortFr(session.date)}
        </p>
      </div>
      <div className="text-right flex-shrink-0 font-mono tabular-nums">
        <p className={`text-sm font-bold ${isPositive ? 'text-[#00FF88]' : 'text-[#FF4466]'}`}>
          {formatPercent(session.gainLossPercent)}
        </p>
        <p className="text-xs text-[var(--color-muted-foreground)]">Score: {session.skillScore}</p>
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
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-slate-300">{label}</span>
        <div className="flex items-center gap-2 tabular-nums">
          <span className="font-semibold" style={{ color }}>
            {formatPercent(value * 100)}
          </span>
          {beatsBenchmark && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[#00FF88] text-[11px] font-semibold">
              <CheckCircle2 size={12} aria-hidden="true" />
              <span>Battu</span>
            </span>
          )}
        </div>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, pct)}%` }}
          transition={{ duration: 0.7, delay: 0.2 }}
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
    setGameDates,
    setMode,
  } = useGameStore();

  const [showHistory, setShowHistory] = useState(false);
  const session = sessionHistory[0];

  useEffect(() => {
    if (!session) {
      router.replace('/');
    }
  }, [session, router]);

  if (!session) return null;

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

  const handleNextCrisis = () => {
    router.push('/');
  };

  const portfolioTimeline = [
    { date: session.weekDates.mondayOpen, value: session.initialCapital, gainLossPercent: 0 },
    {
      date: session.weekDates.fridayClose,
      value: session.finalCapital,
      gainLossPercent: session.gainLossPercent,
    },
  ];

  const sp500Timeline = [
    { date: session.weekDates.mondayOpen, value: 100 },
    { date: session.weekDates.fridayClose, value: 100 * (1 + weeklyBenchmarks.sp500) },
  ];

  const showNextCrisisButton = mode === 'crisis' && crisisLevelsUnlocked > crisisLevel;

  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      {/* Header */}
      <header className="border-b border-[var(--color-border)]/70 bg-[var(--color-primary)]/80 backdrop-blur-md px-4 sm:px-6 py-4 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#00FF88]" />
            <span className="font-mono text-xs sm:text-sm font-semibold text-[#00FF88] tracking-wider">
              BILAN DE SESSION
            </span>
          </div>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-card)] border border-[var(--color-border)]/70 text-slate-300 hover:text-white hover:border-slate-500 text-xs sm:text-sm transition-colors"
          >
            <Home size={14} aria-hidden="true" />
            <span>Accueil</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6 sm:space-y-8">
        {/* ── HERO: P&L ── */}
        <motion.section
          aria-label="Verdict de performance"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-6 sm:py-8 px-4 rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)]/70 shadow-xl"
        >
          <h1 className="font-serif text-3xl sm:text-4xl text-white font-bold mb-2">LE VERDICT</h1>
          <p className="text-[var(--color-muted-foreground)] text-xs sm:text-sm font-mono mb-6">
            Semaine du {formatDateShortFr(session.weekDates.mondayOpen)} au{' '}
            {formatDateShortFr(session.weekDates.fridayClose)}
          </p>

          <div
            className={`text-5xl sm:text-7xl font-bold font-mono tabular-nums mb-2 ${
              isPositive ? 'text-[#00FF88]' : 'text-[#FF4466]'
            }`}
            style={{
              textShadow: isPositive
                ? '0 0 28px rgba(0,255,136,0.28)'
                : '0 0 28px rgba(255,68,102,0.28)',
            }}
          >
            {isPositive ? '+' : ''}
            {session.gainLossPercent.toFixed(2)}%
          </div>

          <div
            className={`text-xl sm:text-2xl font-mono tabular-nums ${
              isPositive ? 'text-emerald-300' : 'text-red-300'
            }`}
          >
            {isPositive ? '+' : ''}
            {formatCurrency(session.gainLoss)}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mt-6 text-xs sm:text-sm font-mono text-[var(--color-muted-foreground)] tabular-nums">
            <div>
              Capital initial : <span className="text-white font-semibold">{formatCurrency(session.initialCapital)}</span>
            </div>
            <ArrowRight size={15} className="hidden sm:block text-slate-500" aria-hidden="true" />
            <div>
              Capital final :{' '}
              <span className={`font-semibold ${isPositive ? 'text-[#00FF88]' : 'text-[#FF4466]'}`}>
                {formatCurrency(session.finalCapital)}
              </span>
            </div>
          </div>
        </motion.section>

        {/* ── MAIN CONTENT GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Chart */}
          <motion.section
            aria-label="Évolution du portefeuille"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-[var(--color-card)] border border-[var(--color-border)]/80 rounded-2xl p-5 sm:p-6 shadow-xl"
          >
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <TrendingUp size={17} className="text-[#00FF88]" aria-hidden="true" />
              <span>Évolution du portefeuille</span>
            </h3>
            <PortfolioChart portfolioTimeline={portfolioTimeline} sp500Timeline={sp500Timeline} />
          </motion.section>

          {/* Right: Position breakdown */}
          <motion.section
            aria-label="Détail des positions"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[var(--color-card)] border border-[var(--color-border)]/80 rounded-2xl overflow-hidden shadow-xl"
          >
            <div className="p-4 sm:p-5 border-b border-[var(--color-border)]/60">
              <h3 className="text-white font-semibold">Détail des positions</h3>
            </div>

            {session.positions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-[var(--color-primary)]/50">
                      <th className="py-2.5 px-4 text-left text-xs text-[var(--color-muted-foreground)] font-mono uppercase">
                        Actif
                      </th>
                      <th className="py-2.5 px-4 text-right text-xs text-[var(--color-muted-foreground)] font-mono uppercase">
                        Qté
                      </th>
                      <th className="py-2.5 px-4 text-right text-xs text-[var(--color-muted-foreground)] font-mono uppercase">
                        Achat
                      </th>
                      <th className="py-2.5 px-4 text-right text-xs text-[var(--color-muted-foreground)] font-mono uppercase">
                        Vente
                      </th>
                      <th className="py-2.5 px-4 text-right text-xs text-[var(--color-muted-foreground)] font-mono uppercase">
                        %
                      </th>
                      <th className="py-2.5 px-4 text-right text-xs text-[var(--color-muted-foreground)] font-mono uppercase">
                        P&amp;L
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {session.positions.map((pos) => (
                      <PositionResultRow key={pos.symbol} pos={pos} />
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-[var(--color-border)]/70 bg-[var(--color-primary)]/70">
                      <td colSpan={4} className="py-3 px-4 text-xs text-[var(--color-muted-foreground)] font-mono uppercase font-semibold">
                        Total
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-mono font-bold text-sm tabular-nums ${
                          isPositive ? 'text-[#00FF88]' : 'text-[#FF4466]'
                        }`}
                      >
                        {formatPercent(session.gainLossPercent)}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-mono font-bold text-sm tabular-nums ${
                          isPositive ? 'text-[#00FF88]' : 'text-[#FF4466]'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {formatCurrency(session.gainLoss)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center text-[var(--color-muted-foreground)] text-sm">
                Aucune position clôturée
              </div>
            )}
          </motion.section>
        </div>

        {/* ── SKILL SCORE + BENCHMARKS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Skill Score */}
          <motion.section
            aria-label="Score de maîtrise"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-[var(--color-card)] border border-[var(--color-border)]/80 rounded-2xl p-5 sm:p-6 flex flex-col items-center shadow-xl"
          >
            <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
              <Award size={17} className="text-amber-400" aria-hidden="true" />
              <span>Skill Score</span>
            </h3>
            <SkillScoreCard
              score={session.skillScore}
              rank={rank}
              color={color}
              details={session.skillScoreDetails}
            />
            <p className="text-[var(--color-muted-foreground)] text-xs text-center mt-4">{description}</p>
          </motion.section>

          {/* Benchmarks */}
          <motion.section
            aria-label="Comparaison aux références"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-[var(--color-card)] border border-[var(--color-border)]/80 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between"
          >
            <div>
              <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
                <Target size={17} className="text-blue-400" aria-hidden="true" />
                <span>Comparaison aux références</span>
              </h3>

              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-[var(--color-primary)] border border-[var(--color-border)]/70">
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="text-white font-bold">Votre résultat</span>
                    <span
                      className={`font-bold tabular-nums ${
                        isPositive ? 'text-[#00FF88]' : 'text-[#FF4466]'
                      }`}
                    >
                      {formatPercent(session.gainLossPercent)}
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.min(
                          100,
                          (Math.abs(yourWeeklyReturn) / (weeklyBenchmarks.topHedge * 2)) * 100
                        )}%`,
                      }}
                      transition={{ duration: 0.7 }}
                      className="h-full rounded-full"
                      style={{ background: isPositive ? '#00FF88' : '#FF4466' }}
                    />
                  </div>
                </div>

                <BenchmarkBar
                  label="Warren Buffett (annuel ~20% → hebdo)"
                  value={weeklyBenchmarks.buffett}
                  yourValue={yourWeeklyReturn}
                  color="#FACC15"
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
            </div>

            <div
              className="mt-6 p-4 rounded-xl text-center"
              style={{ background: `${color}18`, border: `1px solid ${color}40` }}
            >
              <p className="font-bold text-lg" style={{ color }}>
                {rank}
              </p>
              <p className="text-slate-300 text-sm mt-1">{description}</p>
            </div>
          </motion.section>
        </div>

        {/* ── LEADERBOARD ── */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Leaderboard currentScore={session.skillScore} />
        </motion.div>

        {/* ── SESSION HISTORY ── */}
        {sessionHistory.length > 1 && (
          <motion.section
            aria-label="Historique des sessions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[var(--color-card)] border border-[var(--color-border)]/80 rounded-2xl overflow-hidden shadow-xl"
          >
            <button
              type="button"
              aria-expanded={showHistory}
              onClick={() => setShowHistory(!showHistory)}
              className="cursor-pointer w-full flex items-center justify-between p-4 sm:p-5 hover:bg-slate-800/40 transition-colors"
            >
              <h3 className="text-white font-semibold flex items-center gap-2 text-sm sm:text-base">
                <Clock size={16} className="text-[var(--color-muted-foreground)]" aria-hidden="true" />
                <span>
                  Historique des sessions ({sessionHistory.length - 1} précédente
                  {sessionHistory.length > 2 ? 's' : ''})
                </span>
              </h3>
              <ChevronRight
                size={16}
                aria-hidden="true"
                className={`text-slate-400 transition-transform duration-200 ${showHistory ? 'rotate-90' : ''}`}
              />
            </button>

            {showHistory && (
              <div className="px-4 sm:px-5 pb-4 space-y-2">
                {sessionHistory.slice(1, 6).map((s, i) => (
                  <SessionHistoryItem key={s.id} session={s} index={i} />
                ))}
              </div>
            )}
          </motion.section>
        )}

        {/* ── ACTION BUTTONS ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className={`grid grid-cols-1 ${showNextCrisisButton ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-4 pb-8`}
        >
          <button
            type="button"
            onClick={handleNewAdventure}
            className="cursor-pointer flex items-center justify-center gap-2 py-4 px-5 rounded-xl
                       bg-[#00FF88] text-slate-950 hover:bg-[#00CC6A]
                       transition-colors font-mono font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(0,255,136,0.2)]"
          >
            <Zap size={16} aria-hidden="true" />
            <span>Nouvelle Semaine Aléatoire</span>
          </button>

          {showNextCrisisButton && (
            <button
              type="button"
              onClick={handleNextCrisis}
              className="cursor-pointer flex items-center justify-center gap-2 py-4 px-5 rounded-xl
                         bg-orange-500/15 border border-orange-500/40 text-orange-300
                         hover:bg-orange-500/25 transition-colors font-mono font-bold text-xs sm:text-sm uppercase tracking-wider"
            >
              <ChevronRight size={16} aria-hidden="true" />
              <span>Niveau Suivant — Crise {crisisLevel + 1}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => router.push('/')}
            className="cursor-pointer flex items-center justify-center gap-2 py-4 px-5 rounded-xl
                       bg-[var(--color-card)] border border-[var(--color-border)] text-slate-200
                       hover:bg-[var(--color-secondary)] hover:text-white transition-colors font-mono text-xs sm:text-sm uppercase tracking-wider"
          >
            <Home size={16} aria-hidden="true" />
            <span>Menu Principal</span>
          </button>
        </motion.div>
      </div>
    </main>
  );
}
