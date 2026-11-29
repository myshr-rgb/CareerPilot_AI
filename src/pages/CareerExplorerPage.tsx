// ============================================================
// CareerPilot AI — CareerExplorerPage (Phase 1 Shell)
// ============================================================
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Chip } from '../components/ui/Chip';
import { CAREERS } from '../data/careers';
import { useApp } from '../hooks/useApp';
import { formatSalary } from '../utils/format';
import { Compass, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CareerExplorerPage() {
  const { state, setGoal } = useApp();
  const currentGoalId = state.profile.goalCareerId;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Career Explorer"
        description="Browse high-demand tech careers tailored for engineering students. Compare requirements, runway time, and salary insights."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CAREERS.map(career => {
          const isSelected = career.id === currentGoalId;

          return (
            <Card key={career.id} className="flex flex-col justify-between gap-6 hover:border-positive/40 transition-colors">
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-surface-3 flex items-center justify-center text-positive-text">
                      <Compass size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-lg text-text">{career.title}</h3>
                      <span className="text-xs text-text-faint">{career.category}</span>
                    </div>
                  </div>
                  {isSelected && (
                    <Chip variant="positive">
                      <Check size={12} aria-hidden="true" />
                      Active Goal
                    </Chip>
                  )}
                </div>

                <p className="text-sm text-text-muted">{career.tagline}</p>

                <div className="flex flex-wrap gap-1.5">
                  {career.interestTags.slice(0, 3).map(tag => (
                    <Chip key={tag} variant="neutral">{tag}</Chip>
                  ))}
                </div>

                <div className="pt-2 border-t border-border/12 flex flex-col gap-1 text-xs text-text-muted">
                  <div className="flex justify-between">
                    <span>Est. Runway:</span>
                    <span className="font-medium text-text">{career.runwayMonths} months</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Indicative Range:</span>
                    <span className="font-medium text-text">{formatSalary(career.salaryLpa)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Button
                  variant={isSelected ? 'secondary' : 'primary'}
                  size="sm"
                  className="flex-1"
                  onClick={() => setGoal(career.id, { regenerate: false })}
                >
                  {isSelected ? 'Active Target' : 'Set as Active Goal'}
                </Button>
                <Link to={`/skill-gap?career=${career.id}`} className="shrink-0">
                  <Button variant="ghost" size="sm">
                    Gaps
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
