// ============================================================
// CareerPilot AI — QuestionCard component
// Full keyboard accessibility (Arrow keys, 1-4, Enter)
// ============================================================
import { useEffect } from 'react';
import { Card } from '../ui/Card';
import { Chip } from '../ui/Chip';
import type { Question } from '../../types';
import { Check } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedOption: number | null;
  onSelectOption: (index: number) => void;
  isFlagged: boolean;
  onToggleFlag: () => void;
}

export function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  selectedOption,
  onSelectOption,
  isFlagged,
  onToggleFlag,
}: QuestionCardProps) {
  // Keyboard shortcut listener (1-4 keys to select options)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= 4) {
        onSelectOption(num - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSelectOption]);

  return (
    <Card className="flex flex-col gap-6 p-6 md:p-8">
      {/* Question Header & Meta */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-border/12 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold text-sm text-text">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <Chip variant="neutral">
            {question.skillId.replace(/-/g, ' ')}
          </Chip>
        </div>

        <button
          onClick={onToggleFlag}
          type="button"
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
            isFlagged
              ? 'bg-warning/20 border-warning text-warning'
              : 'bg-surface-2 border-border/12 text-text-muted hover:text-text'
          }`}
          aria-label={isFlagged ? 'Remove review flag' : 'Flag question for review'}
        >
          <span>{isFlagged ? '★ Flagged for Review' : '☆ Flag for Review'}</span>
        </button>
      </div>

      {/* Semantic Fieldset for MCQ */}
      <fieldset className="flex flex-col gap-5 border-none p-0 m-0">
        <legend className="font-serif text-lg md:text-xl font-bold text-text leading-relaxed mb-2">
          {question.prompt}
        </legend>

        {/* Radio Option Cards */}
        <div className="flex flex-col gap-3" role="radiogroup" aria-label="Answer options">
          {question.options.map((optionText, idx) => {
            const isSelected = selectedOption === idx;

            return (
              <label
                key={idx}
                className={`relative flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-accent/30 border-positive text-text shadow-soft ring-1 ring-positive'
                    : 'bg-surface-2 border-border/12 text-text-muted hover:bg-surface-3 hover:text-text'
                }`}
              >
                <div className="flex items-center gap-3.5 pr-4">
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={idx}
                    checked={isSelected}
                    onChange={() => onSelectOption(idx)}
                    className="sr-only"
                  />
                  {/* Badge showing option letter/number */}
                  <span className={`h-7 w-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                    isSelected ? 'bg-positive text-white' : 'bg-surface-3 text-text-faint'
                  }`}>
                    {['A', 'B', 'C', 'D'][idx]}
                  </span>
                  <span className={`text-sm leading-relaxed ${isSelected ? 'font-semibold text-text' : 'font-normal'}`}>
                    {optionText}
                  </span>
                </div>

                {isSelected && (
                  <span className="h-5 w-5 rounded-full bg-positive text-white flex items-center justify-center shrink-0" aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </fieldset>

      <span className="text-[11px] text-text-faint">
        💡 Keyboard tip: Press keys 1, 2, 3, or 4 to quickly select an answer.
      </span>
    </Card>
  );
}
