// ============================================================
// CareerPilot AI — App Context (global state + actions)
// ============================================================
import {
  createContext, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode,
} from 'react';
import type {
  AppState, UserProfile, CareerId, AssessmentDraft, AssessmentAttempt,
  ChatMessage, ActivityEntry, SkillGap,
} from '../types';
import { readKey, writeKey, takeInvalidRead, isObject, isArray, isBoolean, isString } from '../utils/storage';
import { STORAGE_KEYS, MAX_CHAT_MESSAGES, MAX_ATTEMPTS, MAX_ACTIVITY_DAYS } from '../data/constants';
import { seedIfNeeded, buildSeed } from '../data/seed';
import { QUESTION_MAP } from '../data/questions';
import { CAREERS } from '../data/careers';
import { generateRoadmap } from '../utils/roadmapEngine';
import { computeSkillLevels, computeGaps } from '../utils/skillEngine';
import { generateId, todayStr } from '../utils/format';
import { useToast } from '../hooks/useToast';
import { BADGES } from '../data/badges';
import { evaluateBadges } from '../utils/badgeEngine';

// ---- Default State ----
const DEFAULT_PROFILE: UserProfile = {
  name: '',
  college: '',
  year: 1,
  branch: '',
  interests: [],
  selfSkills: {},
  goalCareerId: null,
  hoursPerDay: 2,
  weeks: 12,
  startDate: todayStr(),
  onboarded: false,
};

const DEFAULT_SETTINGS = {
  theme: 'dark' as const,
  sidebarCollapsed: false,
  prepChecklist: {} as Record<string, boolean>,
  unlockedBadges: {} as Record<string, string>,
};

const INITIAL_STATE: AppState = {
  profile: DEFAULT_PROFILE,
  attempts: [],
  draft: null,
  roadmap: null,
  projects: [],
  chat: [],
  activity: [],
  settings: DEFAULT_SETTINGS,
  hydrated: false,
};

// ---- Actions ----
type Action =
  | { type: 'HYDRATE'; payload: Partial<AppState> }
  | { type: 'COMPLETE_ONBOARDING'; profile: UserProfile }
  | { type: 'UPDATE_PROFILE'; patch: Partial<UserProfile> }
  | { type: 'SET_GOAL'; careerId: CareerId; regenerate: boolean }
  | { type: 'SAVE_DRAFT'; draft: AssessmentDraft | null }
  | { type: 'SUBMIT_ASSESSMENT'; attempt: AssessmentAttempt }
  | { type: 'GENERATE_ROADMAP' }
  | { type: 'TOGGLE_TASK'; phaseId: string; taskId: string }
  | { type: 'START_PROJECT'; projectId: string }
  | { type: 'TOGGLE_MILESTONE'; projectId: string; milestoneIndex: number }
  | { type: 'COMPLETE_PROJECT'; projectId: string; repoUrl?: string }
  | { type: 'APPEND_CHAT'; message: ChatMessage; replyTo?: string }
  | { type: 'TOGGLE_THEME' }
  | { type: 'CLEAR_CHAT' }
  | { type: 'LOG_ACTIVITY'; entry: ActivityEntry }
  | { type: 'TOGGLE_CHECKLIST'; key: string }
  | { type: 'UNLOCK_BADGE'; badgeId: string }
  | { type: 'RESET_TO_SEED' }
  | { type: 'CLEAR_ALL' };

// ---- Reducer ----
function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true };

    case 'COMPLETE_ONBOARDING': {
      const profile = { ...action.profile, onboarded: true };
      const career = CAREERS.find(c => c.id === profile.goalCareerId);
      let roadmap = state.roadmap;
      if (career) {
        const skillLevels = computeSkillLevels(profile.selfSkills, state.attempts);
        const gaps = computeGaps(career, skillLevels);
        roadmap = generateRoadmap({ career, gaps, hoursPerDay: profile.hoursPerDay, weeks: profile.weeks });
      }
      return { ...state, profile, roadmap };
    }

    case 'UPDATE_PROFILE':
      return { ...state, profile: { ...state.profile, ...action.patch } };

    case 'SET_GOAL': {
      const profile = { ...state.profile, goalCareerId: action.careerId };
      let roadmap = state.roadmap;
      if (action.regenerate) {
        const career = CAREERS.find(c => c.id === action.careerId);
        if (career) {
          const skillLevels = computeSkillLevels(profile.selfSkills, state.attempts);
          const gaps = computeGaps(career, skillLevels);
          roadmap = generateRoadmap({ career, gaps, hoursPerDay: profile.hoursPerDay, weeks: profile.weeks });
        }
      }
      return { ...state, profile, roadmap };
    }

    case 'SAVE_DRAFT':
      return { ...state, draft: action.draft };

    case 'SUBMIT_ASSESSMENT': {
      const attempts = [action.attempt, ...state.attempts].slice(0, MAX_ATTEMPTS);
      return { ...state, attempts, draft: null };
    }

    case 'GENERATE_ROADMAP': {
      const career = CAREERS.find(c => c.id === state.profile.goalCareerId);
      if (!career) return state;
      const skillLevels = computeSkillLevels(state.profile.selfSkills, state.attempts);
      const gaps = computeGaps(career, skillLevels);
      const roadmap = generateRoadmap({
        career, gaps,
        hoursPerDay: state.profile.hoursPerDay,
        weeks: state.profile.weeks,
      });
      return { ...state, roadmap };
    }

    case 'TOGGLE_TASK': {
      if (!state.roadmap) return state;
      const roadmap = {
        ...state.roadmap,
        phases: state.roadmap.phases.map(phase => {
          if (phase.id !== action.phaseId) return phase;
          return {
            ...phase,
            tasks: phase.tasks.map(task => {
              if (task.id !== action.taskId) return task;
              const done = !task.done;
              return { ...task, done, doneAt: done ? new Date().toISOString() : undefined };
            }),
          };
        }),
      };
      // Log activity for task completion
      const task = state.roadmap.phases
        .find(p => p.id === action.phaseId)
        ?.tasks.find(t => t.id === action.taskId);
      let activity = state.activity;
      if (task && !task.done) {
        const entry: ActivityEntry = {
          id: generateId('act'),
          date: todayStr(),
          minutes: task.estMinutes,
          type: 'task',
          refId: task.id,
        };
        activity = [...state.activity, entry].slice(-MAX_ACTIVITY_DAYS);
      }
      if (task?.done) activity = activity.filter(entry => entry.type !== 'task' || entry.refId !== task.id);
      return { ...state, roadmap, activity };
    }

    case 'START_PROJECT': {
      const existing = state.projects.find(p => p.projectId === action.projectId);
      if (existing && existing.status !== 'not-started') return state;
      const updated = existing
        ? state.projects.map(p => p.projectId === action.projectId
            ? { ...p, status: 'in-progress' as const, updatedAt: new Date().toISOString() }
            : p)
        : [...state.projects, {
            projectId: action.projectId,
            status: 'in-progress' as const,
            doneMilestones: [],
            updatedAt: new Date().toISOString(),
          }];
      return { ...state, projects: updated };
    }

    case 'TOGGLE_MILESTONE': {
      const projects = state.projects.map(p => {
        if (p.projectId !== action.projectId) return p;
        const done = p.doneMilestones.includes(action.milestoneIndex);
        const doneMilestones = done
          ? p.doneMilestones.filter(i => i !== action.milestoneIndex)
          : [...p.doneMilestones, action.milestoneIndex];
        return { ...p, doneMilestones, updatedAt: new Date().toISOString() };
      });
      return { ...state, projects };
    }

    case 'COMPLETE_PROJECT': {
      const projects = state.projects.map(p => {
        if (p.projectId !== action.projectId) return p;
        return {
          ...p, status: 'completed' as const,
          repoUrl: action.repoUrl ?? p.repoUrl,
          updatedAt: new Date().toISOString(),
        };
      });
      // Log activity
      const entry: ActivityEntry = {
        id: generateId('act'),
        date: todayStr(),
        minutes: 60,
        type: 'project',
        refId: action.projectId,
      };
      const activity = [...state.activity, entry].slice(-MAX_ACTIVITY_DAYS);
      return { ...state, projects, activity };
    }

    case 'APPEND_CHAT': {
      if (action.replyTo && !state.chat.some(m => m.id === action.replyTo)) return state;
      const chat = [...state.chat, action.message].slice(-MAX_CHAT_MESSAGES);
      return { ...state, chat };
    }

    case 'TOGGLE_THEME':
      return { ...state, settings: { ...state.settings, theme: state.settings.theme === 'dark' ? 'light' : 'dark' } };

    case 'CLEAR_CHAT':
      return { ...state, chat: [] };

    case 'LOG_ACTIVITY': {
      const activity = [...state.activity, action.entry].slice(-MAX_ACTIVITY_DAYS);
      return { ...state, activity };
    }

    case 'TOGGLE_CHECKLIST': {
      const prepChecklist = {
        ...state.settings.prepChecklist,
        [action.key]: !state.settings.prepChecklist[action.key],
      };
      return { ...state, settings: { ...state.settings, prepChecklist } };
    }

    case 'UNLOCK_BADGE': {
      if (state.settings.unlockedBadges[action.badgeId]) return state;
      const unlockedBadges = {
        ...state.settings.unlockedBadges,
        [action.badgeId]: new Date().toISOString(),
      };
      return { ...state, settings: { ...state.settings, unlockedBadges } };
    }

    case 'RESET_TO_SEED':
      return { ...INITIAL_STATE, ...buildSeed(new Date()), hydrated: true };

    case 'CLEAR_ALL':
      return { ...INITIAL_STATE, hydrated: true };

    default:
      return state;
  }
}

// ---- Context ----
interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextValue | null>(null);

// ---- Type guards for hydration ----
function isProfile(v: unknown): v is UserProfile {
  return isObject(v) && isString(v.name) && isBoolean(v.onboarded) && Array.isArray(v.interests)
    && isObject(v.selfSkills) && isString(v.startDate) && Number.isFinite(Date.parse(v.startDate))
    && typeof v.hoursPerDay === 'number' && typeof v.weeks === 'number';
}

function isAttemptArray(v: unknown): v is AssessmentAttempt[] {
  return isArray(v);
}

function isProjectArray(v: unknown): v is import('../types').ProjectProgress[] {
  return isArray(v);
}

function isChatArray(v: unknown): v is ChatMessage[] {
  return isArray(v);
}

function isActivityArray(v: unknown): v is ActivityEntry[] {
  return isArray(v);
}

function isSettings(v: unknown): v is AppState['settings'] {
  return isObject(v) && isObject(v.unlockedBadges) && isObject(v.prepChecklist) && (v.theme === 'dark' || v.theme === 'light');
}

function isRoadmapOrNull(v: unknown): v is import('../types').Roadmap | null {
  return v === null || (isObject(v) && Array.isArray(v.phases) && v.phases.every(p => isObject(p) && Array.isArray(p.tasks)));
}

function isDraftOrNull(v: unknown): v is AssessmentDraft | null {
  if (v === null) return true;
  if (!isObject(v) || !Array.isArray(v.questionIds)) return false;
  return CAREERS.some(c => c.id === v.careerId)
    && v.questionIds.length > 0
    && v.questionIds.every(id => typeof id === 'string' && Object.prototype.hasOwnProperty.call(QUESTION_MAP, id))
    && typeof v.index === 'number' && Number.isInteger(v.index) && v.index >= 0 && v.index < v.questionIds.length
    && isObject(v.answers) && Array.isArray(v.flagged) && v.flagged.every(isString)
    && (v.deadline === null || (typeof v.deadline === 'number' && Number.isFinite(v.deadline)));
}

// ---- Provider ----
export function AppProvider({ children }: { children: ReactNode }) {
  const { showToast } = useToast();
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  // Hydrate from localStorage on mount
  useEffect(() => {
    // Seed if needed
    try {
      seedIfNeeded();
    } catch (err) {
      console.error('[AppContext] Seed error', err);
    }

    const profile = readKey(STORAGE_KEYS.profile, isProfile) ?? DEFAULT_PROFILE;
    const attempts = readKey(STORAGE_KEYS.attempts, isAttemptArray) ?? [];
    const draft = readKey(STORAGE_KEYS.draft, isDraftOrNull) ?? null;
    const roadmap = readKey(STORAGE_KEYS.roadmap, isRoadmapOrNull) ?? null;
    const projects = readKey(STORAGE_KEYS.projects, isProjectArray) ?? [];
    const chat = readKey(STORAGE_KEYS.chat, isChatArray) ?? [];
    const activity = readKey(STORAGE_KEYS.activity, isActivityArray) ?? [];
    const settings = readKey(STORAGE_KEYS.settings, isSettings) ?? DEFAULT_SETTINGS;

    if (takeInvalidRead()) {
      dispatch({type:'RESET_TO_SEED'});
      showToast('Saved data was reset', 'info');
      return;
    }
    dispatch({
      type: 'HYDRATE',
      payload: { profile, attempts, draft, roadmap, projects, chat, activity, settings },
    });
  }, []);

  // Persist state slices when they change
  useEffect(() => {
    if (!state.hydrated) return;
    writeKey(STORAGE_KEYS.profile, state.profile);
  }, [state.profile, state.hydrated]);

  useEffect(() => {
    if (!state.hydrated) return;
    writeKey(STORAGE_KEYS.attempts, state.attempts);
  }, [state.attempts, state.hydrated]);

  useEffect(() => {
    if (!state.hydrated) return;
    writeKey(STORAGE_KEYS.draft, state.draft);
  }, [state.draft, state.hydrated]);

  useEffect(() => {
    if (!state.hydrated) return;
    writeKey(STORAGE_KEYS.roadmap, state.roadmap);
  }, [state.roadmap, state.hydrated]);

  useEffect(() => {
    if (!state.hydrated) return;
    writeKey(STORAGE_KEYS.projects, state.projects);
  }, [state.projects, state.hydrated]);

  useEffect(() => {
    if (!state.hydrated) return;
    writeKey(STORAGE_KEYS.chat, state.chat);
  }, [state.chat, state.hydrated]);

  useEffect(() => {
    if (!state.hydrated) return;
    writeKey(STORAGE_KEYS.activity, state.activity);
  }, [state.activity, state.hydrated]);

  useEffect(() => {
    if (!state.hydrated) return;
    writeKey(STORAGE_KEYS.settings, state.settings);
  }, [state.settings, state.hydrated]);

  const lastBadgeProfile = useRef<UserProfile | null>(null);
  // Badge evaluation
  useEffect(() => {
    if (!state.hydrated) return;
    const notify = lastBadgeProfile.current === state.profile;
    lastBadgeProfile.current = state.profile;
    const previousBadgeIds = new Set(Object.keys(state.settings.unlockedBadges));
    const earnedBadges = evaluateBadges(state);
    earnedBadges.forEach(id => {
      if (!previousBadgeIds.has(id)) {
        if (notify) showToast('Badge unlocked: ' + (BADGES.find(b => b.id === id)?.title ?? id), 'success');
        dispatch({ type: 'UNLOCK_BADGE', badgeId: id });
      }
    });
  }, [state.attempts, state.roadmap, state.activity, state.projects, state.chat, state.hydrated]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}

// ---- Convenience selectors via useApp() ----
export function useApp() {
  const { state, dispatch } = useAppContext();

  const skillLevels = useMemo(
    () => computeSkillLevels(state.profile.selfSkills, state.attempts),
    [state.profile.selfSkills, state.attempts]
  );

  const goalCareer = useMemo(
    () => CAREERS.find(c => c.id === state.profile.goalCareerId) ?? null,
    [state.profile.goalCareerId]
  );

  const gaps = useMemo((): SkillGap[] => {
    if (!goalCareer) return [];
    return computeGaps(goalCareer, skillLevels);
  }, [goalCareer, skillLevels]);

  const actions = useMemo(() => ({
    completeOnboarding: (profile: UserProfile) => dispatch({ type: 'COMPLETE_ONBOARDING', profile }),
    updateProfile: (patch: Partial<UserProfile>) => dispatch({ type: 'UPDATE_PROFILE', patch }),
    setGoal: (careerId: CareerId, opts: { regenerate: boolean }) =>
      dispatch({ type: 'SET_GOAL', careerId, regenerate: opts.regenerate }),
    saveDraft: (draft: AssessmentDraft | null) => dispatch({ type: 'SAVE_DRAFT', draft }),
    submitAssessment: (attempt: AssessmentAttempt) => dispatch({ type: 'SUBMIT_ASSESSMENT', attempt }),
    generateRoadmap: () => dispatch({ type: 'GENERATE_ROADMAP' }),
    unlockBadge: (badgeId: string) => dispatch({ type: 'UNLOCK_BADGE', badgeId }),
    toggleTask: (phaseId: string, taskId: string) => dispatch({ type: 'TOGGLE_TASK', phaseId, taskId }),
    startProject: (projectId: string) => dispatch({ type: 'START_PROJECT', projectId }),
    toggleMilestone: (projectId: string, milestoneIndex: number) =>
      dispatch({ type: 'TOGGLE_MILESTONE', projectId, milestoneIndex }),
    completeProject: (projectId: string, repoUrl?: string) =>
      dispatch({ type: 'COMPLETE_PROJECT', projectId, repoUrl }),
    appendChat: (message: ChatMessage, replyTo?: string) => dispatch({ type: 'APPEND_CHAT', message, replyTo }),
    clearChat: () => dispatch({ type: 'CLEAR_CHAT' }),
    logActivity: (entry: ActivityEntry) => dispatch({ type: 'LOG_ACTIVITY', entry }),
    toggleChecklist: (key: string) => dispatch({ type: 'TOGGLE_CHECKLIST', key }),
    resetToSeed: () => {
      dispatch({ type: 'RESET_TO_SEED' });

    },
    clearAll: () => {
      dispatch({ type: 'CLEAR_ALL' });

    },
  }), [dispatch]);

  return {
    state,
    skillLevels,
    goalCareer,
    gaps,
    ...actions,
  };
}
