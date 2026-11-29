// ============================================================
// CareerPilot AI — DashboardPage (Phase 1 Shell)
// ============================================================
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { Button } from '../components/ui/Button';
import { useApp } from '../hooks/useApp';
import { Sparkles, ArrowRight, Target, Clock, CheckCircle2, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export function DashboardPage() {
  const { state, goalCareer } = useApp();
  const profile = state.profile;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`Welcome back, ${profile.name || 'Alex'}!`}
        description="Here is your daily career readiness overview. Track your learning sprint and progress toward your goal."
        badge={
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-positive-soft text-positive-text">
            <span className="h-2 w-2 rounded-full bg-positive animate-pulse" />
            Active Sprint
          </span>
        }
        actions={
          <Link to="/roadmap">
            <Button variant="primary" icon={<ArrowRight size={16} />}>
              Continue Roadmap
            </Button>
          </Link>
        }
      />

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          eyebrow="Target Role"
          value={goalCareer?.title || 'AI/ML Engineer'}
          sub={`${profile.hoursPerDay || 2} hrs/day commitment`}
          icon={<Target size={20} className="text-positive" />}
        />
        <StatCard
          eyebrow="Roadmap Progress"
          value="25%"
          sub="Phase 1 completed"
          icon={<CheckCircle2 size={20} className="text-positive" />}
        />
        <StatCard
          eyebrow="Weekly Activity"
          value="7.5 hrs"
          sub="Target: 14 hrs / week"
          icon={<Clock size={20} className="text-warning" />}
        />
        <StatCard
          eyebrow="Badges Unlocked"
          value={Object.keys(state.settings.unlockedBadges).length || 3}
          sub="Top 5% consistency"
          icon={<Award size={20} className="text-positive-text" />}
        />
      </div>

      {/* Phase 1 Overview Banner */}
      <Card className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gradient-to-r from-surface to-surface-2 border border-border/12">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-accent text-accent-fg">
            <Sparkles size={24} className="text-positive-text" />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="font-serif text-lg font-semibold text-text">
              Current Focus: Machine Learning Fundamentals
            </h2>
            <p className="text-sm text-text-muted max-w-xl">
              You are currently on Track for {goalCareer?.title || 'AI/ML Engineer'}. All core engines (Match, Skill Gap, Roadmap) are initialised and hydrated.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/assessment">
            <Button variant="secondary">Take Assessment</Button>
          </Link>
          <Link to="/skill-gap">
            <Button variant="primary">View Skill Gap</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
