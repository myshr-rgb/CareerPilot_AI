// ============================================================
// CareerPilot AI — Button component
// ============================================================
import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-fg hover:bg-accent-hover border border-accent hover:border-accent-hover',
  secondary: 'bg-surface-2 text-text border border-border/12 hover:bg-surface-3',
  success: 'bg-positive text-white border border-positive hover:opacity-90',
  ghost: 'bg-transparent text-text-muted hover:bg-surface-3 border border-transparent',
  danger: 'bg-transparent text-critical border border-critical hover:bg-critical/10',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled ?? loading}
      className={clsx(
        'inline-flex items-center justify-center rounded-lg font-semibold',
        'transition-colors duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {loading ? (
        <span className="inline-block h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" aria-hidden />
      ) : (
        icon && <span className="shrink-0" aria-hidden>{icon}</span>
      )}
      {children}
    </button>
  );
}
