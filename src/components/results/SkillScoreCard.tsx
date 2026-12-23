import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface SkillScoreCardProps {
  score: number;
  rank: string;
  color: string;
  details?: string[];
}

export default function SkillScoreCard({ score, rank, color, details }: SkillScoreCardProps) {
  const [displayScore, setDisplayScore] = useState(score);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayScore(score);
      return;
    }

    let frameId = 0;
    let start = 0;
    const duration = 900;
    const increment = score / (duration / 16);

    const animate = () => {
      start += increment;
      if (start < score) {
        setDisplayScore(Math.floor(start));
        frameId = requestAnimationFrame(animate);
      } else {
        setDisplayScore(score);
      }
    };

    setDisplayScore(0);
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [score]);

  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-between w-full p-5 sm:p-6 bg-[var(--color-primary)]/80 border border-[var(--color-border)]/70 rounded-2xl shadow-xl relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"
      />

      <h4 className="text-slate-300 font-medium mb-4 uppercase tracking-wider text-xs font-mono">
        Skill Score &amp; Analyse
      </h4>

      <div
        role="img"
        aria-label={`Score de maîtrise : ${score} sur 100, rang ${rank}`}
        className="relative w-36 h-36 flex items-center justify-center"
      >
        <svg viewBox="0 0 144 144" className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-lg">
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="rgba(148,163,184,0.14)"
            strokeWidth="10"
            fill="none"
          />
          <motion.circle
            cx="72"
            cy="72"
            r={radius}
            stroke={color}
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ strokeDasharray: circumference }}
          />
        </svg>

        <div className="flex flex-col items-center justify-center z-10">
          <span
            className="text-4xl font-black font-mono tabular-nums"
            style={{ color, textShadow: `0 0 18px ${color}66` }}
          >
            {displayScore}
          </span>
          <span className="text-[var(--color-muted-foreground)] text-[10px] font-bold uppercase tracking-widest font-mono">
            / 100
          </span>
        </div>
      </div>

      <div className="text-center mt-4">
        <span className="text-[11px] text-[var(--color-muted-foreground)] uppercase tracking-widest font-mono block">
          Rang Atteint
        </span>
        <div
          className="text-lg font-bold text-white tracking-wide mt-0.5"
          style={{ textShadow: `0 0 10px ${color}40` }}
        >
          {rank}
        </div>
      </div>

      {details && details.length > 0 && (
        <div className="w-full mt-4 pt-3.5 border-t border-[var(--color-border)]/60 text-left">
          <span className="text-[11px] text-slate-300 font-bold uppercase tracking-wider block mb-2 font-mono">
            Facteurs Clés :
          </span>
          <ul className="space-y-1.5 text-xs text-slate-300 font-mono">
            {details.map((d, i) => (
              <li key={i} className="flex items-start gap-2 leading-snug">
                <Check size={13} className="text-[#00FF88] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
