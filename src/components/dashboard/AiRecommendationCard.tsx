// ============================================================
// CareerPilot AI — AiRecommendationCard component
// ============================================================
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import type { SkillGap, Roadmap } from '../../types';
import { Sparkles, ArrowRight, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AiRecommendationCardProps {
  topGap: SkillGap | undefined;
  roadmap: Roadmap | null;
}

export function AiRecommendationCard({ topGap, roadmap }: AiRecommendationCardProps) {
  // Find first unfinished task from active roadmap
  let nextTaskTitle = 'Take diagnostic assessment';
  let nextTaskEst = 30;

  if (roadmap) {
    for (const phase of roadmap.phases) {
      const task = phase.tasks.find(t => !t.done);
      if (task) {
        nextTaskTitle = task.title;
        nextTaskEst = task.estMinutes;
        break;
      }
    }
  }

  const gapName = topGap ? topGap.skillId.replace(/-/g, ' ') : 'Foundations';
  const severity = topGap?.severity || 'moderate';

  return (
    <Card className="flex flex-col justify-between gap-5 bg-gradient-to-br from-surface to-accent/20 border border-positive/20">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between pb-2 border-b border-border/12">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-positive-text" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider text-positive-text">
              AI Sprint Recommendation
            </span>
          </div>
          <Chip variant="severity" severity={severity}>
            {severity}
          </Chip>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs text-text-muted">Targeting priority gap in <strong className="text-text capitalize">{gapName}</strong></span>
          <h2 className="font-serif text-lg font-bold text-text leading-snug">
            {nextTaskTitle}
          </h2>
          <p className="text-xs text-text-muted leading-relaxed mt-1">
            Allocating {nextTaskEst} minutes to this task will close your largest diagnostic deficit and lift overall career readiness.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2 flex-wrap">
        <Link to="/roadmap" className="flex-1 min-w-[140px]">
          <Button variant="primary" size="sm" className="w-full" icon={<ArrowRight size={14} />}>
            Start Task
          </Button>
        </Link>
        <Link to={`/mentor?prompt=Explain the core concepts needed for: ${nextTaskTitle}`}>
          <Button variant="secondary" size="sm" icon={<Bot size={14} />}>
            Ask Mentor
          </Button>
        </Link>
      </div>
    </Card>
  );
}
