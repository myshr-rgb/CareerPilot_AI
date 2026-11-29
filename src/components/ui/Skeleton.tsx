// ============================================================
// CareerPilot AI — Skeleton component
// ============================================================
import { clsx } from 'clsx';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx(
        'animate-pulse rounded-lg bg-surface-3',
        className
      )}
      aria-hidden="true"
    />
  );
}
