// ============================================================
// CareerPilot AI — ImprovementPlanCard component
// ============================================================
import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { aiService, type ImprovementPlan, type AISource } from '../../services/ai/aiService';
import { useApp } from '../../hooks/useApp';
import { useToast } from '../../hooks/useToast';
import type { SkillGap } from '../../types';
import { Sparkles, ArrowRight, Calendar, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ImprovementPlanCardProps {
  careerTitle: string;
  gaps: SkillGap[];
  hoursPerDay: number;
  weeks: number;
}

export function ImprovementPlanCard({
  careerTitle,
  gaps,
  hoursPerDay,
  weeks,
}: ImprovementPlanCardProps) {
  const { unlockBadge, state } = useApp();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<ImprovementPlan | null>(null);
  const [source, setSource] = useState<AISource | null>(null);

  const handleGeneratePlan = async () => {
    setLoading(true);
    try {
      const res = await aiService.generateImprovementPlan({
        careerTitle,
        gaps,
        hoursPerDay,
        weeks,
      });
      if (!state.settings.unlockedBadges['ai-plan']) {
        unlockBadge('ai-plan');
        showToast('Badge unlocked: Strategist', 'success');
      }
      setPlan(res.data);
      setSource(res.source);
      showToast('AI Improvement Plan generated successfully!', 'success');
    } catch (err) {
      console.error('[ImprovementPlanCard] Error generating plan:', err);
      showToast('Generated plan using deterministic fallback.', 'info');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="flex flex-col gap-6 p-6 md:p-8 bg-gradient-to-br from-surface to-surface-2 border border-border/12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-border/12">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-accent text-accent-fg flex items-center justify-center shadow-soft">
            <Sparkles size={20} className="text-positive-text" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif font-bold text-lg text-text">AI Skill Improvement Plan</h3>
              {source && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-surface-3 text-positive-text uppercase">
                  {source === 'llm' ? 'AI Generated' : 'Smart Fallback'}
                </span>
              )}
            </div>
            <p className="text-xs text-text-muted">Personalized sprint allocation based on diagnostic deficit</p>
          </div>
        </div>

        {!plan && (
          <Button
            variant="primary"
            loading={loading}
            icon={<Sparkles size={16} />}
            onClick={handleGeneratePlan}
          >
            {loading ? 'Analyzing Gaps...' : 'Generate AI Plan'}
          </Button>
        )}
      </div>

      {!plan ? (
        <div className="py-8 flex flex-col items-center justify-center text-center gap-3 text-text-muted">
          <Sparkles size={32} className="text-positive-text opacity-50" aria-hidden="true" />
          <p className="font-serif text-sm font-semibold text-text">No active improvement plan generated</p>
          <p className="text-xs max-w-sm">
            Click "Generate AI Plan" above to create a structured weekly study breakdown addressing your highest-priority gaps for {careerTitle}.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {/* Plan Summary */}
          <div className="p-4 rounded-xl bg-surface-2 border border-border/12 text-xs leading-relaxed text-text">
            <span className="font-semibold text-positive-text block mb-1">Executive Summary:</span>
            {plan.summary}
          </div>

          {/* Priority Skills Breakdown */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase text-text-faint tracking-wider">
              Priority Gap Interventions
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {plan.priorities.map((pri, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-surface-2 border border-border/12 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-text capitalize">{pri.skill}</span>
                    <Chip variant="severity" severity={pri.severity}>
                      {pri.severity}
                    </Chip>
                  </div>

                  <ul className="flex flex-col gap-1.5 text-xs text-text-muted pl-4 list-disc">
                    {pri.actions.map((act, aIdx) => (
                      <li key={aIdx}>{act}</li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-2 border-t border-border/12 flex items-center justify-between text-[11px] text-text-faint">
                    <span>Weekly Allocation:</span>
                    <span className="font-semibold text-text">{pri.weeklyHours} hrs / week</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Rhythm & Motivation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-surface-2 border border-border/12 flex flex-col gap-1">
              <span className="font-semibold text-text flex items-center gap-1.5">
                <Calendar size={14} className="text-positive" /> Weekly Rhythm
              </span>
              <p className="text-text-muted leading-relaxed">{plan.weeklyRhythm}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-2 border border-border/12 flex flex-col gap-1">
              <span className="font-semibold text-text flex items-center gap-1.5">
                <Zap size={14} className="text-warning" /> Mentor Encouragement
              </span>
              <p className="text-text-muted leading-relaxed">{plan.motivation}</p>
            </div>
          </div>

          {/* CTA Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-border/12 flex-wrap gap-3">
            <Button
              variant="secondary"
              size="sm"
              icon={<Sparkles size={14} />}
              onClick={handleGeneratePlan}
              loading={loading}
            >
              Regenerate Plan
            </Button>

            <Link to="/roadmap">
              <Button variant="primary" size="sm" icon={<ArrowRight size={14} />}>
                Apply to Learning Roadmap
              </Button>
            </Link>
          </div>
        </div>
      )}
    </Card>
  );
}
