import assert from 'node:assert/strict';
import { test } from 'node:test';
import { scoreSession } from '../src/lib/skillScore.ts';

const score = (input = {}) => scoreSession({
  portfolioReturn: 0, sp500WeeklyReturn: 0.01, positionCount: 1,
  initialCapital: 1000, investedCapital: 200, ...input,
}, { sp500: 0.003, buffett: 0.006 });

test('the score and its explanations are returned together for a single asset', () => {
  const result = score();
  assert.equal(result.score, 20);
  assert.equal(result.details.length, 2);
  assert.ok(result.details.every(detail => typeof detail === 'string'));
});

test('the score applies diversification and remains bounded', () => {
  const base = score({ positionCount: 1 });
  assert.equal(score({ positionCount: 3 }).score, base.score + 8);
  assert.equal(score({ portfolioReturn: 1, positionCount: 4 }).score, 100);
  assert.equal(score({ portfolioReturn: -1 }).score, 0);
});
