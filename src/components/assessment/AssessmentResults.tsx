// ============================================================
// CareerPilot AI — AssessmentResults component (Recharts breakdown)
// ============================================================
import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { ChartTooltip } from '../ui/ChartTooltip';
import { useChartColors } from '../../hooks/useChartColors';
import { scoreToLabel } from '../../utils/format';
import type { Question, AssessmentAttempt } from '../../types';
import { Trophy, CheckCircle2, XCircle, ArrowRight, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AssessmentResultsProps {
  attempt: AssessmentAttempt;
  questions: Question[];
  onRetake: () => void;
}

export function AssessmentResults({ attempt, questions, onRetake }: AssessmentResultsProps) {
  const colors = useChartColors();
  const [reviewOpen, setReviewOpen] = useState(false);

  // 1. Overall Score calculation
  let correctCount = 0;
  questions.forEach(q => {
    if (attempt.answers[q.id] === q.correctIndex) {
      correctCount++;
    }
  });
  const total = questions.length;
  const scorePct = Math.round((correctCount / Math.max(1, total)) * 100);

  // 2. Per-Skill Breakdown for Recharts
  const skillStats: Record<string, { correct: number; total: number }> = {};
  questions.forEach(q => {
    if (!skillStats[q.skillId]) {
      skillStats[q.skillId] = { correct: 0, total: 0 };
    }
    skillStats[q.skillId].total++;
    if (attempt.answers[q.id] === q.correctIndex) {
      skillStats[q.skillId].correct++;
    }
  });

  const chartData = Object.entries(skillStats).map(([skillId, stats]) => {
    const pct = Math.round((stats.correct / Math.max(1, stats.total)) * 100);
    return {
      skill: skillId.replace(/-/g, ' '),
      pct,
      correct: stats.correct,
      total: stats.total,
      label: scoreToLabel(pct),
    };
  });

  const strengths = chartData.filter(d => d.pct >= 65);
  const growthAreas = chartData.filter(d => d.pct < 65);

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Hero Score Banner */}
      <Card className="relative overflow-hidden bg-gradient-to-r from-accent to-surface-2 border border-positive/30 p-6 md:p-8 shadow-soft">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-positive-soft text-positive-text flex items-center justify-center shrink-0">
              <Trophy size={28} aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-positive-text">
                Assessment Completed
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-text">
                Diagnostic Score: {scorePct}%
              </h2>
              <p className="text-xs text-text-muted mt-1">
                You correctly answered {correctCount} of {total} questions. Your effective skill levels have been updated in your profile.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <Link to={`/skill-gap?career=${attempt.careerId}`}>
              <Button variant="primary" icon={<ArrowRight size={16} />}>
                View Skill Gap Analysis
              </Button>
            </Link>
            <Button variant="secondary" icon={<RotateCcw size={16} />} onClick={onRetake}>
              Retake
            </Button>
          </div>
        </div>
      </Card>

      {/* Per-Skill Proficiency Recharts BarChart */}
      <Card className="flex flex-col gap-4">
        <div className="flex items-center justify-between pb-2 border-b border-border/12">
          <div>
            <h3 className="font-serif text-lg font-semibold text-text">Proficiency by Competency Domain</h3>
            <p className="text-xs text-text-muted">Mastery level achieved across evaluated skills</p>
          </div>
          <Chip variant="neutral">{chartData.length} skills evaluated</Chip>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid stroke={colors.textFaint} strokeOpacity={0.08} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="skill" tickLine={false} axisLine={false} tick={{ fill: colors.textFaint, fontSize: 11 }} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fill: colors.textFaint, fontSize: 11 }} />
              <Tooltip content={<ChartTooltip unit="%" />} />
              <Bar dataKey="pct" name="Proficiency" radius={[4, 4, 0, 0]} maxBarSize={45}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.pct >= 65 ? colors.positive : colors.accentHover}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Strengths & Growth Areas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <Card className="flex flex-col gap-3">
          <div className="flex items-center gap-2 pb-2 border-b border-border/12">
            <CheckCircle2 size={18} className="text-positive" aria-hidden="true" />
            <h4 className="font-serif font-semibold text-text">Demonstrated Strengths</h4>
          </div>
          {strengths.length === 0 ? (
            <p className="text-xs text-text-muted">No areas scored above 65% on this attempt. Practice with foundational roadmap tasks!</p>
          ) : (
            <div className="flex flex-col gap-2">
              {strengths.map(s => (
                <div key={s.skill} className="flex items-center justify-between p-2.5 rounded-lg bg-surface-2 text-xs">
                  <span className="font-medium text-text capitalize">{s.skill}</span>
                  <Chip variant="positive">{s.pct}% ({s.label})</Chip>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Growth Areas */}
        <Card className="flex flex-col gap-3">
          <div className="flex items-center gap-2 pb-2 border-b border-border/12">
            <XCircle size={18} className="text-warning" aria-hidden="true" />
            <h4 className="font-serif font-semibold text-text">Priority Growth Areas</h4>
          </div>
          {growthAreas.length === 0 ? (
            <p className="text-xs text-text-muted">Outstanding! All evaluated areas met proficient benchmarks.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {growthAreas.map(g => (
                <div key={g.skill} className="flex items-center justify-between p-2.5 rounded-lg bg-surface-2 text-xs">
                  <span className="font-medium text-text capitalize">{g.skill}</span>
                  <Chip variant="severity" severity={g.pct < 40 ? 'critical' : 'moderate'}>
                    {g.pct}% ({g.label})
                  </Chip>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Answer Review Accordion */}
      <Card className="flex flex-col gap-4">
        <button
          onClick={() => setReviewOpen(o => !o)}
          className="flex items-center justify-between w-full text-left font-serif font-semibold text-text focus-visible:outline-none"
        >
          <span>Question Review & Explanations ({total} items)</span>
          {reviewOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {reviewOpen && (
          <div className="flex flex-col gap-4 pt-2 border-t border-border/12">
            {questions.map((q, idx) => {
              const selected = attempt.answers[q.id];
              const isCorrect = selected === q.correctIndex;

              return (
                <div key={q.id} className="p-4 rounded-xl bg-surface-2 border border-border/12 flex flex-col gap-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-text-faint uppercase">Question {idx + 1}</span>
                    <Chip variant={isCorrect ? 'positive' : 'severity'} severity={isCorrect ? undefined : 'critical'}>
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </Chip>
                  </div>

                  <p className="font-serif font-semibold text-sm text-text leading-snug">{q.prompt}</p>

                  <div className="flex flex-col gap-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-text-muted">Your answer:</span>
                      <span className={isCorrect ? 'text-positive-text font-semibold' : 'text-critical font-semibold'}>
                        {selected !== null && selected !== undefined ? q.options[selected] : 'Not answered'}
                      </span>
                    </div>
                    {!isCorrect && (
                      <div className="flex items-center gap-2">
                        <span className="text-text-muted">Correct answer:</span>
                        <span className="text-positive-text font-semibold">{q.options[q.correctIndex]}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-3 rounded-lg bg-surface-inset text-text-muted mt-1 leading-relaxed">
                    <span className="font-semibold text-text block mb-0.5">Explanation:</span>
                    {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
