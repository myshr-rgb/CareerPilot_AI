// ============================================================
// CareerPilot AI — EmptyState component
// ============================================================
import { type ReactNode } from 'react';
import { clsx } from 'clsx';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={clsx('flex flex-col items-center justify-center gap-4 py-16 px-6 text-center', className)}>
      {Icon && (
        <div className="rounded-full bg-surface-3 p-4">
          <Icon size={28} className="text-text-faint" aria-hidden />
        </div>
      )}
      <div className="flex flex-col gap-1">
        <p className="font-serif text-lg font-semibold text-text">{title}</p>
        {description && <p className="text-sm text-text-muted max-w-xs">{description}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
