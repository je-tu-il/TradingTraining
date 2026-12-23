'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  Plus,
  Minus,
  TrendingUp,
  TrendingDown,
  Clock,
  DollarSign,
  BarChart2,
  Zap,
  Briefcase,
  AlertTriangle,
} from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { ASSETS, ASSETS_BY_SYMBOL } from '@/data/assets';
import { useStockData } from '@/hooks/useStockData';
import {
  formatCurrency,
  maxShares,
  calculateSkillScore,
  calculatePortfolioValue,
} from '@/lib/stockUtils';
import { formatDateShortFr } from '@/lib/dateUtils';
import { WEEKLY_BENCHMARKS, getSkillRank } from '@/data/benchmarks';
import AssetChart from '@/components/charts/AssetChart';
import AssetBadgeIcon from '@/components/trading/AssetBadgeIcon';
import type { Asset, OHLCVPoint, SessionResult } from '@/types';

// ════════════════════════════════════════
// Types
// ════════════════════════════════════════
interface TradingTerminalProps {
  onClose: () => void;
}

type CategoryFilter =
  | 'Tout'
  | 'us_stock'
  | 'eu_stock'
  | 'crypto'
  | 'index'
  | 'commodity'
  | 'asian_stock';

type MobileTab = 'markets' | 'order' | 'portfolio';

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  Tout: 'Tout',
  us_stock: 'US',
  eu_stock: 'EU',
  crypto: 'Crypto',
  index: 'Indices',
  commodity: 'Matières',
  asian_stock: 'Asie',
};

// ════════════════════════════════════════
// Time Travel Animation
// ════════════════════════════════════════
function TimeTravelOverlay({ targetDate }: { targetDate: string }) {
  const years = ['2010', '2012', '2015', '2017', '2019', '2021', '2023', targetDate.substring(0, 4)];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[200] bg-[#020617]/95 backdrop-blur-md flex flex-col items-center justify-center p-6"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
        className="w-20 h-20 rounded-full border-4 border-emerald-500/30 border-t-[#00FF88] mb-8"
      />

      <div className="text-center">
        <h2 className="text-[#00FF88] font-mono text-xl sm:text-2xl font-bold tracking-wider mb-4">
          VOYAGE DANS LE TEMPS...
        </h2>

        <div className="h-12 overflow-hidden">
          {years.map((year, i) => (
            <motion.div
              key={`${year}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="font-mono text-3xl font-bold text-white text-center tabular-nums"
            >
              {year}
            </motion.div>
          ))}
        </div>

        <p className="text-[var(--color-muted-foreground)] text-sm mt-4 font-mono">
          Avance rapide → {formatDateShortFr(targetDate)}
        </p>
      </div>
    </motion.div>
  );
}

// ════════════════════════════════════════
// Asset Row in list
// ════════════════════════════════════════
function AssetRow({
  asset,
  buyPrice,
  isSelected,
  onClick,
}: {
  asset: Asset;
  buyPrice: number | null;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={`cursor-pointer w-full flex items-center gap-3 px-3.5 py-2.5 text-left transition-colors duration-150 border-b border-white/5
        ${
          isSelected
            ? 'bg-emerald-500/15 border-l-2 border-l-[#00FF88]'
            : 'border-l-2 border-l-transparent hover:bg-slate-800/60'
        }
      `}
    >
      <AssetBadgeIcon asset={asset} size="sm" />
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-mono font-semibold truncate ${isSelected ? 'text-[#00FF88]' : 'text-white'}`}>
          {asset.symbol}
        </p>
        <p className="text-xs text-[var(--color-muted-foreground)] truncate font-sans">{asset.nameFr}</p>
      </div>
      <div className="text-right flex-shrink-0">
        {buyPrice != null ? (
          <p className="text-xs font-mono text-slate-300 tabular-nums">
            {buyPrice < 1 ? buyPrice.toFixed(4) : buyPrice.toFixed(2)} {asset.currency}
          </p>
        ) : (
          <span className="text-[11px] font-mono text-slate-500 uppercase">{asset.currency}</span>
        )}
      </div>
    </button>
  );
}

// ════════════════════════════════════════
// Portfolio Position Row
// ════════════════════════════════════════
function PositionRow({
  symbol,
  shares,
  buyPrice,
  totalCost,
  type,
  onRemove,
}: {
  symbol: string;
  shares: number;
  buyPrice: number;
  totalCost: number;
  type?: 'long' | 'short';
  onRemove: () => void;
}) {
  const asset = ASSETS_BY_SYMBOL[symbol];

  return (
    <div className="flex items-center gap-2.5 py-2.5 px-3 rounded-xl bg-[var(--color-primary)]/80 border border-[var(--color-border)]/60">
      <AssetBadgeIcon asset={asset} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <p className="text-xs font-mono text-white font-semibold truncate">{symbol}</p>
          {type === 'short' && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/15 text-[#FF4466] border border-red-500/30 font-mono">
              SHORT
            </span>
          )}
        </div>
        <p className="text-[11px] text-[var(--color-muted-foreground)] font-mono tabular-nums">
          {shares} × {buyPrice < 1 ? buyPrice.toFixed(4) : buyPrice.toFixed(2)} {asset?.currency ?? ''}
        </p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-xs font-mono text-white font-semibold tabular-nums">{formatCurrency(totalCost)}</p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Retirer ${symbol} du portefeuille`}
        className="cursor-pointer ml-1 w-7 h-7 rounded-md flex items-center justify-center text-slate-400 hover:text-[#FF4466] hover:bg-red-500/15 transition-colors"
      >
        <X size={13} aria-hidden="true" />
      </button>
    </div>
  );
}

// ════════════════════════════════════════
// Main Component
// ════════════════════════════════════════
export default function TradingTerminal({ onClose }: TradingTerminalProps) {
  const router = useRouter();
  const {
    availableCapital,
    initialCapital,
    portfolio,
    addPosition,
    removePosition,
    selectedAsset: storeSelectedAsset,
    setSelectedAsset,
    currentSundayDate,
    tradingOpenDate,
    tradingCloseDate,
    finalizeSession,
    mode,
    crisisLevel,
  } = useGameStore();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('Tout');
  const [sharesInput, setSharesInput] = useState(0);
  const [isTimeTraveling, setIsTimeTraveling] = useState(false);
  const [orderType, setOrderType] = useState<'long' | 'short'>('long');
  const [mobileTab, setMobileTab] = useState<MobileTab>('markets');

  // Escape key to close terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isTimeTraveling) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, isTimeTraveling]);

  const selectedAsset = storeSelectedAsset ? ASSETS_BY_SYMBOL[storeSelectedAsset] : null;
  const { data: assetData, isLoading: assetLoading, getPrice } = useStockData(storeSelectedAsset);

  const currentPrice = storeSelectedAsset
    ? getPrice(tradingOpenDate, 'open') ?? getPrice(tradingOpenDate, 'close') ?? 0
    : 0;

  const totalCost = sharesInput * currentPrice;
  const maxSharesPossible = maxShares(availableCapital, currentPrice);

  useEffect(() => {
    setSharesInput(0);
  }, [storeSelectedAsset]);

  // ── Filtering ──
  const filteredAssets = ASSETS.filter((a: Asset) => {
    const matchSearch =
      !search ||
      a.symbol.toLowerCase().includes(search.toLowerCase()) ||
      a.nameFr.toLowerCase().includes(search.toLowerCase()) ||
      a.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'Tout' || a.category === category;
    return matchSearch && matchCat;
  });

  // ── Actions ──
  const handleSelectAsset = (symbol: string) => {
    setSelectedAsset(symbol);
    setMobileTab('order');
  };

  const handleBuy = useCallback(() => {
    if (!storeSelectedAsset || sharesInput <= 0 || currentPrice <= 0) return;
    if (totalCost > availableCapital + 0.01) return;
    addPosition(storeSelectedAsset, sharesInput, currentPrice, orderType);
    setSharesInput(0);
  }, [storeSelectedAsset, sharesInput, currentPrice, totalCost, availableCapital, addPosition, orderType]);

  const handleValider = useCallback(async () => {
    if (Object.keys(portfolio).length === 0) return;

    setIsTimeTraveling(true);
    await new Promise((r) => setTimeout(r, 600));

    const sellPrices: Record<string, number> = {};
    await Promise.all(
      Object.keys(portfolio).map(async (symbol) => {
        try {
          const res = await fetch(`/data/stocks/${encodeURIComponent(symbol)}.json`);
          if (!res.ok) return;
          const data: OHLCVPoint[] = await res.json();
          const dates = data.map((d) => d.d);
          let idx = dates.length - 1;
          while (idx >= 0 && dates[idx] > tradingCloseDate) idx--;
          if (idx >= 0) sellPrices[symbol] = data[idx].c;
        } catch {
          sellPrices[symbol] = portfolio[symbol].buyPrice;
        }
      })
    );

    const { totalValue, totalCost: totalInvested, totalGainLoss, totalGainLossPercent, positions } =
      calculatePortfolioValue(portfolio, sellPrices);

    const finalCapital = availableCapital + totalValue;
    const portfolioReturn = totalInvested > 0 ? totalGainLoss / totalInvested : 0;
    const sp500WeeklyReturn = WEEKLY_BENCHMARKS.sp500;

    const { score: skillScore, details: skillScoreDetails } = calculateSkillScore({
      portfolioReturn,
      sp500WeeklyReturn,
      positionCount: positions.length,
      investedCapital: totalInvested,
      initialCapital,
    });

    const { rank } = getSkillRank(skillScore);

    const result: SessionResult = {
      id: `session-${Date.now()}`,
      date: currentSundayDate,
      mode: mode ?? 'adventure',
      crisisLevel: mode === 'crisis' ? crisisLevel : undefined,
      initialCapital,
      finalCapital,
      gainLoss: totalGainLoss,
      gainLossPercent: totalGainLossPercent,
      positions,
      skillScore,
      skillScoreDetails,
      sp500Return: sp500WeeklyReturn * 100,
      buffettBenchmark: WEEKLY_BENCHMARKS.buffett * 100,
      rank,
      timestamp: Date.now(),
      weekDates: {
        sunday: currentSundayDate,
        mondayOpen: tradingOpenDate,
        fridayClose: tradingCloseDate,
      },
    };

    finalizeSession(result);
    router.push('/results');
  }, [
    portfolio,
    tradingCloseDate,
    tradingOpenDate,
    availableCapital,
    initialCapital,
    currentSundayDate,
    mode,
    crisisLevel,
    finalizeSession,
    router,
  ]);

  const investedCapital = initialCapital - availableCapital;
  const investedPct = initialCapital > 0 ? (investedCapital / initialCapital) * 100 : 0;
  const positionCount = Object.keys(portfolio).length;

  const chartEndDate = tradingOpenDate;
  const chartData = assetData
    ? assetData.filter((d: OHLCVPoint) => d.d <= chartEndDate).slice(-130)
    : [];

  return (
    <>
      <AnimatePresence>
        {isTimeTraveling && <TimeTravelOverlay targetDate={tradingCloseDate} />}
      </AnimatePresence>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Terminal Financier"
        className="fixed inset-0 z-[100] terminal-screen flex flex-col text-[var(--color-foreground)]"
      >
        {/* Scanline */}
        <div aria-hidden="true" className="terminal-scanline" />

        {/* ── TOP BAR ── */}
        <header className="flex-shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[var(--color-border)]/70 bg-[var(--color-primary)]/90 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#00FF88] animate-pulse" />
              <span className="text-[#00FF88] font-mono text-xs sm:text-sm font-bold tracking-wider">
                TERMINAL FINANCIER
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[var(--color-muted-foreground)] text-xs font-mono">
              <Clock size={13} aria-hidden="true" />
              <span>
                Semaine du {formatDateShortFr(tradingOpenDate)} au {formatDateShortFr(tradingCloseDate)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden md:flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-lg bg-[var(--color-card)] border border-[var(--color-border)]/60 tabular-nums">
              <span className="text-[var(--color-muted-foreground)]">Dispo:</span>
              <span className="text-[#00FF88] font-bold">{formatCurrency(availableCapital)}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le terminal"
              className="cursor-pointer flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]
                         text-slate-300 hover:text-white hover:border-slate-400 text-xs font-mono font-medium transition-colors"
            >
              <X size={14} aria-hidden="true" />
              <span>FERMER</span>
            </button>
          </div>
        </header>

        {/* ── MOBILE/TABLET TABS (< lg) ── */}
        <div
          role="tablist"
          aria-label="Panneaux du terminal"
          className="lg:hidden flex-shrink-0 grid grid-cols-3 border-b border-[var(--color-border)]/70 bg-[var(--color-primary)]"
        >
          {[
            { id: 'markets' as MobileTab, label: `Marchés (${filteredAssets.length})` },
            { id: 'order' as MobileTab, label: selectedAsset ? selectedAsset.symbol : 'Ordre' },
            { id: 'portfolio' as MobileTab, label: `Portefeuille (${positionCount})` },
          ].map((tab) => {
            const active = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileTab(tab.id)}
                className={`cursor-pointer py-3 px-2 text-xs font-mono font-semibold border-b-2 transition-colors truncate ${
                  active
                    ? 'border-[#00FF88] text-[#00FF88] bg-emerald-500/5'
                    : 'border-transparent text-[var(--color-muted-foreground)] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ── 3-PANEL LAYOUT ── */}
        <div className="flex-1 flex overflow-hidden min-h-0">
          {/* ═══ LEFT PANEL — Asset List ═══ */}
          <aside
            aria-label="Liste des actifs"
            className={`${
              mobileTab === 'markets' ? 'flex' : 'hidden'
            } lg:flex w-full lg:w-72 flex-shrink-0 border-r border-[var(--color-border)]/70 flex-col bg-[var(--color-card)]/80 min-h-0`}
          >
            {/* Search */}
            <div className="p-3 border-b border-[var(--color-border)]/60">
              <div className="relative">
                <Search
                  size={14}
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted-foreground)]"
                />
                <label htmlFor="asset-search" className="sr-only">
                  Rechercher un actif par symbole ou nom
                </label>
                <input
                  id="asset-search"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher un actif..."
                  className="w-full bg-[var(--color-primary)] border border-[var(--color-border)] rounded-lg pl-9 pr-3 py-2
                             text-xs text-white placeholder-slate-400 font-mono
                             focus:outline-none focus:border-[#00FF88]"
                />
              </div>
            </div>

            {/* Category tabs */}
            <div
              role="group"
              aria-label="Filtrer par catégorie d'actif"
              className="flex flex-wrap gap-1.5 p-2.5 border-b border-[var(--color-border)]/60"
            >
              {(Object.keys(CATEGORY_LABELS) as CategoryFilter[]).map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(cat)}
                    className={`cursor-pointer px-2.5 py-1 rounded-md text-xs font-mono transition-colors border
                      ${
                        active
                          ? 'bg-emerald-500/15 text-[#00FF88] border-emerald-500/45 font-semibold'
                          : 'text-[var(--color-muted-foreground)] hover:text-white border-transparent hover:bg-slate-800/70'
                      }`}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                );
              })}
            </div>

            {/* Asset list */}
            <div className="flex-1 overflow-y-auto">
              {filteredAssets.length === 0 ? (
                <div className="p-6 text-center text-[var(--color-muted-foreground)] text-xs font-mono">
                  Aucun actif trouvé
                </div>
              ) : (
                filteredAssets.map((asset: Asset) => (
                  <AssetRow
                    key={asset.symbol}
                    asset={asset}
                    buyPrice={null}
                    isSelected={storeSelectedAsset === asset.symbol}
                    onClick={() => handleSelectAsset(asset.symbol)}
                  />
                ))
              )}
            </div>
          </aside>

          {/* ═══ CENTER PANEL — Asset Detail ═══ */}
          <section
            aria-label="Détail de l'actif et passage d'ordre"
            className={`${
              mobileTab === 'order' ? 'flex' : 'hidden'
            } lg:flex flex-1 flex-col overflow-y-auto min-w-0`}
          >
            {selectedAsset ? (
              <div className="flex flex-col flex-1 justify-between">
                {/* Asset header */}
                <div className="p-4 sm:p-5 border-b border-[var(--color-border)]/60 bg-[var(--color-primary)]/50">
                  <div className="flex items-start gap-3.5">
                    <AssetBadgeIcon asset={selectedAsset} size="lg" />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <h2 className="text-white font-mono font-bold text-xl">{selectedAsset.symbol}</h2>
                        <span className="text-slate-300 text-sm font-sans">{selectedAsset.nameFr}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5">
                        {assetLoading ? (
                          <div className="h-7 w-28 bg-slate-800 rounded animate-pulse" />
                        ) : (
                          <span className="text-[#00FF88] font-mono font-bold text-2xl tabular-nums">
                            {currentPrice > 0
                              ? `${currentPrice < 1 ? currentPrice.toFixed(4) : currentPrice.toFixed(2)} ${selectedAsset.currency}`
                              : 'N/D'}
                          </span>
                        )}
                        <span className="text-xs px-2.5 py-0.5 rounded-md bg-[var(--color-secondary)] border border-[var(--color-border)] text-slate-300 font-mono">
                          {selectedAsset.category.replace('_', ' ')}
                        </span>
                        <span className="text-xs text-[var(--color-muted-foreground)] font-sans">
                          {selectedAsset.country}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[var(--color-muted-foreground)] text-xs sm:text-sm mt-3 leading-relaxed font-sans">
                    {selectedAsset.description}
                  </p>
                </div>

                {/* Chart */}
                <div className="px-4 sm:px-5 pt-4 pb-3 flex-1 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-[var(--color-muted-foreground)] text-xs font-mono uppercase tracking-wider">
                      Historique — 6 derniers mois
                    </span>
                    <span className="text-slate-400 text-xs font-mono">
                      Prix au {formatDateShortFr(tradingOpenDate)}
                    </span>
                  </div>
                  {assetLoading ? (
                    <div className="h-44 w-full bg-[var(--color-primary)]/70 rounded-xl animate-pulse" />
                  ) : chartData.length > 0 ? (
                    <AssetChart data={chartData} symbol={selectedAsset.symbol} height={175} />
                  ) : (
                    <div className="h-44 flex items-center justify-center text-[var(--color-muted-foreground)] text-xs font-mono bg-[var(--color-primary)]/70 rounded-xl border border-[var(--color-border)]/50">
                      Données non disponibles · Lancez scripts/fetch_data.py
                    </div>
                  )}
                </div>

                {/* Order form */}
                <div className="p-4 sm:p-5 border-t border-[var(--color-border)]/60 bg-[var(--color-card)]/90">
                  <div className="space-y-3.5 max-w-2xl">
                    {/* Long vs Short Toggle */}
                    <div className="grid grid-cols-2 gap-2.5" role="group" aria-label="Sens de l'ordre">
                      <button
                        type="button"
                        aria-pressed={orderType === 'long'}
                        onClick={() => setOrderType('long')}
                        className={`cursor-pointer py-2.5 px-3 rounded-lg text-xs font-mono font-bold transition-all border flex items-center justify-center gap-2 ${
                          orderType === 'long'
                            ? 'bg-emerald-500/20 text-[#00FF88] border-emerald-500/60 shadow-[0_0_12px_rgba(0,255,136,0.18)]'
                            : 'bg-[var(--color-primary)] text-[var(--color-muted-foreground)] border-[var(--color-border)]/70 hover:text-white'
                        }`}
                      >
                        <TrendingUp size={15} aria-hidden="true" />
                        <span>Acheter (Long)</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={orderType === 'short'}
                        onClick={() => setOrderType('short')}
                        className={`cursor-pointer py-2.5 px-3 rounded-lg text-xs font-mono font-bold transition-all border flex items-center justify-center gap-2 ${
                          orderType === 'short'
                            ? 'bg-red-500/20 text-[#FF4466] border-red-500/60 shadow-[0_0_12px_rgba(255,68,102,0.18)]'
                            : 'bg-[var(--color-primary)] text-[var(--color-muted-foreground)] border-[var(--color-border)]/70 hover:text-white'
                        }`}
                      >
                        <TrendingDown size={15} aria-hidden="true" />
                        <span>Shorter (Baisse)</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="shares-input"
                        className="text-slate-300 text-xs font-mono uppercase tracking-wider"
                      >
                        Nombre d&apos;actions
                      </label>
                      <button
                        type="button"
                        onClick={() => setSharesInput(maxSharesPossible)}
                        className="cursor-pointer text-xs text-[#00FF88] hover:underline font-mono tabular-nums"
                      >
                        Max ({maxSharesPossible})
                      </button>
                    </div>

                    {/* Shares input */}
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        aria-label="Diminuer le nombre d'actions"
                        onClick={() => setSharesInput((s) => Math.max(0, s - 1))}
                        className="cursor-pointer w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--color-primary)]
                                   border border-[var(--color-border)] text-slate-300 hover:text-white hover:border-slate-400 transition-colors"
                      >
                        <Minus size={15} aria-hidden="true" />
                      </button>
                      <input
                        id="shares-input"
                        type="number"
                        min={0}
                        max={maxSharesPossible}
                        value={sharesInput}
                        onChange={(e) => {
                          const v = parseInt(e.target.value, 10) || 0;
                          setSharesInput(Math.min(maxSharesPossible, Math.max(0, v)));
                        }}
                        className="flex-1 h-10 bg-[var(--color-primary)] border border-[var(--color-border)] rounded-lg px-3
                                   text-white font-mono text-center text-sm tabular-nums
                                   focus:outline-none focus:border-[#00FF88]"
                      />
                      <button
                        type="button"
                        aria-label="Augmenter le nombre d'actions"
                        onClick={() => setSharesInput((s) => Math.min(maxSharesPossible, s + 1))}
                        className="cursor-pointer w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--color-primary)]
                                   border border-[var(--color-border)] text-slate-300 hover:text-white hover:border-slate-400 transition-colors"
                      >
                        <Plus size={15} aria-hidden="true" />
                      </button>
                    </div>

                    {/* Cost display */}
                    <div className="flex items-center justify-between bg-[var(--color-primary)] border border-[var(--color-border)]/50 rounded-xl p-3">
                      <span className="text-[var(--color-muted-foreground)] text-xs font-mono">Coût total</span>
                      <span
                        className={`font-mono font-bold tabular-nums ${
                          totalCost > availableCapital ? 'text-[#FF4466]' : 'text-white'
                        }`}
                      >
                        {formatCurrency(totalCost)}
                      </span>
                    </div>

                    {totalCost > availableCapital && (
                      <p className="flex items-center gap-1.5 text-[#FF4466] text-xs font-mono" role="alert">
                        <AlertTriangle size={14} aria-hidden="true" />
                        <span>Capital insuffisant ({formatCurrency(availableCapital)} disponible)</span>
                      </p>
                    )}

                    {/* Submit button */}
                    <motion.button
                      type="button"
                      whileHover={sharesInput > 0 && totalCost <= availableCapital ? { scale: 1.01 } : {}}
                      whileTap={sharesInput > 0 && totalCost <= availableCapital ? { scale: 0.99 } : {}}
                      onClick={handleBuy}
                      disabled={sharesInput <= 0 || totalCost > availableCapital || currentPrice <= 0}
                      className={`w-full py-3.5 rounded-xl font-mono font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2
                        ${
                          sharesInput > 0 && totalCost <= availableCapital && currentPrice > 0
                            ? orderType === 'short'
                              ? 'cursor-pointer bg-red-500/20 border border-red-500/50 text-[#FF4466] hover:bg-red-500/30'
                              : 'cursor-pointer bg-[#00FF88] text-slate-950 hover:bg-[#00CC6A] shadow-[0_0_20px_rgba(0,255,136,0.2)]'
                            : 'bg-[var(--color-primary)] border border-[var(--color-border)]/50 text-slate-500 cursor-not-allowed'
                        }`}
                    >
                      {orderType === 'short' ? (
                        <>
                          <TrendingDown size={15} aria-hidden="true" />
                          <span>Exécuter Vente à Découvert (Short)</span>
                        </>
                      ) : (
                        <>
                          <Plus size={15} aria-hidden="true" />
                          <span>Ajouter au portefeuille (Long)</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)]/70 flex items-center justify-center mb-4">
                  <BarChart2 size={32} className="text-slate-400" aria-hidden="true" />
                </div>
                <h3 className="text-white font-mono font-semibold text-base mb-2">Sélectionnez un actif</h3>
                <p className="text-[var(--color-muted-foreground)] text-sm font-sans max-w-xs">
                  Choisissez parmi {ASSETS.length} actifs dans l&apos;onglet Marchés pour consulter le graphique et passer un ordre.
                </p>
              </div>
            )}
          </section>

          {/* ═══ RIGHT PANEL — Portfolio ═══ */}
          <aside
            aria-label="Mon portefeuille"
            className={`${
              mobileTab === 'portfolio' ? 'flex' : 'hidden'
            } lg:flex w-full lg:w-80 flex-shrink-0 border-l border-[var(--color-border)]/70 flex-col bg-[var(--color-card)]/80 min-h-0`}
          >
            {/* Header */}
            <div className="p-4 border-b border-[var(--color-border)]/60 flex items-center justify-between">
              <h3 className="text-white font-mono font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Briefcase size={15} className="text-[#00FF88]" aria-hidden="true" />
                <span>Mon Portefeuille</span>
              </h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--color-primary)] border border-[var(--color-border)]/60 text-slate-300 tabular-nums">
                {positionCount}
              </span>
            </div>

            {/* Capital summary */}
            <div className="p-4 border-b border-[var(--color-border)]/60 space-y-2 tabular-nums">
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-muted-foreground)] text-xs font-mono">Capital initial</span>
                <span className="text-slate-300 text-xs font-mono">{formatCurrency(initialCapital)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-muted-foreground)] text-xs font-mono">Investi</span>
                <span className="text-white text-xs font-mono">{formatCurrency(investedCapital)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-muted-foreground)] text-xs font-mono">Disponible</span>
                <span className="text-[#00FF88] text-xs font-mono font-bold">
                  {formatCurrency(availableCapital)}
                </span>
              </div>

              <div className="pt-1">
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#00FF88] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, investedPct)}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <p className="text-[var(--color-muted-foreground)] text-[11px] font-mono mt-1">
                  {investedPct.toFixed(1)}% alloué
                </p>
              </div>
            </div>

            {/* Positions list */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {positionCount === 0 ? (
                <div className="text-center py-10 px-4">
                  <DollarSign size={26} className="text-slate-500 mx-auto mb-2" aria-hidden="true" />
                  <p className="text-slate-300 text-xs font-mono">Aucune position</p>
                  <p className="text-[var(--color-muted-foreground)] text-xs mt-1 font-sans">
                    Sélectionnez un actif et passez un ordre
                  </p>
                </div>
              ) : (
                Object.entries(portfolio).map(([symbol, pos]) => (
                  <PositionRow
                    key={symbol}
                    symbol={symbol}
                    shares={pos.shares}
                    buyPrice={pos.buyPrice}
                    totalCost={pos.totalCost}
                    type={pos.type}
                    onRemove={() => removePosition(symbol)}
                  />
                ))
              )}
            </div>

            {/* Validate button */}
            <div className="p-4 border-t border-[var(--color-border)]/60 bg-[var(--color-primary)]/50">
              {positionCount > 0 ? (
                <div className="space-y-2.5">
                  <div className="text-[11px] text-[var(--color-muted-foreground)] font-mono text-center">
                    {formatDateShortFr(tradingOpenDate)} → {formatDateShortFr(tradingCloseDate)}
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleValider}
                    className="cursor-pointer w-full py-3.5 rounded-xl font-mono font-bold text-xs sm:text-sm uppercase tracking-wider
                               bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950
                               hover:from-amber-300 hover:to-orange-400 transition-all
                               shadow-[0_0_20px_rgba(245,158,11,0.25)]"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Zap size={16} aria-hidden="true" />
                      <span>AVANCER DANS LE TEMPS</span>
                    </div>
                  </motion.button>
                </div>
              ) : (
                <div className="w-full py-3.5 rounded-xl font-mono font-semibold text-xs uppercase tracking-wider
                               bg-[var(--color-primary)] border border-[var(--color-border)]/50 text-slate-500 text-center cursor-not-allowed">
                  Ajoutez des actifs pour continuer
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
