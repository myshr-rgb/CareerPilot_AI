// ============================================================
// CareerPilot AI — DashboardPage (Phase 2 Wired)
// ============================================================
import { useApp } from '../hooks/useApp';
import {
  GreetingBanner,
  WeeklyActivityChart,
  SkillProficiencyList,
  ActiveGoalCard,
  AiRecommendationCard,
  UpcomingMilestones,
  RecentBadges,
} from '../components/dashboard';
import { StatCard } from '../components/ui/StatCard';
import { computeReadiness, countMastered } from '../utils/skillEngine';
import { computeWeeklyHours, computeWeeklyChart, computeStreak } from '../utils/activityUtils';
import { PROJECTS } from '../data/projects';
import { Target, CheckCircle2, Clock, FolderKanban } from 'lucide-react';

export function DashboardPage() {
  const { state, goalCareer, skillLevels, gaps } = useApp();
  const profile = state.profile;

  // 1. Readiness %
  const readiness = goalCareer ? computeReadiness(goalCareer, skillLevels) : 0;

  // 2. Skills Mastered
  const { mastered, total } = goalCareer
    ? countMastered(goalCareer, skillLevels)
    : { mastered: 0, total: 0 };

  // 3. Weekly Hours & Activity
  const weeklyHours = computeWeeklyHours(state.activity);
  const targetWeeklyHours = (profile.hoursPerDay || 2) * 7;
  const weeklyChartData = computeWeeklyChart(state.activity);
  const streak = computeStreak(state.activity);

  // 4. Projects completed
  const careerProjects = goalCareer
    ? PROJECTS.filter(p => p.careerIds.includes(goalCareer.id))
    : PROJECTS;
  const completedProjectsCount = state.projects.filter(p => p.status === 'completed' && careerProjects.some(project => project.id === p.projectId)).length;

  // 5. Highest priority gap
  const sortedGaps = [...gaps].sort((a, b) => b.gap - a.gap);
  const topGap = sortedGaps[0];

  return (
    <div className="flex flex-col gap-6 md:gap-8 pb-12">
      {/* 1. Greeting Banner */}
      <GreetingBanner
        name={profile.name || 'Alex'}
        careerTitle={goalCareer?.title || 'AI/ML Engineer'}
        streak={streak}
      />

      {/* 2. Four Derived Core KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          eyebrow="Career Readiness"
          value={`${readiness}%`}
          sub={`Threshold fit for ${goalCareer?.title || 'Role'}`}
          icon={<Target size={20} className="text-positive" />}
        />
        <StatCard
          eyebrow="Skills Mastered"
          value={`${mastered} / ${total}`}
          sub="At or above target proficiency"
          icon={<CheckCircle2 size={20} className="text-positive-text" />}
        />
        <StatCard
          eyebrow="Weekly Focus"
          value={`${weeklyHours} hrs`}
          sub={`Target: ${targetWeeklyHours} hrs / week`}
          icon={<Clock size={20} className="text-warning" />}
        />
        <StatCard
          eyebrow="Portfolio Projects"
          value={`${completedProjectsCount} / ${careerProjects.length}`}
          sub="Verified capstone builds"
          icon={<FolderKanban size={20} className="text-accent-fg" />}
        />
      </div>

      {/* 3. Primary Section: Weekly Activity Chart & Skill Proficiency */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <WeeklyActivityChart
            data={weeklyChartData}
            totalHours={weeklyHours}
            targetHours={targetWeeklyHours}
          />
        </div>
        <div className="lg:col-span-5">
          <SkillProficiencyList
            requiredSkills={goalCareer?.requiredSkills || []}
            skillLevels={skillLevels}
          />
        </div>
      </div>

      {/* 4. Strategic Cards: Goal Card & AI Recommendation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ActiveGoalCard
          career={goalCareer}
          dailyHours={profile.hoursPerDay || 2}
          weeks={profile.weeks || 12}
        />
        <AiRecommendationCard
          topGap={topGap}
          roadmap={state.roadmap}
        />
      </div>

      {/* 5. Progress Milestones & Unlocked Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6">
          <UpcomingMilestones roadmap={state.roadmap} />
        </div>
        <div className="lg:col-span-6">
          <RecentBadges unlockedBadges={state.settings.unlockedBadges} />
        </div>
      </div>
    </div>
  );
}
