// ============================================================
// CareerPilot AI — GreetingBanner component
// ============================================================
import { Flame, ArrowRight, Bot } from 'lucide-react';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

interface GreetingBannerProps {
  name: string;
  careerTitle: string;
  streak: number;
}

export function GreetingBanner({ name, careerTitle, streak }: GreetingBannerProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-accent/90 to-surface-2 border border-border/12 p-6 md:p-8 shadow-soft">
      {/* Subtle ambient light glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-positive/10 blur-3xl rounded-full pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-positive-soft text-positive-text">
              <span className="h-2 w-2 rounded-full bg-positive animate-pulse" />
              Active Sprint
            </span>
            {streak > 0 && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-warning/15 text-warning">
                <Flame size={14} className="text-warning" aria-hidden="true" />
                {streak}-Day Streak
              </span>
            )}
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-text">
            {getGreeting()}, {name}!
          </h1>
          <p className="text-sm text-text-muted max-w-xl leading-relaxed">
            Targeting <span className="text-text font-semibold">{careerTitle}</span>. Your personalized learning sprints and diagnostics are actively tracking your progress.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 flex-wrap">
          <Link to="/roadmap">
            <Button variant="primary" icon={<ArrowRight size={16} />}>
              Start Daily Sprint
            </Button>
          </Link>
          <Link to="/mentor">
            <Button variant="secondary" icon={<Bot size={16} />}>
              Ask Mentor
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
