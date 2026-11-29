// ============================================================
// CareerPilot AI — ExploreQuizModal component
// ============================================================
import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { ProgressBar } from '../ui/ProgressBar';
import { EXPLORE_QUESTIONS } from '../../data/exploreQuiz';
import { CAREERS } from '../../data/careers';
import type { Career } from '../../types';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';

interface ExploreQuizModalProps {
  open: boolean;
  onClose: () => void;
  onSelectCareer: (career: Career) => void;
}

export function ExploreQuizModal({ open, onClose, onSelectCareer }: ExploreQuizModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const question = EXPLORE_QUESTIONS[currentStep];
  const progressPct = ((currentStep + 1) / EXPLORE_QUESTIONS.length) * 100;

  const handleSelectOption = (tags: string[]) => {
    const updated = [...selectedTags, ...tags];
    setSelectedTags(updated);

    if (currentStep < EXPLORE_QUESTIONS.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setSelectedTags([]);
    setCompleted(false);
  };

  // Rank careers based on collected tags
  const tagSet = new Set(selectedTags.map(t => t.toLowerCase()));
  const rankedCareers = [...CAREERS].map(career => {
    const matches = career.interestTags.filter(t => tagSet.has(t.toLowerCase())).length;
    const score = Math.min(98, Math.max(45, Math.round((matches / Math.max(1, career.interestTags.length)) * 100)));
    return { career, score };
  }).sort((a, b) => b.score - a.score);

  return (
    <Modal open={open} onClose={onClose} title="Career Direction Diagnostic" size="lg">
      {!completed ? (
        <div className="flex flex-col gap-6 py-2">
          {/* Progress Indicator */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs text-text-muted">
              <span>Question {currentStep + 1} of {EXPLORE_QUESTIONS.length}</span>
              <span>{Math.round(progressPct)}% completed</span>
            </div>
            <ProgressBar value={progressPct} size="sm" />
          </div>

          {/* Question Prompt */}
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-wider text-positive-text font-semibold">
              Interest Discovery
            </span>
            <h3 className="font-serif text-xl font-bold text-text">
              {question.prompt}
            </h3>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectOption(opt.tags)}
                className="flex flex-col items-start gap-2 p-4 rounded-xl bg-surface-2 hover:bg-surface-3 border border-border/12 hover:border-positive/40 transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive"
              >
                <span className="font-serif font-semibold text-sm text-text leading-snug">
                  {opt.label}
                </span>
                <div className="flex flex-wrap gap-1 mt-auto">
                  {opt.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded text-[10px] bg-surface-inset text-text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Results View */
        <div className="flex flex-col gap-6 py-2">
          <div className="flex items-center justify-between pb-3 border-b border-border/12">
            <div className="flex items-center gap-2">
              <Sparkles size={20} className="text-positive" aria-hidden="true" />
              <h3 className="font-serif font-bold text-lg text-text">Your Ranked Career Tracks</h3>
            </div>
            <Button variant="ghost" size="sm" icon={<RotateCcw size={14} />} onClick={handleReset}>
              Retake Quiz
            </Button>
          </div>

          <p className="text-xs text-text-muted">
            Based on your answers, these career pathways match your core interests and strengths:
          </p>

          <div className="flex flex-col gap-3">
            {rankedCareers.slice(0, 3).map(({ career, score }, idx) => (
              <div
                key={career.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-surface-2 border border-border/12 gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-positive-soft text-positive-text flex items-center justify-center font-bold text-sm shrink-0">
                    #{idx + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif font-bold text-base text-text">{career.title}</h4>
                      <Chip variant="neutral">{career.category}</Chip>
                    </div>
                    <p className="text-xs text-text-muted mt-0.5">{career.tagline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 justify-between sm:justify-end">
                  <div className="flex flex-col items-end">
                    <span className="font-serif text-xl font-bold text-positive-text tabular-nums">{score}%</span>
                    <span className="text-[10px] text-text-faint uppercase">Match Fit</span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={<CheckCircle2 size={14} />}
                    onClick={() => {
                      onSelectCareer(career);
                      onClose();
                    }}
                  >
                    Select as Goal
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
}
