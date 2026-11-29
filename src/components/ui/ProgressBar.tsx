// ============================================================
// CareerPilot AI — ProgressBar component
// ============================================================
import { clsx } from 'clsx';
import { clamp } from '../../utils/format';

interface ProgressBarProps {
  value: number; // 0-100
  variant?: 'positive' | 'accent';
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md';
  animated?: boolean;
}

export function ProgressBar({
  value,
  variant = 'positive',
  className,
  showLabel = false,
  size = 'md',
  animated = true,
}: ProgressBarProps) {
  const pct = clamp(Math.round(value), 0, 100);

  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <div
        className={clsx(
          'flex-1 rounded-full bg-surface-3 overflow-hidden',
          size === 'sm' ? 'h-1.5' : 'h-2',
        )}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={clsx(
            'h-full rounded-full',
            animated && 'transition-[width] duration-700 ease-out',
            variant === 'positive'
              ? 'bg-gradient-to-r from-positive/70 to-positive'
              : 'bg-accent',
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs tabular-nums text-text-muted w-9 text-right">{pct}%</span>
      )}
    </div>
  );
}
