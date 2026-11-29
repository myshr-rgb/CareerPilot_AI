// ============================================================
// CareerPilot AI — Domain Types
// All types live here; imported everywhere, never redefined.
// ============================================================

export type CareerId =
  | 'ai-ml-engineer'
  | 'data-scientist'
  | 'data-analyst'
  | 'full-stack-developer'
  | 'cloud-engineer'
  | 'devops-engineer'
  | 'cybersecurity-analyst'
  | 'ux-designer';

export type SkillId =
  | 'python'
  | 'sql'
  | 'math-stats'
  | 'ml'
  | 'deep-learning'
  | 'data-viz'
  | 'dsa'
  | 'git'
  | 'html-css'
  | 'javascript'
  | 'react'
  | 'backend-apis'
  | 'cloud'
  | 'devops'
  | 'linux-networking'
  | 'security'
  | 'ui-ux';

export type LevelLabel = 'Beginner' | 'Developing' | 'Proficient' | 'Advanced';
export type Severity = 'critical' | 'moderate' | 'low' | 'strength';
export type SelfLevel = 'beginner' | 'intermediate' | 'advanced';

// ---- Skills ----
export interface Skill {
  id: SkillId;
  name: string;
  category: string;
  icon: string;
}

// ---- Careers ----
export interface RequiredSkill {
  skillId: SkillId;
  target: number;
  weight: number;
}

export interface Career {
  id: CareerId;
  title: string;
  tagline: string;
  category: 'AI & Data' | 'Software Engineering' | 'Cloud & Systems' | 'Security' | 'Product & Design';
  icon: string;
  difficulty: 'Moderate' | 'High';
  demand: string;
  runwayMonths: number;
  salaryLpa: [number, number];
  interestTags: string[];
  requiredSkills: RequiredSkill[];
  tools: string[];
}

// ---- Profile ----
export interface UserProfile {
  name: string;
  college: string;
  year: number;
  branch: string;
  interests: string[];
  selfSkills: Partial<Record<SkillId, SelfLevel>>;
  goalCareerId: CareerId | null;
  hoursPerDay: number;
  weeks: number;
  startDate: string; // ISO date
  onboarded: boolean;
}

// ---- Assessment ----
export interface Question {
  id: string;
  skillId: SkillId;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: 1 | 2 | 3;
}

export interface AssessmentAttempt {
  id: string;
  careerId: CareerId;
  takenAt: string;
  questionIds: string[];
  answers: Record<string, number | null>;
  flagged: string[];
  durationSec: number;
  completed: boolean;
}

export interface AssessmentDraft {
  careerId: CareerId;
  questionIds: string[];
  answers: Record<string, number | null>;
  flagged: string[];
  index: number;
  deadline: number | null;
}

// ---- Skill Gap ----
export interface SkillGap {
  skillId: SkillId;
  current: number;
  target: number;
  gap: number;
  severity: Severity;
  weight: number;
}

// ---- Roadmap ----
export interface RoadmapTask {
  id: string;
  title: string;
  skillId: SkillId;
  estMinutes: number;
  resourceTitle: string;
  resourceUrl: string;
  done: boolean;
  doneAt?: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  summary: string;
  weekStart: number;
  weekEnd: number;
  tasks: RoadmapTask[];
  capstoneProjectId?: string;
}

export interface Roadmap {
  careerId: CareerId;
  generatedAt: string;
  phases: RoadmapPhase[];
}

// ---- Chat ----
export interface ChatMessage {
  id: string;
  role: 'user' | 'mentor';
  text: string;
  ts: string;
  source?: 'llm' | 'fallback';
}

// ---- Projects ----
export interface Project {
  id: string;
  careerIds: CareerId[];
  title: string;
  summary: string;
  tags: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estHours: number;
  skillIds: SkillId[];
  milestones: string[];
}

export interface ProjectProgress {
  projectId: string;
  status: 'not-started' | 'in-progress' | 'completed';
  doneMilestones: number[];
  repoUrl?: string;
  updatedAt: string;
}

// ---- Activity ----
export interface ActivityEntry {
  id: string;
  date: string; // YYYY-MM-DD
  minutes: number;
  type: 'task' | 'assessment' | 'project' | 'mentor';
  refId?: string;
}

// ---- Settings ----
export interface Settings {
  theme: 'dark' | 'light';
  sidebarCollapsed: boolean;
  prepChecklist: Record<string, boolean>;
  unlockedBadges: Record<string, string>; // id → ISO date
}

// ---- Badge ----
export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockCriteria: string;
}

// ---- Explore Quiz ----
export interface ExploreQuestion {
  id: string;
  prompt: string;
  options: { label: string; tags: string[] }[];
}

// ---- App State (hydrated from storage) ----
export interface AppState {
  profile: UserProfile;
  attempts: AssessmentAttempt[];
  draft: AssessmentDraft | null;
  roadmap: Roadmap | null;
  projects: ProjectProgress[];
  chat: ChatMessage[];
  activity: ActivityEntry[];
  settings: Settings;
  hydrated: boolean;
}
