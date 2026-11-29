// ============================================================
// CareerPilot AI — Header component
// ============================================================
import { Link } from 'react-router-dom';
import { Menu, Sun, Moon, Bell, Search, User } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useApp } from '../../hooks/useApp';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { state } = useApp();
  const profile = state.profile;

  const displayName = profile.name || 'Alex Johnson';
  const displaySubtitle = `${profile.branch || 'B.Tech CSE'}, Year ${profile.year || 2}`;

  return (
    <header className="sticky top-0 z-30 h-16 w-full bg-bg/85 backdrop-blur-xl border-b border-border/12 px-4 md:px-8 flex items-center justify-between gap-4">
      {/* Mobile Menu & Search */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-text-muted hover:text-text hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive"
          aria-label="Open navigation menu"
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        {/* Search Bar */}
        <div className="relative w-full max-w-xs hidden sm:block">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-faint pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Search careers, skills, roadmaps..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-surface-inset border border-border/12 text-xs text-text placeholder:text-text-faint focus:outline-none focus:border-positive focus:ring-1 focus:ring-positive transition-colors"
          />
        </div>
      </div>

      {/* Right Actions: Notifications, Theme Toggle, User Chip */}
      <div className="flex items-center gap-2 md:gap-3 shrink-0">
        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg text-text-muted hover:text-text hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={18} aria-hidden="true" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-positive ring-2 ring-bg" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-text-muted hover:text-text hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <Sun size={18} className="text-warning" aria-hidden="true" />
          ) : (
            <Moon size={18} className="text-text-muted" aria-hidden="true" />
          )}
        </button>

        <div className="h-6 w-px bg-border/12 mx-1 hidden sm:block" />

        {/* User Chip */}
        <Link
          to="/profile"
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-surface-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive"
          aria-label="Go to My Profile"
        >
          <div className="h-8 w-8 rounded-full bg-accent/40 border border-border/12 flex items-center justify-center text-accent-fg font-semibold text-xs">
            {displayName.charAt(0) || <User size={14} aria-hidden="true" />}
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-semibold text-text leading-tight truncate max-w-[130px]">
              {displayName}
            </span>
            <span className="text-[10px] text-text-muted truncate max-w-[130px]">
              {displaySubtitle}
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
}
