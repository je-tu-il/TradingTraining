'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, Monitor, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { formatNewspaperDate, formatDateShortFr } from '@/lib/dateUtils';
import { formatCurrency } from '@/lib/stockUtils';
import type { DayNewspaper } from '@/types';

import Newspaper from './Newspaper';
import Computer from './Computer';
import DeskDecor from './DeskDecor';
import TradingTerminal from '@/components/trading/TradingTerminal';

// ════════════════════════════════════════
// Props
// ════════════════════════════════════════
interface DeskSceneProps {
  sundayDate: string;
  mode: 'adventure' | 'crisis';
  crisisLevel?: number;
  newsData: DayNewspaper | null;
}

// ════════════════════════════════════════
// Wall Calendar
// ════════════════════════════════════════
function WallCalendar({ dateStr }: { dateStr: string }) {
  const date = new Date(dateStr + 'T00:00:00');
  const dayNumber = date.getDate();
  const monthName = date.toLocaleDateString('fr-FR', { month: 'long' }).toUpperCase();
  const dayName = 'DIMANCHE';

  return (
    <div
      aria-label={`Calendrier mural : Dimanche ${dayNumber} ${monthName}`}
      className="w-36 sm:w-44 bg-[#f4ecd8] rounded-sm shadow-2xl border border-stone-400 -rotate-1 overflow-hidden select-none"
    >
      <div className="bg-red-800 text-white text-center py-1.5 sm:py-2 font-bold text-[11px] sm:text-xs tracking-[0.28em] border-b-2 border-red-950">
        {monthName}
      </div>
      <div className="py-3 sm:py-4 flex flex-col items-center justify-center relative">
        <span className="text-stone-600 font-bold text-[10px] sm:text-xs tracking-widest mb-0.5">{dayName}</span>
        <span className="text-4xl sm:text-5xl font-serif text-stone-900 font-bold leading-none tabular-nums">
          {dayNumber}
        </span>
      </div>
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 flex justify-around px-4">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-stone-400/40 -mt-1" />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════
// Bottom Status Bar
// ════════════════════════════════════════
function StatusBar({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const { availableCapital, initialCapital, portfolio } = useGameStore();
  const posCount = Object.keys(portfolio).length;
  const invested = initialCapital - availableCapital;
  const investedPct = initialCapital > 0 ? (invested / initialCapital) * 100 : 0;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40
                 bg-[#020617]/90 backdrop-blur-md border-t border-[var(--color-border)]/70
                 py-3 px-4 sm:px-6 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4"
    >
      {/* Capital info */}
      <div className="flex items-center gap-4 sm:gap-8 font-mono text-xs sm:text-sm tabular-nums">
        <div>
          <span className="text-[var(--color-muted-foreground)] text-[10px] sm:text-xs uppercase tracking-wider block">
            Disponible
          </span>
          <span className="text-[#00FF88] font-bold">{formatCurrency(availableCapital)}</span>
        </div>
        <div>
          <span className="text-[var(--color-muted-foreground)] text-[10px] sm:text-xs uppercase tracking-wider block">
            Investi
          </span>
          <span className="text-white">{formatCurrency(invested)}</span>
        </div>
        <div>
          <span className="text-[var(--color-muted-foreground)] text-[10px] sm:text-xs uppercase tracking-wider block">
            Positions
          </span>
          <span className="text-white">{posCount}</span>
        </div>
        {/* Progress bar */}
        <div className="hidden md:block w-32">
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#00FF88] rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, investedPct)}%` }}
            />
          </div>
          <span className="text-slate-400 text-[11px] mt-0.5 block">{investedPct.toFixed(0)}% alloué</span>
        </div>
      </div>

      {/* CTA */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onOpenTerminal}
        className="cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wider
                   bg-[#00FF88] text-slate-950 hover:bg-[#00CC6A] transition-colors
                   shadow-[0_0_20px_rgba(0,255,136,0.25)]"
      >
        <Monitor size={16} aria-hidden="true" />
        Ouvrir le terminal
      </motion.button>
    </div>
  );
}

// ════════════════════════════════════════
// Main DeskScene
// ════════════════════════════════════════
export default function DeskScene({
  sundayDate,
  mode,
  crisisLevel,
  newsData,
}: DeskSceneProps) {
  const router = useRouter();
  const { isComputerOpen, openComputer, closeComputer } = useGameStore();
  const [zIndices, setZIndices] = useState({ financial: 13, international: 12, tech: 11 });
  const [showHint, setShowHint] = useState(true);

  const handleBringToFront = useCallback((type: 'financial' | 'international' | 'tech') => {
    setZIndices((prev) => {
      const max = Math.max(prev.financial, prev.international, prev.tech);
      return { ...prev, [type]: max + 1 };
    });
    setShowHint(false);
  }, []);

  const handleOpenTerminal = () => {
    openComputer();
    setShowHint(false);
  };

  return (
    <div className="fixed inset-0 overflow-hidden select-none flex flex-col">
      {/* ── WALL AREA ── */}
      <header
        className="relative flex-shrink-0 z-10 overflow-hidden px-4 sm:px-6 pt-4 pb-3 flex flex-col items-center justify-center lg:h-[32vh]"
        style={{
          background:
            'radial-gradient(ellipse at 80% 90%, rgba(34, 197, 94, 0.08) 0%, transparent 60%), radial-gradient(circle at 50% 10%, #3a2212 0%, #170d06 100%)',
          borderBottom: '6px solid #140b04',
          boxShadow: '0 12px 50px rgba(0,0,0,0.75)',
        }}
      >
        {/* Wall texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#ffffff 0.5px, transparent 0.5px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(0,0,0,0.2) 40px, rgba(0,0,0,0.2) 41px)',
            backgroundSize: '16px 16px, auto',
          }}
        />

        {/* Top navigation row */}
        <div className="w-full flex items-center justify-between mb-2 lg:mb-0 lg:absolute lg:top-5 lg:left-0 lg:px-5 z-20">
          <button
            type="button"
            onClick={() => router.push('/')}
            aria-label="Retour à l'accueil"
            className="cursor-pointer flex items-center gap-2 text-slate-200 hover:text-white transition-colors group"
          >
            <div className="w-9 h-9 rounded-full bg-black/50 flex items-center justify-center border border-white/20 group-hover:border-white/50 transition-colors">
              <ArrowLeft size={16} aria-hidden="true" />
            </div>
            <span className="text-xs uppercase tracking-wider font-medium">Accueil</span>
          </button>

          <div
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold uppercase tracking-widest border
              ${
                mode === 'crisis'
                  ? 'bg-red-950/80 border-red-500/60 text-red-200'
                  : 'bg-emerald-950/80 border-emerald-500/60 text-emerald-200'
              }`}
          >
            {mode === 'crisis' ? `Crise — Niveau ${crisisLevel}` : 'Mode Aventure'}
          </div>
        </div>

        {/* Wall calendar & date */}
        <div className="relative z-10 flex flex-col items-center gap-2">
          <WallCalendar dateStr={sundayDate} />
          <div className="text-amber-100/80 text-xs tracking-widest font-mono uppercase text-center">
            {formatNewspaperDate(sundayDate)}
          </div>
        </div>
      </header>

      {/* ── DESK SURFACE ── */}
      <main
        className="relative flex-1 overflow-y-auto lg:overflow-hidden pb-24 lg:pb-16"
        style={{
          background: `
            repeating-linear-gradient(88deg, transparent, transparent 1px, rgba(0,0,0,0.04) 1px, rgba(0,0,0,0.04) 2px),
            repeating-linear-gradient(2deg, transparent, transparent 40px, rgba(255,255,255,0.015) 40px, rgba(255,255,255,0.015) 41px),
            linear-gradient(160deg,
              #9B7346 0%, #C49A6C 8%, #A67B50 18%,
              #8B5E3C 30%, #C4904A 42%, #A67B50 55%,
              #8B6040 68%, #B8885A 80%, #9B7346 92%, #8B6040 100%
            )
          `,
          boxShadow: 'inset 0 20px 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Decorative items on desktop */}
        <div className="hidden lg:block">
          <DeskDecor />
        </div>

        {/* Hint tooltip */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative lg:absolute lg:top-3 lg:left-1/2 lg:-translate-x-1/2 z-30 mx-4 mt-3 lg:mx-0 lg:mt-0
                         flex items-center justify-between lg:justify-center gap-2 px-4 py-2 rounded-full
                         bg-slate-950/85 backdrop-blur-md border border-white/15
                         text-slate-100 text-xs sm:text-sm font-medium shadow-xl"
            >
              <div className="flex items-center gap-2">
                <BookOpen size={14} className="text-[#00FF88] flex-shrink-0" aria-hidden="true" />
                <span>Lisez la presse du dimanche, puis ouvrez le terminal de trading</span>
              </div>
              <button
                type="button"
                onClick={() => setShowHint(false)}
                aria-label="Fermer l'astuce"
                className="cursor-pointer ml-2 p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={13} aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── RESPONSIVE GRID LAYOUT (< lg) ── */}
        <div className="lg:hidden p-4 sm:p-6 space-y-6">
          <section aria-label="Journaux du dimanche">
            <h2 className="text-xs font-mono uppercase tracking-widest text-amber-100/90 mb-3 font-semibold drop-shadow">
              Presse du Dimanche
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Newspaper
                type="financial"
                newsData={newsData}
                initialPosition={{ x: 0, y: 0 }}
                zIndex={zIndices.financial}
                onBringToFront={() => handleBringToFront('financial')}
                layout="grid"
              />
              <Newspaper
                type="international"
                newsData={newsData}
                initialPosition={{ x: 0, y: 0 }}
                zIndex={zIndices.international}
                onBringToFront={() => handleBringToFront('international')}
                layout="grid"
              />
              <Newspaper
                type="tech"
                newsData={newsData}
                initialPosition={{ x: 0, y: 0 }}
                zIndex={zIndices.tech}
                onBringToFront={() => handleBringToFront('tech')}
                layout="grid"
              />
            </div>
          </section>

          <section aria-label="Terminal de trading">
            <h2 className="text-xs font-mono uppercase tracking-widest text-amber-100/90 mb-3 font-semibold drop-shadow">
              Poste de Trading
            </h2>
            <Computer
              onOpen={handleOpenTerminal}
              sessionDate={formatDateShortFr(sundayDate)}
            />
          </section>
        </div>

        {/* ── DESKTOP FREE-FORM DESK LAYOUT (>= lg) ── */}
        <div className="hidden lg:block relative w-full h-full">
          {/* Newspapers (left area) */}
          <div className="absolute left-0 top-0" style={{ width: '55%', height: '85%' }}>
            <Newspaper
              type="tech"
              newsData={newsData}
              initialPosition={{ x: 32, y: 170 }}
              zIndex={zIndices.tech}
              onBringToFront={() => handleBringToFront('tech')}
            />
            <Newspaper
              type="international"
              newsData={newsData}
              initialPosition={{ x: 155, y: 65 }}
              zIndex={zIndices.international}
              onBringToFront={() => handleBringToFront('international')}
            />
            <Newspaper
              type="financial"
              newsData={newsData}
              initialPosition={{ x: 295, y: 20 }}
              zIndex={zIndices.financial}
              onBringToFront={() => handleBringToFront('financial')}
            />
          </div>

          {/* Computer (right area) */}
          <div className="absolute right-8 xl:right-14 top-6 w-[410px] xl:w-[440px]">
            <Computer
              onOpen={handleOpenTerminal}
              sessionDate={formatDateShortFr(sundayDate)}
            />
          </div>
        </div>
      </main>

      {/* ── STATUS BAR ── */}
      <StatusBar onOpenTerminal={handleOpenTerminal} />

      {/* ── TRADING TERMINAL OVERLAY ── */}
      <AnimatePresence>
        {isComputerOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100]"
          >
            <TradingTerminal onClose={closeComputer} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
