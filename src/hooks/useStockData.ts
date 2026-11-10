// src/hooks/useStockData.ts
// SWR hook for lazy-loading per-asset JSON from /public/data/stocks/
'use client';

import useSWR from 'swr';
import type { OHLCVPoint } from '@/types';
import { getClosePrice, getOpenPrice } from '@/lib/stockUtils';

// ════════════════════════════════════════
// Fetcher
// ════════════════════════════════════════
const fetcher = async (url: string): Promise<OHLCVPoint[]> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
};

// ════════════════════════════════════════
// Hook
// ════════════════════════════════════════
interface UseStockDataReturn {
  data: OHLCVPoint[] | undefined;
  isLoading: boolean;
  isError: boolean;
  getPrice: (date: string, type?: 'close' | 'open') => number | null;
  getPriceSlice: (from: string, to: string) => OHLCVPoint[];
}

export function useStockData(symbol: string | null): UseStockDataReturn {
  const { data, error, isLoading } = useSWR<OHLCVPoint[]>(
    symbol ? `/data/stocks/${encodeURIComponent(symbol)}.json` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      dedupingInterval: 3_600_000, // 1 hour cache
      errorRetryCount: 2,
    }
  );

  const getPrice = (date: string, type: 'close' | 'open' = 'close'): number | null => {
    if (!data) return null;
    return type === 'close' ? getClosePrice(data, date) : getOpenPrice(data, date);
  };

  const getPriceSlice = (from: string, to: string): OHLCVPoint[] => {
    if (!data) return [];
    return data.filter((d) => d.d >= from && d.d <= to);
  };

  return {
    data,
    isLoading,
    isError: Boolean(error),
    getPrice,
    getPriceSlice,
  };
}

// ════════════════════════════════════════
// Multi-stock price loader
// ════════════════════════════════════════
interface UsePricesReturn {
  prices: Record<string, number>;
  isLoading: boolean;
  allLoaded: boolean;
}

/**
 * Load closing prices for multiple symbols at a target date
 */
export function useMultiStockPrices(
  symbols: string[],
  targetDate: string
): UsePricesReturn {
  // Fetch all symbols and collect prices
  // (Each symbol has its own SWR cache entry)
  const results: Record<string, number> = {};
  let anyLoading = false;
  let allLoaded = symbols.length > 0;

  // We use a different approach: a batch SWR hook
  // Since hooks can't be called conditionally/in loops,
  // we use a combined key
  const { data: multiData, isLoading } = useSWR<Record<string, number>>(
    symbols.length > 0 && targetDate
      ? ['multi-prices', symbols.sort().join(','), targetDate]
      : null,
    async () => {
      const priceMap: Record<string, number> = {};
      await Promise.all(
        symbols.map(async (symbol) => {
          try {
            const res = await fetch(`/data/stocks/${encodeURIComponent(symbol)}.json`);
            if (!res.ok) return;
            const data: OHLCVPoint[] = await res.json();
            const price = getClosePrice(data, targetDate);
            if (price != null) priceMap[symbol] = price;
          } catch {
            // Silently skip missing data
          }
        })
      );
      return priceMap;
    },
    {
      revalidateOnFocus: false,
      dedupingInterval: 3_600_000,
    }
  );

  return {
    prices: multiData ?? {},
    isLoading: isLoading ?? false,
    allLoaded: !isLoading && Object.keys(multiData ?? {}).length > 0,
  };
}
