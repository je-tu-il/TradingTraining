import React from 'react';
import { motion } from 'framer-motion';
import AssetBadgeIcon from './AssetBadgeIcon';
import type { AssetCategory } from '@/types';

export interface Asset {
  symbol: string;
  name: string;
  emoji: string;
  category: string;
  description?: string;
}

interface AssetCardProps {
  asset: Asset;
  price: number | null;
  isLoading: boolean;
  isSelected: boolean;
  onClick: () => void;
  trend?: 'up' | 'down' | 'neutral';
}

export function AssetCard({
  asset,
  price,
  isLoading,
  isSelected,
  onClick,
  trend = 'neutral',
}: AssetCardProps) {
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(val);

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`cursor-pointer w-full flex items-center justify-between p-3 mb-2 rounded-xl transition-all duration-200 border text-left
        ${
          isSelected
            ? 'bg-emerald-500/15 border-emerald-500/60 shadow-[0_0_15px_rgba(34,197,94,0.2)]'
            : 'bg-[var(--color-primary)]/70 border-[var(--color-border)]/50 hover:bg-[var(--color-secondary)]'
        }
        ${trend === 'up' && !isSelected ? 'hover:border-emerald-500/40' : ''}
        ${trend === 'down' && !isSelected ? 'hover:border-red-500/40' : ''}
      `}
    >
      <div className="flex items-center space-x-3 min-w-0">
        <AssetBadgeIcon
          asset={{
            category: asset.category as AssetCategory,
            symbol: asset.symbol,
          }}
          size="md"
        />
        <div className="flex flex-col items-start min-w-0">
          <span className="text-white font-semibold font-mono text-sm">{asset.symbol}</span>
          <span className="text-[var(--color-muted-foreground)] text-xs truncate max-w-[130px]">
            {asset.name}
          </span>
        </div>
      </div>

      <div className="flex items-center text-right flex-shrink-0">
        {isLoading ? (
          <div className="h-4 w-16 bg-slate-800 animate-pulse rounded" />
        ) : (
          <span
            className={`font-mono text-sm tabular-nums ${
              trend === 'up'
                ? 'text-[#00FF88]'
                : trend === 'down'
                ? 'text-[#FF4466]'
                : 'text-slate-200'
            }`}
          >
            {price !== null ? formatCurrency(price) : 'N/A'}
          </span>
        )}
      </div>
    </motion.button>
  );
}
