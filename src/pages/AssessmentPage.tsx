// ============================================================
// CareerPilot AI — AssessmentPage (Phase 1 Shell)
// ============================================================
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../hooks/useApp';
import { ClipboardCheck, Play, History, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AssessmentPage() {
  const { state, goalCareer } = useApp();
  const attempts = state.attempts;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Skill Assessment"
        description="Benchmark your technical skills with targeted multiple-choice diagnostic questions to discover real strengths and growth areas."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-accent text-accent-fg flex items-center justify-center shrink-0">
              <ClipboardCheck size={24} className="text-positive-text" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-serif text-xl font-semibold text-text">
                Target Assessment: {goalCareer?.title || 'AI/ML Engineer'}
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Test your knowledge across key required competencies including Python, Machine Learning, Deep Learning, and Mathematics. 10 questions with immediate analysis.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-surface-2 border border-border/12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-xs text-text-muted">
              <div>
                <span className="font-semibold text-text block text-sm">10</span>
                Questions
              </div>
              <div>
                <span className="font-semibold text-text block text-sm">20 min</span>
                Time limit
              </div>
              <div>
                <span className="font-semibold text-text block text-sm">4 Skills</span>
                Evaluated
              </div>
            </div>

            <Button variant="primary" icon={<Play size={16} />}>
              Start Assessment
            </Button>
          </div>
        </Card>

        {/* Attempt History Card */}
        <Card className="flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-2 border-b border-border/12">
            <History size={18} className="text-text-muted" aria-hidden="true" />
            <h3 className="font-serif font-semibold text-text">Recent Attempts</h3>
          </div>

          {attempts.length === 0 ? (
            <p className="text-sm text-text-muted">No assessments completed yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {attempts.map(att => (
                <div key={att.id} className="p-3 rounded-lg bg-surface-2 border border-border/12 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-positive" aria-hidden="true" />
                    <div>
                      <span className="font-medium text-text block">{goalCareer?.title}</span>
                      <span className="text-[10px] text-text-faint">{new Date(att.takenAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Link to="/skill-gap">
                    <Button variant="ghost" size="sm">Review</Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
