'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock, TrendingUp, Zap, Award, ChevronRight,
  Globe, BarChart2, Shield, AlertTriangle, Info
} from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { getRandomSunday, getWeekDates, formatDateShortFr } from '@/lib/dateUtils';
import { formatCurrency } from '@/lib/stockUtils';
import { CRISIS_LEVELS } from '@/data/crisisLevels';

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
  const [inputVal, setInputVal] = useState(value.toString());

  const handlePreset = (v: number) => {
    onChange(v);
    setInputVal(v.toLocaleString('fr-FR'));
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\s/g, '').replace(/[^0-9]/g, '');
    setInputVal(raw);
    const num = parseInt(raw);
    if (!isNaN(num) && num >= 1000 && num <= 1_000_000) {
      onChange(num);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={inputVal}
            onChange={handleInput}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 
                       text-white font-mono text-lg text-right pr-10
                       focus:outline-none focus:border-terminal-green/50 focus:bg-white/8
                       transition-all"
            placeholder="10 000"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-mono">€</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CAPITAL_PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => handlePreset(preset)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all
              ${value === preset
                ? 'bg-terminal-green/20 text-terminal-green border border-terminal-green/40'
                : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white'
              }`}
          >
            {preset >= 1_000_000 ? '1M' : preset >= 1_000 ? `${preset / 1000}k` : preset}€
          </button>
        ))}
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
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="trading-mode-card relative text-left p-6 rounded-2xl border border-white/10 
                 bg-white/5 backdrop-blur-sm hover:bg-white/8 
                 transition-all group overflow-hidden"
    >
      {/* Gradient glow on hover */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
        style={{ background: `radial-gradient(circle at 50% 0%, ${color}15, transparent 70%)` }}
      />

      {badge && (
        <span className="absolute top-4 right-4 text-xs px-2 py-0.5 rounded-full bg-white/10 text-gray-400 font-mono">
          {badge}
        </span>
      )}

      <div className="relative z-10">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{ background: `${color}20`, border: `1px solid ${color}40` }}
        >
          <div style={{ color }}>{icon}</div>
        </div>

        <h3 className="text-white font-semibold text-xl mb-2 font-serif">{title}</h3>
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">{description}</p>

        <ul className="space-y-1.5">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-gray-500">
              <ChevronRight size={12} style={{ color }} />
              {f}
            </li>
          ))}
        </ul>

        <div
          className="mt-5 flex items-center gap-2 text-sm font-medium transition-all"
          style={{ color }}
        >
          <span>Commencer</span>
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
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
  const difficultyColors: Record<number, string> = {
    1: '#22c55e', 2: '#84cc16', 3: '#eab308', 4: '#f97316', 5: '#ef4444',
  };

  const difficultyLabels: Record<number, string> = {
    1: 'Facile', 2: 'Modéré', 3: 'Difficile', 4: 'Intense', 5: 'Légendaire',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-[#0d1117] border border-white/10 rounded-2xl 
                   w-full max-w-3xl max-h-[80vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-white/10 p-6">
          <div className="flex items-center gap-3 mb-1">
            <AlertTriangle size={24} className="text-orange-400" />
            <h2 className="text-white font-serif text-2xl">Mode Crise — 25 Niveaux</h2>
          </div>
          <p className="text-gray-400 text-sm">
            Affrontez les pires crises financières de l&apos;histoire. Chaque niveau se débloque à la réussite.
          </p>
        </div>

        {/* Crisis list */}
        <div className="overflow-y-auto max-h-[calc(80vh-160px)] p-4">
          <div className="grid grid-cols-1 gap-2">
            {CRISIS_LEVELS.map((crisis) => {
              const isUnlocked = crisis.id <= unlockedLevel;
              const color = difficultyColors[crisis.difficulty];

              return (
                <motion.button
                  key={crisis.id}
                  whileHover={isUnlocked ? { x: 4 } : {}}
                  onClick={() => isUnlocked && onSelect(crisis.id)}
                  disabled={!isUnlocked}
                  className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all
                    ${isUnlocked
                      ? 'hover:bg-white/5 cursor-pointer'
                      : 'opacity-40 cursor-not-allowed'
                    }`}
                >
                  {/* Level number */}
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center 
                               text-sm font-bold font-mono"
                    style={{
                      background: isUnlocked ? `${color}20` : '#ffffff10',
                      border: `1px solid ${isUnlocked ? color + '40' : '#ffffff20'}`,
                      color: isUnlocked ? color : '#666',
                    }}
                  >
                    {crisis.id}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium text-sm">{crisis.name}</span>
                      {!isUnlocked && (
                        <Shield size={12} className="text-gray-600" />
                      )}
                    </div>
                    <div className="text-gray-500 text-xs mt-0.5 truncate">
                      {crisis.subtitle} · {formatDateShortFr(crisis.sundayDate)}
                    </div>
                  </div>

                  {/* Difficulty */}
                  <div className="flex-shrink-0 text-right">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-mono"
                      style={{
                        background: `${color}20`,
                        color,
                        border: `1px solid ${color}40`,
                      }}
                    >
                      {difficultyLabels[crisis.difficulty]}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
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

  if (!mounted) return null;

  return (
    <main className="trading-home min-h-screen bg-[#050810] relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Stars */}
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() < 0.3 ? 2 : 1,
              height: Math.random() < 0.3 ? 2 : 1,
              top: `${Math.random() * 60}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.1 + Math.random() * 0.4,
              animation: `pulse ${2 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-900/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* ── Top bar ── */}
        <div className="flex items-center justify-between px-8 py-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-terminal-green animate-pulse" />
            <span className="text-terminal-green font-mono text-xs tracking-widest uppercase">
              Système Actif
            </span>
          </div>

          {gamesPlayed > 0 && (
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-300 text-sm transition-colors"
            >
              <Award size={16} />
              <span>{gamesPlayed} session{gamesPlayed > 1 ? 's' : ''} · Score moy. {avgScore}/100</span>
            </button>
          )}
        </div>

        {/* ── Hero ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex-1 flex flex-col items-center justify-center px-8 py-12"
        >
          {/* Title */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-full
                         bg-white/5 border border-white/10 text-sm text-gray-400"
            >
              <Clock size={16} className="text-terminal-green" />
              <span>Simulateur de Trading Historique</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="font-serif text-5xl md:text-7xl text-white font-bold leading-tight mb-4"
            >
              TIME TRAVEL
              <br />
              <span
                className="bg-gradient-to-r from-terminal-green via-emerald-400 to-cyan-400 
                           bg-clip-text text-transparent"
              >
                INVESTING
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-gray-400 text-xl max-w-xl mx-auto leading-relaxed"
            >
              Voyagez dans le temps. Lisez la presse du dimanche.
              <br />
              Investissez. Découvrez vos résultats.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-gray-600 text-sm mt-3 font-mono"
            >
              Êtes-vous meilleur que Warren Buffett ?
            </motion.p>
          </div>

          {/* Main content grid */}
          <div className="w-full max-w-5xl space-y-8">
            {/* Capital selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white/3 border border-white/8 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-white font-medium">Capital Initial</h2>
                  <p className="text-gray-500 text-sm">Votre mise de départ pour cette session</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold font-mono text-terminal-green">
                    {formatCurrency(initialCapital)}
                  </div>
                </div>
              </div>

              <CapitalSelector value={initialCapital} onChange={setInitialCapital} />

              <div className="mt-4 flex items-center gap-3">
                <button
                  onClick={() => setCarryForward(!carryForward)}
                  className={`w-10 h-5 rounded-full transition-all relative flex-shrink-0
                    ${carryForward ? 'bg-terminal-green' : 'bg-white/10'}`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all
                      ${carryForward ? 'left-5' : 'left-0.5'}`}
                  />
                </button>
                <span className="text-gray-400 text-sm">
                  Reporter le capital généré à la session suivante
                  {carryForward && (
                    <span className="ml-2 text-terminal-green text-xs">· Activé</span>
                  )}
                </span>
              </div>
            </motion.div>

            {/* Mode cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              <ModeCard
                icon={<Globe size={22} />}
                title="Voyageur du Temps"
                description="Une semaine aléatoire entre 2010 et 2024. Lisez la presse du dimanche et construisez votre portefeuille."
                features={[
                  'Semaine aléatoire dans 14 ans d\'histoire',
                  'Presse du dimanche contextuelle',
                  'Mode chaîne : gardez votre capital',
                  '100 actifs disponibles',
                ]}
                color="#00ff88"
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
                color="#f97316"
                onClick={() => setShowCrisisModal(true)}
                badge={`${crisisLevelsUnlocked}/25 débloqués`}
              />
            </motion.div>

            {/* Stats bar (if played before) */}
            {gamesPlayed > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="grid grid-cols-4 gap-4"
              >
                {[
                  { label: 'Sessions', value: gamesPlayed },
                  { label: 'Score Moyen', value: `${avgScore}/100` },
                  { label: 'Niveaux Crise', value: `${crisisLevelsUnlocked}/25` },
                  {
                    label: 'Meilleur Résultat',
                    value: sessionHistory.length > 0
                      ? `${sessionHistory.reduce((best, s) => s.gainLossPercent > best ? s.gainLossPercent : best, -Infinity).toFixed(1)}%`
                      : '—',
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/3 border border-white/8 rounded-xl p-4 text-center"
                  >
                    <div className="text-white font-bold text-xl font-mono">{stat.value}</div>
                    <div className="text-gray-500 text-xs mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Footer */}
        <div className="text-center pb-6 text-gray-700 text-xs font-mono">
          Données historiques simulées · Usage éducatif uniquement
        </div>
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
    </main>
  );
}
