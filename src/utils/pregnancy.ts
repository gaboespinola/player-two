import type { AppointmentTemplate, UnitSystem } from '../types';
import { MAX_WEEK, MIN_WEEK } from '../data/weeks';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const FULL_TERM_DAYS = 280; // 40 weeks

function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function getTodayMidnight(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function formatISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '';
  const d = parseLocalDate(dateStr);
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export interface PregnancyProgress {
  gestationalDays: number;
  weeks: number;
  daysRemainder: number;
  clampedWeek: number;
  daysRemaining: number;
  percentComplete: number;
  trimester: 1 | 2 | 3;
  isPastDue: boolean;
  isVeryEarly: boolean;
}

export function calculateProgress(dueDateStr: string): PregnancyProgress {
  const due = parseLocalDate(dueDateStr);
  const today = getTodayMidnight();
  const daysRemaining = Math.round((due.getTime() - today.getTime()) / MS_PER_DAY);
  const gestationalDays = FULL_TERM_DAYS - daysRemaining;

  const rawWeeks = Math.floor(gestationalDays / 7);
  const daysRemainder = ((gestationalDays % 7) + 7) % 7;
  const clampedWeek = Math.max(MIN_WEEK, Math.min(MAX_WEEK, rawWeeks));
  const percentComplete = Math.max(
    0,
    Math.min(100, Math.round((gestationalDays / FULL_TERM_DAYS) * 100))
  );

  const trimester: 1 | 2 | 3 = clampedWeek <= 13 ? 1 : clampedWeek <= 27 ? 2 : 3;

  return {
    gestationalDays,
    weeks: Math.max(0, rawWeeks),
    daysRemainder,
    clampedWeek,
    daysRemaining,
    percentComplete,
    trimester,
    isPastDue: daysRemaining < 0,
    isVeryEarly: rawWeeks < MIN_WEEK,
  };
}

export function dueDateFromCurrentWeek(week: number, extraDays = 0): string {
  const today = getTodayMidnight();
  const elapsedDays = week * 7 + extraDays;
  const remaining = FULL_TERM_DAYS - elapsedDays;
  const due = new Date(today.getTime() + remaining * MS_PER_DAY);
  return formatISODate(due);
}

export function dueDateFromLMP(lmpDateStr: string): string {
  const lmp = parseLocalDate(lmpDateStr);
  const due = new Date(lmp.getTime() + FULL_TERM_DAYS * MS_PER_DAY);
  return formatISODate(due);
}

export function formatLength(lengthCm: number, units: UnitSystem): string {
  if (units === 'metric') {
    if (lengthCm < 1) {
      return `${Math.round(lengthCm * 10)} mm`;
    }
    return `${lengthCm.toFixed(1)} cm`;
  }
  const inches = lengthCm / 2.54;
  if (inches < 1) {
    return `${inches.toFixed(2)} in`;
  }
  return `${inches.toFixed(1)} in`;
}

export function formatWeight(weightG: number, units: UnitSystem): string {
  if (units === 'metric') {
    if (weightG < 1) {
      return '< 1 g';
    }
    if (weightG >= 1000) {
      return `${(weightG / 1000).toFixed(2)} kg`;
    }
    return `${Math.round(weightG)} g`;
  }
  if (weightG < 1) {
    return '< 0.1 oz';
  }
  const totalOz = weightG / 28.3495;
  if (totalOz < 16) {
    return `${totalOz.toFixed(1)} oz`;
  }
  const lbs = Math.floor(totalOz / 16);
  const remOz = Math.round(totalOz % 16);
  if (remOz === 16) {
    return `${lbs + 1} lb`;
  }
  return remOz === 0 ? `${lbs} lb` : `${lbs} lb ${remOz} oz`;
}

export function findRelevantAppointment(
  week: number,
  templates: AppointmentTemplate[]
): { template: AppointmentTemplate; status: 'now' | 'upcoming' } | null {
  const active = templates.find((t) => week >= t.weekStart && week <= t.weekEnd);
  if (active) {
    return { template: active, status: 'now' };
  }
  const upcoming = templates.find((t) => t.weekStart > week);
  if (upcoming) {
    return { template: upcoming, status: 'upcoming' };
  }
  return null;
}

export function estimateDateForWeek(dueDateStr: string, targetWeek: number): string {
  const due = parseLocalDate(dueDateStr);
  const daysBeforeDue = (40 - targetWeek) * 7;
  const est = new Date(due.getTime() - daysBeforeDue * MS_PER_DAY);
  return est.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
