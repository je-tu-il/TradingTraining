'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { getNewsForDate, getNewsForCrisis } from '@/data/newsTemplates';
import { CRISIS_LEVELS } from '@/data/crisisLevels';
import DeskScene from '@/components/desk/DeskScene';

export default function DeskPage() {
  const router = useRouter();
  const {
    mode,
    currentSundayDate,
    crisisLevel,
  } = useGameStore();

  // Guard: redirect if no mode selected
  useEffect(() => {
    if (!mode || !currentSundayDate) {
      router.replace('/');
    }
  }, [mode, currentSundayDate, router]);

  if (!mode || !currentSundayDate) return null;

  // Load appropriate news content
  const newsData = mode === 'crisis'
    ? getNewsForCrisis(crisisLevel)
    : getNewsForDate(currentSundayDate);

  return (
    <DeskScene
      sundayDate={currentSundayDate}
      mode={mode}
      crisisLevel={mode === 'crisis' ? crisisLevel : undefined}
      newsData={newsData}
    />
  );
}
