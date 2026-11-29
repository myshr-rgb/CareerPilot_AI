// ============================================================
// CareerPilot AI — Notification Panel Component
// ============================================================
import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell, CheckCheck, Award, Route, FolderKanban, ClipboardCheck,
  Zap, X, ChevronRight, Sparkles
} from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import { BADGES } from '../../data/badges';
import { computeStreak } from '../../utils/activityUtils';
import { readKey, writeKey, isArray } from '../../utils/storage';

const READ_NOTIFS_KEY = 'careerpilot:v1:read_notifications';

export interface AppNotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'badge' | 'roadmap' | 'project' | 'assessment' | 'streak' | 'system';
  url: string;
  icon: any;
  unread: boolean;
}

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
  onUnreadCountChange?: (count: number) => void;
}

export function NotificationPanel({ open, onClose, onUnreadCountChange }: NotificationPanelProps) {
  const { state, goalCareer } = useApp();
  const navigate = useNavigate();

  // Track read notification IDs in localStorage
  const [readIds, setReadIds] = useState<string[]>(() => {
    return readKey(READ_NOTIFS_KEY, isArray) ?? [];
  });

  // Save read notification IDs
  useEffect(() => {
    writeKey(READ_NOTIFS_KEY, readIds);
  }, [readIds]);

  // Compute notifications list dynamically from state
  const notifications = useMemo<AppNotificationItem[]>(() => {
    const items: AppNotificationItem[] = [];

    // 1. Unlocked Badges
    Object.entries(state.settings.unlockedBadges || {}).forEach(([badgeId, isoDate]) => {
      const badgeDef = BADGES.find(b => b.id === badgeId);
      const title = badgeDef ? badgeDef.title : badgeId;
      const dateStr = new Date(isoDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      items.push({
        id: `badge-${badgeId}`,
        title: `Badge Unlocked: ${title}`,
        message: badgeDef?.description || 'You earned a new achievement badge!',
        time: dateStr,
        type: 'badge',
        url: '/progress',
        icon: Award,
        unread: !readIds.includes(`badge-${badgeId}`),
      });
    });

    // 2. Goal Career & Roadmap status
    if (state.roadmap && goalCareer) {
      const totalTasks = state.roadmap.phases.flatMap(p => p.tasks).length;
      const doneTasks = state.roadmap.phases.flatMap(p => p.tasks).filter(t => t.done).length;
      const percent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

      items.push({
        id: 'notif-roadmap-progress',
        title: `Goal: ${goalCareer.title}`,
        message: `Roadmap is ${percent}% complete (${doneTasks}/${totalTasks} tasks done).`,
        time: 'Active',
        type: 'roadmap',
        url: '/roadmap',
        icon: Route,
        unread: !readIds.includes('notif-roadmap-progress'),
      });
    }

    // 3. Project Progress
    const inProgressProj = state.projects.find(p => p.status === 'in-progress');
    if (inProgressProj) {
      items.push({
        id: `notif-project-${inProgressProj.projectId}`,
        title: 'Project In Progress',
        message: `Keep making progress on your active project!`,
        time: 'In Progress',
        type: 'project',
        url: '/projects',
        icon: FolderKanban,
        unread: !readIds.includes(`notif-project-${inProgressProj.projectId}`),
      });
    }

    // 4. Streak & Daily Study Activity
    const streak = computeStreak(state.activity);
    if (streak > 0) {
      items.push({
        id: 'notif-streak',
        title: `${streak}-Day Learning Streak! 🔥`,
        message: 'Keep logging daily activity to maintain your momentum.',
        time: 'Today',
        type: 'streak',
        url: '/progress',
        icon: Zap,
        unread: !readIds.includes('notif-streak'),
      });
    }

    // 5. Skill Assessment Check
    if (state.attempts.length === 0) {
      items.push({
        id: 'notif-assess-needed',
        title: 'Take Skill Assessment',
        message: 'Complete a quick diagnostic test to get precise gap recommendations.',
        time: 'Recommended',
        type: 'assessment',
        url: '/assessment',
        icon: ClipboardCheck,
        unread: !readIds.includes('notif-assess-needed'),
      });
    } else {
      items.push({
        id: 'notif-assess-latest',
        title: 'Assessment Results Recorded',
        message: `${state.attempts.length} diagnostic test(s) taken. Your skill gaps are up to date.`,
        time: 'Updated',
        type: 'assessment',
        url: '/skill-gap',
        icon: ClipboardCheck,
        unread: !readIds.includes('notif-assess-latest'),
      });
    }

    // 6. Welcome System Notification
    items.push({
      id: 'notif-system-welcome',
      title: 'Welcome to CareerPilot AI',
      message: 'Your personal AI-driven student career co-pilot is ready to guide you.',
      time: 'System',
      type: 'system',
      url: '/dashboard',
      icon: Sparkles,
      unread: !readIds.includes('notif-system-welcome'),
    });

    return items;
  }, [state, goalCareer, readIds]);

  const unreadCount = useMemo(() => {
    return notifications.filter(n => n.unread).length;
  }, [notifications]);

  // Update parent with unread count
  useEffect(() => {
    if (onUnreadCountChange) {
      onUnreadCountChange(unreadCount);
    }
  }, [unreadCount, onUnreadCountChange]);

  const markAllAsRead = () => {
    const allIds = notifications.map(n => n.id);
    setReadIds(allIds);
  };

  const handleNotificationClick = (notif: AppNotificationItem) => {
    if (notif.unread) {
      setReadIds(prev => [...prev, notif.id]);
    }
    onClose();
    navigate(notif.url);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-40 bg-bg/40 backdrop-blur-xs"
            onClick={onClose}
          />

          {/* Popover Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute right-4 md:right-8 top-16 z-50 w-80 sm:w-96 rounded-2xl bg-surface border border-border/16 shadow-pop overflow-hidden flex flex-col max-h-[80vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-border/12 bg-surface-2">
              <div className="flex items-center gap-2">
                <Bell size={18} className="text-positive-text" />
                <h3 className="font-serif text-sm font-semibold text-text">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-positive text-bg">
                    {unreadCount} new
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-text-muted hover:text-positive-text hover:bg-surface-3 transition-colors"
                    title="Mark all as read"
                  >
                    <CheckCheck size={14} />
                    <span>Read all</span>
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg text-text-muted hover:text-text hover:bg-surface-3 transition-colors"
                  aria-label="Close notifications"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Notifications List */}
            <div className="flex-1 overflow-y-auto divide-y divide-border/8 p-1">
              {notifications.length === 0 ? (
                <div className="py-10 text-center text-text-muted space-y-2">
                  <Bell size={28} className="mx-auto text-text-faint opacity-50" />
                  <p className="text-xs font-medium">No notifications yet</p>
                </div>
              ) : (
                notifications.map(n => {
                  const Icon = n.icon;
                  return (
                    <button
                      key={n.id}
                      onClick={() => handleNotificationClick(n)}
                      className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors relative group ${
                        n.unread ? 'bg-surface-2 hover:bg-surface-3' : 'hover:bg-surface-3 opacity-80 hover:opacity-100'
                      }`}
                    >
                      {/* Unread dot */}
                      {n.unread && (
                        <span className="absolute left-1.5 top-4 h-2 w-2 rounded-full bg-positive ring-2 ring-surface" />
                      )}

                      {/* Icon */}
                      <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                        n.type === 'badge' ? 'bg-warning/20 text-warning' :
                        n.type === 'streak' ? 'bg-critical/20 text-critical' :
                        n.type === 'roadmap' ? 'bg-positive-soft text-positive-text' :
                        'bg-accent/30 text-accent-fg'
                      }`}>
                        <Icon size={16} />
                      </div>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className={`text-xs font-semibold truncate ${n.unread ? 'text-text' : 'text-text-muted'}`}>
                            {n.title}
                          </p>
                          <span className="text-[10px] text-text-faint shrink-0">{n.time}</span>
                        </div>
                        <p className="text-[11px] text-text-faint line-clamp-2 mt-0.5">{n.message}</p>
                      </div>

                      {/* Action Arrow */}
                      <ChevronRight size={14} className="text-text-faint shrink-0 self-center opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-surface-2 border-t border-border/12 flex items-center justify-between text-[10px] text-text-faint">
              <span>CareerPilot AI Alerts</span>
              <button
                onClick={() => {
                  onClose();
                  navigate('/progress');
                }}
                className="hover:text-positive-text transition-colors font-medium"
              >
                View Progress & Badges →
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
