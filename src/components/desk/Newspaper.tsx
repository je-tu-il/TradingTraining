'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen } from 'lucide-react';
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
  layout?: 'desk' | 'grid';
}

// ════════════════════════════════════════
// Config
// ════════════════════════════════════════
const NEWSPAPER_CONFIG: Record<
  NewspaperType,
  {
    name: string;
    topBorderClass: string;
    titleColorClass: string;
    rotation: number;
  }
> = {
  financial: {
    name: 'LE FIGARO ÉCONOMIQUE',
    topBorderClass: 'bg-[#1a1a6e]',
    titleColorClass: 'text-[#1a1a6e]',
    rotation: -2,
  },
  international: {
    name: 'LE MONDE DIPLOMATIQUE',
    topBorderClass: 'bg-[#8b1a1a]',
    titleColorClass: 'text-[#8b1a1a]',
    rotation: 3,
  },
  tech: {
    name: 'TECH & MARCHÉS',
    topBorderClass: 'bg-[#1a4a8e]',
    titleColorClass: 'text-[#1a4a8e]',
    rotation: -4.5,
  },
};

// Fallback newspaper content per type
const FALLBACK_CONTENT: Record<NewspaperType, NewsPaper> = {
  financial: {
    name: 'Le Figaro Économique',
    edition: 'Édition du Dimanche',
    articleMain: {
      headline: "Les marchés dans l'expectative avant une semaine décisive",
      subheadline: 'Les investisseurs scrutent les données macroéconomiques',
      body: [
        "Dans un contexte de volatilité accrue, les principaux indices boursiers mondiaux restent sous pression. Les investisseurs cherchent des signaux clairs de la part des banques centrales avant de prendre de nouvelles positions importantes.",
        "Les économistes prévoient que les publications de données économiques prévues cette semaine pourraient constituer un tournant pour les marchés. La prudence est de mise.",
      ],
      byline: 'Par Jean-Pierre Moreau',
      importance: 'major',
    },
    articleSecondary: {
      headline: 'Les valeurs défensives restent populaires auprès des gérants',
      body: [
        "Face à l'incertitude ambiante, les fonds d'investissement privilégient les valeurs peu cycliques : alimentation, santé, utilities.",
      ],
      importance: 'secondary',
    },
    articleBrief1: {
      headline: "L'euro consolide face au dollar",
      body: ['La monnaie unique se stabilise dans une fourchette étroite.'],
      importance: 'brief',
    },
    articleBrief2: {
      headline: "L'or en légère hausse",
      body: ['Le métal précieux bénéficie de son statut de valeur refuge.'],
      importance: 'brief',
    },
    marketBrief:
      'Les indices européens ont terminé en ordre dispersé la semaine passée. Le CAC 40 recule légèrement tandis que le DAX résiste mieux.',
  },
  international: {
    name: 'Le Monde Économique',
    edition: 'Édition du Dimanche',
    articleMain: {
      headline: 'Tensions géopolitiques : les conséquences économiques se font sentir',
      subheadline: "Les chaînes d'approvisionnement mondiales sous pression",
      body: [
        "Les turbulences géopolitiques continuent d'exercer une pression significative sur les économies mondiales. Les entreprises multinationales revoient leurs stratégies d'approvisionnement en conséquence.",
        "Les matières premières, notamment l'énergie et les céréales, affichent une volatilité inhabituelle. Les décideurs politiques tentent de coordonner leurs réponses.",
      ],
      byline: 'Par Émile Bertrand',
      importance: 'major',
    },
    articleSecondary: {
      headline: 'La Chine révise à la baisse ses prévisions de croissance',
      body: ["Pékin annonce des mesures de soutien à l'économie pour contrebalancer le ralentissement."],
      importance: 'secondary',
    },
    articleBrief1: {
      headline: 'Sommet du G7 : les ministres des Finances se réunissent',
      body: ['La coordination des politiques économiques au cœur des discussions.'],
      importance: 'brief',
    },
    articleBrief2: {
      headline: "L'OPEP maintient sa politique de production",
      body: ["Les cours du pétrole réagissent prudemment à l'annonce."],
      importance: 'brief',
    },
    marketBrief:
      "Les marchés émergents subissent des sorties de capitaux. Les devises asiatiques s'affaiblissent face au dollar.",
  },
  tech: {
    name: 'Tech & Marchés',
    edition: 'Édition du Dimanche',
    articleMain: {
      headline: "L'IA et la tech restent au centre des stratégies d'investissement",
      subheadline: 'Les valorisations interrogent les analystes les plus prudents',
      body: [
        "Le secteur technologique continue de concentrer l'attention des investisseurs malgré les débats sur des valorisations élevées. Les grands noms de la Silicon Valley maintiennent leurs trajectoires de croissance.",
        "Les innovations en intelligence artificielle alimentent un regain d'enthousiasme pour les valeurs de croissance. Cependant, les taux d'intérêt plus élevés pourraient peser sur les multiples de valorisation.",
      ],
      byline: 'Par Sophie Lecompte',
      importance: 'major',
    },
    articleSecondary: {
      headline: 'Les semi-conducteurs : une industrie stratégique sous tension',
      body: [
        "Les restrictions à l'export et la guerre des chips redessinent la géographie industrielle mondiale.",
      ],
      importance: 'secondary',
    },
    articleBrief1: {
      headline: 'Cloud : les hyperscalers maintiennent leur croissance',
      body: ["AWS, Azure et Google Cloud continuent de capturer les migrations d'entreprises."],
      importance: 'brief',
    },
    articleBrief2: {
      headline: "Cryptomonnaies : la régulation s'accélère en Europe",
      body: ['Le cadre MiCA entre en vigueur progressivement dans les pays membres.'],
      importance: 'brief',
    },
    marketBrief:
      'Le Nasdaq a surperformé les autres indices la semaine passée, porté par les valeurs IA. La volatilité du secteur crypto reste élevée.',
  },
};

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
  config: (typeof NEWSPAPER_CONFIG)[NewspaperType];
  date: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="newspaper-modal-title"
      className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />

      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 16 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#f4ecd8] w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl rounded-sm border border-[#b9ab8d]"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        {/* Top border */}
        <div className={`w-full h-3 ${config.topBorderClass}`} />

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le journal"
          className="cursor-pointer sticky top-3 float-right mr-3 mt-3 z-10 w-9 h-9 flex items-center justify-center
                     bg-stone-900/10 hover:bg-stone-900/20 rounded-full transition-colors text-stone-800"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="p-6 sm:p-8 clear-both">
          {/* Masthead */}
          <h1
            id="newspaper-modal-title"
            className={`text-center text-xl sm:text-2xl font-black tracking-[0.14em] uppercase mb-1.5 ${config.titleColorClass}`}
          >
            {paper.name}
          </h1>
          <div className="flex items-center justify-between border-t border-b border-stone-600 py-1.5 mb-5 text-[11px] text-stone-700 uppercase tracking-wider font-sans">
            <span>{paper.edition}</span>
            <span>{date}</span>
            <span>Prix : 2,50 €</span>
          </div>

          {/* Main headline */}
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-black leading-tight mb-1.5 text-stone-900">
              {paper.articleMain.headline}
            </h2>
            {paper.articleMain.subheadline && (
              <p className="text-sm italic text-stone-700 mb-3">{paper.articleMain.subheadline}</p>
            )}
            <div className="columns-1 sm:columns-2 gap-6 text-xs sm:text-[13px] leading-relaxed text-stone-800 text-justify font-sans">
              {paper.articleMain.body.map((para, i) => (
                <p key={i} className="mb-2.5">
                  {para}
                </p>
              ))}
            </div>
            {paper.articleMain.byline && (
              <p className="text-xs text-stone-600 mt-2 italic">— {paper.articleMain.byline}</p>
            )}
          </div>

          {/* Divider */}
          <div className="border-t-2 border-stone-700 mt-4 mb-4" />

          {/* Secondary article */}
          <div className="mb-4">
            <h3 className="text-base sm:text-lg font-bold leading-tight text-stone-900 mb-1">
              {paper.articleSecondary.headline}
            </h3>
            {paper.articleSecondary.subheadline && (
              <p className="text-xs italic text-stone-700 mb-1.5">{paper.articleSecondary.subheadline}</p>
            )}
            <div className="text-xs sm:text-[13px] leading-relaxed text-stone-800 text-justify font-sans">
              {paper.articleSecondary.body.map((para, i) => (
                <p key={i} className="mb-1.5">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-stone-400 mt-4 mb-4" />

          {/* Briefs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            {[paper.articleBrief1, paper.articleBrief2].map(
              (brief, i) =>
                brief && (
                  <div key={i} className="border-l-2 border-stone-600 pl-3">
                    <h4 className="text-xs font-bold text-stone-900 mb-0.5">{brief.headline}</h4>
                    <p className="text-xs text-stone-700 leading-snug font-sans">{brief.body[0]}</p>
                  </div>
                )
            )}
          </div>

          {/* Market brief */}
          <div className="bg-stone-900/10 border border-stone-500/50 p-3.5 rounded-sm">
            <p className="text-[11px] font-bold text-stone-800 uppercase tracking-wider mb-1 font-sans">
              Revue des Marchés
            </p>
            <p className="text-xs text-stone-800 italic leading-relaxed font-sans">{paper.marketBrief}</p>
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
  layout = 'desk',
}: NewspaperProps) {
  const [isOpen, setIsOpen] = useState(false);
  const config = NEWSPAPER_CONFIG[type];
  const paper = getPaperData(newsData, type);

  const previewHeadline = paper.articleMain.headline;
  const previewSub =
    paper.articleMain.subheadline ?? paper.articleMain.body[0]?.substring(0, 80) + '...';
  const todayStr = newsData?.date ?? '';

  const handleOpen = () => {
    onBringToFront();
    setIsOpen(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  const cardInner = (
    <>
      <div className={`w-full h-2.5 ${config.topBorderClass}`} />
      <div className="p-3.5">
        <h2
          className={`font-serif text-center font-black text-xs sm:text-sm leading-tight tracking-wider mb-1.5 ${config.titleColorClass}`}
        >
          {config.name}
        </h2>

        <div className="border-t border-b border-stone-500 py-0.5 mb-2 flex justify-between text-[9px] uppercase tracking-wider text-stone-700 font-sans">
          <span>Édition Dimanche</span>
          <span>2,50 €</span>
        </div>

        <h3 className="font-serif text-xs sm:text-sm font-bold leading-snug text-stone-900 mb-1 line-clamp-2">
          {previewHeadline}
        </h3>
        <p className="text-[11px] italic text-stone-700 leading-snug mb-2.5 line-clamp-2 font-sans">
          {previewSub}
        </p>

        {/* Faux text lines */}
        <div aria-hidden="true" className="space-y-1 opacity-35">
          {[80, 100, 70, 90].map((w, i) => (
            <div key={i} className="h-1 bg-stone-700 rounded-full" style={{ width: `${w}%` }} />
          ))}
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-stone-700 font-sans">
          <BookOpen size={12} aria-hidden="true" />
          <span>Lire l&apos;édition</span>
        </div>
      </div>
    </>
  );

  return (
    <>
      {layout === 'grid' ? (
        <button
          type="button"
          onClick={handleOpen}
          aria-label={`Lire le journal ${config.name} : ${previewHeadline}`}
          className="cursor-pointer w-full text-left bg-[#f4ecd8] shadow-lg border border-[#c5ba9e] rounded-sm overflow-hidden hover:shadow-xl transition-shadow"
        >
          {cardInner}
        </button>
      ) : (
        <motion.div
          role="button"
          tabIndex={0}
          aria-label={`Lire le journal ${config.name} : ${previewHeadline}`}
          drag
          dragMomentum={false}
          onDragStart={onBringToFront}
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
          initial={{ x: initialPosition.x, y: initialPosition.y, rotate: config.rotation }}
          whileHover={{ scale: 1.04, boxShadow: '8px 18px 32px rgba(0,0,0,0.5)' }}
          whileTap={{ scale: 0.98 }}
          style={{ zIndex, position: 'absolute', cursor: 'grab' }}
          className="w-56 bg-[#f4ecd8] shadow-xl border border-[#c5ba9e] overflow-hidden select-none rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF88]"
          transition={{ type: 'spring', damping: 22 }}
        >
          {cardInner}
        </motion.div>
      )}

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
