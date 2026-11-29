// ============================================================
// CareerPilot AI — format utilities
// ============================================================

/** Format date string to 'Nov 29' style */
export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  } catch {
    return iso;
  }
}

/** Format YYYY-MM-DD to 'Mon Nov 29' */
export function formatFullDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
  } catch {
    return iso;
  }
}

/** Clamp a number to [min, max] */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Format a number as a percentage string, clamped 0–100 */
export function formatPct(value: number): string {
  return `${Math.round(clamp(value, 0, 100))}%`;
}

/** Format minutes to "Xh Ym" or "Ym" */
export function formatMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
}

/** Format salary LPA range: "₹8–30 LPA (indicative)" */
export function formatSalary(range: [number, number]): string {
  return `₹${range[0]}–${range[1]} LPA (indicative)`;
}

/** Today as YYYY-MM-DD */
export function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Add N days to a YYYY-MM-DD string */
export function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Safe divide, returns 0 on division by zero */
export function safeDivide(numerator: number, denominator: number): number {
  if (denominator === 0) return 0;
  return numerator / denominator;
}

/** Returns the LevelLabel for a numeric score 0-100 */
export function scoreToLabel(score: number): import('../types').LevelLabel {
  if (score >= 85) return 'Advanced';
  if (score >= 65) return 'Proficient';
  if (score >= 40) return 'Developing';
  return 'Beginner';
}

/** Generate a short UUID-like id */
export function generateId(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
