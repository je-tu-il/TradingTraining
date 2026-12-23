// src/components/results/Leaderboard.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { getLeaderboard, isFirebaseAvailable } from '@/lib/firebase';
import type { LeaderboardEntry } from '@/types';

interface LeaderboardProps {
  currentScore?: number;
  currentPseudo?: string;
}

const RANK_ICONS: Record<number, React.ReactNode> = {
  1: <Trophy size={16} className="text-amber-400 mx-auto" aria-hidden="true" />,
  2: <Medal size={16} className="text-slate-300 mx-auto" aria-hidden="true" />,
  3: <Medal size={16} className="text-amber-600 mx-auto" aria-hidden="true" />,
};

export default function Leaderboard({ currentPseudo }: LeaderboardProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [firebaseAvailable] = useState(isFirebaseAvailable());

  useEffect(() => {
    if (!firebaseAvailable) {
      setLoading(false);
      return;
    }

    const loadLeaderboard = async () => {
      setLoading(true);
      const data = await getLeaderboard(20);
      setEntries(data);
      setLoading(false);
    };

    loadLeaderboard();
  }, [firebaseAvailable]);

  if (!firebaseAvailable) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)]/70 text-[var(--color-muted-foreground)]">
        <WifiOff size={18} className="flex-shrink-0" aria-hidden="true" />
        <div>
          <p className="text-sm font-medium text-slate-300">Classement mondial hors ligne</p>
          <p className="text-xs text-[var(--color-muted-foreground)]">
            Configurez Firebase dans .env.local pour activer le classement en ligne.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Classement mondial"
      className="bg-[var(--color-card)] border border-[var(--color-border)]/80 rounded-2xl overflow-hidden shadow-xl"
    >
      <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[var(--color-border)]/60">
        <div className="flex items-center gap-2.5">
          <Trophy size={18} className="text-amber-400" aria-hidden="true" />
          <h3 className="text-white font-semibold">Classement Mondial</h3>
        </div>
        <div className="flex items-center gap-1.5 text-[#00FF88] text-xs font-mono">
          <Wifi size={14} aria-hidden="true" />
          <span>En direct</span>
        </div>
      </div>

      {loading ? (
        <div className="p-8 text-center">
          <RefreshCw size={20} className="text-slate-400 animate-spin mx-auto mb-2" aria-hidden="true" />
          <p className="text-[var(--color-muted-foreground)] text-sm">Chargement...</p>
        </div>
      ) : entries.length === 0 ? (
        <div className="p-8 text-center">
          <Star size={24} className="text-slate-500 mx-auto mb-2" aria-hidden="true" />
          <p className="text-[var(--color-muted-foreground)] text-sm">Soyez le premier à vous classer !</p>
        </div>
      ) : (
        <div className="divide-y divide-white/5">
          {entries.map((entry, idx) => {
            const rank = idx + 1;
            const isCurrentUser = entry.pseudo === currentPseudo;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.04 }}
                className={`flex items-center gap-3 px-4 sm:px-5 py-3.5 transition-colors
                  ${isCurrentUser ? 'bg-emerald-500/10' : 'hover:bg-slate-800/40'}`}
              >
                {/* Rank */}
                <div className="w-8 text-center flex-shrink-0">
                  {RANK_ICONS[rank] ?? (
                    <span className="text-[var(--color-muted-foreground)] font-mono text-sm tabular-nums">
                      {rank}
                    </span>
                  )}
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${isCurrentUser ? 'text-[#00FF88]' : 'text-white'}`}>
                    {entry.pseudo}
                    {isCurrentUser && <span className="ml-2 text-xs text-emerald-300">· Vous</span>}
                  </p>
                  <p className="text-xs text-[var(--color-muted-foreground)]">
                    {entry.gamesPlayed} session{entry.gamesPlayed > 1 ? 's' : ''} · {entry.rank}
                  </p>
                </div>

                {/* Score */}
                <div className="text-right flex-shrink-0 font-mono tabular-nums">
                  <p className="text-sm font-semibold text-white">{Math.round(entry.totalScore)}</p>
                  <p className="text-xs text-[#00FF88]">+{entry.bestGain.toFixed(1)}% best</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
