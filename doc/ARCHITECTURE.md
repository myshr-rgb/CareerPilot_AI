# Technical Architecture

### 1. Stack
React 18 · Vite · TypeScript (strict) · Tailwind CSS · React Router v6 · Lucide React · Recharts · Framer Motion · (`clsx`). No backend; state in React Context + `localStorage`. Optional LLM via client `fetch`.

### 2. Directory tree
```
careerpilot-ai/
├─ README.md  PRD.md  DESIGN.md  MEMORY.md  PHASES.md  RULES.md  ARCHITECTURE.md  AGENT.md
├─ .env.example  .gitignore  index.html  vite.config.ts  tailwind.config.ts  tsconfig.json
└─ src/
   ├─ main.tsx  App.tsx  index.css
   ├─ routes/            AppRoutes.tsx
   ├─ context/           AppContext.tsx  ThemeContext.tsx  ToastContext.tsx
   ├─ types/             index.ts (re-exports) profile.ts career.ts assessment.ts roadmap.ts chat.ts project.ts activity.ts
   ├─ data/
   │   ├─ constants.ts        thresholds, storage keys, SEED_VERSION
   │   ├─ skills.ts           skill taxonomy
   │   ├─ careers.ts          8 careers
   │   ├─ questions.ts        MCQ bank (tagged by skillId)
   │   ├─ exploreQuiz.ts      interest quiz
   │   ├─ resources.ts        learning resources per skill
   │   ├─ projects.ts         project templates per career
   │   ├─ badges.ts           badge definitions + unlock rules
   │   ├─ interviewQuestions.ts  career prep content
   │   └─ seed.ts             Alex Johnson seed builder
   ├─ services/ai/
   │   ├─ aiService.ts        public API (only import for UI)
   │   ├─ llmProvider.ts      fetch-based provider (Gemini/OpenAI-compatible)
   │   ├─ fallbackProvider.ts deterministic responses
   │   ├─ prompts.ts          prompt builders + JSON schema text
   │   └─ types.ts            AIService, AIResult, request/response types
   ├─ utils/
   │   ├─ storage.ts          safe read/write + guards
   │   ├─ skillEngine.ts      effective levels, gaps, readiness
   │   ├─ matchEngine.ts      career match %
   │   ├─ roadmapEngine.ts    generate roadmap, derive progress/phase status
   │   ├─ activityUtils.ts    weekly hours, streak
   │   ├─ badgeEngine.ts      evaluate unlocked badges
   │   └─ format.ts           dates, percentages, labels
   ├─ hooks/                useApp.ts useToast.ts useTheme.ts useChartColors.ts useDebouncedEffect.ts useMentorChat.ts
   ├─ components/
   │   ├─ layout/           AppLayout Sidebar Header PageHeader MobileDrawer
   │   ├─ ui/               Button Card Chip ProgressBar StatCard Modal ConfirmDialog Toast EmptyState Skeleton ErrorBoundary ChartTooltip
   │   ├─ dashboard/        GreetingBanner WeeklyActivityChart SkillProficiencyList ActiveGoalCard AiRecommendationCard UpcomingMilestones RecentBadges
   │   ├─ careers/          TopMatchHero CareerFilters CareerCard ExploreQuizModal
   │   ├─ assessment/       AssessmentIntro QuestionCard QuestionMatrix CategoryMasteryPanel AttemptHistory AssessmentResults
   │   ├─ skillgap/         GapRadar GapList ImprovementPlanCard
   │   ├─ roadmap/          RoadmapKpis PhaseCard TaskChecklist CapstoneCard BenchmarkBars
   │   ├─ mentor/           MentorChat ChatBubble SuggestedQuestions TypingIndicator
   │   ├─ projects/         ProjectKpis ProjectCard ProjectDrawer
   │   └─ progress/ prep/ profile/ onboarding/
   └─ pages/               DashboardPage CareerExplorerPage AssessmentPage SkillGapPage RoadmapPage MentorPage ProjectHubPage ProgressPage PreparationPage ProfilePage OnboardingPage NotFoundPage
```

### 3. Route map
| Path | Page | Notes |
|---|---|---|
| `/` | redirect | `onboarded ? /dashboard : /onboarding` |
| `/onboarding` | OnboardingPage | outside `AppLayout` (no sidebar) |
| `/dashboard` | DashboardPage | |
| `/careers` | CareerExplorerPage | |
| `/assessment` | AssessmentPage | internal state: `intro → quiz → results` |
| `/skill-gap` | SkillGapPage | `?career=<careerId>` optional preview |
| `/roadmap` | RoadmapPage | |
| `/projects` | ProjectHubPage | |
| `/progress` | ProgressPage | |
| `/preparation` | PreparationPage | |
| `/mentor` | MentorPage | `?prompt=` optional prefill |
| `/profile` | ProfilePage | |
| `*` | NotFoundPage | |

Sidebar order: Dashboard, Career Explorer, Skill Assessment, Skill Gap Analysis, AI Learning Roadmap, Project Hub, My Progress, Career Preparation, AI Career Mentor, My Profile. Guard: any route inside `AppLayout` redirects to `/onboarding` if `!onboarded`.

### 4. Data models (`src/types`)
```ts
export type CareerId = 'ai-ml-engineer'|'data-scientist'|'data-analyst'|'full-stack-developer'
  |'cloud-engineer'|'devops-engineer'|'cybersecurity-analyst'|'ux-designer';
export type SkillId = 'python'|'sql'|'math-stats'|'ml'|'deep-learning'|'data-viz'|'dsa'|'git'
  |'html-css'|'javascript'|'react'|'backend-apis'|'cloud'|'devops'|'linux-networking'|'security'|'ui-ux';
export type LevelLabel = 'Beginner'|'Developing'|'Proficient'|'Advanced';   // 0-39,40-64,65-84,85-100
export type Severity = 'critical'|'moderate'|'low'|'strength';
export type SelfLevel = 'beginner'|'intermediate'|'advanced';              // maps to 30/60/85

export interface Skill { id: SkillId; name: string; category: string; icon: string }

export interface RequiredSkill { skillId: SkillId; target: number; weight: number }  // target 0-100
export interface Career {
  id: CareerId; title: string; tagline: string; category: 'AI & Data'|'Software Engineering'|'Cloud & Systems'|'Security'|'Product & Design';
  icon: string; difficulty: 'Moderate'|'High'; demand: string; runwayMonths: number;
  salaryLpa: [number, number]; interestTags: string[]; requiredSkills: RequiredSkill[]; tools: string[];
}

export interface UserProfile {
  name: string; college: string; year: number; branch: string; interests: string[];
  selfSkills: Partial<Record<SkillId, SelfLevel>>;
  goalCareerId: CareerId | null; hoursPerDay: number; weeks: number; startDate: string; // ISO date
  onboarded: boolean;
}

export interface Question { id: string; skillId: SkillId; prompt: string; options: [string,string,string,string]; correctIndex: 0|1|2|3; explanation: string; difficulty: 1|2|3 }
export interface AssessmentAttempt {
  id: string; careerId: CareerId; takenAt: string; questionIds: string[];
  answers: Record<string, number | null>; flagged: string[]; durationSec: number; completed: boolean;
}                                        // score & per-skill % are derived from this
export interface AssessmentDraft { careerId: CareerId; questionIds: string[]; answers: Record<string, number|null>; flagged: string[]; index: number; deadline: number | null }

export interface SkillGap { skillId: SkillId; current: number; target: number; gap: number; severity: Severity; weight: number }

export interface RoadmapTask { id: string; title: string; skillId: SkillId; estMinutes: number; resourceTitle: string; resourceUrl: string; done: boolean; doneAt?: string }
export interface RoadmapPhase { id: string; title: string; summary: string; weekStart: number; weekEnd: number; tasks: RoadmapTask[]; capstoneProjectId?: string }
export interface Roadmap { careerId: CareerId; generatedAt: string; phases: RoadmapPhase[] }  // status/% derived

export interface ChatMessage { id: string; role: 'user'|'mentor'; text: string; ts: string; source?: 'llm'|'fallback' }

export interface Project { id: string; careerIds: CareerId[]; title: string; summary: string; tags: string[]; difficulty: 'Beginner'|'Intermediate'|'Advanced'; estHours: number; skillIds: SkillId[]; milestones: string[] }
export interface ProjectProgress { projectId: string; status: 'not-started'|'in-progress'|'completed'; doneMilestones: number[]; repoUrl?: string; updatedAt: string }

export interface ActivityEntry { id: string; date: string /*YYYY-MM-DD*/; minutes: number; type: 'task'|'assessment'|'project'|'mentor'; refId?: string }
export interface Settings { theme: 'dark'|'light'; sidebarCollapsed: boolean; prepChecklist: Record<string, boolean>; unlockedBadges: Record<string, string> /* id → ISO date */ }
```

### 5. `localStorage` keys
`careerpilot:v1:seeded` (SEED_VERSION) · `:profile` · `:attempts` (AssessmentAttempt[]) · `:draft` (AssessmentDraft | null) · `:roadmap` · `:projects` (ProjectProgress[]) · `:chat` · `:activity` · `:settings`.

### 6. Derived logic (pure functions, unit-testable)
- **Effective level per skill:** `self = {beginner:30, intermediate:60, advanced:85}[selfSkills[id]] ?? 0`. If the latest attempts contain ≥2 questions for the skill: `assessed = correct/total*100`, `level = round(0.7*assessed + 0.3*self)`; else `level = self`.
- **Gap:** `gap = target − level`; severity: `≥35 critical`, `15–34 moderate`, `1–14 low`, `≤0 strength` (constants in `constants.ts`).
- **Readiness %:** `Σ weight·min(level/target,1) / Σ weight × 100`.
- **Skills mastered (x/y):** skills in goal career with `level ≥ target`.
- **Career match %:** `round(100 × (0.4·interestOverlap + 0.6·skillFit))`, where `interestOverlap = |profile.interests ∩ career.interestTags| / |career.interestTags|` and `skillFit = Σ weight·min(level/target,1)/Σ weight`. Clamp 35–98 so cards look sane.
- **Roadmap generation:** sort goal gaps (critical → moderate → low, then weight desc); drop strengths; `phaseCount = clamp(round(weeks/3), 3, 6)`; allocate weeks across phases proportionally to gap size; per phase pick 1–2 skills, then 3–5 tasks from `resources.ts` for those skills; scale task count so that `Σ estMinutes ≈ hoursPerDay × 60 × 5 × phaseWeeks × 0.7`; final phase = capstone + interview prep; attach a matching `capstoneProjectId`.
- **Progress:** overall = done tasks / total tasks; phase status: all done → `mastered`; first not-all-done → `active`; rest → `upcoming`; milestone = a phase; projected completion = `startDate + weeks·7` adjusted by pace (`remainingMinutes / (hoursPerDay·60)` days from today), whichever is later.
- **Weekly hours:** sum `activity.minutes` by date for Mon–Sun of the current week; target = `hoursPerDay × 7`. **Streak:** consecutive days up to today (or yesterday) with ≥1 activity.
- **Badges:** evaluated by `badgeEngine` on every state change from definitions (e.g. first assessment, 3-day streak, first phase mastered, first project completed, 50% roadmap).

### 7. Context API (`useApp()`)
State: `profile, attempts, draft, roadmap, projects, chat, activity, settings, hydrated`. Actions: `completeOnboarding(profile)`, `updateProfile(patch)`, `setGoal(careerId, {regenerate})`, `saveDraft`, `submitAssessment(draft)`, `generateRoadmap()`, `toggleTask(phaseId, taskId)`, `startProject/toggleMilestone/completeProject`, `appendChat/clearChat`, `logActivity`, `toggleChecklist`, `resetToSeed()`, `clearAll()`. Selectors (memoized hooks): `useSkillLevels()`, `useGaps(careerId?)`, `useReadiness()`, `useRoadmapProgress()`, `useWeeklyActivity()`, `useStreak()`.

### 8. Recharts data shapes
```ts
WeeklyActivity: { day: 'Mon'|…|'Sun'; hours: number; isPeak?: boolean }[]
GapRadar:       { skill: string; current: number; target: number }[]            // 0-100
AssessmentBreakdown: { skill: string; pct: number; correct: number; total: number; label: LevelLabel }[]
ProgressOverTime: { week: string; hours: number; tasks: number }[]
SkillBeforeAfter: { skill: string; start: number; now: number }[]
```
Components: `BarChart` (weekly, breakdown), `RadarChart` (gap), `AreaChart`/`LineChart` (progress).

### 9. `aiService.ts` design
```ts
// services/ai/types.ts
export type AISource = 'llm' | 'fallback';
export type AIResult<T> = { ok: true; data: T; source: AISource };   // never rejects
export interface MentorRequest { message: string; history: ChatMessage[]; context: MentorContext }
export interface MentorContext { name: string; careerTitle: string|null; progressPct: number; topGaps: {skill:string; severity:Severity; gap:number}[]; nextTask: string|null; hoursPerDay: number; weeksLeft: number }
export interface ImprovementPlan { summary: string; priorities: { skill: string; severity: Severity; actions: string[]; weeklyHours: number }[]; weeklyRhythm: string; motivation: string }
export interface GapPlanRequest { careerTitle: string; gaps: SkillGap[]; hoursPerDay: number; weeks: number }

export interface AIService {
  getMentorReply(req: MentorRequest): Promise<AIResult<string>>;
  generateImprovementPlan(req: GapPlanRequest): Promise<AIResult<ImprovementPlan>>;
  status(): { configured: boolean; lastSource: AISource | null };   // drives sidebar footer
}
interface AIProvider {  // implemented by llmProvider and fallbackProvider
  mentor(req: MentorRequest): Promise<string>;
  plan(req: GapPlanRequest): Promise<ImprovementPlan>;
}
```
Flow in `aiService`: `if (!configured) → fallback` else `Promise.race([llm.call, timeout(8000)])` → validate (non-empty text / `isImprovementPlan` guard) → on any failure `fallback` (+500–900 ms artificial delay so UX is uniform). `fallbackProvider.mentor` classifies intent by keyword (`next|today|task` → next-task; `gap|weak|improve` → top gaps; `resource|learn|course` → resources for top gap; `interview|mock` → interview tips + question; `resume|project|portfolio`; `motivat|stuck|tired`; `roadmap|plan|week`; default → summary of progress + 3 suggestions) and fills templates from `MentorContext`. `fallbackProvider.plan` builds the `ImprovementPlan` straight from gaps. Env: `VITE_AI_PROVIDER` (`gemini`|`openai`|`none`), `VITE_AI_API_KEY`, `VITE_AI_MODEL`. `llmProvider` uses plain `fetch` (no SDK); system prompt = "career mentor for Indian college students; concise; use the provided context; plain text, ≤150 words"; plan prompt requests JSON only matching `ImprovementPlan`.

### 10. Seed builder (`data/seed.ts`)
`buildSeed(now: Date)` returns all slices; computes dates relative to `now`; generates roadmap through `roadmapEngine` (so seed and live logic can't diverge), then marks tasks done to reach the target %. Single entry points: `seedIfNeeded()`, `resetToSeed()`.
