// ============================================================
// CareerPilot AI — AssessmentIntro component
// ============================================================
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { CAREERS } from '../../data/careers';
import type { CareerId, AssessmentAttempt } from '../../types';
import { ClipboardCheck, Play, History, CheckCircle2, AlertCircle } from 'lucide-react';

interface AssessmentIntroProps {
  selectedCareerId: CareerId;
  onCareerChange: (id: CareerId) => void;
  onStartQuiz: () => void;
  attempts: AssessmentAttempt[];
  onResumeDraft?: () => void;
  hasDraft?: boolean;
}

export function AssessmentIntro({
  selectedCareerId,
  onCareerChange,
  onStartQuiz,
  attempts,
  onResumeDraft,
  hasDraft,
}: AssessmentIntroProps) {
  const currentCareer = CAREERS.find(c => c.id === selectedCareerId) || CAREERS[0];
  const careerAttempts = attempts.filter(a => a.careerId === selectedCareerId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Main Start Card */}
      <Card className="lg:col-span-8 flex flex-col justify-between gap-6 p-6 md:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-accent text-accent-fg flex items-center justify-center shrink-0 shadow-soft">
              <ClipboardCheck size={28} className="text-positive-text" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-positive-text">
                Diagnostic Assessment
              </span>
              <h2 className="font-serif text-2xl font-bold text-text">
                Technical Knowledge Benchmark
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Take a 10-question evaluation tailored to the key skills required for your chosen technical track.
              </p>
            </div>
          </div>

          {/* Domain Selector */}
          <div className="flex flex-col gap-2 pt-2 border-t border-border/12">
            <label className="text-xs font-semibold text-text">
              Select Assessment Career Domain:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CAREERS.map(c => {
                const isSelected = c.id === selectedCareerId;
                return (
                  <button
                    key={c.id}
                    onClick={() => onCareerChange(c.id)}
                    className={`p-3 rounded-lg border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-accent/30 border-positive text-text font-semibold shadow-soft'
                        : 'bg-surface-2 border-border/12 text-text-muted hover:bg-surface-3 hover:text-text'
                    }`}
                  >
                    <span className="text-xs truncate">{c.title}</span>
                    {isSelected && <CheckCircle2 size={14} className="text-positive shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Assessment Specifications */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-surface-2 border border-border/12 text-center">
            <div>
              <span className="font-serif text-xl font-bold text-text block">10</span>
              <span className="text-[11px] text-text-muted">Questions</span>
            </div>
            <div>
              <span className="font-serif text-xl font-bold text-text block">20 min</span>
              <span className="text-[11px] text-text-muted">Timer</span>
            </div>
            <div>
              <span className="font-serif text-xl font-bold text-positive-text block">4 Skills</span>
              <span className="text-[11px] text-text-muted">Diagnostic Fit</span>
            </div>
          </div>

          {hasDraft && onResumeDraft && (
            <div className="p-3.5 rounded-xl bg-warning/10 border border-warning/20 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-warning">
                <AlertCircle size={16} aria-hidden="true" />
                <span>You have an unfinished assessment draft in progress.</span>
              </div>
              <Button variant="secondary" size="sm" onClick={onResumeDraft}>
                Resume Saved Draft
              </Button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border/12">
          <span className="text-xs text-text-muted">
            Targeting: <strong className="text-text">{currentCareer.title}</strong>
          </span>
          <Button
            variant="primary"
            size="md"
            icon={<Play size={16} />}
            onClick={onStartQuiz}
          >
            Start Assessment Now
          </Button>
        </div>
      </Card>

      {/* Attempt History Card */}
      <Card className="lg:col-span-4 flex flex-col gap-4">
        <div className="flex items-center justify-between pb-2 border-b border-border/12">
          <div className="flex items-center gap-2">
            <History size={18} className="text-text-muted" aria-hidden="true" />
            <h3 className="font-serif font-semibold text-text">Past Attempts</h3>
          </div>
          <span className="text-xs text-text-muted">{careerAttempts.length} taken</span>
        </div>

        {careerAttempts.length === 0 ? (
          <div className="h-48 flex flex-col items-center justify-center text-center text-xs text-text-muted p-4">
            No completed attempts for {currentCareer.title} yet. Take your first test to reveal your diagnostics!
          </div>
        ) : (
          <div className="flex flex-col gap-3 overflow-y-auto max-h-[380px] pr-1">
            {careerAttempts.map((att, idx) => {
              // Calculate score
              const totalQ = att.questionIds.length;
              const answeredCorrect = att.questionIds.filter(qId => {
                const ans = att.answers[qId];
                return ans !== null && ans !== undefined;
              }).length;
              const dateStr = new Date(att.takenAt).toLocaleDateString([], { month: 'short', day: 'numeric' });

              return (
                <div
                  key={att.id}
                  className="p-3 rounded-lg bg-surface-2 border border-border/12 flex items-center justify-between text-xs"
                >
                  <div className="flex flex-col">
                    <span className="font-semibold text-text">Attempt #{careerAttempts.length - idx}</span>
                    <span className="text-[10px] text-text-faint">{dateStr} • {Math.round(att.durationSec / 60)} min</span>
                  </div>
                  <Chip variant="positive">
                    {answeredCorrect} / {totalQ} Answered
                  </Chip>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
