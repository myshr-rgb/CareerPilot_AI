// ============================================================
// CareerPilot AI — SkillGapPage (Phase 1 Shell)
// ============================================================
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Chip } from '../components/ui/Chip';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useApp } from '../hooks/useApp';
import { Sparkles, Radar as RadarIcon, AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function SkillGapPage() {
  const { goalCareer, gaps } = useApp();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Skill Gap Analysis"
        description={`Diagnostic breakdown comparing your current proficiency against benchmark standards for ${goalCareer?.title || 'your goal'}.`}
        actions={
          <Button variant="primary" icon={<Sparkles size={16} />}>
            Generate AI Improvement Plan
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Shell / Overview */}
        <Card className="flex flex-col gap-4 items-center justify-center text-center p-8">
          <div className="h-16 w-16 rounded-2xl bg-surface-3 flex items-center justify-center text-positive-text">
            <RadarIcon size={32} aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-serif font-semibold text-lg text-text">Skill Proficiency Radar</h3>
            <p className="text-xs text-text-muted max-w-xs">
              Visualising {gaps.length} target competencies. Full interactive Recharts polygon will render in Phase 2.
            </p>
          </div>
          <Link to="/roadmap">
            <Button variant="secondary" size="sm" icon={<ArrowRight size={14} />}>
              Open Roadmap
            </Button>
          </Link>
        </Card>

        {/* Severity List */}
        <Card className="lg:col-span-2 flex flex-col gap-5">
          <div className="flex items-center justify-between pb-3 border-b border-border/12">
            <h3 className="font-serif font-semibold text-text">Required Competency Gaps</h3>
            <span className="text-xs text-text-muted">{gaps.length} skills tracked</span>
          </div>

          <div className="flex flex-col gap-4">
            {gaps.map(g => (
              <div key={g.skillId} className="flex flex-col gap-2 p-3 rounded-lg bg-surface-2 border border-border/12">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-text capitalize">
                    {g.skillId.replace(/-/g, ' ')}
                  </span>
                  <Chip variant="severity" severity={g.severity}>
                    {g.severity}
                  </Chip>
                </div>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>Current: {g.current}%</span>
                  <span>Target: {g.target}%</span>
                </div>
                <ProgressBar value={g.current} variant={g.severity === 'critical' ? 'accent' : 'positive'} size="sm" />
              </div>
            ))}
          </div>

          {gaps.some(g => g.severity === 'critical') && (
            <div className="p-3.5 rounded-lg bg-critical/10 border border-critical/20 flex items-start gap-3 text-xs text-critical">
              <AlertTriangle size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Critical gaps detected in machine learning fundamentals. We recommend prioritising Phase 1 roadmap tasks.
              </span>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
