// ============================================================
// CareerPilot AI — ChartTooltip component (Recharts custom tooltip)
// ============================================================
import { clsx } from 'clsx';

interface ChartTooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  fill?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: ChartTooltipPayloadItem[];
  label?: string;
  unit?: string;
  className?: string;
}

export function ChartTooltip({
  active,
  payload,
  label,
  unit = '',
  className,
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      className={clsx(
        'rounded-lg border border-border/12 bg-surface-3 p-3 shadow-pop text-xs text-text',
        className
      )}
    >
      {label && <p className="font-semibold text-text mb-1">{label}</p>}
      <div className="flex flex-col gap-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color || entry.fill || 'currentColor' }}
              aria-hidden="true"
            />
            <span className="text-text-muted">{entry.name || 'Value'}:</span>
            <span className="font-semibold tabular-nums text-text">
              {entry.value}
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
