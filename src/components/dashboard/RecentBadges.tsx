// ============================================================
// CareerPilot AI — RecentBadges component
// ============================================================
import { Card } from '../ui/Card';
import { BADGES } from '../../data/badges';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface RecentBadgesProps {
  unlockedBadges: Record<string, string>;
}

export function RecentBadges({ unlockedBadges }: RecentBadgesProps) {
  const unlockedIds = Object.keys(unlockedBadges);
  const unlockedList = BADGES.filter(b => unlockedIds.includes(b.id)).slice(0, 3);

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between pb-2 border-b border-border/12">
        <div>
          <h2 className="font-serif text-lg font-semibold text-text">Unlocked Achievements</h2>
          <p className="text-xs text-text-muted">Badges earned through consistency and completed sprints</p>
        </div>
        <Link to="/progress" className="text-xs font-semibold text-positive-text hover:underline">
          View All ({unlockedIds.length})
        </Link>
      </div>

      {unlockedList.length === 0 ? (
        <div className="p-4 text-center text-xs text-text-muted">
          No badges unlocked yet. Complete tasks and assessments to unlock achievements!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {unlockedList.map(badge => (
            <div
              key={badge.id}
              className="p-3 rounded-lg bg-surface-2 border border-positive/30 flex items-center gap-3"
            >
              <div className="h-9 w-9 rounded-lg bg-positive-soft text-positive-text flex items-center justify-center shrink-0">
                <CheckCircle size={18} aria-hidden="true" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-text truncate">{badge.title}</span>
                <span className="text-[10px] text-text-muted truncate">{badge.description}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
