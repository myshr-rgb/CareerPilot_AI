// ============================================================
// CareerPilot AI — Header component
// ============================================================
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Bell, Search, User } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import { SearchModal } from './SearchModal';
import { NotificationPanel } from './NotificationPanel';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { state } = useApp();
  const profile = state.profile;

  const [searchOpen, setSearchOpen] = useState(false);
  const [initialSearchQuery, setInitialSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const displayName = profile.name || 'Alex Johnson';
  const displaySubtitle = `${profile.branch || 'B.Tech CSE'}, Year ${profile.year || 2}`;

  const openSearchWithQuery = (q: string = '') => {
    setInitialSearchQuery(q);
    setSearchOpen(true);
  };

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

        {/* Mobile Search Button */}
        <button
          onClick={() => openSearchWithQuery('')}
          className="sm:hidden p-2 rounded-lg text-text-muted hover:text-text hover:bg-surface-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive"
          aria-label="Search"
          title="Search"
        >
          <Search size={20} aria-hidden="true" />
        </button>

        {/* Desktop Search Bar Trigger */}
        <div
          onClick={() => openSearchWithQuery('')}
          className="relative w-full max-w-xs hidden sm:flex items-center cursor-pointer group"
        >
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-faint group-hover:text-positive-text transition-colors pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            readOnly
            placeholder="Search careers, skills, roadmaps..."
            onClick={() => openSearchWithQuery('')}
            className="w-full h-9 pl-9 pr-14 rounded-lg bg-surface-inset border border-border/12 text-xs text-text placeholder:text-text-faint focus:outline-none group-hover:border-positive/50 transition-colors cursor-pointer select-none"
          />
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-3 text-text-faint border border-border/10">
            Ctrl+K
          </kbd>
        </div>
      </div>

      {/* Right Actions: Notifications, User Chip */}
      <div className="flex items-center gap-2 md:gap-3 shrink-0">
        {/* Notifications */}
        <button
          onClick={() => setNotifOpen(prev => !prev)}
          className={`relative p-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-positive ${
            notifOpen ? 'bg-surface-3 text-positive-text' : 'text-text-muted hover:text-text hover:bg-surface-3'
          }`}
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={18} aria-hidden="true" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-positive ring-2 ring-bg animate-pulse" />
          )}
        </button>

        {/* Notification Panel */}
        <NotificationPanel
          open={notifOpen}
          onClose={() => setNotifOpen(false)}
          onUnreadCountChange={setUnreadCount}
        />

        {/* Search Modal */}
        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          initialQuery={initialSearchQuery}
        />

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

