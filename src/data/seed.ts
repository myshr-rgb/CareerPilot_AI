// ============================================================
// CareerPilot AI — Alex Johnson Seed Builder
// All dates relative to `now` so seed never goes stale.
// ============================================================
import type {
  UserProfile, AssessmentAttempt, Roadmap, ProjectProgress,
  ChatMessage, ActivityEntry, Settings,
} from '../types';
import { SEED_VERSION, STORAGE_KEYS, MAX_ACTIVITY_DAYS } from './constants';
import { readKey, writeKey, isString } from '../utils/storage';
import { QUESTIONS } from './questions';
import { CAREERS } from './careers';
import { generateRoadmap } from '../utils/roadmapEngine';
import { computeSkillLevels } from '../utils/skillEngine';
import { computeGaps } from '../utils/skillEngine';
import { generateId, addDays, todayStr } from '../utils/format';

function dateRelative(now: Date, offsetDays: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function isoRelative(now: Date, offsetDays: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString();
}

export function buildSeed(now: Date): {
  profile: UserProfile;
  attempts: AssessmentAttempt[];
  roadmap: Roadmap;
  projects: ProjectProgress[];
  chat: ChatMessage[];
  activity: ActivityEntry[];
  settings: Settings;
} {
  // ---- Profile ----
  const profile: UserProfile = {
    name: 'Alex Johnson',
    college: 'VIT University',
    year: 2,
    branch: 'B.Tech CSE',
    interests: ['AI', 'Machine Learning', 'Data Science', 'Deep Learning', 'Python'],
    selfSkills: {
      python: 'intermediate',   // → 60
      'html-css': 'intermediate', // → 60 (but we'll adjust to 55 via assessment)
      sql: 'beginner',           // → 30
    },
    goalCareerId: 'ai-ml-engineer',
    hoursPerDay: 2,
    weeks: 12,
    startDate: dateRelative(now, -10),
    onboarded: true,
  };

  // ---- Assessment attempt (AI/ML, completed, ~5/10 correct) ----
  const aiMlQuestions = QUESTIONS.filter(q =>
    ['python', 'ml', 'deep-learning', 'math-stats'].includes(q.skillId)
  ).slice(0, 10);

  const attemptAnswers: Record<string, number | null> = {};
  aiMlQuestions.forEach((q, i) => {
    // correct for first 5, wrong for last 5
    if (i < 5) {
      attemptAnswers[q.id] = q.correctIndex;
    } else {
      attemptAnswers[q.id] = (q.correctIndex + 1) % 4;
    }
  });

  const attempt: AssessmentAttempt = {
    id: generateId('attempt'),
    careerId: 'ai-ml-engineer',
    takenAt: isoRelative(now, -8),
    questionIds: aiMlQuestions.map(q => q.id),
    answers: attemptAnswers,
    flagged: [],
    durationSec: 580,
    completed: true,
  };

  // ---- Roadmap ----
  const career = CAREERS.find(c => c.id === 'ai-ml-engineer')!;
  const skillLevels = computeSkillLevels(profile.selfSkills, [attempt]);
  const gaps = computeGaps(career, skillLevels);

  const roadmap = generateRoadmap({
    career,
    gaps,
    hoursPerDay: profile.hoursPerDay,
    weeks: profile.weeks,
    now,
  });

  // Mark phase 1 fully done + 2 tasks in phase 2 (~25% overall)
  if (roadmap.phases[0]) {
    roadmap.phases[0].tasks = roadmap.phases[0].tasks.map(t => ({
      ...t,
      done: true,
      doneAt: isoRelative(now, -6),
    }));
  }
  if (roadmap.phases[1]) {
    let count = 0;
    roadmap.phases[1].tasks = roadmap.phases[1].tasks.map(t => {
      if (count < 2) {
        count++;
        return { ...t, done: true, doneAt: isoRelative(now, -2) };
      }
      return t;
    });
  }

  // ---- Projects ----
  const projects: ProjectProgress[] = [
    {
      projectId: 'proj-05', // House Price Prediction
      status: 'completed',
      doneMilestones: [0, 1, 2, 3, 4],
      repoUrl: 'https://github.com/alex/house-prices',
      updatedAt: isoRelative(now, -5),
    },
    {
      projectId: 'proj-01', // Spam Classifier
      status: 'in-progress',
      doneMilestones: [0, 1],
      updatedAt: isoRelative(now, -2),
    },
    {
      projectId: 'proj-02', // CNN Image Classification
      status: 'not-started',
      doneMilestones: [],
      updatedAt: isoRelative(now, 0),
    },
  ];

  // ---- Activity log — last 10 days, relative to today ----
  const activityTypes: Array<ActivityEntry['type']> = ['task', 'assessment', 'project', 'mentor'];
  const activity: ActivityEntry[] = [];

  const pattern = [120, 90, 0, 60, 90, 180, 150]; // Mon-Sun minutes, week before
  const days = [-10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0];

  days.forEach((offset, idx) => {
    const mins = pattern[idx % 7];
    if (mins > 0) {
      activity.push({
        id: generateId('act'),
        date: dateRelative(now, offset),
        minutes: mins,
        type: activityTypes[idx % activityTypes.length],
      });
    }
  });

  // Cap activity entries
  const cappedActivity = activity.slice(-MAX_ACTIVITY_DAYS);

  // ---- Chat ----
  const chat: ChatMessage[] = [
    {
      id: generateId('msg'),
      role: 'user',
      text: 'What should I focus on this week to improve my ML skills?',
      ts: isoRelative(now, -3),
    },
    {
      id: generateId('msg'),
      role: 'mentor',
      text: "Great question, Alex! Based on your roadmap, your biggest gap right now is in Machine Learning fundamentals. I'd recommend spending this week on Andrew Ng's ML Specialization (Coursera) — it'll directly address your Critical gaps. Try to do at least 2 hours each day, and don't skip the exercises!",
      ts: isoRelative(now, -3),
      source: 'fallback',
    },
  ];

  // ---- Settings ----
  const settings: Settings = {
    theme: 'dark',
    sidebarCollapsed: false,
    prepChecklist: {},
    unlockedBadges: {
      'first-assessment': isoRelative(now, -8),
      'streak-3': isoRelative(now, -4),
      'first-task': isoRelative(now, -6),
    },
  };

  return {
    profile,
    attempts: [attempt],
    roadmap,
    projects,
    chat,
    activity: cappedActivity,
    settings,
  };
}

/** Write the Alex Johnson seed to localStorage if not already seeded */
export function seedIfNeeded(): void {
  if (typeof window === 'undefined') return;
  const seeded = readKey(STORAGE_KEYS.seeded, isString);
  if (seeded === SEED_VERSION) return;
  writeSeed(new Date());
}

/** Overwrite all storage keys with the seed */
export function resetToSeed(): void {
  if (typeof window === 'undefined') return;
  writeSeed(new Date());
}

function writeSeed(now: Date): void {
  try {
    const seed = buildSeed(now);
    writeKey(STORAGE_KEYS.profile, seed.profile);
    writeKey(STORAGE_KEYS.attempts, seed.attempts);
    writeKey(STORAGE_KEYS.draft, null);
    writeKey(STORAGE_KEYS.roadmap, seed.roadmap);
    writeKey(STORAGE_KEYS.projects, seed.projects);
    writeKey(STORAGE_KEYS.chat, seed.chat);
    writeKey(STORAGE_KEYS.activity, seed.activity);
    writeKey(STORAGE_KEYS.settings, seed.settings);
    writeKey(STORAGE_KEYS.seeded, SEED_VERSION);
  } catch (err) {
    console.error('[seed] Failed to write seed', err);
  }
}

/** Clear all app keys and set onboarded=false */
export function clearAll(): void {
  if (typeof window === 'undefined') return;
  Object.values(STORAGE_KEYS).forEach(k => {
    try { localStorage.removeItem(k); } catch { /* ignore */ }
  });
}

// Re-export addDays for convenience
export { addDays, todayStr };
