'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  TrendingUp,
  TrendingDown,
  Award,
  ChevronRight,
  Globe,
  Lock,
  AlertTriangle,
  X,
  History,
  Play,
} from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { getRandomSunday, getWeekDates, formatDateShortFr } from '@/lib/dateUtils';
import { formatCurrency, formatPercent } from '@/lib/stockUtils';
import { CRISIS_LEVELS } from '@/data/crisisLevels';
import type { SessionResult } from '@/types';

// ════════════════════════════════════════
// Capital Slider
// ════════════════════════════════════════
const CAPITAL_PRESETS = [1000, 5000, 10000, 25000, 50000, 100000, 500000, 1000000];

function CapitalSelector({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [inputVal, setInputVal] = useState(value.toLocaleString('fr-FR'));

  useEffect(() => {
    setInputVal(value.toLocaleString('fr-FR'));
  }, [value]);

  const handlePreset = (v: number) => {
    onChange(v);
    setInputVal(v.toLocaleString('fr-FR'));
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '');
    setInputVal(raw);
    const num = parseInt(raw, 10);
    if (!isNaN(num) && num >= 1000 && num <= 1_000_000) {
      onChange(num);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <label htmlFor="capital-input" className="sr-only">
          Capital initial en euros (entre 1 000 € et 1 000 000 €)
        </label>
        <input
          id="capital-input"
          type="text"
          inputMode="numeric"
          value={inputVal}
          onChange={handleInput}
          className="w-full bg-[var(--color-primary)] border border-[var(--color-border)] rounded-xl px-4 py-3.5
                     text-[var(--color-foreground)] font-mono text-lg sm:text-xl text-right pr-11 tabular-nums
                     focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]
                     transition-colors duration-200"
          placeholder="10 000"
        />
        <span
          aria-hidden="true"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-muted-foreground)] font-mono text-base"
        >
          €
        </span>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Montants prédéfinis">
        {CAPITAL_PRESETS.map((preset) => {
          const active = value === preset;
          return (
            <button
              key={preset}
              type="button"
              aria-pressed={active}
              onClick={() => handlePreset(preset)}
              className={`cursor-pointer px-3.5 py-2 rounded-lg text-xs font-mono font-medium tabular-nums transition-all duration-200 border
                ${active
                  ? 'bg-emerald-500/15 text-[#00FF88] border-emerald-500/50 shadow-[0_0_12px_rgba(34,197,94,0.18)]'
                  : 'bg-[var(--color-primary)]/70 text-[var(--color-muted-foreground)] border-[var(--color-border)]/70 hover:bg-[var(--color-secondary)] hover:text-white hover:border-slate-500'
                }`}
            >
              {preset >= 1_000_000 ? '1M' : preset >= 1_000 ? `${preset / 1000}k` : preset} €
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ════════════════════════════════════════
// Mode Card
// ════════════════════════════════════════
function ModeCard({
  icon,
  title,
  description,
  features,
  color,
  onClick,
  badge,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  color: string;
  onClick: () => void;
  badge?: string;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className="cursor-pointer relative text-left p-6 sm:p-7 rounded-2xl border border-[var(--color-border)]/80
                 bg-[var(--color-card)] hover:bg-[#13192E] hover:border-slate-500
                 transition-all duration-200 group overflow-hidden flex flex-col justify-between min-w-0 shadow-xl"
    >
      {/* Subtle top-edge accent glow on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${color}1A, transparent 70%)` }}
      />

      {badge && (
        <span className="absolute top-5 right-5 text-xs px-2.5 py-1 rounded-full bg-[var(--color-secondary)] border border-[var(--color-border)] text-slate-300 font-mono tabular-nums">
          {badge}
        </span>
      )}

      <div className="relative z-10">
        <div
          aria-hidden="true"
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-200 group-hover:scale-105"
          style={{ background: `${color}1A`, border: `1px solid ${color}45` }}
        >
          <div style={{ color }}>{icon}</div>
        </div>

        <h3 className="text-[var(--color-foreground)] font-semibold text-xl mb-2 font-serif tracking-tight">
          {title}
        </h3>
        <p className="text-[var(--color-muted-foreground)] text-sm mb-5 leading-relaxed">
          {description}
        </p>

        <ul className="space-y-2">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
              <ChevronRight size={13} aria-hidden="true" style={{ color }} className="flex-shrink-0" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div
        className="relative z-10 mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-sm font-semibold transition-colors"
        style={{ color }}
      >
        <span>Lancer la session</span>
        <ChevronRight
          size={16}
          aria-hidden="true"
          className="group-hover:translate-x-1 transition-transform duration-200"
        />
      </div>
    </motion.button>
  );
}

// ════════════════════════════════════════
// Crisis Mode Modal
// ════════════════════════════════════════
function CrisisModeModal({
  onClose,
  onSelect,
  unlockedLevel,
}: {
  onClose: () => void;
  onSelect: (level: number) => void;
  unlockedLevel: number;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const difficultyColors: Record<number, string> = {
    1: '#22c55e',
    2: '#84cc16',
    3: '#eab308',
    4: '#f97316',
    5: '#ef4444',
  };

  const difficultyLabels: Record<number, string> = {
    1: 'Facile',
    2: 'Modéré',
    3: 'Difficile',
    4: 'Intense',
    5: 'Légendaire',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="crisis-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 12 }}
        transition={{ duration: 0.2 }}
        className="relative bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl
                   w-full max-w-3xl max-h-[85vh] overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-[var(--color-border)]/70 p-5 sm:p-6 flex items-start justify-between gap-4 bg-[var(--color-primary)]/60">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <AlertTriangle size={22} className="text-orange-400 flex-shrink-0" aria-hidden="true" />
              <h2 id="crisis-modal-title" className="text-white font-serif text-xl sm:text-2xl font-bold">
                Mode Crise — 25 Niveaux
              </h2>
            </div>
            <p className="text-[var(--color-muted-foreground)] text-sm">
              Affrontez les pires crises financières de l&apos;histoire. Chaque niveau se débloque à la réussite.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la sélection des crises"
            className="cursor-pointer w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--color-border)] bg-[var(--color-secondary)] text-slate-300 hover:text-white hover:border-slate-400 transition-colors flex-shrink-0"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Crisis list */}
        <div className="overflow-y-auto flex-1 p-3 sm:p-4">
          <div className="grid grid-cols-1 gap-2">
            {CRISIS_LEVELS.map((crisis) => {
              const isUnlocked = crisis.id <= unlockedLevel;
              const color = difficultyColors[crisis.difficulty];

              return (
                <button
                  key={crisis.id}
                  type="button"
                  onClick={() => isUnlocked && onSelect(crisis.id)}
                  disabled={!isUnlocked}
                  className={`flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-xl text-left transition-all duration-200 border
                    ${isUnlocked
                      ? 'cursor-pointer bg-[var(--color-primary)]/60 border-[var(--color-border)]/50 hover:bg-[var(--color-secondary)]/80 hover:border-slate-500'
                      : 'opacity-45 cursor-not-allowed bg-transparent border-transparent'
                    }`}
                >
                  {/* Level number */}
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold font-mono tabular-nums"
                    style={{
                      background: isUnlocked ? `${color}1F` : 'rgba(255,255,255,0.06)',
                      border: `1px solid ${isUnlocked ? color + '55' : 'rgba(255,255,255,0.12)'}`,
                      color: isUnlocked ? color : '#64748b',
                    }}
                  >
                    {crisis.id}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold text-sm truncate">{crisis.name}</span>
                      {!isUnlocked && (
                        <Lock size={13} className="text-slate-500 flex-shrink-0" aria-label="Verrouillé" />
                      )}
                    </div>
                    <div className="text-[var(--color-muted-foreground)] text-xs mt-0.5 truncate">
                      {crisis.subtitle} · {formatDateShortFr(crisis.sundayDate)}
                    </div>
                  </div>

                  {/* Difficulty + Action */}
                  <div className="flex items-center gap-2.5 flex-shrink-0">
                    <span
                      className="text-xs px-2.5 py-1 rounded-full font-mono font-medium"
                      style={{
                        background: `${color}1A`,
                        color,
                        border: `1px solid ${color}45`,
                      }}
                    >
                      {difficultyLabels[crisis.difficulty]}
                    </span>
                    {isUnlocked && (
                      <Play size={14} className="text-slate-400 hidden sm:block" aria-hidden="true" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ════════════════════════════════════════
// Session History Modal
// ════════════════════════════════════════
function HistoryModal({
  sessions,
  onClose,
}: {
  sessions: SessionResult[];
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="history-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 12 }}
        transition={{ duration: 0.2 }}
        className="relative bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl
                   w-full max-w-xl max-h-[80vh] overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-[var(--color-border)]/70 p-5 flex items-center justify-between bg-[var(--color-primary)]/60">
          <div className="flex items-center gap-2.5">
            <History size={20} className="text-[#00FF88]" aria-hidden="true" />
            <h2 id="history-modal-title" className="text-white font-serif text-xl font-bold">
              Historique des sessions
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'historique"
            className="cursor-pointer w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--color-border)] bg-[var(--color-secondary)] text-slate-300 hover:text-white transition-colors"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 space-y-2.5">
          {sessions.length === 0 ? (
            <p className="text-center text-sm text-[var(--color-muted-foreground)] py-8">
              Aucune session enregistrée pour le moment.
            </p>
          ) : (
            sessions.slice(0, 20).map((s) => {
              const isPos = s.gainLossPercent >= 0;
              return (
                <div
                  key={s.id}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--color-primary)]/70 border border-[var(--color-border)]/50"
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                      isPos
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-[#00FF88]'
                        : 'bg-red-500/10 border-red-500/30 text-[#FF4466]'
                    }`}
                  >
                    {isPos ? <TrendingUp size={16} aria-hidden="true" /> : <TrendingDown size={16} aria-hidden="true" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {s.mode === 'crisis' ? `Crise Niveau ${s.crisisLevel}` : 'Voyageur du Temps'}
                    </p>
                    <p className="text-xs font-mono text-[var(--color-muted-foreground)]">
                      {formatDateShortFr(s.date)} · {s.positions.length} position{s.positions.length > 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0 font-mono tabular-nums">
                    <p className={`text-sm font-bold ${isPos ? 'text-[#00FF88]' : 'text-[#FF4466]'}`}>
                      {formatPercent(s.gainLossPercent)}
                    </p>
                    <p className="text-xs text-[var(--color-muted-foreground)]">Score {s.skillScore}/100</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ════════════════════════════════════════
// Home Page
// ════════════════════════════════════════
export default function HomePage() {
  const router = useRouter();
  const {
    initialCapital,
    setInitialCapital,
    setMode,
    startAdventureMode,
    startCrisisLevel,
    setGameDates,
    carryForward,
    setCarryForward,
    gamesPlayed,
    totalSkillScore,
    sessionHistory,
    crisisLevelsUnlocked,
  } = useGameStore();

  const [showCrisisModal, setShowCrisisModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const avgScore = gamesPlayed > 0 ? Math.round(totalSkillScore / gamesPlayed) : 0;

  const handleAdventure = () => {
    const sundayDate = getRandomSunday();
    const weekDates = getWeekDates(sundayDate);
    setMode('adventure');
    startAdventureMode(sundayDate);
    setGameDates(weekDates.sunday, weekDates.mondayOpen, weekDates.fridayClose);
    router.push('/desk');
  };

  const handleCrisisSelect = (level: number) => {
    const crisis = CRISIS_LEVELS.find((c) => c.id === level);
    if (!crisis) return;
    const weekDates = getWeekDates(crisis.sundayDate);
    setMode('crisis');
    startCrisisLevel(level);
    setGameDates(weekDates.sunday, weekDates.mondayOpen, weekDates.fridayClose);
    setShowCrisisModal(false);
    router.push('/desk');
  };

  return (
    <main className="min-h-screen bg-[var(--color-background)] relative overflow-hidden">
      {/* Ambient OLED grid + glow background */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(rgba(34,197,94,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.035) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-emerald-600/12 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] bg-slate-800/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* ── Top bar ── */}
        <header className="flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5 border-b border-white/5 bg-[var(--color-background)]/70 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" aria-hidden="true" />
            <span className="text-[#00FF88] font-mono text-xs tracking-widest uppercase font-semibold">
              Système Actif
            </span>
          </div>

          {mounted && gamesPlayed > 0 && (
            <button
              type="button"
              onClick={() => setShowHistory(true)}
              className="cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-card)] border border-[var(--color-border)]/70 text-slate-300 hover:text-white hover:border-slate-500 text-xs sm:text-sm font-mono tabular-nums transition-colors"
            >
              <Award size={15} className="text-amber-400" aria-hidden="true" />
              <span>
                {gamesPlayed} session{gamesPlayed > 1 ? 's' : ''} · Moy. {avgScore}/100
              </span>
            </button>
          )}
        </header>

        {/* ── Hero ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-10 sm:py-14"
        >
          {/* Title */}
          <div className="text-center mb-10 sm:mb-12 max-w-3xl">
            <div
              className="inline-flex items-center gap-2.5 mb-6 px-4 py-2 rounded-full
                         bg-[var(--color-card)] border border-[var(--color-border)]/70 text-xs sm:text-sm text-slate-300 shadow-sm"
            >
              <Clock size={15} className="text-[#00FF88]" aria-hidden="true" />
              <span>Simulateur de Trading Historique</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-white font-bold leading-[1.08] tracking-tight mb-4">
              TIME TRAVEL
              <br />
              <span className="bg-gradient-to-r from-[#00FF88] via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                INVESTING
              </span>
            </h1>

            <p className="text-[var(--color-muted-foreground)] text-base sm:text-xl max-w-xl mx-auto leading-relaxed">
              Voyagez dans le temps. Lisez la presse du dimanche.
              <br className="hidden sm:block" /> Investissez et comparez votre performance.
            </p>

            <p className="text-slate-400 text-xs sm:text-sm mt-3 font-mono">
              Êtes-vous meilleur que Warren Buffett ?
            </p>
          </div>

          {/* Main content grid */}
          <div className="w-full max-w-5xl space-y-6 sm:space-y-8">
            {/* Capital selector */}
            <section
              aria-labelledby="capital-heading"
              className="bg-[var(--color-card)] border border-[var(--color-border)]/80 rounded-2xl p-5 sm:p-6 shadow-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h2 id="capital-heading" className="text-white font-semibold text-base sm:text-lg">
                    Capital Initial
                  </h2>
                  <p className="text-[var(--color-muted-foreground)] text-sm">
                    Votre mise de départ pour cette session
                  </p>
                </div>
                <div className="sm:text-right">
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-[#00FF88] tabular-nums">
                    {formatCurrency(mounted ? initialCapital : 10000)}
                  </div>
                </div>
              </div>

              <CapitalSelector value={initialCapital} onChange={setInitialCapital} />

              <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={carryForward}
                  aria-label="Reporter le capital généré à la session suivante"
                  onClick={() => setCarryForward(!carryForward)}
                  className={`cursor-pointer w-11 h-6 rounded-full transition-colors relative flex-shrink-0 border
                    ${carryForward
                      ? 'bg-emerald-500 border-emerald-400'
                      : 'bg-[var(--color-secondary)] border-[var(--color-border)]'
                    }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white shadow transition-transform duration-200
                      ${carryForward ? 'translate-x-5' : 'translate-x-1'}`}
                  />
                </button>
                <span className="text-slate-300 text-sm">
                  Reporter le capital généré à la session suivante
                  {carryForward && (
                    <span className="ml-2 text-[#00FF88] text-xs font-mono">· Activé</span>
                  )}
                </span>
              </div>
            </section>

            {/* Mode cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <ModeCard
                icon={<Globe size={22} />}
                title="Voyageur du Temps"
                description="Une semaine aléatoire entre 2010 et 2024. Lisez la presse du dimanche et construisez votre portefeuille."
                features={[
                  "Semaine aléatoire dans 14 ans d'histoire",
                  'Presse du dimanche contextuelle',
                  'Mode chaîne : gardez votre capital',
                  '100 actifs disponibles',
                ]}
                color="#00FF88"
                onClick={handleAdventure}
              />

              <ModeCard
                icon={<AlertTriangle size={22} />}
                title="Mode Crise"
                description="25 niveaux basés sur les plus grandes crises financières. Du plus simple au plus brutal."
                features={[
                  '25 crises historiques authentiques',
                  'Niveaux débloquables progressivement',
                  'Contexte ultra-détaillé',
                  'Classement et score de maîtrise',
                ]}
                color="#F97316"
                onClick={() => setShowCrisisModal(true)}
                badge={`${mounted ? crisisLevelsUnlocked : 1}/25 débloqués`}
              />
            </div>

            {/* Stats bar (if played before) */}
            {mounted && gamesPlayed > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: 'Sessions', value: gamesPlayed },
                  { label: 'Score Moyen', value: `${avgScore}/100` },
                  { label: 'Niveaux Crise', value: `${crisisLevelsUnlocked}/25` },
                  {
                    label: 'Meilleur Résultat',
                    value:
                      sessionHistory.length > 0
                        ? `${sessionHistory.reduce(
                            (best, s) => (s.gainLossPercent > best ? s.gainLossPercent : best),
                            -Infinity
                          ).toFixed(1)}%`
                        : '—',
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-[var(--color-card)] border border-[var(--color-border)]/70 rounded-xl p-4 text-center"
                  >
                    <div className="text-white font-bold text-xl font-mono tabular-nums">{stat.value}</div>
                    <div className="text-[var(--color-muted-foreground)] text-xs mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="text-center pb-6 px-4 text-slate-400 text-xs font-mono">
          Données historiques simulées · Usage éducatif uniquement
        </footer>
      </div>

      {/* Crisis Modal */}
      <AnimatePresence>
        {showCrisisModal && (
          <CrisisModeModal
            onClose={() => setShowCrisisModal(false)}
            onSelect={handleCrisisSelect}
            unlockedLevel={crisisLevelsUnlocked}
          />
        )}
      </AnimatePresence>

      {/* Session History Modal */}
      <AnimatePresence>
        {showHistory && (
          <HistoryModal
            sessions={sessionHistory}
            onClose={() => setShowHistory(false)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
