// ============================================================
// CareerPilot AI — useChartColors hook
// Reads CSS variable colors so charts update on theme switch.
// ============================================================
import { useCallback } from 'react';

function getCSSVar(name: string): string {
  if (typeof window === 'undefined') return '0 0 0';
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function cssVarToRgb(name: string, alpha = 1): string {
  const val = getCSSVar(name);
  if (!val) return `rgba(0,0,0,${alpha})`;
  const parts = val.split(' ').map(Number);
  if (parts.length === 3) return `rgba(${parts[0]},${parts[1]},${parts[2]},${alpha})`;
  return `rgba(0,0,0,${alpha})`;
}

export function useChartColors() {
  const getColor = useCallback((token: string, alpha = 1): string => {
    return cssVarToRgb(`--color-${token}`, alpha);
  }, []);

  return {
    positive: getColor('positive'),
    positiveAlpha: (a: number) => getColor('positive', a),
    accent: getColor('accent'),
    accentHover: getColor('accent-hover'),
    textFaint: getColor('text-faint'),
    textMuted: getColor('text-muted'),
    surface3: getColor('surface-3'),
    critical: getColor('critical'),
    warning: getColor('warning'),
    getColor,
  };
}
