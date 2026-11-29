// ============================================================
// CareerPilot AI — PreparationPage (Phase 1 Shell)
// ============================================================
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { INTERVIEW_BY_CAREER } from '../data/interviewQuestions';
import { useApp } from '../hooks/useApp';
import { Briefcase, CheckSquare, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const CHECKLIST_ITEMS = [
  { id: 'resume', label: 'Updated Resume with project metrics & impact statements' },
  { id: 'linkedin', label: 'Optimized LinkedIn profile with headline & skills badges' },
  { id: 'github', label: 'Clean GitHub portfolio with documented READMEs & live demos' },
  { id: 'projects', label: 'Completed at least 2 end-to-end capstone projects' },
  { id: 'mock', label: 'Conducted AI Mock Interview with the Career Mentor' },
];

export function PreparationPage() {
  const { state, goalCareer, toggleChecklist } = useApp();
  const checked = state.settings.prepChecklist;
  const questions = INTERVIEW_BY_CAREER[goalCareer?.id || 'ai-ml-engineer'] || [];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Career Preparation"
        description="Interview prep bank, hiring checklist, and actionable resume guidance targeted at campus placement and early-career roles."
        actions={
          <Link to="/mentor?prompt=Conduct a mock technical interview for an entry-level AI/ML Engineer role.">
            <Button variant="primary" icon={<MessageSquare size={16} />}>
              Start Mock Interview
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Readiness Checklist */}
        <Card className="flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-2 border-b border-border/12">
            <CheckSquare size={18} className="text-positive" aria-hidden="true" />
            <h2 className="font-serif font-semibold text-text">Placement Checklist</h2>
          </div>

          <div className="flex flex-col gap-3">
            {CHECKLIST_ITEMS.map(item => {
              const isChecked = Boolean(checked[item.id]);

              return (
                <label
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  className="flex items-start gap-3 p-3 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border/12 cursor-pointer transition-colors text-xs"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}}
                    className="mt-0.5 rounded border-border/12 text-positive focus:ring-positive"
                  />
                  <span className={isChecked ? 'line-through text-text-faint' : 'text-text'}>
                    {item.label}
                  </span>
                </label>
              );
            })}
          </div>
        </Card>

        {/* Technical Interview Questions */}
        <Card className="lg:col-span-2 flex flex-col gap-5">
          <div className="flex items-center justify-between pb-3 border-b border-border/12">
            <div className="flex items-center gap-2">
              <Briefcase size={18} className="text-positive-text" aria-hidden="true" />
              <h2 className="font-serif font-semibold text-text">
                Common Interview Questions ({goalCareer?.title || 'AI/ML'})
              </h2>
            </div>
            <span className="text-xs text-text-muted">{questions.length} questions</span>
          </div>

          <div className="flex flex-col gap-4">
            {questions.map((q, idx) => (
              <div key={q.id} className="p-4 rounded-xl bg-surface-2 border border-border/12 flex flex-col gap-2">
                <span className="text-xs font-semibold text-text-faint uppercase tracking-wider">
                  Q{idx + 1} • {q.category}
                </span>
                <p className="font-serif font-semibold text-sm text-text">{q.question}</p>
                <div className="p-3 rounded-lg bg-surface-inset text-xs text-text-muted leading-relaxed">
                  <span className="font-medium text-positive-text block mb-1">Model Answer:</span>
                  {q.answer}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
