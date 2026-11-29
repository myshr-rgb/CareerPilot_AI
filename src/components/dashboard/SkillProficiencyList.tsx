// ============================================================
// CareerPilot AI — SkillProficiencyList component
// ============================================================
import { Card } from '../ui/Card';
import { Chip } from '../ui/Chip';
import { ProgressBar } from '../ui/ProgressBar';
import { scoreToLabel } from '../../utils/format';
import type { RequiredSkill, SkillId } from '../../types';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SkillProficiencyListProps {
  requiredSkills: RequiredSkill[];
  skillLevels: Record<SkillId, number>;
}

export function SkillProficiencyList({ requiredSkills, skillLevels }: SkillProficiencyListProps) {
  return (
    <Card className="flex flex-col gap-5">
      <div className="flex items-center justify-between pb-2 border-b border-border/12">
        <div>
          <h2 className="font-serif text-lg font-semibold text-text">Skill Proficiency Matrix</h2>
          <p className="text-xs text-text-muted">Current evaluated readiness vs employer target threshold</p>
        </div>
        <Link
          to="/skill-gap"
          className="inline-flex items-center gap-1 text-xs font-semibold text-positive-text hover:underline"
        >
          Detailed Analysis <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-col gap-4">
        {requiredSkills.slice(0, 5).map(req => {
          const current = Math.min(100, Math.max(0, skillLevels[req.skillId] || 0));
          const label = scoreToLabel(current);
          const isMastered = current >= req.target;

          return (
            <div
              key={req.skillId}
              className="flex flex-col gap-2 p-3 rounded-lg bg-surface-2 border border-border/12"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold capitalize text-text">
                  {req.skillId.replace(/-/g, ' ')}
                </span>
                <div className="flex items-center gap-2">
                  <Chip variant={isMastered ? 'positive' : 'neutral'}>
                    {label}
                  </Chip>
                  <span className="text-xs tabular-nums text-text-muted">
                    {current} / <span className="text-text-faint">{req.target}%</span>
                  </span>
                </div>
              </div>

              <ProgressBar
                value={current}
                variant={isMastered ? 'positive' : 'accent'}
                size="sm"
              />
            </div>
          );
        })}
      </div>
    </Card>
  );
}
