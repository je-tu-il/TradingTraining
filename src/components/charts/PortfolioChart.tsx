'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { formatCurrency } from '@/lib/stockUtils';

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
      <div className="h-52 w-full bg-[var(--color-primary)]/70 border border-[var(--color-border)]/50 rounded-xl flex items-center justify-center">
        <span className="text-[var(--color-muted-foreground)] font-mono text-xs">Aucune donnée</span>
      </div>
    );
  }

  const isPositive =
    portfolioTimeline[portfolioTimeline.length - 1].gainLossPercent >= 0;

  const portColor = isPositive ? '#00FF88' : '#FF4466';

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
    <div
      role="img"
      aria-label="Graphique comparant l'évolution du portefeuille à l'indice S&P 500"
      className="w-full h-56"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={mergedData} margin={{ top: 6, right: 8, left: -10, bottom: 0 }}>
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
          />
          <YAxis
            tickFormatter={(val: number) =>
              val >= 1000 ? `${(val / 1000).toFixed(0)}k€` : `${val}€`
            }
            stroke="#334155"
            tick={{ fill: '#94A3B8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={54}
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
            labelStyle={{ color: '#94A3B8', marginBottom: '3px' }}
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
            wrapperStyle={{
              fontSize: '11px',
              fontFamily: 'var(--font-fira-code), monospace',
              color: '#94A3B8',
            }}
          />
          <Line
            type="monotone"
            dataKey="portfolio"
            stroke={portColor}
            strokeWidth={2.5}
            dot={{ r: 4, fill: portColor, strokeWidth: 0 }}
            activeDot={{ r: 6 }}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="sp500"
            stroke="#3B82F6"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
