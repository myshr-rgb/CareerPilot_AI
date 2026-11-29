// ============================================================
// CareerPilot AI — format utilities
// ============================================================

/** Clamp a number to [min, max] */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Format salary LPA range: "₹8–30 LPA (indicative)" */
export function formatSalary(range: [number, number]): string {
  return `₹${range[0]}–${range[1]} LPA (indicative)`;
}

/** Today as YYYY-MM-DD */
export function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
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
