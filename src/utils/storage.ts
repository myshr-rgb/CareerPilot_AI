// ============================================================
// CareerPilot AI — Safe Storage Utilities
// All localStorage access goes through here.
// ============================================================

let invalidRead = false;

export function takeInvalidRead(): boolean {
  const result = invalidRead;
  invalidRead = false;
  return result;
}

/** Type guard callable */
type Guard<T> = (v: unknown) => v is T;

export function readKey<T>(key: string, guard: Guard<T>): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null) return null;
    if (guard(parsed)) return parsed;
    invalidRead = true;
    return null;
  } catch {
    invalidRead = true;
    return null;
  }
}

export function writeKey<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`[storage] Write error for key "${key}"`, err);
  }
}

export function removeKey(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.error(`[storage] Remove error for key "${key}"`, err);
  }
}

// ---- Type Guards ----

export function isString(v: unknown): v is string {
  return typeof v === 'string';
}

export function isNumber(v: unknown): v is number {
  return typeof v === 'number' && !Number.isNaN(v);
}

export function isBoolean(v: unknown): v is boolean {
  return typeof v === 'boolean';
}

export function isArray(v: unknown): v is unknown[] {
  return Array.isArray(v);
}

export function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function isNullOrObject(v: unknown): v is Record<string, unknown> | null {
  return v === null || isObject(v);
}
