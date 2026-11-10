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
  1: <Trophy size={16} className="text-yellow-400" />,
  2: <Medal size={16} className="text-gray-300" />,
  3: <Medal size={16} className="text-amber-600" />,
};

export default function Leaderboard({ currentScore, currentPseudo }: LeaderboardProps) {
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
      <div className="flex items-center gap-3 p-4 rounded-xl bg-white/3 border border-white/8 text-gray-500">
        <WifiOff size={16} />
        <div>
          <p className="text-sm">Leaderboard désactivé</p>
          <p className="text-xs text-gray-600">Configurez Firebase dans .env.local pour activer</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-white/8">
        <div className="flex items-center gap-2">
          <Trophy size={18} className="text-yellow-400" />
          <h3 className="text-white font-medium">Classement Mondial</h3>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Wifi size={14} />
          <span className="text-xs">En direct</span>
        </div>
      </div>

      {loading ? (
        <div className="p-8 text-center">
          <RefreshCw size={20} className="text-gray-600 animate-spin mx-auto mb-2" />
          <p className="text-gray-600 text-sm">Chargement...</p>
        </div>
      ) : entries.length === 0 ? (
        <div className="p-8 text-center">
          <Star size={24} className="text-gray-700 mx-auto mb-2" />
          <p className="text-gray-500 text-sm">Soyez le premier à vous classer !</p>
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
                transition={{ delay: idx * 0.05 }}
                className={`flex items-center gap-3 px-4 py-3 
                  ${isCurrentUser ? 'bg-terminal-green/5' : 'hover:bg-white/3'}
                  transition-colors`}
              >
                {/* Rank */}
                <div className="w-8 text-center flex-shrink-0">
                  {RANK_ICONS[rank] ?? (
                    <span className="text-gray-600 font-mono text-sm">{rank}</span>
                  )}
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${isCurrentUser ? 'text-terminal-green' : 'text-white'}`}>
                    {entry.pseudo}
                    {isCurrentUser && <span className="ml-2 text-xs text-terminal-green/60">· Vous</span>}
                  </p>
                  <p className="text-xs text-gray-600">
                    {entry.gamesPlayed} session{entry.gamesPlayed > 1 ? 's' : ''} · {entry.rank}
                  </p>
                </div>

                {/* Score */}
                <div className="text-right flex-shrink-0">
                  <p className="font-mono text-sm text-white">{Math.round(entry.totalScore)}</p>
                  <p className="text-xs text-terminal-green">
                    +{entry.bestGain.toFixed(1)}% best
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
