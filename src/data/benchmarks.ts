import { BenchmarkData } from '../types/index';

// Benchmarks: données de référence pour le Skill Score
export const BENCHMARKS: BenchmarkData[] = [
  {
    name: 'Top Hedge Fund',
    nameFr: 'Meilleur Hedge Fund',
    averageAnnualReturn: 30,
    description: 'Les performances exceptionnelles des meilleurs fonds spéculatifs mondiaux.',
    color: '#9C27B0',
    icon: '🏢'
  },
  {
    name: 'Warren Buffett',
    nameFr: 'Warren Buffett',
    averageAnnualReturn: 20,
    description: 'La performance historique du légendaire investisseur (Berkshire Hathaway).',
    color: '#FFD700',
    icon: '👴'
  },
  {
    name: 'S&P 500',
    nameFr: 'Marché Américain (S&P 500)',
    averageAnnualReturn: 10,
    description: 'La moyenne historique de la bourse américaine à long terme.',
    color: '#2196F3',
    icon: '📈'
  },
  {
    name: 'Average Retail Investor',
    nameFr: 'Investisseur Moyen',
    averageAnnualReturn: 5,
    description: 'La performance d\'un investisseur particulier moyen.',
    color: '#FF9800',
    icon: '👤'
  },
  {
    name: 'Money Market / Cash',
    nameFr: 'Livret d\'Épargne',
    averageAnnualReturn: 2,
    description: 'Un placement sans risque.',
    color: '#9E9E9E',
    icon: '💰'
  }
];

export const WEEKLY_BENCHMARKS = {
  sp500: 0.0019, // ~10% / 52 semaines
  buffett: 0.0038, // ~20% / 52 semaines
  topHedgeFund: 0.0058, // ~30% / 52 semaines
  retail: 0.0010, // ~5% / 52 semaines
  moneyMarket: 0.0004, // ~2% / 52 semaines
};

export function getSkillRank(skillScore: number): { rank: string; color: string; description: string } {
  // Returns rank based on score 0-100
  if (skillScore >= 90) return { rank: 'Niveau Warren Buffett', color: '#FFD700', description: 'Légendaire. Vous battez les meilleurs.' };
  if (skillScore >= 75) return { rank: 'Hedge Fund Elite', color: '#C0C0C0', description: 'Top 10% mondial. Impressionnant.' };
  if (skillScore >= 60) return { rank: 'Pro Wall Street', color: '#4CAF50', description: 'Niveau professionnel confirmé.' };
  if (skillScore >= 45) return { rank: 'Investisseur Avisé', color: '#2196F3', description: 'Meilleur que la moyenne.' };
  if (skillScore >= 30) return { rank: 'Débutant Prometteur', color: '#FF9800', description: 'La bonne direction.' };
  return { rank: 'Apprenti Trader', color: '#F44336', description: 'Continuez à vous entraîner !' };
}
