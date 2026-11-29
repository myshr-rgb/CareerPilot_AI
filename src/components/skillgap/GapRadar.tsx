// ============================================================
// CareerPilot AI — GapRadar component (Recharts RadarChart)
// ============================================================
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { Card } from '../ui/Card';
import { ChartTooltip } from '../ui/ChartTooltip';
import { useChartColors } from '../../hooks/useChartColors';
import type { SkillGap } from '../../types';

interface GapRadarProps {
  gaps: SkillGap[];
  careerTitle: string;
}

export function GapRadar({ gaps, careerTitle }: GapRadarProps) {
  const colors = useChartColors();

  // Recharts radar shape: { skill: string; current: number; target: number }
  const data = gaps.map(g => ({
    skill: g.skillId.replace(/-/g, ' '),
    current: Math.round(g.current),
    target: Math.round(g.target),
  }));

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between pb-2 border-b border-border/12">
        <div>
          <h2 className="font-serif text-lg font-semibold text-text">Skill Proficiency Radar</h2>
          <p className="text-xs text-text-muted">Current evaluated level vs target threshold for {careerTitle}</p>
        </div>
      </div>

      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
            <PolarGrid stroke={colors.textFaint} strokeOpacity={0.12} />
            <PolarAngleAxis
              dataKey="skill"
              tick={{ fill: colors.textMuted, fontSize: 10, fontFamily: 'Inter' }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: colors.textFaint, fontSize: 9 }}
              stroke={colors.textFaint}
              strokeOpacity={0.1}
            />
            <Tooltip content={<ChartTooltip unit="%" />} />
            {/* Target Line: Dashed, no fill */}
            <Radar
              name="Target Threshold"
              dataKey="target"
              stroke={colors.textMuted}
              strokeDasharray="4 4"
              strokeWidth={1.5}
              fill="transparent"
            />
            {/* Current Level: Filled forest green */}
            <Radar
              name="Current Level"
              dataKey="current"
              stroke={colors.positive}
              strokeWidth={2}
              fill={colors.positiveAlpha(0.25)}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Legend */}
      <div className="flex items-center justify-center gap-6 pt-2 border-t border-border/12 text-xs text-text-muted">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-positive/40 border-2 border-positive" aria-hidden="true" />
          <span className="font-medium text-text">Current Proficiency</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-0.5 w-4 border-b-2 border-dashed border-text-muted" aria-hidden="true" />
          <span>Employer Benchmark Target</span>
        </div>
      </div>
    </Card>
  );
}
