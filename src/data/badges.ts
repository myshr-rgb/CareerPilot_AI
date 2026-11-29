// ============================================================
// CareerPilot AI — Badge Definitions
// ============================================================
import type { BadgeDefinition } from '../types';

export const BADGES: BadgeDefinition[] = [
  { id: 'first-assessment', title: 'Quiz Taker', description: 'Completed your first skill assessment', icon: 'ClipboardCheck', unlockCriteria: 'Complete any assessment' },
  { id: 'perfect-score', title: 'Ace Student', description: 'Scored 100% on an assessment', icon: 'Trophy', unlockCriteria: 'Score 10/10 on an assessment' },
  { id: 'streak-3', title: '3-Day Streak', description: 'Logged activity for 3 consecutive days', icon: 'Flame', unlockCriteria: '3-day activity streak' },
  { id: 'streak-7', title: 'Week Warrior', description: 'Logged activity for 7 consecutive days', icon: 'Award', unlockCriteria: '7-day activity streak' },
  { id: 'first-task', title: 'First Step', description: 'Completed your first roadmap task', icon: 'CheckSquare', unlockCriteria: 'Complete 1 roadmap task' },
  { id: 'phase-mastered', title: 'Phase Master', description: 'Completed all tasks in a roadmap phase', icon: 'Star', unlockCriteria: 'Complete all tasks in a phase' },
  { id: 'roadmap-50', title: 'Halfway There', description: 'Reached 50% roadmap completion', icon: 'TrendingUp', unlockCriteria: '50% roadmap progress' },
  { id: 'roadmap-100', title: 'Roadmap Complete', description: 'Finished all roadmap tasks!', icon: 'PartyPopper', unlockCriteria: '100% roadmap completion' },
  { id: 'first-project', title: 'Builder', description: 'Started your first project', icon: 'FolderOpen', unlockCriteria: 'Start any project' },
  { id: 'project-complete', title: 'Shipped It!', description: 'Completed your first project', icon: 'Rocket', unlockCriteria: 'Complete a project' },
  { id: 'ai-plan', title: 'Strategist', description: 'Generated your first AI improvement plan', icon: 'Lightbulb', unlockCriteria: 'Generate an AI plan in Skill Gap' },
  { id: 'mentor-5', title: 'Curious Mind', description: 'Had 5 conversations with the AI Mentor', icon: 'MessageSquare', unlockCriteria: 'Send 5 messages to the mentor' },
];

export const BADGE_MAP = Object.fromEntries(BADGES.map(b => [b.id, b]));
