'use client';

import React from 'react';
import {
  Cpu,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Zap,
  Globe,
  Coins,
  Gem,
  BarChart3,
  Building2,
  Factory,
  Radio,
  Wheat,
  FileText,
  Truck,
} from 'lucide-react';
import type { Asset, AssetCategory } from '@/types';

interface AssetBadgeIconProps {
  asset?: Pick<Asset, 'category' | 'sector' | 'symbol'>;
  size?: 'sm' | 'md' | 'lg';
}

const CATEGORY_STYLES: Record<AssetCategory, { bg: string; border: string; text: string }> = {
  us_stock: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
  },
  eu_stock: {
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/30',
    text: 'text-indigo-400',
  },
  asian_stock: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
  },
  crypto: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
  },
  index: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
  },
  commodity: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    text: 'text-orange-400',
  },
};

function getSectorIcon(asset: Pick<Asset, 'category' | 'sector'>, iconSize: number) {
  const sector = (asset.sector ?? '').toLowerCase();

  if (asset.category === 'crypto' || sector === 'crypto') {
    return <Coins size={iconSize} aria-hidden="true" />;
  }
  if (asset.category === 'index' || sector === 'indice') {
    return <Globe size={iconSize} aria-hidden="true" />;
  }
  if (sector === 'technologie') return <Cpu size={iconSize} aria-hidden="true" />;
  if (sector === 'finance') return <Landmark size={iconSize} aria-hidden="true" />;
  if (sector === 'santé') return <HeartPulse size={iconSize} aria-hidden="true" />;
  if (sector === 'énergie') return <Zap size={iconSize} aria-hidden="true" />;
  if (sector === 'communication') return <Radio size={iconSize} aria-hidden="true" />;
  if (sector === 'industrie') return <Factory size={iconSize} aria-hidden="true" />;
  if (sector === 'distribution') return <Truck size={iconSize} aria-hidden="true" />;
  if (sector === 'consommation') return <ShoppingBag size={iconSize} aria-hidden="true" />;
  if (sector === 'métaux' || sector === 'matières premières') return <Gem size={iconSize} aria-hidden="true" />;
  if (sector === 'agriculture') return <Wheat size={iconSize} aria-hidden="true" />;
  if (sector === 'immobilier') return <Building2 size={iconSize} aria-hidden="true" />;
  if (sector === 'obligation') return <FileText size={iconSize} aria-hidden="true" />;

  return <BarChart3 size={iconSize} aria-hidden="true" />;
}

export default function AssetBadgeIcon({ asset, size = 'md' }: AssetBadgeIconProps) {
  const sizeClasses = {
    sm: 'w-7 h-7 rounded-md',
    md: 'w-9 h-9 rounded-lg',
    lg: 'w-12 h-12 rounded-xl',
  }[size];

  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 22 : 17;

  if (!asset) {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClasses} flex-shrink-0 flex items-center justify-center bg-slate-800/80 border border-slate-700 text-slate-300`}
      >
        <BarChart3 size={iconSize} aria-hidden="true" />
      </div>
    );
  }

  const style = CATEGORY_STYLES[asset.category] ?? CATEGORY_STYLES.us_stock;

  return (
    <div
      aria-hidden="true"
      className={`${sizeClasses} flex-shrink-0 flex items-center justify-center border ${style.bg} ${style.border} ${style.text}`}
    >
      {getSectorIcon(asset, iconSize)}
    </div>
  );
}
