import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findNextOrEqualDateIndex, findPrevOrEqualDateIndex, getWeekDates } from '../src/lib/dateUtils.ts';

const sessions = ['2024-03-25', '2024-03-27', '2024-03-28'];

test('a date after the last session has no opening price index', () => {
  assert.equal(findNextOrEqualDateIndex(sessions, '2024-03-29'), -1);
  assert.equal(findPrevOrEqualDateIndex(sessions, '2024-03-29'), 2);
});

test('trading day lookups handle gaps, exact dates and empty history', () => {
  assert.equal(findNextOrEqualDateIndex(sessions, '2024-03-26'), 1);
  assert.equal(findPrevOrEqualDateIndex(sessions, '2024-03-26'), 0);
  assert.equal(findPrevOrEqualDateIndex(sessions, '2024-03-27'), 1);
  assert.equal(findNextOrEqualDateIndex(sessions, '2024-03-27'), 1);
  assert.equal(findPrevOrEqualDateIndex(sessions, '2024-03-24'), -1);
  assert.equal(findNextOrEqualDateIndex([], '2024-03-26'), -1);
});

test('the historical simulation closes early for a holiday already in its calendar', () => {
  assert.deepEqual(getWeekDates('2024-03-24'), {
    sunday: '2024-03-24', mondayOpen: '2024-03-25', fridayClose: '2024-03-28',
  });
});

test('duplicate dates use the last close and the first open', () => {
  const duplicates = ['2024-03-25', '2024-03-25', '2024-03-27'];
  assert.equal(findPrevOrEqualDateIndex(duplicates, '2024-03-25'), 1);
  assert.equal(findNextOrEqualDateIndex(duplicates, '2024-03-25'), 0);
});
