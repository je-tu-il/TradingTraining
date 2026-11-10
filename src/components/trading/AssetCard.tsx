import React from 'react';
import { motion } from 'framer-motion';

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

export function AssetCard({ asset, price, isLoading, isSelected, onClick, trend = 'neutral' }: AssetCardProps) {
  const formatCurrency = (val: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(val);

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full flex items-center justify-between p-3 mb-2 rounded-lg transition-all duration-200 border
        ${isSelected 
          ? 'bg-blue-900/40 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
          : 'bg-black/40 border-white/5 hover:bg-white/10'
        }
        ${trend === 'up' && !isSelected ? 'hover:bg-green-900/20' : ''}
        ${trend === 'down' && !isSelected ? 'hover:bg-red-900/20' : ''}
      `}
    >
      <div className="flex items-center space-x-3">
        <span className="text-2xl">{asset.emoji}</span>
        <div className="flex flex-col items-start">
          <span className="text-white font-semibold text-sm">{asset.symbol}</span>
          <span className="text-slate-400 text-xs truncate max-w-[120px]">{asset.name}</span>
        </div>
      </div>
      
      <div className="flex items-center text-right">
        {isLoading ? (
          <div className="h-4 w-16 bg-white/10 animate-pulse rounded"></div>
        ) : (
          <span className={`font-mono text-sm ${
            trend === 'up' ? 'text-green-400' : 
            trend === 'down' ? 'text-red-400' : 'text-slate-200'
          }`}>
            {price !== null ? formatCurrency(price) : 'N/A'}
          </span>
        )}
      </div>
    </motion.button>
  );
}
