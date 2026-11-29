// ============================================================
// CareerPilot AI — QuestionMatrix component
// ============================================================
import { Card } from '../ui/Card';
import { Timer } from 'lucide-react';

interface QuestionMatrixProps {
  totalQuestions: number;
  currentIndex: number;
  answers: Record<string, number | null>;
  questionIds: string[];
  flagged: string[];
  onSelectIndex: (index: number) => void;
  secondsRemaining: number | null;
}

export function QuestionMatrix({
  totalQuestions,
  currentIndex,
  answers,
  questionIds,
  flagged,
  onSelectIndex,
  secondsRemaining,
}: QuestionMatrixProps) {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const answeredCount = questionIds.filter(qId => answers[qId] !== null && answers[qId] !== undefined).length;

  return (
    <Card className="flex flex-col gap-5 p-5">
      {/* Timer Bar */}
      {secondsRemaining !== null && (
        <div className="flex items-center justify-between p-3 rounded-lg bg-surface-2 border border-border/12">
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <Timer size={16} className={secondsRemaining < 120 ? 'text-critical animate-pulse' : 'text-positive'} />
            <span className="font-semibold uppercase text-[10px]">Time Remaining</span>
          </div>
          <span className={`font-mono text-sm font-bold tabular-nums ${secondsRemaining < 120 ? 'text-critical' : 'text-text'}`}>
            {formatTime(secondsRemaining)}
          </span>
        </div>
      )}

      {/* Overview Stat */}
      <div className="flex items-center justify-between text-xs text-text-muted pb-1 border-b border-border/12">
        <span className="font-serif font-semibold text-text">Question Matrix</span>
        <span>{answeredCount} of {totalQuestions} answered</span>
      </div>

      {/* Grid of 10 Jump Buttons */}
      <div className="grid grid-cols-5 gap-2" role="group" aria-label="Questions list">
        {Array.from({ length: totalQuestions }, (_, idx) => {
          const qId = questionIds[idx];
          const isAnswered = qId && answers[qId] !== null && answers[qId] !== undefined;
          const isFlag = qId && flagged.includes(qId);
          const isActive = currentIndex === idx;

          let btnClass = 'bg-surface-3 text-text-muted border-border/12';
          if (isActive) {
            btnClass = 'bg-accent text-accent-fg border-positive ring-2 ring-positive font-bold';
          } else if (isAnswered) {
            btnClass = 'bg-positive/20 text-positive-text border-positive/40 font-semibold';
          }

          return (
            <button
              key={idx}
              onClick={() => onSelectIndex(idx)}
              className={`relative h-10 rounded-lg border text-xs font-semibold flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive ${btnClass}`}
              aria-label={`Go to question ${idx + 1}`}
              aria-current={isActive ? 'true' : undefined}
            >
              <span>{idx + 1}</span>
              {isFlag && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-warning ring-1 ring-bg" title="Flagged" />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/12 text-[10px] text-text-muted">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-positive/40 border border-positive" />
          <span>Answered</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-warning" />
          <span>Flagged</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-surface-3" />
          <span>Pending</span>
        </div>
      </div>
    </Card>
  );
}
