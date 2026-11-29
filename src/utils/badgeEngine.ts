// ============================================================
// CareerPilot AI — Badge Engine (pure)
// ============================================================
import type { AppState } from '../types';
import { QUESTION_MAP } from '../data/questions';
import { deriveRoadmapProgress } from './roadmapEngine';
import { computeStreak } from './activityUtils';

/** Returns set of badge ids that should be unlocked given current state */
export function evaluateBadges(state: AppState): Set<string> {
  const earned = new Set<string>(Object.keys(state.settings.unlockedBadges));

  // first-assessment
  if (state.attempts.some(a => a.completed)) {
    earned.add('first-assessment');
  }

  // perfect-score
  if (state.attempts.some(a => {
    if (!a.completed || a.questionIds.length === 0) return false;
    return a.questionIds.every(qId => {
      const q = QUESTION_MAP[qId];
      return q && a.answers[qId] === q.correctIndex;
    });
  })) {
    earned.add('perfect-score');
  }

  // streak badges
  const streak = computeStreak(state.activity);
  if (streak >= 3) earned.add('streak-3');
  if (streak >= 7) earned.add('streak-7');

  // roadmap task badges
  if (state.roadmap) {
    const progress = deriveRoadmapProgress(state.roadmap);
    const totalDone = progress.doneTasks;

    if (totalDone >= 1) earned.add('first-task');
    if (progress.pct >= 50) earned.add('roadmap-50');
    if (progress.pct >= 100) earned.add('roadmap-100');

    // phase mastered
    if (progress.phaseStatuses.some(s => s === 'mastered')) {
      earned.add('phase-mastered');
    }
  }

  // project badges
  const projectProgress = state.projects;
  if (projectProgress.some(p => p.status === 'in-progress' || p.status === 'completed')) {
    earned.add('first-project');
  }
  if (projectProgress.some(p => p.status === 'completed')) {
    earned.add('project-complete');
  }

  // mentor badge: 5+ user messages
  const userMessages = state.chat.filter(m => m.role === 'user').length;
  if (userMessages >= 5) earned.add('mentor-5');

  return earned;
}

/** Returns newly unlocked badges (not in previous set) */
export function findNewBadges(previous: Set<string>, current: Set<string>): string[] {
  return [...current].filter(id => !previous.has(id));
}
