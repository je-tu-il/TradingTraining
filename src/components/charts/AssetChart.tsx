'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { OHLCVPoint } from '@/types';

interface AssetChartProps {
  data: OHLCVPoint[];
  symbol: string;
  color?: string;
  height?: number;
}

export default function AssetChart({ data, symbol, color = '#00ff88', height = 160 }: AssetChartProps) {
  if (!data || data.length === 0) {
    return (
      <div
        className="w-full bg-white/3 rounded-lg border border-white/5 flex items-center justify-center"
        style={{ height }}
      >
        <span className="text-gray-600 font-mono text-xs">
          Aucune donnée · Lancez scripts/fetch_data.py
        </span>
      </div>
    );
  }

  // Map compact format {d, o, h, l, c, v} to recharts format
  const chartData = data.map((p) => ({
    date: p.d,
    close: p.c,
    open: p.o,
    high: p.h,
    low: p.l,
  }));

  const formatPrice = (val: number) =>
    val < 1
      ? val.toFixed(4)
      : new Intl.NumberFormat('fr-FR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(val);

  const gradientId = `asset-gradient-${symbol.replace(/[^a-z0-9]/gi, '')}`;

  return (
    <div style={{ height, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.25} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            tickFormatter={(val: string) => {
              const d = new Date(val + 'T00:00:00');
              return `${d.getDate()}/${d.getMonth() + 1}`;
            }}
            stroke="#333"
            tick={{ fill: '#666', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            minTickGap={25}
          />
          <YAxis
            domain={['auto', 'auto']}
            tickFormatter={formatPrice}
            stroke="#333"
            tick={{ fill: '#666', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={55}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(10,15,25,0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '12px',
            }}
            itemStyle={{ color: color }}
            labelStyle={{ color: '#888', marginBottom: '2px' }}
            formatter={(value: number) => [formatPrice(value), symbol]}
            labelFormatter={(label: string) =>
              new Date(label + 'T00:00:00').toLocaleDateString('fr-FR')
            }
          />
          <Area
            type="monotone"
            dataKey="close"
            stroke={color}
            strokeWidth={1.5}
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
