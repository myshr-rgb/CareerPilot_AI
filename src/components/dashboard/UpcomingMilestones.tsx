// ============================================================
// CareerPilot AI — UpcomingMilestones component
// ============================================================
import { Card } from '../ui/Card';
import { Chip } from '../ui/Chip';
import type { Roadmap } from '../../types';
import { deriveRoadmapProgress } from '../../utils/roadmapEngine';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface UpcomingMilestonesProps {
  roadmap: Roadmap | null;
}

export function UpcomingMilestones({ roadmap }: UpcomingMilestonesProps) {
  if (!roadmap) {
    return (
      <Card className="flex flex-col gap-3">
        <h2 className="font-serif text-lg font-semibold text-text">Upcoming Milestones</h2>
        <p className="text-xs text-text-muted">No active roadmap generated yet.</p>
      </Card>
    );
  }

  const { phaseStatuses } = deriveRoadmapProgress(roadmap);

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between pb-2 border-b border-border/12">
        <div>
          <h2 className="font-serif text-lg font-semibold text-text">Milestones & Phases</h2>
          <p className="text-xs text-text-muted">Scheduled sprint phases in your master plan</p>
        </div>
        <Link to="/roadmap" className="text-xs font-semibold text-positive-text hover:underline">
          View All
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        {roadmap.phases.slice(0, 3).map((phase, idx) => {
          const status = phaseStatuses[idx] || 'upcoming';
          const doneTasks = phase.tasks.filter(t => t.done).length;

          return (
            <div
              key={phase.id}
              className="flex items-center justify-between p-3 rounded-lg bg-surface-2 border border-border/12 gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                {status === 'mastered' ? (
                  <CheckCircle2 size={18} className="text-positive shrink-0" aria-hidden="true" />
                ) : status === 'active' ? (
                  <Clock size={18} className="text-warning shrink-0" aria-hidden="true" />
                ) : (
                  <Circle size={18} className="text-text-faint shrink-0" aria-hidden="true" />
                )}
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-semibold text-text truncate">
                    Phase {idx + 1}: {phase.title}
                  </span>
                  <span className="text-[11px] text-text-muted">
                    Weeks {phase.weekStart}–{phase.weekEnd} • {doneTasks}/{phase.tasks.length} tasks
                  </span>
                </div>
              </div>

              <Chip
                variant={status === 'mastered' ? 'positive' : status === 'active' ? 'accent' : 'neutral'}
              >
                {status}
              </Chip>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
