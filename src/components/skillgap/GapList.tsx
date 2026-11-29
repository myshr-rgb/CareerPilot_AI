// ============================================================
// CareerPilot AI — GapList component
// ============================================================
import { useState, useMemo } from 'react';
import { Card } from '../ui/Card';
import { Chip } from '../ui/Chip';
import { ProgressBar } from '../ui/ProgressBar';
import type { SkillGap, Severity } from '../../types';
import { AlertCircle, ArrowDownUp } from 'lucide-react';

interface GapListProps {
  gaps: SkillGap[];
  hasAssessment: boolean;
}

export function GapList({ gaps, hasAssessment }: GapListProps) {
  const [filterSeverity, setFilterSeverity] = useState<Severity | 'all'>('all');
  const [sortBy, setSortBy] = useState<'gap' | 'weight' | 'name'>('gap');

  // Severity counts
  const counts = useMemo(() => {
    return {
      all: gaps.length,
      critical: gaps.filter(g => g.severity === 'critical').length,
      moderate: gaps.filter(g => g.severity === 'moderate').length,
      low: gaps.filter(g => g.severity === 'low').length,
      strength: gaps.filter(g => g.severity === 'strength').length,
    };
  }, [gaps]);

  // Filtered & Sorted
  const displayGaps = useMemo(() => {
    return gaps
      .filter(g => filterSeverity === 'all' || g.severity === filterSeverity)
      .sort((a, b) => {
        if (sortBy === 'gap') return b.gap - a.gap;
        if (sortBy === 'weight') return b.weight - a.weight;
        return a.skillId.localeCompare(b.skillId);
      });
  }, [gaps, filterSeverity, sortBy]);

  return (
    <Card className="flex flex-col gap-5">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border/12">
        <div>
          <h2 className="font-serif text-lg font-semibold text-text">Competency Breakdown</h2>
          <p className="text-xs text-text-muted">Ranked by diagnostic deficit below benchmark target</p>
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2">
          <ArrowDownUp size={14} className="text-text-faint" aria-hidden="true" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as 'gap' | 'weight' | 'name')}
            className="h-8 px-2.5 rounded-lg bg-surface-2 border border-border/12 text-xs text-text focus:outline-none focus:border-positive"
            aria-label="Sort competency gaps"
          >
            <option value="gap">Sort by: Gap Points</option>
            <option value="weight">Sort by: Skill Weight</option>
            <option value="name">Sort by: Name</option>
          </select>
        </div>
      </div>

      {/* Severity Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1" role="tablist">
        {(['all', 'critical', 'moderate', 'low', 'strength'] as const).map(sev => {
          const isSelected = filterSeverity === sev;
          const count = counts[sev];

          return (
            <button
              key={sev}
              role="tab"
              aria-selected={isSelected}
              onClick={() => setFilterSeverity(sev)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                isSelected
                  ? 'bg-accent text-accent-fg border-accent ring-1 ring-positive'
                  : 'bg-surface-2 text-text-muted border-border/12 hover:bg-surface-3 hover:text-text'
              }`}
            >
              <span className="capitalize">{sev}</span>
              <span className="text-[10px] opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Self-rated notification banner */}
      {!hasAssessment && (
        <div className="p-3 rounded-lg bg-surface-2 border border-border/12 flex items-center gap-2.5 text-xs text-text-muted">
          <AlertCircle size={16} className="text-warning shrink-0" aria-hidden="true" />
          <span>Currently displaying self-rated levels. Complete a skill assessment to unlock calibrated scoring.</span>
        </div>
      )}

      {/* Gaps List */}
      <div className="flex flex-col gap-3">
        {displayGaps.map(g => {
          const isStrength = g.severity === 'strength';
          const pointsDiff = Math.abs(g.gap);

          return (
            <div
              key={g.skillId}
              className="flex flex-col gap-2 p-3.5 rounded-xl bg-surface-2 border border-border/12"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold text-sm capitalize text-text">
                    {g.skillId.replace(/-/g, ' ')}
                  </span>
                  <Chip variant="severity" severity={g.severity}>
                    {g.severity}
                  </Chip>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tabular-nums text-text">
                    {g.current}% / <span className="text-text-faint">{g.target}%</span>
                  </span>
                  <span className={`text-xs font-bold tabular-nums ${
                    isStrength ? 'text-positive-text' : g.severity === 'critical' ? 'text-critical' : 'text-warning'
                  }`}>
                    {isStrength ? `+${pointsDiff} pts` : `-${pointsDiff} pts`}
                  </span>
                </div>
              </div>

              <ProgressBar
                value={g.current}
                variant={isStrength ? 'positive' : 'accent'}
                size="sm"
              />
            </div>
          );
        })}
      </div>
    </Card>
  );
}
