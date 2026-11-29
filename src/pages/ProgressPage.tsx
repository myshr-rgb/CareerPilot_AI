// ============================================================
// CareerPilot AI — ProgressPage (Phase 1 Shell)
// ============================================================
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { Chip } from '../components/ui/Chip';
import { BADGES } from '../data/badges';
import { useApp } from '../hooks/useApp';
import { computeWeeklyHours, computeStreak } from '../utils/activityUtils';
import { Award, Flame, Clock, CheckCircle } from 'lucide-react';

export function ProgressPage() {
  const { state } = useApp();
  const unlocked = state.settings.unlockedBadges;
  const streak = computeStreak(state.activity);
  const weeklyHours = computeWeeklyHours(state.activity);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="My Progress"
        description="Comprehensive telemetry on your cumulative study hours, daily activity streaks, and unlocked achievement badges."
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard
          eyebrow="Active Streak"
          value={`${streak} Days`}
          sub="Consistency on track"
          icon={<Flame size={20} className="text-warning" />}
        />
        <StatCard
          eyebrow="Weekly Study Time"
          value={`${weeklyHours} hrs`}
          sub="Logged this week"
          icon={<Clock size={20} className="text-positive" />}
        />
        <StatCard
          eyebrow="Badges Earned"
          value={`${Object.keys(unlocked).length} / ${BADGES.length}`}
          sub="Milestone unlocks"
          icon={<Award size={20} className="text-positive-text" />}
        />
      </div>

      {/* Badges Gallery */}
      <Card className="flex flex-col gap-5">
        <div className="flex items-center justify-between pb-3 border-b border-border/12">
          <h2 className="font-serif font-semibold text-lg text-text">Achievement Badges</h2>
          <span className="text-xs text-text-muted">{Object.keys(unlocked).length} unlocked</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {BADGES.map(badge => {
            const isUnlocked = Boolean(unlocked[badge.id]);

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border flex flex-col gap-3 transition-colors ${
                  isUnlocked
                    ? 'bg-surface-2 border-positive/30'
                    : 'bg-surface-inset/40 border-border/8 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                    isUnlocked ? 'bg-positive-soft text-positive-text' : 'bg-surface-3 text-text-faint'
                  }`}>
                    {isUnlocked ? <CheckCircle size={20} /> : <Award size={20} />}
                  </div>
                  <Chip variant={isUnlocked ? 'positive' : 'neutral'}>
                    {isUnlocked ? 'Unlocked' : 'Locked'}
                  </Chip>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-serif font-semibold text-sm text-text">{badge.title}</h3>
                  <p className="text-xs text-text-muted leading-relaxed">{badge.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
