import type { ImportantDate } from '@evan/types';

import { format, parseISO } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';

import { EVAN_EVENT_TIMEZONE } from '@/constants';

/**
 * Format an event's start and end date the way the legacy site did
 * ("Oct 10-11, 2022").
 *
 * @param startDate The event's start date (YYYY-MM-DD).
 * @param endDate The event's end date (YYYY-MM-DD).
 * @returns The formatted date range.
 */
export function formatEventDates(startDate: string, endDate: string): string {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  const startMonth = format(start, 'MMM');
  const endMonth = format(end, 'MMM');

  if (startMonth === endMonth) {
    return `${startMonth} ${format(start, 'd')}-${format(end, 'd')}, ${format(end, 'yyyy')}`;
  }

  return `${startMonth} ${format(start, 'd')} - ${endMonth} ${format(end, 'd')}, ${format(end, 'yyyy')}`;
}

/**
 * Format an important date as used on the home page.
 *
 * The legacy site used "MMM D, Y" for single dates, "MMM Y" for months and
 * "MMM D-D, Y" for ranges.
 *
 * @param date The important date from Evan.
 * @returns The formatted label.
 */
export function formatImportantDate(date: ImportantDate): string {
  const start = parseISO(date.start_date);

  if (date.format === 'range') {
    if (!date.end_date || date.end_date === date.start_date) {
      return format(start, 'MMM d, yyyy');
    }

    const end = parseISO(date.end_date);
    const sameMonth = format(start, 'MMM') === format(end, 'MMM');

    if (sameMonth) {
      return `${format(start, 'MMM d')}-${format(end, 'd, yyyy')}`;
    }

    return `${format(start, 'MMM d')} - ${format(end, 'MMM d, yyyy')}`;
  }

  if (date.format === 'month') {
    return format(start, 'MMM yyyy');
  }

  if (date.format === 'date') {
    return format(start, 'MMM d, yyyy');
  }

  return format(start, 'MMMM yyyy');
}

/**
 * Format a date-only value without timezone conversion.
 *
 * @param value The date (YYYY-MM-DD).
 * @returns The formatted date.
 */
export function formatDateOnly(value: string): string {
  return format(parseISO(value), 'MMM d, yyyy');
}

/**
 * Format a timestamp in the event's timezone.
 *
 * @param value The ISO timestamp.
 * @param pattern The date-fns pattern.
 * @returns The formatted timestamp.
 */
export function formatEventTime(value: string, pattern: string): string {
  return formatInTimeZone(parseISO(value), EVAN_EVENT_TIMEZONE, pattern);
}

/**
 * Format a session's day header ("Monday, Oct 10").
 *
 * @param startAt The session start timestamp.
 * @returns The formatted day.
 */
export function formatSessionDay(startAt: string): string {
  return formatEventTime(startAt, 'EEEE, MMM d');
}

/**
 * Return the event-local calendar day of a session.
 *
 * @param startAt The session start timestamp.
 * @returns The day as YYYY-MM-DD.
 */
export function sessionDateKey(startAt: string): string {
  return formatEventTime(startAt, 'yyyy-MM-dd');
}

/**
 * Format a session's start time ("09:45").
 *
 * @param startAt The session start timestamp.
 * @returns The formatted time.
 */
export function formatSessionTime(startAt: string): string {
  return formatEventTime(startAt, 'HH:mm');
}

/**
 * Format a session's short date ("Oct 10").
 *
 * @param startAt The session start timestamp.
 * @returns The formatted date.
 */
export function formatSessionDate(startAt: string): string {
  return formatEventTime(startAt, 'MMM d');
}

/**
 * Format a registration deadline.
 *
 * @param value The ISO timestamp, or null.
 * @returns The formatted date, or null when no deadline is set.
 */
export function formatDeadline(value: string | null): string | null {
  if (!value) {
    return null;
  }

  if (value.length === 10) {
    return formatDateOnly(value);
  }

  return formatEventTime(value, 'MMM d, yyyy');
}
