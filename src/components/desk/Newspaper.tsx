'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown } from 'lucide-react';
import type { DayNewspaper, NewsPaper } from '@/types';

// ════════════════════════════════════════
// Types
// ════════════════════════════════════════
type NewspaperType = 'financial' | 'international' | 'tech';

interface NewspaperProps {
  type: NewspaperType;
  newsData: DayNewspaper | null;
  initialPosition: { x: number; y: number };
  zIndex: number;
  onBringToFront: () => void;
}

// ════════════════════════════════════════
// Config
// ════════════════════════════════════════
const NEWSPAPER_CONFIG: Record<NewspaperType, {
  name: string;
  topBorderClass: string;
  titleColorClass: string;
  topBorderStyle?: React.CSSProperties;
}> = {
  financial: {
    name: 'LE FIGARO ÉCONOMIQUE',
    topBorderClass: 'bg-[#1a1a6e]',
    titleColorClass: 'text-[#1a1a6e]',
  },
  international: {
    name: 'LE MONDE DIPLOMATIQUE',
    topBorderClass: 'bg-[#8b1a1a]',
    titleColorClass: 'text-[#8b1a1a]',
  },
  tech: {
    name: 'TECH & MARCHÉS',
    topBorderClass: 'bg-[#1a4a8e]',
    titleColorClass: 'text-[#1a4a8e]',
  },
};

// Fallback newspaper content per type
const FALLBACK_CONTENT: Record<NewspaperType, NewsPaper> = {
  financial: {
    name: 'Le Figaro Économique',
    edition: 'Édition du Dimanche',
    articleMain: {
      headline: "Les marchés dans l'expectative avant une semaine décisive",
      subheadline: "Les investisseurs scrutent les données macroéconomiques",
      body: [
        "Dans un contexte de volatilité accrue, les principaux indices boursiers mondiaux restent sous pression. Les investisseurs cherchent des signaux clairs de la part des banques centrales avant de prendre de nouvelles positions importantes.",
        "Les économistes prévoient que les publications de données économiques prévues cette semaine pourraient constituer un tournant pour les marchés. La prudence est de mise.",
      ],
      byline: "Par Jean-Pierre Moreau",
      importance: 'major',
    },
    articleSecondary: {
      headline: "Les valeurs défensives restent populaires auprès des gérants",
      body: [
        "Face à l'incertitude ambiante, les fonds d'investissement privilégient les valeurs peu cycliques : alimentation, santé, utilities.",
      ],
      importance: 'secondary',
    },
    articleBrief1: {
      headline: "L'euro consolide face au dollar",
      body: ["La monnaie unique se stabilise dans une fourchette étroite."],
      importance: 'brief',
    },
    articleBrief2: {
      headline: "L'or en légère hausse",
      body: ["Le métal précieux bénéficie de son statut de valeur refuge."],
      importance: 'brief',
    },
    marketBrief: "Les indices européens ont terminé en ordre dispersé la semaine passée. Le CAC 40 recule légèrement tandis que le DAX résiste mieux.",
  },
  international: {
    name: 'Le Monde Économique',
    edition: 'Édition du Dimanche',
    articleMain: {
      headline: "Tensions géopolitiques : les conséquences économiques se font sentir",
      subheadline: "Les chaînes d'approvisionnement mondiales sous pression",
      body: [
        "Les turbulences géopolitiques continuent d'exercer une pression significative sur les économies mondiales. Les entreprises multinationales revoient leurs stratégies d'approvisionnement en conséquence.",
        "Les matières premières, notamment l'énergie et les céréales, affichent une volatilité inhabituelle. Les décideurs politiques tentent de coordonner leurs réponses.",
      ],
      byline: "Par Émile Bertrand",
      importance: 'major',
    },
    articleSecondary: {
      headline: "La Chine révise à la baisse ses prévisions de croissance",
      body: ["Pékin annonce des mesures de soutien à l'économie pour contrebalancer le ralentissement."],
      importance: 'secondary',
    },
    articleBrief1: {
      headline: "Sommet du G7 : les ministres des Finances se réunissent",
      body: ["La coordination des politiques économiques au cœur des discussions."],
      importance: 'brief',
    },
    articleBrief2: {
      headline: "L'OPEP maintient sa politique de production",
      body: ["Les cours du pétrole réagissent prudemment à l'annonce."],
      importance: 'brief',
    },
    marketBrief: "Les marchés émergents subissent des sorties de capitaux. Les devises asiatiques s'affaiblissent face au dollar.",
  },
  tech: {
    name: 'Tech & Marchés',
    edition: 'Édition du Dimanche',
    articleMain: {
      headline: "L'IA et la tech restent au centre des stratégies d'investissement",
      subheadline: "Les valorisations interrogent les analystes les plus prudents",
      body: [
        "Le secteur technologique continue de concentrer l'attention des investisseurs malgré les débats sur des valorisations élevées. Les grands noms de la Silicon Valley maintiennent leurs trajectoires de croissance.",
        "Les innovations en intelligence artificielle alimentent un regain d'enthousiasme pour les valeurs de croissance. Cependant, les taux d'intérêt plus élevés pourraient peser sur les multiples de valorisation.",
      ],
      byline: "Par Sophie Lecompte",
      importance: 'major',
    },
    articleSecondary: {
      headline: "Les semi-conducteurs : une industrie stratégique sous tension",
      body: ["Les restrictions à l'export et la guerre des chips redessinent la géographie industrielle mondiale."],
      importance: 'secondary',
    },
    articleBrief1: {
      headline: "Cloud : les hyperscalers maintiennent leur croissance",
      body: ["AWS, Azure et Google Cloud continuent de capturer les migrations d'entreprises."],
      importance: 'brief',
    },
    articleBrief2: {
      headline: "Cryptomonnaies : la régulation s'accélère en Europe",
      body: ["Le cadre MiCA entre en vigueur progressivement dans les pays membres."],
      importance: 'brief',
    },
    marketBrief: "Le Nasdaq a surperformé les autres indices la semaine passée, porté par les valeurs IA. La volatilité du secteur crypto reste élevée.",
  },
};

// ════════════════════════════════════════
// Helper to get paper data
// ════════════════════════════════════════
function getPaperData(newsData: DayNewspaper | null, type: NewspaperType): NewsPaper {
  if (!newsData) return FALLBACK_CONTENT[type];
  return newsData[type] ?? FALLBACK_CONTENT[type];
}

// ════════════════════════════════════════
// Full Newspaper Modal
// ════════════════════════════════════════
function NewspaperModal({
  paper,
  config,
  date,
  onClose,
}: {
  paper: NewsPaper;
  config: typeof NEWSPAPER_CONFIG[NewspaperType];
  date: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#f4ecd8] w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl rounded-sm"
        style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
      >
        {/* Top border */}
        <div className={`w-full h-3 ${config.topBorderClass}`} />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center
                     bg-black/10 hover:bg-black/20 rounded-full transition-colors"
        >
          <X size={16} className="text-gray-700" />
        </button>

        <div className="p-8">
          {/* Masthead */}
          <h1 className={`text-center text-2xl font-black tracking-[0.15em] uppercase mb-1 ${config.titleColorClass}`}>
            {paper.name}
          </h1>
          <div className="flex items-center justify-between border-t border-b border-gray-500 py-1 mb-4 text-[10px] text-gray-600 uppercase tracking-wider">
            <span>{paper.edition}</span>
            <span>{date}</span>
            <span>Prix : 2,50 €</span>
          </div>

          {/* Main headline */}
          <div className="mb-4">
            <h2 className="text-2xl font-black leading-tight mb-1 text-gray-900">
              {paper.articleMain.headline}
            </h2>
            {paper.articleMain.subheadline && (
              <p className="text-sm italic text-gray-700 mb-2">{paper.articleMain.subheadline}</p>
            )}
            <div className="columns-2 gap-6 text-xs leading-relaxed text-gray-800 text-justify">
              {paper.articleMain.body.map((para, i) => (
                <p key={i} className="mb-2">{para}</p>
              ))}
            </div>
            {paper.articleMain.byline && (
              <p className="text-[10px] text-gray-500 mt-1 italic">— {paper.articleMain.byline}</p>
            )}
          </div>

          {/* Divider */}
          <div className="border-t-2 border-gray-700 mt-4 mb-4" />

          {/* Secondary article */}
          <div className="mb-4">
            <h3 className="text-base font-bold leading-tight text-gray-900 mb-1">
              {paper.articleSecondary.headline}
            </h3>
            {paper.articleSecondary.subheadline && (
              <p className="text-xs italic text-gray-600 mb-1">{paper.articleSecondary.subheadline}</p>
            )}
            <div className="text-xs leading-relaxed text-gray-700 text-justify">
              {paper.articleSecondary.body.map((para, i) => (
                <p key={i} className="mb-1">{para}</p>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-400 mt-3 mb-3" />

          {/* Briefs */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            {[paper.articleBrief1, paper.articleBrief2].map((brief, i) => (
              brief && (
                <div key={i} className="border-l-2 border-gray-500 pl-3">
                  <h4 className="text-xs font-bold text-gray-800 mb-0.5">{brief.headline}</h4>
                  <p className="text-[10px] text-gray-600 leading-snug">{brief.body[0]}</p>
                </div>
              )
            ))}
          </div>

          {/* Market brief */}
          <div className="bg-gray-200/60 border border-gray-400 p-3 rounded-sm">
            <p className="text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
              Revue des Marchés
            </p>
            <p className="text-xs text-gray-700 italic leading-snug">{paper.marketBrief}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ════════════════════════════════════════
// Main Newspaper Component
// ════════════════════════════════════════
export default function Newspaper({
  type,
  newsData,
  initialPosition,
  zIndex,
  onBringToFront,
}: NewspaperProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [rotation] = useState(() => (Math.random() * 12) - 6);
  const constraintsRef = useRef<HTMLDivElement>(null);

  const config = NEWSPAPER_CONFIG[type];
  const paper = getPaperData(newsData, type);

  const previewHeadline = paper.articleMain.headline;
  const previewSub = paper.articleMain.subheadline ?? paper.articleMain.body[0]?.substring(0, 80) + '...';
  const todayStr = newsData?.date ?? '';

  return (
    <>
      {/* Compact newspaper on desk */}
      <motion.div
        drag
        dragMomentum={false}
        onDragStart={onBringToFront}
        onClick={() => { onBringToFront(); setIsOpen(true); }}
        initial={{ x: initialPosition.x, y: initialPosition.y, rotate: rotation }}
        whileHover={{ scale: 1.04, boxShadow: '8px 18px 32px rgba(0,0,0,0.5)' }}
        whileTap={{ scale: 0.97 }}
        style={{ zIndex, position: 'absolute', cursor: 'grab' }}
        className="w-56 bg-[#f4ecd8] shadow-xl border border-[#c5ba9e] overflow-hidden select-none"
        transition={{ type: 'spring', damping: 20 }}
      >
        {/* Top color bar */}
        <div className={`w-full h-2.5 ${config.topBorderClass}`} />

        <div className="p-3">
          {/* Newspaper title */}
          <h2
            className={`font-serif text-center font-black text-sm leading-tight tracking-wider mb-1.5 ${config.titleColorClass}`}
          >
            {config.name}
          </h2>

          {/* Meta line */}
          <div className="border-t border-b border-gray-500 py-0.5 mb-2 flex justify-between text-[7px] uppercase tracking-wider text-gray-600">
            <span>Édition Dimanche</span>
            <span>2,50 €</span>
          </div>

          {/* Preview headline */}
          <h3 className="font-serif text-xs font-bold leading-tight text-gray-900 mb-1">
            {previewHeadline}
          </h3>
          <p className="text-[8px] italic text-gray-600 leading-tight mb-2">
            {previewSub}
          </p>

          {/* Faux text lines */}
          <div className="space-y-0.5 opacity-40">
            {[80, 100, 70, 95, 60].map((w, i) => (
              <div key={i} className="h-1 bg-gray-700 rounded-full" style={{ width: `${w}%` }} />
            ))}
          </div>

          {/* Click hint */}
          <div className="mt-3 flex items-center justify-center gap-1 text-[9px] text-gray-500">
            <ChevronDown size={10} />
            Cliquez pour lire
          </div>
        </div>
      </motion.div>

      {/* Full modal */}
      <AnimatePresence>
        {isOpen && (
          <NewspaperModal
            paper={paper}
            config={config}
            date={todayStr}
            onClose={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
