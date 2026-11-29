// ============================================================
// CareerPilot AI — TopMatchHero component
// ============================================================
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { formatSalary } from '../../utils/format';
import type { Career } from '../../types';
import { Sparkles, ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TopMatchHeroProps {
  career: Career;
  matchPct: number;
  isActiveGoal: boolean;
  onSetGoal: (career: Career) => void;
}

export function TopMatchHero({ career, matchPct, isActiveGoal, onSetGoal }: TopMatchHeroProps) {
  return (
    <Card className="relative overflow-hidden bg-gradient-to-r from-accent to-surface-2 border border-positive/30 p-6 md:p-8 shadow-soft">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-positive/15 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-positive-soft text-positive-text">
              <Sparkles size={14} className="text-positive" aria-hidden="true" />
              Highest Academic & Skill Match
            </span>
            <Chip variant="neutral">{career.category}</Chip>
            {isActiveGoal && (
              <Chip variant="positive">
                <CheckCircle2 size={12} aria-hidden="true" /> Active Target
              </Chip>
            )}
          </div>

          <div>
            <div className="flex items-baseline gap-3">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-text">
                {career.title}
              </h2>
              <span className="font-serif text-3xl md:text-4xl font-extrabold text-positive-text tabular-nums">
                {matchPct}%
              </span>
            </div>
            <p className="text-sm text-text-muted mt-1 max-w-xl leading-relaxed">
              {career.tagline}. Aligns closely with your current technical profile and stated interests.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs text-text-muted pt-1">
            <div>
              <span className="text-text-faint block text-[10px] uppercase">Indicative Salary</span>
              <span className="font-semibold text-text">{formatSalary(career.salaryLpa)}</span>
            </div>
            <div>
              <span className="text-text-faint block text-[10px] uppercase">Preparation Runway</span>
              <span className="font-semibold text-text">{career.runwayMonths} months</span>
            </div>
            <div>
              <span className="text-text-faint block text-[10px] uppercase">Industry Demand</span>
              <span className="font-semibold text-text">{career.demand}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 flex-wrap">
          {!isActiveGoal ? (
            <Button
              variant="primary"
              icon={<CheckCircle2 size={16} />}
              onClick={() => onSetGoal(career)}
            >
              Set as Active Goal
            </Button>
          ) : (
            <Link to="/roadmap">
              <Button variant="primary" icon={<ArrowRight size={16} />}>
                View Learning Roadmap
              </Button>
            </Link>
          )}
          <Link to={`/skill-gap?career=${career.id}`}>
            <Button variant="secondary" icon={<Compass size={16} />}>
              Examine Gaps
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
