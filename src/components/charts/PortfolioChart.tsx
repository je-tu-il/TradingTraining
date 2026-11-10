'use client';

import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { formatCurrency } from '@/lib/stockUtils';
import { formatDateMini } from '@/lib/dateUtils';

interface PortfolioChartProps {
  portfolioTimeline: Array<{ date: string; value: number; gainLossPercent: number }>;
  sp500Timeline: Array<{ date: string; value: number }>;
}

export default function PortfolioChart({
  portfolioTimeline,
  sp500Timeline,
}: PortfolioChartProps) {
  if (!portfolioTimeline || portfolioTimeline.length === 0) {
    return (
      <div className="h-48 w-full bg-white/3 rounded-lg flex items-center justify-center">
        <span className="text-gray-600 font-mono text-xs">Aucune donnée</span>
      </div>
    );
  }

  const isPositive =
    portfolioTimeline[portfolioTimeline.length - 1].gainLossPercent >= 0;

  const portColor = isPositive ? '#00ff88' : '#ff4466';

  // Merge timelines by date
  const mergedData = portfolioTimeline.map((pt, i) => ({
    date: pt.date,
    portfolio: pt.value,
    sp500: sp500Timeline[i]?.value ?? 0,
    gainLossPercent: pt.gainLossPercent,
  }));

  const labelFormatter = (label: string) =>
    new Date(label + 'T00:00:00').toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });

  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={mergedData} margin={{ top: 4, right: 4, left: -15, bottom: 0 }}>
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
          />
          <YAxis
            tickFormatter={(val: number) =>
              val >= 1000 ? `${(val / 1000).toFixed(0)}k€` : `${val}€`
            }
            stroke="#333"
            tick={{ fill: '#666', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={50}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(10,15,25,0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '11px',
            }}
            labelFormatter={labelFormatter}
            formatter={(value: number, name: string) => [
              formatCurrency(value),
              name === 'portfolio' ? 'Portefeuille' : 'S&P 500 (réf.)',
            ]}
          />
          <Legend
            formatter={(value) =>
              value === 'portfolio' ? 'Mon Portefeuille' : 'S&P 500 (référence)'
            }
            wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', color: '#888' }}
          />
          <Line
            type="monotone"
            dataKey="portfolio"
            stroke={portColor}
            strokeWidth={2}
            dot={{ r: 4, fill: portColor, strokeWidth: 0 }}
            activeDot={{ r: 6 }}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="sp500"
            stroke="#3B82F6"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
