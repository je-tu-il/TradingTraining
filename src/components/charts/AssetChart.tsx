'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';
import type { OHLCVPoint } from '@/types';

interface AssetChartProps {
  data: OHLCVPoint[];
  symbol: string;
  color?: string;
  height?: number;
}

export default function AssetChart({
  data,
  symbol,
  color = '#00FF88',
  height = 170,
}: AssetChartProps) {
  if (!data || data.length === 0) {
    return (
      <div
        className="w-full bg-[var(--color-primary)]/70 rounded-xl border border-[var(--color-border)]/60 flex items-center justify-center"
        style={{ height }}
      >
        <span className="text-[var(--color-muted-foreground)] font-mono text-xs">
          Aucune donnée · Lancez scripts/fetch_data.py
        </span>
      </div>
    );
  }

  const chartData = data.map((p) => ({
    date: p.d,
    close: p.c,
    open: p.o,
    high: p.h,
    low: p.l,
  }));

  const firstClose = chartData[0]?.close ?? 0;
  const lastClose = chartData[chartData.length - 1]?.close ?? 0;
  const periodChangePct = firstClose > 0 ? ((lastClose - firstClose) / firstClose) * 100 : 0;

  const formatPrice = (val: number) =>
    val < 1
      ? val.toFixed(4)
      : new Intl.NumberFormat('fr-FR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(val);

  const gradientId = `asset-gradient-${symbol.replace(/[^a-z0-9]/gi, '')}`;

  return (
    <div
      role="img"
      aria-label={`Évolution du cours de ${symbol} sur 6 mois (${periodChangePct >= 0 ? '+' : ''}${periodChangePct.toFixed(1)}%)`}
      style={{ height, width: '100%' }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 6, right: 6, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.28} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(val: string) => {
              const d = new Date(val + 'T00:00:00');
              return `${d.getDate()}/${d.getMonth() + 1}`;
            }}
            stroke="#334155"
            tick={{ fill: '#94A3B8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            minTickGap={28}
          />
          <YAxis
            domain={['auto', 'auto']}
            tickFormatter={formatPrice}
            stroke="#334155"
            tick={{ fill: '#94A3B8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={58}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0E1223',
              border: '1px solid #334155',
              borderRadius: '10px',
              fontFamily: 'var(--font-fira-code), monospace',
              fontSize: '12px',
              color: '#F8FAFC',
            }}
            itemStyle={{ color }}
            labelStyle={{ color: '#94A3B8', marginBottom: '3px' }}
            formatter={(value: number) => [formatPrice(value), symbol]}
            labelFormatter={(label: string) =>
              new Date(label + 'T00:00:00').toLocaleDateString('fr-FR')
            }
          />
          <Area
            type="monotone"
            dataKey="close"
            stroke={color}
            strokeWidth={2}
            fillOpacity={1}
            fill={`url(#${gradientId})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
