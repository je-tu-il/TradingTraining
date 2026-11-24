// src/lib/dateUtils.ts
// Utilities for trading calendar, Sunday→Monday logic, and week navigation

import { format, parseISO, addDays, subDays, getDay, isWeekend } from 'date-fns';
import { fr } from 'date-fns/locale';

// ════════════════════════════════════════
// Trading Calendar Helpers
// ════════════════════════════════════════

/** US market holidays (simplified set, major ones only) */
const US_HOLIDAYS = new Set([
  // 2010
  '2010-01-01', '2010-01-18', '2010-02-15', '2010-04-02', '2010-05-31',
  '2010-07-05', '2010-09-06', '2010-11-25', '2010-12-24',
  // 2011
  '2011-01-17', '2011-02-21', '2011-04-22', '2011-05-30',
  '2011-07-04', '2011-09-05', '2011-11-24', '2011-12-26',
  // 2012
  '2012-01-02', '2012-01-16', '2012-02-20', '2012-04-06', '2012-05-28',
  '2012-07-04', '2012-09-03', '2012-10-29', '2012-10-30', '2012-11-22', '2012-12-25',
  // 2013
  '2013-01-01', '2013-01-21', '2013-02-18', '2013-03-29', '2013-05-27',
  '2013-07-04', '2013-09-02', '2013-11-28', '2013-12-25',
  // 2014
  '2014-01-01', '2014-01-20', '2014-02-17', '2014-04-18', '2014-05-26',
  '2014-07-04', '2014-09-01', '2014-11-27', '2014-12-25',
  // 2015
  '2015-01-01', '2015-01-19', '2015-02-16', '2015-04-03', '2015-05-25',
  '2015-07-03', '2015-09-07', '2015-11-26', '2015-12-25',
  // 2016
  '2016-01-01', '2016-01-18', '2016-02-15', '2016-03-25', '2016-05-30',
  '2016-07-04', '2016-09-05', '2016-11-24', '2016-12-26',
  // 2017
  '2017-01-02', '2017-01-16', '2017-02-20', '2017-04-14', '2017-05-29',
  '2017-07-04', '2017-09-04', '2017-11-23', '2017-12-25',
  // 2018
  '2018-01-01', '2018-01-15', '2018-02-19', '2018-03-30', '2018-05-28',
  '2018-07-04', '2018-09-03', '2018-11-22', '2018-12-05', '2018-12-25',
  // 2019
  '2019-01-01', '2019-01-21', '2019-02-18', '2019-04-19', '2019-05-27',
  '2019-07-04', '2019-09-02', '2019-11-28', '2019-12-25',
  // 2020
  '2020-01-01', '2020-01-20', '2020-02-17', '2020-04-10', '2020-05-25',
  '2020-07-03', '2020-09-07', '2020-11-26', '2020-12-25',
  // 2021
  '2021-01-01', '2021-01-18', '2021-02-15', '2021-04-02', '2021-05-31',
  '2021-07-05', '2021-09-06', '2021-11-25', '2021-12-24',
  // 2022
  '2022-01-17', '2022-02-21', '2022-04-15', '2022-05-30',
  '2022-06-20', '2022-07-04', '2022-09-05', '2022-11-24', '2022-12-26',
  // 2023
  '2023-01-02', '2023-01-16', '2023-02-20', '2023-04-07', '2023-05-29',
  '2023-07-04', '2023-09-04', '2023-11-23', '2023-12-25',
  // 2024
  '2024-01-01', '2024-01-15', '2024-02-19', '2024-03-29', '2024-05-27',
  '2024-07-04', '2024-09-02', '2024-11-28', '2024-12-25',
]);

/**
 * Check if a date is a trading day (Mon-Fri, not a US holiday)
 */
export function isTradingDay(date: Date): boolean {
  const day = getDay(date);
  if (day === 0 || day === 6) return false; // Weekend
  const dateStr = format(date, 'yyyy-MM-dd');
  return !US_HOLIDAYS.has(dateStr);
}

/**
 * Get the next trading day from a given date (inclusive)
 */
export function getNextTradingDay(from: Date): Date {
  let d = new Date(from);
  while (!isTradingDay(d)) {
    d = addDays(d, 1);
  }
  return d;
}

/**
 * Get the previous trading day from a given date (inclusive)
 */
export function getPrevTradingDay(from: Date): Date {
  let d = new Date(from);
  while (!isTradingDay(d)) {
    d = subDays(d, 1);
  }
  return d;
}

/**
 * Given a Sunday date string, compute:
 * - Monday opening day (the next trading day after Sunday)
 * - Friday closing day (the last trading day of that week)
 */
export function getWeekDates(sundayStr: string): {
  sunday: string;
  mondayOpen: string;
  fridayClose: string;
} {
  const sunday = parseISO(sundayStr);

  // Monday = day after Sunday
  const monday = getNextTradingDay(addDays(sunday, 1));

  // Friday = look for last trading day before or on Saturday of same week
  const saturday = addDays(sunday, 6);
  const friday = getPrevTradingDay(saturday);

  return {
    sunday: sundayStr,
    mondayOpen: format(monday, 'yyyy-MM-dd'),
    fridayClose: format(friday, 'yyyy-MM-dd'),
  };
}

/**
 * Generate a random Sunday between 2010 and 2023
 * (Stays well within our data range)
 */
export function getRandomSunday(): string {
  const startDate = new Date('2010-01-03'); // first Sunday of 2010
  const endDate = new Date('2023-10-29');   // last available Sunday

  const rangeDays = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const randomDays = Math.floor(Math.random() * rangeDays);
  const randomDate = addDays(startDate, randomDays);

  // Find next Sunday
  const dayOfWeek = getDay(randomDate);
  const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
  const nextSunday = addDays(randomDate, daysUntilSunday);

  return format(nextSunday, 'yyyy-MM-dd');
}

// ════════════════════════════════════════
// Date Formatting (French locale)
// ════════════════════════════════════════

/** Format date as French: "dimanche 5 mai 2010" */
export function formatDateFr(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, "EEEE d MMMM yyyy", { locale: fr });
}

/** Format as short French: "5 mai 2010" */
export function formatDateShortFr(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, "d MMMM yyyy", { locale: fr });
}

/** Format as newspaper date: "Dimanche 5 Mai 2010" */
export function formatNewspaperDate(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, "EEEE d MMMM yyyy", { locale: fr })
    .split(' ')
    .map((w, i) => (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(' ');
}

/** Format as "Lun. 5 Mai" */
export function formatDateMini(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, "EEE d MMM", { locale: fr });
}

/** Get the year from a date string */
export function getYear(dateStr: string): number {
  return parseInt(dateStr.substring(0, 4));
}

/** Get the month (1-12) from a date string */
export function getMonth(dateStr: string): number {
  return parseInt(dateStr.substring(5, 7));
}

/** Get the period code for a date (used for news templates) */
export function getPeriodCode(dateStr: string): string {
  const year = getYear(dateStr);
  const month = getMonth(dateStr);
  const half = month <= 6 ? 'H1' : 'H2';

  // Years with more granularity
  if ([2010, 2011, 2016, 2018, 2020, 2021, 2022, 2023].includes(year)) {
    return `PERIOD_${year}_${half}`;
  }
  return `PERIOD_${year}`;
}

/**
 * Find the closest date in a sorted array of date strings to a target date.
 * Returns the index of the closest date.
 */
export function findClosestDateIndex(dates: string[], targetDate: string): number {
  if (dates.length === 0) return -1;

  const target = parseISO(targetDate).getTime();

  let low = 0;
  let high = dates.length - 1;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (dates[mid] < targetDate) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  // Check bounds
  if (low === 0) return 0;
  if (low >= dates.length) return dates.length - 1;

  const before = Math.abs(parseISO(dates[low - 1]).getTime() - target);
  const after = Math.abs(parseISO(dates[low]).getTime() - target);

  return before <= after ? low - 1 : low;
}

/**
 * Find the last trading day on or before a given date in a dates array
 */
export function findPrevOrEqualDateIndex(dates: string[], targetDate: string): number {
  return dateBound(dates, targetDate, true) - 1;
}

/**
 * Find the first trading day on or after a given date in a dates array
 */
export function findNextOrEqualDateIndex(dates: string[], targetDate: string): number {
  const index = dateBound(dates, targetDate, false);
  return index < dates.length ? index : -1;
}

function dateBound(dates: string[], targetDate: string, afterEqual: boolean): number {
  let low = 0;
  let high = dates.length;
  while (low < high) {
    const index = Math.floor((low + high) / 2);
    if (dates[index] < targetDate || (afterEqual && dates[index] === targetDate)) low = index + 1;
    else high = index;
  }
  return low;
}
