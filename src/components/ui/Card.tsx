// ============================================================
// CareerPilot AI — Card component
// ============================================================
import { type ReactNode, type HTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  noPadding?: boolean;
}

export function Card({ children, className, noPadding, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={clsx(
        'bg-surface border border-border/12 rounded-xl shadow-soft',
        !noPadding && 'p-6 max-sm:p-4',
        className,
      )}
    >
      {children}
    </div>
  );
}
