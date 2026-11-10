// src/lib/firebase.ts
// Firebase configuration for the leaderboard feature
// This is optional - the app works without Firebase

import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  Firestore,
} from 'firebase/firestore';
import type { LeaderboardEntry } from '@/types';

// ════════════════════════════════════════
// Firebase config (from env variables)
// ════════════════════════════════════════
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// ════════════════════════════════════════
// Initialize (singleton pattern)
// ════════════════════════════════════════
let app: FirebaseApp | null = null;
let db: Firestore | null = null;

function isConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.apiKey !== 'your_api_key_here'
  );
}

function getDb(): Firestore | null {
  if (!isConfigured()) return null;

  if (!app) {
    if (getApps().length === 0) {
      app = initializeApp(firebaseConfig);
    } else {
      app = getApps()[0];
    }
    db = getFirestore(app);
  }

  return db;
}

// ════════════════════════════════════════
// Leaderboard operations
// ════════════════════════════════════════

const LEADERBOARD_COLLECTION = 'leaderboard';
const MAX_ENTRIES = 100;

/**
 * Submit a score to the leaderboard
 */
export async function submitScore(entry: Omit<LeaderboardEntry, 'id'>): Promise<boolean> {
  const firestore = getDb();
  if (!firestore) {
    console.log('[Firebase] Not configured, skipping leaderboard submission');
    return false;
  }

  try {
    await addDoc(collection(firestore, LEADERBOARD_COLLECTION), {
      ...entry,
      timestamp: Date.now(),
    });
    return true;
  } catch (error) {
    console.error('[Firebase] Failed to submit score:', error);
    return false;
  }
}

/**
 * Get top leaderboard entries
 */
export async function getLeaderboard(
  count: number = 20
): Promise<LeaderboardEntry[]> {
  const firestore = getDb();
  if (!firestore) return [];

  try {
    const q = query(
      collection(firestore, LEADERBOARD_COLLECTION),
      orderBy('totalScore', 'desc'),
      limit(Math.min(count, MAX_ENTRIES))
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<LeaderboardEntry, 'id'>),
    }));
  } catch (error) {
    console.error('[Firebase] Failed to fetch leaderboard:', error);
    return [];
  }
}

/**
 * Check if Firebase is available
 */
export function isFirebaseAvailable(): boolean {
  return isConfigured();
}
