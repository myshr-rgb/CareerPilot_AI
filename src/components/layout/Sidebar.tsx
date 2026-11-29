import { useSyncExternalStore } from 'react';
import { aiService } from '../../services/ai/aiService';
// ============================================================
// CareerPilot AI — Sidebar component
// ============================================================
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard,
  Compass,
  ClipboardCheck,
  Radar,
  Route,
  FolderKanban,
  LineChart,
  Briefcase,
  Bot,
  User,
  Sparkles,
  Zap,
} from 'lucide-react';

interface SidebarProps {
  onNavClick?: () => void;
  className?: string;
}

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/careers', label: 'Career Explorer', icon: Compass },
  { to: '/assessment', label: 'Skill Assessment', icon: ClipboardCheck },
  { to: '/skill-gap', label: 'Skill Gap Analysis', icon: Radar },
  { to: '/roadmap', label: 'AI Learning Roadmap', icon: Route },
  { to: '/projects', label: 'Project Hub', icon: FolderKanban },
  { to: '/progress', label: 'My Progress', icon: LineChart },
  { to: '/preparation', label: 'Career Preparation', icon: Briefcase },
  { to: '/mentor', label: 'AI Career Mentor', icon: Bot },
  { to: '/profile', label: 'My Profile', icon: User },
];

export function Sidebar({ onNavClick, className }: SidebarProps) {
  // Check AI provider status from env
  const isLive = useSyncExternalStore(aiService.subscribe, () => aiService.status().lastSource === 'llm');

  return (
    <aside
      className={clsx(
        'flex flex-col h-full w-72 bg-bg/85 backdrop-blur-xl border-r border-border/12 select-none',
        className
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-6 h-16 border-b border-border/12 shrink-0">
        <div className="h-9 w-9 rounded-lg bg-accent text-accent-fg flex items-center justify-center shadow-soft">
          <Sparkles size={20} className="text-positive-text" aria-hidden="true" />
        </div>
        <div className="flex flex-col">
          <span className="font-serif font-bold text-lg leading-tight tracking-tight text-text">
            CareerPilot<span className="text-positive-text font-sans text-xs ml-1 font-semibold px-1.5 py-0.5 rounded-full bg-positive-soft">AI</span>
          </span>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-text-faint">
            Student Career Co-pilot
          </span>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5" aria-label="Main Navigation">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavClick}
            className={({ isActive }) =>
              clsx(
                'group relative flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150',
                isActive
                  ? 'bg-accent text-accent-fg font-semibold shadow-soft'
                  : 'text-text-muted hover:text-text hover:bg-surface-3'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r bg-positive"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  size={19}
                  strokeWidth={1.75}
                  className={clsx(
                    'shrink-0 transition-colors',
                    isActive ? 'text-positive-text' : 'text-text-faint group-hover:text-text'
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* AI Status Engine Footer */}
      <div className="p-4 border-t border-border/12 shrink-0">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-surface-2 border border-border/12 text-xs">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span
              className={clsx(
                'absolute inline-flex h-full w-full rounded-full opacity-75',
                isLive ? 'bg-positive animate-ping' : 'bg-warning/70'
              )}
            />
            <span
              className={clsx(
                'relative inline-flex rounded-full h-2.5 w-2.5',
                isLive ? 'bg-positive' : 'bg-warning'
              )}
            />
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-text truncate">
              {isLive ? 'Live Model Active' : 'Smart Fallback Mode'}
            </span>
            <span className="text-[10px] text-text-faint truncate flex items-center gap-1">
              <Zap size={10} aria-hidden="true" />
              {isLive ? 'Connected to LLM' : 'Local guidance'}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
