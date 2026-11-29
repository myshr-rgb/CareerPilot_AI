// ============================================================
// CareerPilot AI — SkillGapPage (Phase 2 Wired)
// ============================================================
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { GapRadar, GapList, ImprovementPlanCard } from '../components/skillgap';
import { CAREERS } from '../data/careers';
import { useApp } from '../hooks/useApp';
import { computeGaps } from '../utils/skillEngine';
import type { CareerId } from '../types';

export function SkillGapPage() {
  const { state, goalCareer, skillLevels } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  // Validate query param career id against known careers; fallback to goal career
  const queryCareerParam = searchParams.get('career');
  const selectedCareer = CAREERS.find(career => career.id === queryCareerParam) ?? goalCareer ?? CAREERS[0];

  // Compute gaps for selected career
  const gaps = useMemo(() => {
    return computeGaps(selectedCareer, skillLevels);
  }, [selectedCareer, skillLevels]);

  const hasAssessment = state.attempts.length > 0;

  const handleSelectCareer = (careerId: CareerId) => {
    setSearchParams({ career: careerId });
  };

  return (
    <div className="flex flex-col gap-8 pb-12">
      <PageHeader
        title="Skill Gap Analysis"
        description={`Diagnostic breakdown comparing your current evaluated capabilities against employer expectations for ${selectedCareer.title}.`}
        actions={
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-faint font-semibold uppercase">Examining Role:</span>
            <select
              value={selectedCareer.id}
              onChange={e => handleSelectCareer(e.target.value as CareerId)}
              className="h-9 px-3 rounded-lg bg-surface-2 border border-border/12 text-xs font-semibold text-text focus:outline-none focus:border-positive"
              aria-label="Select career to analyze"
            >
              {CAREERS.map(c => (
                <option key={c.id} value={c.id}>
                  {c.title} {c.id === goalCareer?.id ? '(Active Target)' : ''}
                </option>
              ))}
            </select>
          </div>
        }
      />

      {/* Radar Chart & Severity List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <GapRadar gaps={gaps} careerTitle={selectedCareer.title} />
        </div>
        <div className="lg:col-span-7">
          <GapList gaps={gaps} hasAssessment={hasAssessment} />
        </div>
      </div>

      {/* AI Improvement Plan Section */}
      <ImprovementPlanCard
        key={selectedCareer.id}
        careerTitle={selectedCareer.title}
        gaps={gaps}
        hoursPerDay={state.profile.hoursPerDay || 2}
        weeks={state.profile.weeks || 12}
      />
    </div>
  );
}
