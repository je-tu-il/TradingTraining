'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Search, X, Plus, Minus, TrendingUp, TrendingDown,
  ChevronRight, Clock, DollarSign, BarChart2, Zap, Star
} from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { ASSETS, ASSETS_BY_SYMBOL } from '@/data/assets';
import { useStockData } from '@/hooks/useStockData';
import {
  formatCurrency, formatPercent, gainLossClass,
  maxShares, calculateSkillScore, calculatePortfolioValue
} from '@/lib/stockUtils';
import { formatDateShortFr, formatDateMini } from '@/lib/dateUtils';
import { WEEKLY_BENCHMARKS } from '@/data/benchmarks';
import { getSkillRank } from '@/data/benchmarks';
import AssetChart from '@/components/charts/AssetChart';
import type { Asset, OHLCVPoint, SessionResult } from '@/types';

// ════════════════════════════════════════
// Types
// ════════════════════════════════════════
interface TradingTerminalProps {
  onClose: () => void;
}

type CategoryFilter = 'Tout' | 'us_stock' | 'eu_stock' | 'crypto' | 'index' | 'commodity' | 'asian_stock';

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
      className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center"
    >
      {/* Spinning clock effect */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="w-24 h-24 rounded-full border-4 border-terminal-green/40 border-t-terminal-green mb-8"
      />

      <div className="text-center">
        <motion.h2
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-terminal-green font-mono text-2xl mb-4"
        >
          VOYAGE DANS LE TEMPS...
        </motion.h2>

        {/* Years ticking */}
        <div className="h-12 overflow-hidden">
          {years.map((year, i) => (
            <motion.div
              key={year}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.3 }}
              className="font-mono text-3xl font-bold text-white text-center"
            >
              {year}
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-gray-500 text-sm mt-4 font-mono"
        >
          Avance rapide → {formatDateShortFr(targetDate)}
        </motion.p>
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
    <motion.button
      whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors
        ${isSelected ? 'bg-terminal-green/10 border-l-2 border-terminal-green' : 'border-l-2 border-transparent'}
      `}
    >
      <span className="text-xl flex-shrink-0 w-7 text-center">{asset.emoji}</span>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-mono font-medium truncate ${isSelected ? 'text-terminal-green' : 'text-white'}`}>
          {asset.symbol}
        </p>
        <p className="text-xs text-gray-500 truncate">{asset.nameFr}</p>
      </div>
      <div className="text-right flex-shrink-0">
        {buyPrice != null ? (
          <p className="text-xs font-mono text-gray-300">
            {buyPrice < 1 ? buyPrice.toFixed(4) : buyPrice.toFixed(2)} {asset.currency}
          </p>
        ) : (
          <div className="w-12 h-3 bg-white/10 rounded animate-pulse" />
        )}
      </div>
    </motion.button>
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
  onRemove,
}: {
  symbol: string;
  shares: number;
  buyPrice: number;
  totalCost: number;
  onRemove: () => void;
}) {
  const asset = ASSETS_BY_SYMBOL[symbol];

  return (
    <div className="flex items-center gap-2 py-2 px-3 rounded-lg bg-white/3 border border-white/5">
      <span className="text-lg">{asset?.emoji ?? '📊'}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-mono text-white font-medium">{symbol}</p>
        <p className="text-xs text-gray-500">
          {shares} × {buyPrice < 1 ? buyPrice.toFixed(4) : buyPrice.toFixed(2)} {asset?.currency ?? ''}
        </p>
      </div>
      <div className="text-right">
        <p className="text-xs font-mono text-gray-300">{formatCurrency(totalCost)}</p>
      </div>
      <button
        onClick={onRemove}
        className="ml-1 p-1 rounded text-gray-600 hover:text-red-400 hover:bg-red-400/10 transition-colors"
      >
        <X size={12} />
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

  // Currently selected asset
  const selectedAsset = storeSelectedAsset ? ASSETS_BY_SYMBOL[storeSelectedAsset] : null;

  // Stock data for selected asset
  const { data: assetData, isLoading: assetLoading, getPrice } = useStockData(storeSelectedAsset);

  // Current price (Monday open or closest)
  const currentPrice = storeSelectedAsset
    ? (getPrice(tradingOpenDate, 'open') ?? getPrice(tradingOpenDate, 'close') ?? 0)
    : 0;

  const totalCost = sharesInput * currentPrice;
  const maxSharesPossible = maxShares(availableCapital, currentPrice);

  // Reset shares when changing asset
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
  const handleBuy = useCallback(() => {
    if (!storeSelectedAsset || sharesInput <= 0 || currentPrice <= 0) return;
    if (totalCost > availableCapital + 0.01) return;
    addPosition(storeSelectedAsset, sharesInput, currentPrice, orderType);
    setSharesInput(0);
  }, [storeSelectedAsset, sharesInput, currentPrice, totalCost, availableCapital, addPosition, orderType]);

  const handleValider = useCallback(async () => {
    if (Object.keys(portfolio).length === 0) return;

    setIsTimeTraveling(true);

    // Transition temporelle fluide et rapide (600ms au lieu de 2500ms)
    await new Promise((r) => setTimeout(r, 600));

    // Fetch Friday close prices for all positions
    const sellPrices: Record<string, number> = {};
    await Promise.all(
      Object.keys(portfolio).map(async (symbol) => {
        try {
          const res = await fetch(`/data/stocks/${encodeURIComponent(symbol)}.json`);
          if (!res.ok) return;
          const data: OHLCVPoint[] = await res.json();
          // Find Friday close
          const dates = data.map((d) => d.d);
          let idx = dates.length - 1;
          while (idx >= 0 && dates[idx] > tradingCloseDate) idx--;
          if (idx >= 0) sellPrices[symbol] = data[idx].c;
        } catch {
          // Use buy price as fallback
          sellPrices[symbol] = portfolio[symbol].buyPrice;
        }
      })
    );

    // Calculate results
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
    portfolio, tradingCloseDate, tradingOpenDate, availableCapital, initialCapital,
    currentSundayDate, mode, crisisLevel, finalizeSession, router,
  ]);

  const investedCapital = initialCapital - availableCapital;
  const investedPct = initialCapital > 0 ? (investedCapital / initialCapital) * 100 : 0;
  const positionCount = Object.keys(portfolio).length;

  // Chart data (last 6 months)
  const chartEndDate = tradingOpenDate;
  const chartData = assetData
    ? assetData.filter((d: OHLCVPoint) => d.d <= chartEndDate).slice(-130) // ~6 months
    : [];

  return (
    <>
      {/* Time Travel Overlay */}
      <AnimatePresence>
        {isTimeTraveling && <TimeTravelOverlay targetDate={tradingCloseDate} />}
      </AnimatePresence>

      {/* Main Terminal */}
      <div className="fixed inset-0 z-[100] terminal-screen flex flex-col text-terminal-text">
        {/* Scanline */}
        <div className="terminal-scanline" />

        {/* ── TOP BAR ── */}
        <div className="flex-shrink-0 flex items-center gap-4 px-4 py-3 border-b border-terminal-border bg-black/60">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-terminal-green animate-pulse" />
            <span className="text-terminal-green font-mono text-sm font-bold tracking-wider">
              TERMINAL FINANCIER
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-xs font-mono">
            <Clock size={12} />
            <span>SESSION : Semaine du {formatDateShortFr(tradingOpenDate)} au {formatDateShortFr(tradingCloseDate)}</span>
          </div>
          <div className="ml-auto" />
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/10 
                       text-gray-500 hover:text-white hover:border-white/30 text-xs font-mono transition-all"
          >
            <X size={12} />
            FERMER
          </button>
        </div>

        {/* ── 3-PANEL LAYOUT ── */}
        <div className="flex-1 flex overflow-hidden">

          {/* ═══ LEFT PANEL — Asset List ═══ */}
          <div className="w-64 flex-shrink-0 border-r border-terminal-border flex flex-col bg-black/30">
            {/* Search */}
            <div className="p-3 border-b border-terminal-border">
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher un actif..."
                  className="w-full bg-white/5 border border-white/10 rounded-md pl-8 pr-3 py-2 
                             text-xs text-white placeholder-gray-600 font-mono
                             focus:outline-none focus:border-terminal-green/40"
                />
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-1 p-2 border-b border-terminal-border">
              {(Object.keys(CATEGORY_LABELS) as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-2 py-0.5 rounded text-xs font-mono transition-all
                    ${category === cat
                      ? 'bg-terminal-green/20 text-terminal-green border border-terminal-green/30'
                      : 'text-gray-500 hover:text-gray-300 border border-transparent'
                    }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>

            {/* Asset list */}
            <div className="flex-1 overflow-y-auto">
              {filteredAssets.length === 0 ? (
                <div className="p-4 text-center text-gray-600 text-xs font-mono">
                  Aucun actif trouvé
                </div>
              ) : (
                filteredAssets.map((asset: Asset) => (
                  <AssetRow
                    key={asset.symbol}
                    asset={asset}
                    buyPrice={null} // Prices loaded on-demand
                    isSelected={storeSelectedAsset === asset.symbol}
                    onClick={() => setSelectedAsset(asset.symbol)}
                  />
                ))
              )}
            </div>
          </div>

          {/* ═══ CENTER PANEL — Asset Detail ═══ */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {selectedAsset ? (
              <>
                {/* Asset header */}
                <div className="flex-shrink-0 p-4 border-b border-terminal-border bg-black/20">
                  <div className="flex items-start gap-3">
                    <span className="text-4xl">{selectedAsset.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-3">
                        <h2 className="text-white font-mono font-bold text-xl">{selectedAsset.symbol}</h2>
                        <span className="text-gray-500 text-sm">{selectedAsset.nameFr}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-1">
                        {assetLoading ? (
                          <div className="h-7 w-24 bg-white/10 rounded animate-pulse" />
                        ) : (
                          <span className="text-terminal-green font-mono font-bold text-2xl">
                            {currentPrice > 0
                              ? `${currentPrice < 1 ? currentPrice.toFixed(4) : currentPrice.toFixed(2)} ${selectedAsset.currency}`
                              : 'N/D'
                            }
                          </span>
                        )}
                        <span className="text-xs px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-400 font-mono">
                          {selectedAsset.category.replace('_', ' ')}
                        </span>
                        <span className="text-xs text-gray-600">{selectedAsset.country}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                    {selectedAsset.description}
                  </p>
                </div>

                {/* Chart */}
                <div className="flex-shrink-0 px-4 pt-3 pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-500 text-xs font-mono uppercase tracking-wider">
                      Historique — 6 derniers mois
                    </span>
                    <span className="text-gray-600 text-xs font-mono">
                      Prix au {formatDateShortFr(tradingOpenDate)}
                    </span>
                  </div>
                  {assetLoading ? (
                    <div className="h-40 w-full bg-white/3 rounded-lg animate-pulse" />
                  ) : chartData.length > 0 ? (
                    <AssetChart data={chartData} symbol={selectedAsset.symbol} height={160} />
                  ) : (
                    <div className="h-40 flex items-center justify-center text-gray-600 text-xs font-mono bg-white/3 rounded-lg">
                      Données non disponibles · Lancez scripts/fetch_data.py
                    </div>
                  )}
                </div>

                {/* Order form */}
                <div className="flex-shrink-0 p-4 border-t border-terminal-border bg-black/20">
                  <div className="space-y-3">
                    {/* Long vs Short Toggle */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setOrderType('long')}
                        className={`py-1.5 px-3 rounded text-xs font-mono font-bold transition-all border ${
                          orderType === 'long'
                            ? 'bg-terminal-green/20 text-terminal-green border-terminal-green/60 shadow-[0_0_10px_rgba(0,255,136,0.2)]'
                            : 'bg-white/5 text-gray-500 border-white/10 hover:text-white'
                        }`}
                      >
                        📈 Acheter (Long)
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderType('short')}
                        className={`py-1.5 px-3 rounded text-xs font-mono font-bold transition-all border ${
                          orderType === 'short'
                            ? 'bg-red-500/20 text-red-400 border-red-500/60 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                            : 'bg-white/5 text-gray-500 border-white/10 hover:text-white'
                        }`}
                      >
                        📉 Shorter (Baisse)
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-xs font-mono uppercase tracking-wider">
                        Nombre d&apos;actions
                      </span>
                      <button
                        onClick={() => setSharesInput(maxSharesPossible)}
                        className="text-xs text-terminal-green/70 hover:text-terminal-green font-mono transition-colors"
                      >
                        Max ({maxSharesPossible})
                      </button>
                    </div>

                    {/* Shares input */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSharesInput((s) => Math.max(0, s - 1))}
                        className="w-8 h-8 rounded flex items-center justify-center bg-white/5 
                                   border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                      >
                        <Minus size={14} />
                      </button>
                      <input
                        type="number"
                        min={0}
                        max={maxSharesPossible}
                        value={sharesInput}
                        onChange={(e) => {
                          const v = parseInt(e.target.value) || 0;
                          setSharesInput(Math.min(maxSharesPossible, Math.max(0, v)));
                        }}
                        className="flex-1 bg-white/5 border border-white/10 rounded-md px-3 py-2 
                                   text-white font-mono text-center text-sm
                                   focus:outline-none focus:border-terminal-green/40"
                      />
                      <button
                        onClick={() => setSharesInput((s) => Math.min(maxSharesPossible, s + 1))}
                        className="w-8 h-8 rounded flex items-center justify-center bg-white/5 
                                   border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Cost display */}
                    <div className="flex items-center justify-between bg-white/3 rounded-lg p-3">
                      <span className="text-gray-500 text-xs font-mono">Coût total</span>
                      <span className={`font-mono font-bold ${totalCost > availableCapital ? 'text-red-400' : 'text-white'}`}>
                        {formatCurrency(totalCost)}
                      </span>
                    </div>

                    {totalCost > availableCapital && (
                      <p className="text-red-400/80 text-xs font-mono">
                        ⚠ Capital insuffisant ({formatCurrency(availableCapital)} disponible)
                      </p>
                    )}

                    {/* Buy button */}
                    <motion.button
                      whileHover={sharesInput > 0 && totalCost <= availableCapital ? { scale: 1.01 } : {}}
                      whileTap={sharesInput > 0 && totalCost <= availableCapital ? { scale: 0.98 } : {}}
                      onClick={handleBuy}
                      disabled={sharesInput <= 0 || totalCost > availableCapital || currentPrice <= 0}
                      className={`w-full py-3 rounded-lg font-mono font-bold text-sm uppercase tracking-wider transition-all
                        ${sharesInput > 0 && totalCost <= availableCapital && currentPrice > 0
                          ? 'bg-terminal-green/20 border border-terminal-green/40 text-terminal-green hover:bg-terminal-green/30'
                          : 'bg-white/5 border border-white/10 text-gray-600 cursor-not-allowed'
                        }`}
                    >
                      {orderType === 'short' ? '📉 Exécuter Vente à Découvert (Short)' : '+ Ajouter au portefeuille (Long)'}
                    </motion.button>
                  </div>
                </div>
              </>
            ) : (
              // Empty state
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <BarChart2 size={48} className="text-gray-700 mb-4" />
                <h3 className="text-gray-400 font-mono mb-2">Sélectionnez un actif</h3>
                <p className="text-gray-600 text-sm">
                  Choisissez parmi {ASSETS.length} actifs dans la liste à gauche
                </p>
              </div>
            )}
          </div>

          {/* ═══ RIGHT PANEL — Portfolio ═══ */}
          <div className="w-72 flex-shrink-0 border-l border-terminal-border flex flex-col bg-black/30">
            {/* Header */}
            <div className="p-4 border-b border-terminal-border">
              <h3 className="text-white font-mono font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                <Star size={14} className="text-terminal-green" />
                Mon Portefeuille
              </h3>
            </div>

            {/* Capital summary */}
            <div className="p-4 border-b border-terminal-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-xs font-mono">Capital initial</span>
                <span className="text-gray-400 text-xs font-mono">{formatCurrency(initialCapital)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-xs font-mono">Investi</span>
                <span className="text-white text-xs font-mono">{formatCurrency(investedCapital)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-xs font-mono">Disponible</span>
                <span className="text-terminal-green text-xs font-mono font-bold">{formatCurrency(availableCapital)}</span>
              </div>

              {/* Progress bar */}
              <div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mt-2">
                  <motion.div
                    className="h-full bg-terminal-green/70 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, investedPct)}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <p className="text-gray-600 text-xs font-mono mt-0.5">{investedPct.toFixed(1)}% alloué</p>
              </div>
            </div>

            {/* Positions list */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {positionCount === 0 ? (
                <div className="text-center py-8">
                  <DollarSign size={24} className="text-gray-700 mx-auto mb-2" />
                  <p className="text-gray-600 text-xs font-mono">Aucune position</p>
                  <p className="text-gray-700 text-xs mt-1">Sélectionnez un actif et achetez</p>
                </div>
              ) : (
                Object.entries(portfolio).map(([symbol, pos]) => (
                  <PositionRow
                    key={symbol}
                    symbol={symbol}
                    shares={pos.shares}
                    buyPrice={pos.buyPrice}
                    totalCost={pos.totalCost}
                    onRemove={() => removePosition(symbol)}
                  />
                ))
              )}
            </div>

            {/* Validate button */}
            <div className="p-4 border-t border-terminal-border">
              {positionCount > 0 ? (
                <div className="space-y-2">
                  <div className="text-xs text-gray-600 font-mono text-center">
                    Avancer d&apos;une semaine : {formatDateShortFr(tradingOpenDate)} → {formatDateShortFr(tradingCloseDate)}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleValider}
                    className="w-full py-3.5 rounded-xl font-mono font-bold text-sm uppercase tracking-wider
                               bg-gradient-to-r from-amber-500 to-orange-500 text-black
                               hover:from-amber-400 hover:to-orange-400 transition-all
                               shadow-[0_0_20px_rgba(245,158,11,0.25)]"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Zap size={16} />
                      AVANCER DANS LE TEMPS
                    </div>
                  </motion.button>
                </div>
              ) : (
                <div className="w-full py-3.5 rounded-xl font-mono font-bold text-sm uppercase tracking-wider
                               bg-white/5 border border-white/10 text-gray-600 text-center cursor-not-allowed">
                  Ajoutez des actifs
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
