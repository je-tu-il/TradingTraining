import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface SkillScoreCardProps {
  score: number;
  rank: string;
  color: string;
  details?: string[];
}

export default function SkillScoreCard({ score, rank, color, details }: SkillScoreCardProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200; // ms
    const increment = score / (duration / 16);
    
    const animate = () => {
      start += increment;
      if (start < score) {
        setDisplayScore(Math.floor(start));
        requestAnimationFrame(animate);
      } else {
        setDisplayScore(score);
      }
    };
    
    requestAnimationFrame(animate);
  }, [score]);

  // SVG parameters
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-between p-6 bg-black/40 border border-white/10 rounded-2xl backdrop-blur-md shadow-2xl relative overflow-hidden h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      <h3 className="text-slate-300 font-medium mb-4 uppercase tracking-wider text-xs">Skill Score & Analyse</h3>
      
      <div className="relative w-36 h-36 flex items-center justify-center">
        {/* Background circle */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90 drop-shadow-lg">
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="10"
            fill="none"
          />
          {/* Animated progress circle */}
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
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ strokeDasharray: circumference }}
          />
        </svg>
        
        <div className="flex flex-col items-center justify-center z-10">
          <span className="text-4xl font-black tabular-nums" style={{ color, textShadow: `0 0 20px ${color}80` }}>
            {displayScore}
          </span>
          <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">/ 100</span>
        </div>
      </div>
      
      <div className="text-center mt-3">
        <span className="text-[10px] text-slate-500 uppercase tracking-widest">Rang Atteint</span>
        <div className="text-lg font-bold text-white tracking-wide" style={{ textShadow: `0 0 10px ${color}40` }}>{rank}</div>
      </div>

      {/* Détails explicatifs du score (Feedback pédagogique) */}
      {details && details.length > 0 && (
        <div className="w-full mt-4 pt-3 border-t border-white/10 text-left">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">Facteurs Clés :</span>
          <ul className="space-y-1.5 text-xs text-slate-300 font-mono">
            {details.map((d, i) => (
              <li key={i} className="flex items-start gap-1.5 leading-tight">
                <span className="text-emerald-400">•</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
