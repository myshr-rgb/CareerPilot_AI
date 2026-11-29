// ============================================================
// CareerPilot AI — RoadmapPage (Phase 1 Shell)
// ============================================================
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Chip } from '../components/ui/Chip';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useApp } from '../hooks/useApp';
import { deriveRoadmapProgress } from '../utils/roadmapEngine';
import { Route, CheckCircle2, Circle, RotateCcw } from 'lucide-react';

export function RoadmapPage() {
  const { state, goalCareer, toggleTask, generateRoadmap } = useApp();
  const roadmap = state.roadmap;

  const progress = roadmap ? deriveRoadmapProgress(roadmap) : null;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="AI Learning Roadmap"
        description={`Your personalized step-by-step master plan for ${goalCareer?.title || 'your target career'}. Tasks adjust dynamically as you complete milestones.`}
        actions={
          <Button variant="secondary" size="sm" icon={<RotateCcw size={14} />} onClick={() => generateRoadmap()}>
            Regenerate Plan
          </Button>
        }
      />

      {/* Roadmap Progress KPI Row */}
      {progress && (
        <Card className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-accent text-accent-fg flex items-center justify-center shrink-0">
              <Route size={24} className="text-positive-text" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-semibold text-text">Overall Roadmap Completion</h2>
              <p className="text-xs text-text-muted">
                {progress.doneTasks} of {progress.totalTasks} learning tasks completed ({progress.milestonesDone} phases mastered)
              </p>
            </div>
          </div>
          <div className="w-full md:w-64">
            <ProgressBar value={progress.pct} showLabel />
          </div>
        </Card>
      )}

      {/* Phases List */}
      <div className="flex flex-col gap-6">
        {roadmap?.phases.map((phase, pIdx) => {
          const status = progress?.phaseStatuses[pIdx] || 'upcoming';

          return (
            <Card key={phase.id} className="flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <span className="font-serif font-bold text-lg text-text">
                      Phase {pIdx + 1}: {phase.title}
                    </span>
                    <Chip variant={status === 'mastered' ? 'positive' : status === 'active' ? 'accent' : 'neutral'}>
                      {status}
                    </Chip>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">
                    Weeks {phase.weekStart}–{phase.weekEnd} • {phase.summary}
                  </p>
                </div>
              </div>

              {/* Tasks Checklist */}
              <div className="flex flex-col gap-2 pt-2 border-t border-border/12">
                {phase.tasks.map(task => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(phase.id, task.id)}
                    className="flex items-center justify-between p-3 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border/12 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {task.done ? (
                        <CheckCircle2 size={18} className="text-positive shrink-0" aria-hidden="true" />
                      ) : (
                        <Circle size={18} className="text-text-faint shrink-0" aria-hidden="true" />
                      )}
                      <span className={`text-sm ${task.done ? 'line-through text-text-faint' : 'text-text font-medium'}`}>
                        {task.title}
                      </span>
                    </div>
                    <span className="text-xs text-text-muted tabular-nums shrink-0 ml-2">
                      {task.estMinutes} min
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
