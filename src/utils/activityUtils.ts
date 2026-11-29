// ============================================================
// CareerPilot AI — Activity Utilities (pure)
// ============================================================
import type { ActivityEntry } from '../types';

/** Format a Date to YYYY-MM-DD */
function toDateStr(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Get Mon–Sun of the current week (Mon = day 0) */
export function getWeekDays(now: Date = new Date()): string[] {
  const day = now.getDay(); // 0=Sun
  const mondayOffset = day === 0 ? -6 : 1 - day;
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() + mondayOffset + i);
    return toDateStr(d);
  });
}

/** Weekly hours: sum of minutes for Mon–Sun of current week, divided by 60 */
export function computeWeeklyHours(activity: ActivityEntry[], now: Date = new Date()): number {
  const weekDays = new Set(getWeekDays(now));
  const totalMinutes = activity
    .filter(a => weekDays.has(a.date))
    .reduce((s, a) => s + a.minutes, 0);
  return Math.round((totalMinutes / 60) * 10) / 10;
}

/** Weekly chart data */
export function computeWeeklyChart(
  activity: ActivityEntry[],
  now: Date = new Date(),
): { day: string; hours: number; isPeak?: boolean }[] {
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weekDays = getWeekDays(now);

  const dailyHours = weekDays.map(dateStr => {
    const minutes = activity
      .filter(a => a.date === dateStr)
      .reduce((s, a) => s + a.minutes, 0);
    return Math.round((minutes / 60) * 10) / 10;
  });

  const max = Math.max(...dailyHours, 0);

  return labels.map((day, i) => ({
    day,
    hours: dailyHours[i],
    isPeak: max > 0 && dailyHours[i] === max,
  }));
}

/** Consecutive day streak up to today (or yesterday) with ≥1 activity */
export function computeStreak(activity: ActivityEntry[], now: Date = new Date()): number {
  const activeDates = new Set(activity.filter(a => a.minutes > 0).map(a => a.date));
  let streak = 0;
  const check = new Date(now);

  // start from today; if today has no activity start from yesterday
  if (!activeDates.has(toDateStr(check))) {
    check.setDate(check.getDate() - 1);
  }

  while (activeDates.has(toDateStr(check))) {
    streak++;
    check.setDate(check.getDate() - 1);
  }

  return streak;
}
