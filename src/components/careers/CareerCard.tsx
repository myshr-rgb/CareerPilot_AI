// ============================================================
// CareerPilot AI — CareerCard component
// ============================================================
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { formatSalary } from '../../utils/format';
import type { Career, SkillId } from '../../types';
import { CheckCircle2, Compass, Route } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CareerCardProps {
  career: Career;
  matchPct: number;
  isActiveGoal: boolean;
  skillLevels: Record<SkillId, number>;
  onViewRoadmap: (career: Career) => void;
  onSetGoal: (career: Career) => void;
}

export function CareerCard({
  career,
  matchPct,
  isActiveGoal,
  skillLevels,
  onViewRoadmap,
  onSetGoal,
}: CareerCardProps) {
  return (
    <Card className={`flex flex-col justify-between gap-5 transition-all duration-200 ${
      isActiveGoal ? 'border-positive/50 bg-surface/95' : 'hover:border-border/30'
    }`}>
      <div className="flex flex-col gap-4">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-text-faint">
              {career.category}
            </span>
            <h3 className="font-serif font-bold text-xl text-text mt-0.5">
              {career.title}
            </h3>
          </div>

          <div className="flex flex-col items-end shrink-0">
            <span className="font-serif text-2xl font-bold text-positive-text tabular-nums">
              {matchPct}%
            </span>
            <span className="text-[9px] uppercase tracking-wide text-text-faint font-semibold">
              Fit Score
            </span>
          </div>
        </div>

        <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
          {career.tagline}
        </p>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-lg bg-surface-2 border border-border/12 flex flex-col gap-0.5">
            <span className="text-[10px] uppercase text-text-faint">Salary Range</span>
            <span className="font-semibold text-text truncate">{formatSalary(career.salaryLpa)}</span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface-2 border border-border/12 flex flex-col gap-0.5">
            <span className="text-[10px] uppercase text-text-faint">Runway / Demand</span>
            <span className="font-semibold text-text truncate">{career.runwayMonths} mos • {career.demand}</span>
          </div>
        </div>

        {/* Required Skills Preview */}
        <div className="flex flex-col gap-2 pt-1">
          <span className="text-[10px] uppercase font-semibold text-text-faint">Top Required Skills</span>
          <div className="flex flex-col gap-1.5">
            {career.requiredSkills.slice(0, 3).map(rs => {
              const current = skillLevels[rs.skillId] || 0;
              return (
                <div key={rs.skillId} className="flex flex-col gap-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-text capitalize">{rs.skillId.replace(/-/g, ' ')}</span>
                    <span className="text-text-faint tabular-nums">{current} / {rs.target}%</span>
                  </div>
                  <ProgressBar value={current} size="sm" variant={current >= rs.target ? 'positive' : 'accent'} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Tool Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {career.tools.slice(0, 4).map(tool => (
            <span key={tool} className="px-2 py-0.5 rounded bg-surface-3 text-[10px] text-text-muted font-medium">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex items-center gap-2 pt-3 border-t border-border/12">
        <Button
          variant={isActiveGoal ? 'secondary' : 'primary'}
          size="sm"
          className="flex-1"
          icon={isActiveGoal ? <CheckCircle2 size={14} className="text-positive" /> : undefined}
          disabled={isActiveGoal}
          onClick={() => onSetGoal(career)}
        >
          {isActiveGoal ? 'Active Target' : 'Set as Goal'}
        </Button>

        <Link to={`/skill-gap?career=${career.id}`} title="View Skill Gap">
          <Button variant="ghost" size="sm" icon={<Compass size={14} />}>
            Gaps
          </Button>
        </Link>

        <Button variant="ghost" size="sm" icon={<Route size={14} />} onClick={() => onViewRoadmap(career)}>
          Plan
        </Button>
      </div>
    </Card>
  );
}
