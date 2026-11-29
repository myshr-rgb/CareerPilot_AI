// ============================================================
// CareerPilot AI — Chip component
// ============================================================
import { type ReactNode } from 'react';
import { clsx } from 'clsx';
import type { Severity } from '../../types';

type ChipVariant = 'neutral' | 'positive' | 'accent' | 'severity';

interface ChipProps {
  children: ReactNode;
  variant?: ChipVariant;
  severity?: Severity;
  className?: string;
  onClick?: () => void;
  active?: boolean;
}

const variantClasses: Record<ChipVariant, string> = {
  neutral: 'bg-surface-3 text-text-muted',
  positive: 'bg-positive-soft text-positive-text',
  accent: 'bg-accent text-accent-fg',
  severity: '', // resolved by severity prop
};

const severityClasses: Record<Severity, string> = {
  critical: 'bg-critical/15 text-critical',
  moderate: 'bg-warning/15 text-warning',
  low: 'bg-positive/20 text-positive-text',
  strength: 'bg-positive-soft text-positive-text',
};

export function Chip({ children, variant = 'neutral', severity, className, onClick, active }: ChipProps) {
  const cls = variant === 'severity' && severity
    ? severityClasses[severity]
    : variantClasses[variant];

  const Tag = onClick ? 'button' : 'span';

  return (
    <Tag
      onClick={onClick}
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
        'transition-colors duration-100',
        cls,
        active && 'ring-2 ring-positive ring-offset-1 ring-offset-bg',
        onClick && 'cursor-pointer hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
