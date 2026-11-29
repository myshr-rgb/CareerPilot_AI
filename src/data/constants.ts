// ============================================================
// CareerPilot AI — Constants & Storage Keys
// ============================================================

export const SEED_VERSION = '1';

export const STORAGE_KEYS = {
  seeded: 'careerpilot:v1:seeded',
  profile: 'careerpilot:v1:profile',
  attempts: 'careerpilot:v1:attempts',
  draft: 'careerpilot:v1:draft',
  roadmap: 'careerpilot:v1:roadmap',
  projects: 'careerpilot:v1:projects',
  chat: 'careerpilot:v1:chat',
  activity: 'careerpilot:v1:activity',
  settings: 'careerpilot:v1:settings',
} as const;

// Self-rating score map
export const SELF_LEVEL_SCORE: Record<string, number> = {
  beginner: 30,
  intermediate: 60,
  advanced: 85,
};

// Gap severity thresholds
export const GAP_THRESHOLDS = {
  critical: 35,
  moderate: 15,
  low: 1,
} as const;

// Career match clamp range
export const MATCH_CLAMP_MIN = 35;
export const MATCH_CLAMP_MAX = 98;

// Max stored items
export const MAX_CHAT_MESSAGES = 50;
export const MAX_ATTEMPTS = 10;
export const MAX_ACTIVITY_DAYS = 365;

// Assessment
export const ASSESSMENT_TIMEOUT_SEC = 20 * 60; // 20 min

// Roadmap phase constraints
export const MIN_PHASES = 3;
export const MAX_PHASES = 6;
export const WEEKS_PER_PHASE = 3;
export const TASKS_PER_PHASE_MIN = 3;
export const TASKS_PER_PHASE_MAX = 5;
