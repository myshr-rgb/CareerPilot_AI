// ============================================================
// CareerPilot AI — WeeklyActivityChart component (Recharts)
// ============================================================
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { Card } from '../ui/Card';
import { ChartTooltip } from '../ui/ChartTooltip';
import { useChartColors } from '../../hooks/useChartColors';
import { Clock } from 'lucide-react';

interface WeeklyActivityData {
  day: string;
  hours: number;
  isPeak?: boolean;
}

interface WeeklyActivityChartProps {
  data: WeeklyActivityData[];
  totalHours: number;
  targetHours: number;
}

export function WeeklyActivityChart({ data, totalHours, targetHours }: WeeklyActivityChartProps) {
  const colors = useChartColors();
  const allZeros = data.every(d => d.hours === 0);

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-border/12">
        <div>
          <h2 className="font-serif text-lg font-semibold text-text">Weekly Study Activity</h2>
          <p className="text-xs text-text-muted">Daily focused hours logged toward your target sprint</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <Clock size={14} className="text-positive" aria-hidden="true" />
          <span className="font-semibold tabular-nums text-text">{totalHours}h</span>
          <span className="text-text-faint">/ {targetHours}h goal</span>
        </div>
      </div>

      <div className="h-64 w-full pt-2">
        {allZeros ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-text-muted text-xs gap-2">
            <Clock size={24} className="text-text-faint" aria-hidden="true" />
            <span>No activity logged yet this week. Complete a roadmap task to start!</span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid
                stroke={colors.textFaint}
                strokeOpacity={0.08}
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tick={{ fill: colors.textFaint, fontSize: 11, fontFamily: 'Inter' }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: colors.textFaint, fontSize: 11, fontFamily: 'Inter' }}
                allowDecimals={false}
              />
              <Tooltip
                content={<ChartTooltip unit=" hrs" />}
                cursor={{ fill: colors.surface3, opacity: 0.3 }}
              />
              <Bar dataKey="hours" name="Study Time" radius={[4, 4, 0, 0]} maxBarSize={40}>
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.isPeak ? colors.positive : colors.surface3}
                    className="hover:opacity-80 transition-opacity"
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="flex items-center justify-center gap-6 pt-2 border-t border-border/12 text-[11px] text-text-muted">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-positive" aria-hidden="true" />
          <span>Peak Focus Day</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-surface-3" aria-hidden="true" />
          <span>Regular Study Days</span>
        </div>
      </div>
    </Card>
  );
}
