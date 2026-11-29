// ============================================================
// CareerPilot AI — StatCard component
// ============================================================
import { type ReactNode } from 'react';
import { clsx } from 'clsx';
import { Card } from './Card';

interface StatCardProps {
  eyebrow: string;
  value: string | number;
  sub?: string;
  icon?: ReactNode;
  delta?: { value: string; positive: boolean };
  className?: string;
}

export function StatCard({ eyebrow, value, sub, icon, delta, className }: StatCardProps) {
  return (
    <Card className={clsx('flex flex-col gap-3', className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-widest text-text-faint">
          {eyebrow}
        </span>
        {icon && (
          <span className="text-text-muted" aria-hidden>
            {icon}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-serif text-3xl font-semibold tabular-nums text-text leading-none">
          {value}
        </span>
        {sub && <span className="text-sm text-text-muted">{sub}</span>}
        {delta && (
          <span className={clsx('text-xs font-medium', delta.positive ? 'text-positive-text' : 'text-critical')}>
            {delta.positive ? '↑' : '↓'} {delta.value}
          </span>
        )}
      </div>
    </Card>
  );
}
