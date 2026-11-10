'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import ResultsDashboard from '@/components/results/ResultsDashboard';

export default function ResultsPage() {
  const router = useRouter();
  const { sessionHistory, mode } = useGameStore();

  // Guard: redirect if no results available
  useEffect(() => {
    if (sessionHistory.length === 0) {
      router.replace('/');
    }
  }, [sessionHistory, router]);

  if (sessionHistory.length === 0) return null;

  return <ResultsDashboard />;
}
