// ============================================================
// CareerPilot AI — ProjectHubPage (Phase 1 Shell)
// ============================================================
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Chip } from '../components/ui/Chip';
import { PROJECTS } from '../data/projects';
import { useApp } from '../hooks/useApp';
import { FolderKanban, Play, CheckCircle } from 'lucide-react';

export function ProjectHubPage() {
  const { state, startProject } = useApp();
  const userProjects = state.projects;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Project Hub"
        description="Hands-on portfolio projects mapped directly to employer expectations and gap closures."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map(proj => {
          const userProg = userProjects.find(p => p.projectId === proj.id);
          const status = userProg?.status || 'not-started';

          return (
            <Card key={proj.id} className="flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FolderKanban size={18} className="text-positive-text" aria-hidden="true" />
                    <Chip variant="neutral">{proj.difficulty}</Chip>
                  </div>
                  <Chip variant={status === 'completed' ? 'positive' : status === 'in-progress' ? 'accent' : 'neutral'}>
                    {status}
                  </Chip>
                </div>

                <h3 className="font-serif font-semibold text-lg text-text">{proj.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{proj.summary}</p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.tags.map(t => (
                    <Chip key={t} variant="neutral">{t}</Chip>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border/12 flex items-center justify-between">
                <span className="text-xs text-text-muted">{proj.estHours} hrs est.</span>
                <Button
                  variant={status === 'completed' ? 'secondary' : 'primary'}
                  size="sm"
                  disabled={status === 'completed'}
                  icon={status === 'completed' ? <CheckCircle size={14} /> : <Play size={14} />}
                  onClick={() => startProject(proj.id)}
                >
                  {status === 'completed' ? 'Completed' : status === 'in-progress' ? 'Continue' : 'Start Project'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
