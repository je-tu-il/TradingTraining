export interface SkillScoreInput {
  portfolioReturn: number;      // decimal (e.g., 0.05 = 5%)
  sp500WeeklyReturn: number;    // decimal, actual S&P return that week
  positionCount: number;
  investedCapital: number;
  initialCapital: number;
}

export function scoreSession(
  params: SkillScoreInput,
  benchmarks: { sp500: number; buffett: number }
): { score: number; details: string[] } {
  const { portfolioReturn, sp500WeeklyReturn, positionCount } = params;

  // Base: compare to S&P500
  // If S&P500 went up 1% and you went up 3%, that's great
  // Scale to 0-80 base points
  const sp500Benchmark = benchmarks.sp500;
  const buffettBenchmark = benchmarks.buffett;
  const details: string[] = [];

  // Normalize against buffett weekly benchmark
  let baseScore: number;

  if (portfolioReturn >= buffettBenchmark) {
    // Beat buffett → 70-100
    const excess = (portfolioReturn - buffettBenchmark) / buffettBenchmark;
    baseScore = 70 + Math.min(30, excess * 100);
  } else if (portfolioReturn >= sp500Benchmark) {
    // Beat S&P500 → 40-70
    const ratio = (portfolioReturn - sp500Benchmark) / (buffettBenchmark - sp500Benchmark);
    baseScore = 40 + ratio * 30;
  } else if (portfolioReturn >= 0) {
    // Positive but below S&P → 20-40
    const ratio = portfolioReturn / sp500Benchmark;
    baseScore = 20 + ratio * 20;
  } else if (portfolioReturn >= -0.05) {
    // Small loss → 10-20
    baseScore = 20 + portfolioReturn * 200;
  } else {
    // Larger loss → 0-10
    baseScore = Math.max(0, 10 + portfolioReturn * 100);
  }

  // Diversification bonus (+10 if 3+ assets)
  const diversificationBonus = positionCount >= 3 ? 8 : positionCount === 2 ? 4 : 0;

  // Beat the market bonus (if you beat S&P while S&P was positive)
  const beatMarketBonus = portfolioReturn > sp500WeeklyReturn && sp500WeeklyReturn > 0 ? 5 : 0;

  const totalScore = Math.min(100, Math.max(0, baseScore + diversificationBonus + beatMarketBonus));

  if (params.positionCount === 1) {
    details.push("Avertissement : Un seul actif sélectionné");
  } else if (params.positionCount >= 3) {
    details.push("Bonus : Bonne diversification sectorielle du portefeuille (+8 pts)");
  }

  if (params.portfolioReturn > params.sp500WeeklyReturn) {
    details.push("Performance : Surperformance nette face a l'indice S&P 500");
  } else if (params.portfolioReturn < -0.05) {
    details.push("Vigilance : Perte de plus de 5 % sur la période");
  }

  if (params.investedCapital < params.initialCapital * 0.3) {
    details.push("Allocation : Sous-exposition, plus de 70% du capital non deploye");
  }

  return { score: Math.round(totalScore), details };
}
