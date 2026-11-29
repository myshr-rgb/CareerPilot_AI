// ============================================================
// CareerPilot AI — ActiveGoalCard component
// ============================================================
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { formatSalary } from '../../utils/format';
import type { Career } from '../../types';
import { Target, Compass, Route } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ActiveGoalCardProps {
  career: Career | null;
  dailyHours: number;
  weeks: number;
}

export function ActiveGoalCard({ career, dailyHours, weeks }: ActiveGoalCardProps) {
  if (!career) {
    return (
      <Card className="flex flex-col items-center justify-center text-center p-8 gap-4">
        <Target size={32} className="text-warning" aria-hidden="true" />
        <div>
          <h2 className="font-serif text-lg font-semibold text-text">No Target Career Selected</h2>
          <p className="text-xs text-text-muted">Choose your target career track to generate your custom roadmap.</p>
        </div>
        <Link to="/careers">
          <Button variant="primary" icon={<Compass size={16} />}>
            Explore Careers
          </Button>
        </Link>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col justify-between gap-5 bg-gradient-to-br from-surface to-surface-2 border border-border/12">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between pb-2 border-b border-border/12">
          <div className="flex items-center gap-2">
            <Target size={18} className="text-positive-text" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider text-text-faint">
              Active Career Target
            </span>
          </div>
          <Link to="/careers" className="text-xs font-semibold text-text-muted hover:text-text">
            Change Target
          </Link>
        </div>

        <div>
          <h2 className="font-serif text-xl font-bold text-text">{career.title}</h2>
          <p className="text-xs text-text-muted mt-1 leading-relaxed">{career.tagline}</p>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 text-xs text-text-muted">
          <div className="p-2.5 rounded-lg bg-surface-3 border border-border/12 flex flex-col gap-0.5">
            <span className="text-[10px] text-text-faint uppercase">Indicative Salary</span>
            <span className="font-semibold text-text">{formatSalary(career.salaryLpa)}</span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface-3 border border-border/12 flex flex-col gap-0.5">
            <span className="text-[10px] text-text-faint uppercase">Study Runway</span>
            <span className="font-semibold text-text">{weeks} weeks ({dailyHours}h/day)</span>
          </div>
        </div>
      </div>

      <div className="pt-2 flex items-center gap-3">
        <Link to="/roadmap" className="w-full">
          <Button variant="primary" className="w-full" icon={<Route size={16} />}>
            View Learning Roadmap
          </Button>
        </Link>
      </div>
    </Card>
  );
}
