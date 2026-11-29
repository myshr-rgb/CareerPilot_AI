// ============================================================
// CareerPilot AI — AssessmentPage (Phase 2 Wired)
// ============================================================
import { useState, useEffect, useMemo, useCallback } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import {
  AssessmentIntro,
  QuestionCard,
  QuestionMatrix,
  AssessmentResults,
} from '../components/assessment';
import { Button } from '../components/ui/Button';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { useApp } from '../hooks/useApp';
import { useToast } from '../hooks/useToast';
import { getQuestionsForCareer, QUESTION_MAP } from '../data/questions';
import { ASSESSMENT_TIMEOUT_SEC } from '../data/constants';
import { generateId } from '../utils/format';
import type { CareerId, AssessmentAttempt, AssessmentDraft, Question } from '../types';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

type AssessmentMode = 'intro' | 'quiz' | 'results';

export function AssessmentPage() {
  const { state, goalCareer, submitAssessment, saveDraft } = useApp();
  const { showToast } = useToast();

  const [mode, setMode] = useState<AssessmentMode>('intro');
  const [selectedCareerId, setSelectedCareerId] = useState<CareerId>(
    goalCareer?.id || 'ai-ml-engineer'
  );

  // Active quiz session state
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [lastAttempt, setLastAttempt] = useState<AssessmentAttempt | null>(null);

  // Dialog state
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);

  const [deadline, setDeadline] = useState<number | null>(null);

  // Check if draft exists on mount
  useEffect(() => {
    if (state.draft && state.draft.questionIds.length > 0) {
      const qList = state.draft.questionIds.map(id => QUESTION_MAP[id]).filter(Boolean) as Question[];
      if (qList.length === 10) {
        setSelectedCareerId(state.draft.careerId);
      }
    }
  }, [state.draft]);

  // Sync draft to storage whenever answers or index change in quiz mode
  useEffect(() => {
    if (mode === 'quiz' && activeQuestions.length > 0) {
      const draft: AssessmentDraft = {
        careerId: selectedCareerId,
        questionIds: activeQuestions.map(q => q.id),
        answers,
        flagged,
        index: currentIndex,
        deadline,
      };
      saveDraft(draft);
    }
  }, [mode, activeQuestions, answers, flagged, currentIndex, deadline, selectedCareerId, saveDraft]);

  useEffect(() => {
    if (mode !== 'quiz' || deadline === null) return;
    const timer = window.setInterval(() => {
      setSecondsRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, deadline]);

  const handleStartQuiz = () => {
    const qList = getQuestionsForCareer(selectedCareerId);
    setActiveQuestions(qList);
    setCurrentIndex(0);
    const initialAnswers: Record<string, number | null> = {};
    qList.forEach(q => { initialAnswers[q.id] = null; });
    setAnswers(initialAnswers);
    setFlagged([]);
    setSecondsRemaining(ASSESSMENT_TIMEOUT_SEC);
    const started = Date.now();
    setStartTime(started);
    setDeadline(started + ASSESSMENT_TIMEOUT_SEC * 1000);
    setMode('quiz');
  };

  const handleResumeDraft = () => {
    if (!state.draft) return;
    const qList = state.draft.questionIds.map(id => QUESTION_MAP[id]).filter(Boolean) as Question[];
    setActiveQuestions(qList);
    setCurrentIndex(state.draft.index || 0);
    setAnswers(state.draft.answers || {});
    setFlagged(state.draft.flagged || []);
    setSelectedCareerId(state.draft.careerId);

    const end = state.draft.deadline;
    setDeadline(end);
    setSecondsRemaining(end === null ? null : Math.max(0, Math.ceil((end - Date.now()) / 1000)));
    setStartTime(end === null ? Date.now() : end - ASSESSMENT_TIMEOUT_SEC * 1000);
    setMode('quiz');
    showToast('Resumed unfinished assessment draft.', 'info');
  };

  const handleSelectOption = (optIndex: number) => {
    const currentQ = activeQuestions[currentIndex];
    if (!currentQ) return;
    setAnswers(prev => ({ ...prev, [currentQ.id]: optIndex }));
  };

  const handleToggleFlag = () => {
    const currentQ = activeQuestions[currentIndex];
    if (!currentQ) return;
    setFlagged(prev =>
      prev.includes(currentQ.id) ? prev.filter(id => id !== currentQ.id) : [...prev, currentQ.id]
    );
  };

  const unansweredCount = useMemo(() => {
    return activeQuestions.filter(q => answers[q.id] === null || answers[q.id] === undefined).length;
  }, [activeQuestions, answers]);

  const handleSubmitQuiz = useCallback((force = false) => {
    if (!force && unansweredCount > 0) {
      setSubmitDialogOpen(true);
      return;
    }

    const durationSec = Math.max(0, Math.round((Math.min(Date.now(), deadline ?? Infinity) - startTime) / 1000));
    const attempt: AssessmentAttempt = {
      id: generateId('att'),
      careerId: selectedCareerId,
      takenAt: new Date().toISOString(),
      questionIds: activeQuestions.map(q => q.id),
      answers,
      flagged,
      durationSec,
      completed: true,
    };

    submitAssessment(attempt);
    setSubmitDialogOpen(false);
    setLastAttempt(attempt);
    setMode('results');
    showToast('Assessment submitted successfully! Diagnostics updated.', 'success');
  }, [unansweredCount, startTime, deadline, selectedCareerId, activeQuestions, answers, flagged, submitAssessment, showToast]);

  useEffect(() => {
    if (mode === 'quiz' && secondsRemaining === 0) handleSubmitQuiz(true);
  }, [mode, secondsRemaining, handleSubmitQuiz]);

  return (
    <div className="flex flex-col gap-8 pb-12">
      <PageHeader
        title="Skill Assessment"
        description="Verify and benchmark your technical competencies with targeted diagnostic questions. Results update your effective skill levels across the platform."
      />

      {/* Confirmation Dialog on Unanswered Submit */}
      <ConfirmDialog
        open={submitDialogOpen}
        onClose={() => setSubmitDialogOpen(false)}
        onConfirm={() => handleSubmitQuiz(true)}
        title="Submit with Unanswered Questions?"
        description={
          <span>
            You still have <strong>{unansweredCount}</strong> unanswered {unansweredCount === 1 ? 'question' : 'questions'} out of {activeQuestions.length}. Unanswered questions will be scored as incorrect.
          </span>
        }
        confirmLabel="Submit Anyway"
        variant="primary"
      />

      {/* Mode 1: Intro */}
      {mode === 'intro' && (
        <AssessmentIntro
          selectedCareerId={selectedCareerId}
          onCareerChange={setSelectedCareerId}
          onStartQuiz={handleStartQuiz}
          attempts={state.attempts}
          hasDraft={Boolean(state.draft)}
          onResumeDraft={handleResumeDraft}
        />
      )}

      {/* Mode 2: Active Quiz */}
      {mode === 'quiz' && activeQuestions.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <QuestionCard
              question={activeQuestions[currentIndex]}
              currentIndex={currentIndex}
              totalQuestions={activeQuestions.length}
              selectedOption={answers[activeQuestions[currentIndex]?.id] ?? null}
              onSelectOption={handleSelectOption}
              isFlagged={flagged.includes(activeQuestions[currentIndex]?.id)}
              onToggleFlag={handleToggleFlag}
            />

            {/* Bottom Navigation Toolbar */}
            <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-surface border border-border/12">
              <Button
                variant="secondary"
                disabled={currentIndex === 0}
                icon={<ArrowLeft size={16} />}
                onClick={() => setCurrentIndex(i => Math.max(0, i - 1))}
              >
                Previous
              </Button>

              <div className="text-xs text-text-muted hidden sm:block">
                Question {currentIndex + 1} of {activeQuestions.length}
              </div>

              {currentIndex < activeQuestions.length - 1 ? (
                <Button
                  variant="primary"
                  icon={<ArrowRight size={16} />}
                  onClick={() => setCurrentIndex(i => Math.min(activeQuestions.length - 1, i + 1))}
                >
                  Next Question
                </Button>
              ) : (
                <Button
                  variant="success"
                  icon={<CheckCircle2 size={16} />}
                  onClick={() => handleSubmitQuiz(false)}
                >
                  Submit Assessment
                </Button>
              )}
            </div>
          </div>

          <div className="lg:col-span-4">
            <QuestionMatrix
              totalQuestions={activeQuestions.length}
              currentIndex={currentIndex}
              answers={answers}
              questionIds={activeQuestions.map(q => q.id)}
              flagged={flagged}
              onSelectIndex={setCurrentIndex}
              secondsRemaining={secondsRemaining}
            />
          </div>
        </div>
      )}

      {/* Mode 3: Results */}
      {mode === 'results' && lastAttempt && (
        <AssessmentResults
          attempt={lastAttempt}
          questions={activeQuestions}
          onRetake={() => {
            setMode('intro');
          }}
        />
      )}
    </div>
  );
}
