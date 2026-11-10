'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, Monitor, Info } from 'lucide-react';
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
  // Parse day, month name and day number from dateStr
  const date = new Date(dateStr + 'T00:00:00');
  const dayNumber = date.getDate();
  const monthName = date.toLocaleDateString('fr-FR', { month: 'long' }).toUpperCase();
  const dayName = 'DIMANCHE';

  return (
    <div className="absolute top-8 left-1/2 -translate-x-1/2 w-44 bg-[#f4ecd8] rounded-sm shadow-2xl border border-gray-400 -rotate-1 z-10 overflow-hidden select-none">
      <div className="bg-red-800 text-white text-center py-2 font-bold text-xs tracking-[0.3em] border-b-2 border-red-900">
        {monthName}
      </div>
      <div className="py-4 flex flex-col items-center justify-center">
        <span className="text-gray-500 font-bold text-xs tracking-widest mb-1">{dayName}</span>
        <span className="text-5xl font-serif text-gray-800 font-bold leading-none">{dayNumber}</span>
      </div>
      {/* Spiral holes */}
      <div className="absolute top-0 left-0 right-0 flex justify-around px-4">
        {[0,1,2,3,4].map(i => (
          <div key={i} className="w-2 h-2 rounded-full bg-gray-400/30 -mt-1" />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════
// Bottom Status Bar
// ════════════════════════════════════════
function StatusBar({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const { availableCapital, initialCapital, portfolio, openComputer } = useGameStore();
  const posCount = Object.keys(portfolio).length;
  const invested = initialCapital - availableCapital;
  const investedPct = initialCapital > 0 ? (invested / initialCapital) * 100 : 0;

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 
                    bg-black/85 backdrop-blur-md border-t border-white/10 
                    py-3 px-6 flex items-center justify-between gap-4">
      {/* Capital info */}
      <div className="flex items-center gap-8 font-mono text-sm">
        <div>
          <span className="text-gray-500 text-xs uppercase tracking-wider block">Capital disponible</span>
          <span className="text-terminal-green font-bold">{formatCurrency(availableCapital)}</span>
        </div>
        <div>
          <span className="text-gray-500 text-xs uppercase tracking-wider block">Investi</span>
          <span className="text-white">{formatCurrency(invested)}</span>
        </div>
        <div>
          <span className="text-gray-500 text-xs uppercase tracking-wider block">Positions</span>
          <span className="text-white">{posCount}</span>
        </div>
        {/* Progress bar */}
        <div className="hidden md:block w-32">
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-terminal-green/70 rounded-full transition-all"
              style={{ width: `${Math.min(100, investedPct)}%` }}
            />
          </div>
          <span className="text-gray-600 text-xs mt-0.5 block">{investedPct.toFixed(0)}% alloué</span>
        </div>
      </div>

      {/* CTA */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={onOpenTerminal}
        className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm uppercase tracking-wider
                   bg-terminal-green text-black hover:bg-terminal-greenDim transition-colors
                   shadow-[0_0_20px_rgba(0,255,136,0.25)]"
      >
        <Monitor size={16} />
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
    <div className="fixed inset-0 overflow-hidden select-none" style={{ fontFamily: 'Inter, sans-serif' }}>

      {/* ── WALL AREA (top 35%) ── */}
      <div
        className="absolute top-0 left-0 right-0 z-0 overflow-hidden"
        style={{
          height: '35vh',
          background: 'radial-gradient(ellipse at 80% 90%, rgba(74, 246, 38, 0.08) 0%, transparent 60%), radial-gradient(circle at 50% 10%, #3a2212 0%, #170d06 100%)',
          borderBottom: '6px solid #140b04',
          boxShadow: '0 12px 50px rgba(0,0,0,0.75)',
        }}
      >
        {/* Wall luxury wood & brick subtle texture */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(#ffffff 0.5px, transparent 0.5px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(0,0,0,0.2) 40px, rgba(0,0,0,0.2) 41px)`,
            backgroundSize: '16px 16px, auto',
          }}
        />

        {/* Back button */}
        <button
          onClick={() => router.push('/')}
          className="absolute top-5 left-5 z-20 flex items-center gap-2 
                     text-gray-500 hover:text-gray-200 transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center 
                          border border-gray-700 group-hover:border-gray-500 transition-colors">
            <ArrowLeft size={16} />
          </div>
          <span className="text-xs uppercase tracking-wider">Accueil</span>
        </button>

        {/* Mode badge */}
        <div className="absolute top-5 right-5 z-20">
          <div className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-widest border
            ${mode === 'crisis'
              ? 'bg-red-900/60 border-red-500/50 text-red-300'
              : 'bg-emerald-900/60 border-emerald-500/50 text-emerald-300'
            }`}
          >
            {mode === 'crisis' ? `Crise — Niveau ${crisisLevel}` : 'Mode Aventure'}
          </div>
        </div>

        {/* Wall calendar */}
        <WallCalendar dateStr={sundayDate} />

        {/* Date subtitle */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-600 text-xs tracking-widest font-mono uppercase">
          {formatNewspaperDate(sundayDate)}
        </div>
      </div>

      {/* ── DESK SURFACE (bottom 65%) ── */}
      <div
        className="absolute left-0 right-0 bottom-0 z-0"
        style={{
          top: '35vh',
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
        {/* Decorative items */}
        <DeskDecor />

        {/* Hint tooltip */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-3 left-1/2 -translate-x-1/2 z-50
                         flex items-center gap-2 px-5 py-2 rounded-full
                         bg-black/70 backdrop-blur-sm border border-white/10 
                         text-white/80 text-sm font-medium shadow-xl"
            >
              <BookOpen size={14} className="text-terminal-green flex-shrink-0" />
              <span>Lisez les journaux du dimanche, puis cliquez sur l&apos;ordinateur</span>
              <button onClick={() => setShowHint(false)} className="ml-2 text-gray-600 hover:text-white">
                <Info size={12} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── NEWSPAPERS (left area) ── */}
        <div className="absolute left-0 top-0" style={{ width: '55%', height: '85%' }}>
          <Newspaper
            type="tech"
            newsData={newsData}
            initialPosition={{ x: 30, y: 180 }}
            zIndex={zIndices.tech}
            onBringToFront={() => handleBringToFront('tech')}
          />
          <Newspaper
            type="international"
            newsData={newsData}
            initialPosition={{ x: 150, y: 70 }}
            zIndex={zIndices.international}
            onBringToFront={() => handleBringToFront('international')}
          />
          <Newspaper
            type="financial"
            newsData={newsData}
            initialPosition={{ x: 300, y: 20 }}
            zIndex={zIndices.financial}
            onBringToFront={() => handleBringToFront('financial')}
          />
        </div>

        {/* ── COMPUTER (right area) ── */}
        <div className="absolute right-12 top-4">
          <Computer
            onOpen={handleOpenTerminal}
            sessionDate={formatDateShortFr(sundayDate)}
          />
        </div>
      </div>

      {/* ── STATUS BAR ── */}
      <StatusBar onOpenTerminal={handleOpenTerminal} />

      {/* ── TRADING TERMINAL OVERLAY (CRT Zoom-in Animation) ── */}
      <AnimatePresence>
        {isComputerOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.28, x: '24%', y: '16%', filter: 'brightness(3) contrast(1.5) blur(6px)' }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0, filter: 'brightness(1) contrast(1) blur(0px)' }}
            exit={{ opacity: 0, scale: 0.65, x: '15%', y: '10%', filter: 'brightness(0.1) blur(6px)' }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100]"
          >
            <TradingTerminal onClose={closeComputer} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
