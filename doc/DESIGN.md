# CareerPilot AI — Design System and Stitch Translation Guide

> **Canonical look:** "Leather & Parchment Editorial" — oxblood canvas, burgundy leather accents, forest-sage for positive/progress, parchment cream text. **No** neon, cyan, violet, or pure black/white. Where Stitch screens disagree with each other, this file wins.

### 1. Tokens
Define as CSS variables (space-separated RGB so Tailwind opacity works) in `src/index.css`, mapped in `tailwind.config.ts` as `rgb(var(--x) / <alpha-value>)`. Theme is switched by `data-theme="dark|light"` on `<html>`; default **dark**.

| Token | Dark | Light |
|---|---|---|
| `bg` | `#1A1115` | `#F6F0E0` |
| `surface` (cards) | `#23191D` | `#FBF7EA` |
| `surface-2` (inputs, nested) | `#271D21` | `#F1E9D2` |
| `surface-3` (hover/elevated) | `#32272B` | `#EADFC4` |
| `surface-inset` (question stem, code) | `#150B0F` | `#EFE6CC` |
| `border` | `#EDE3C8` @ 12% | `#5C1F2E` @ 16% |
| `text` | `#EDE3C8` | `#2A1820` |
| `text-muted` | `#D8C1C3` | `#6B5A55` |
| `text-faint` | `#A08C8E` | `#8F7C76` |
| `accent` (burgundy) | `#5C1F2E` | `#5C1F2E` |
| `accent-hover` | `#6F2638` | `#74273A` |
| `accent-fg` | `#EDE3C8` | `#F6F0E0` |
| `positive` (forest) | `#4E8760` | `#2D4A3E` |
| `positive-soft` (chip bg) | `#2D4A3E` @ 45% | `#2D4A3E` @ 12% |
| `positive-text` | `#A3D4B3` | `#2D4A3E` |
| `critical` | `#E06D75` | `#9C2F3A` |
| `warning` | `#D9A441` | `#8A5F10` |

Severity colors: Critical = `critical`, Moderate = `warning`, Low = `positive` at 60% opacity, Strength = `positive`. Always pair color with a text label and icon (never color alone).

### 2. Typography
- Headings, hero numbers, card titles: **Source Serif 4**. Everything else: **Inter**. Load via `<link>` in `index.html` (weights Inter 400/500/600, Source Serif 4 500/600/700). Use `tabular-nums` on all numeric data.

| Role | Size / line | Weight | Font |
|---|---|---|---|
| Display (hero %) | 44/52 | 600 | Serif |
| H1 page title | 32/40 (26/34 mobile) | 600 | Serif |
| H2 section | 24/32 | 500 | Serif |
| H3 card title | 20/28 | 600 | Serif |
| Body L / M / S | 16/26, 14/22, 12/18 | 400 | Inter |
| Label L / M / S | 14/20, 12/16, 11/14 (+0.04em, uppercase for eyebrow) | 600 / 600 / 500 | Inter |

### 3. Spacing, grid, shape
- Base unit 4px. Tokens: xs 4, sm 8, md 16, lg 24, xl 40. Card padding 24 (16 on mobile). Gap between cards 24 (16 mobile).
- Layout: fixed sidebar 288px (desktop ≥1024) + sticky 64px header; main content `max-w-[1440px] mx-auto px-8` (`px-4` mobile). 12-col grid; typical split 8/4 or 7/5 (Roadmap).
- **Radius (overrides Stitch inconsistency):** inputs/buttons/nav items `rounded-lg` (8px); cards `rounded-xl` (12px); modals/drawers `rounded-2xl` (16px); **pills (`rounded-full`) only** for status chips, filter pills, progress bars, avatars.
- Borders: 1px `border` token everywhere; selected/active uses `accent` border or left rule.

### 4. Surfaces, glass, shadow
- Glass **only** on sidebar, header, modals, toasts: `bg-bg/85 backdrop-blur-xl border-border`. Cards are opaque (no blur).
- Ambient glow blobs (burgundy and forest `blur-3xl`, 10–25% opacity) allowed on max 2 hero areas per page (Dashboard header, Explorer hero). `pointer-events-none`, `aria-hidden`.
- Shadow scale: `shadow-soft` cards `0 4px 24px rgba(0,0,0,.35)` (light theme `0 4px 20px rgba(42,24,32,.10)`); `shadow-pop` for modals/dropdowns `0 12px 32px rgba(10,4,6,.55)`. No colored glows except the active nav item (burgundy, subtle).

### 5. Core components
- **Button:** `primary` (accent fill, accent-fg text, hover accent-hover), `secondary` (surface-2 + border), `success` (positive fill), `ghost`, `danger` (critical outline). Height 40 (sm 32), `label-lg`, icon 18px with 8px gap. Disabled = 50% opacity + `cursor-not-allowed`; loading = spinner replaces icon, width stable.
- **Nav item:** 8px radius; active = `accent` bg + `accent-fg` + 2px left rule in `positive`; hover `surface-3`. (Dashboard Stitch screen used green active — override to burgundy for consistency.)
- **Chip/Badge:** pill; neutral `surface-3`, positive `positive-soft`+`positive-text`, accent `accent`/`accent-fg`, severity variants as above.
- **Progress bar:** 8px track `surface-3`, fill `positive` (gradient forest-dark→forest), width animates 600ms; burgundy fill for "needs attention".
- **Stat card:** eyebrow label, serif number, small delta/sub-line, optional ring.
- **Inputs:** `surface-inset` bg, 1px border, focus = `positive` border + 2px ring `positive/40`. Min height 40.
- **MCQ option:** full-width labeled radio card; selected = `accent/30` bg + check badge in `positive`.
- **Timeline node (Roadmap):** done = check in forest; active = filled forest dot with soft ping (1 pulse only); upcoming = hollow/lock icon.
- **Chat bubble:** user = `accent` bg, top-right corner square; mentor = `surface-3` + border, top-left square.

### 6. Icons
Use **Lucide React** (stroke 1.75, 20px nav / 18px inline). Stitch used Material Symbols; mapping: dashboard→`LayoutDashboard`, explore→`Compass`, quiz→`ClipboardCheck`, radar→`Radar`, alt_route→`Route`, folder_special→`FolderKanban`, insights→`LineChart`, work→`Briefcase`, smart_toy→`Bot`, person→`User`, memory→`Cpu`, notifications→`Bell`, light_mode→`Sun`/`Moon`, flag→`Flag`, lock→`Lock`, check_circle→`CheckCircle2`, timer→`Timer`, lightbulb→`Lightbulb`, send→`ArrowUp`, restart_alt→`RotateCcw`.

### 7. Recharts styling
- Palette: series 1 `positive`, series 2 `accent-hover`/burgundy-bright `#7E2A3E`, target/reference `text-faint` dashed. No default blue/green.
- Grid: horizontal only, `stroke: text @ 8%`, `strokeDasharray="3 3"`. Axis: no axis line, tick `11px Inter`, fill `text-faint`.
- Bars: `radius={[4,4,0,0]}`, `maxBarSize=40`, highlight peak/selected bar with `positive` and the rest `surface-3`; hover `positive`.
- Radar: `PolarGrid` stroke text@10%; "Current" fill `positive` @ 25%, stroke `positive` 2px; "Target" no fill, stroke `text-muted` dashed.
- Custom `<ChartTooltip>`: `surface-3` bg, border, 8px radius, label-md text. Legend: custom row of dot + label below chart.
- Always wrap in `ResponsiveContainer` inside a parent with explicit height (`h-48`/`h-64`); animation 600ms; provide an empty state when data is all zeros.
- Read colors from CSS variables via a `useChartColors()` hook so charts update on theme switch.

### 8. Framer Motion rules
- Page transition: `opacity 0→1`, `y 8→0`, 200ms ease-out, via `AnimatePresence` in `AppLayout` keyed by pathname.
- Lists/cards: stagger children 40ms, `y 12→0`, max 12 items animated (rest instant).
- Progress/numbers: animate width/value 600ms; checkboxes toggle with scale 0.9→1 (120ms).
- Modals/drawers/toasts: scale 0.96→1 + fade, 180ms; exit mirrors.
- Hard limits: no animation >600ms, no looping animation except one status ping and typing dots; **respect `prefers-reduced-motion`** (use `useReducedMotion` → disable transforms). Never animate layout of large lists.

### 9. States
- **Loading:** skeletons (`animate-pulse`, surface-3) for chart/card shells on first paint (≤300 ms); AI actions show "Thinking…" typing dots / "Generating plan…" button spinner. Deterministic fallback adds a 500–900 ms delay so UX is consistent.
- **Empty:** `<EmptyState icon title description action>`. Needed for: no assessment yet, no projects started, empty chat (show suggestions), no search results, no activity.
- **Error:** inline `<InlineError>` with Retry; `ErrorBoundary` full-page fallback with "Reset demo data" button; never show stack traces.
- **Toasts:** `ToastProvider`, bottom-right (top-center mobile), 3 types (success/info/error), 3.5 s auto-dismiss, max 3 stacked, `role="status"` `aria-live="polite"`. Required toasts: milestone/badge events from task toggles (not every tick), goal changed, roadmap regenerated, assessment submitted, plan generated, chat cleared, data reset.

### 10. Responsive
Breakpoints: `<768` mobile (sidebar → slide-over drawer opened from a header menu button; single column; chart heights −25%), `768–1023` tablet (sidebar drawer, 8-col), `≥1024` desktop (fixed sidebar). Tables become stacked cards on mobile. Touch targets ≥40px. No horizontal page scroll.

### 11. Stitch screen → route → component map
| Stitch screen | Route | Page component | Key child components |
|---|---|---|---|
| Dashboard | `/dashboard` | `DashboardPage` | `GreetingBanner`, `StatCard`×4, `WeeklyActivityChart`, `SkillProficiencyList`, `ActiveGoalCard`, `AiRecommendationCard`, `UpcomingMilestones`, `RecentBadges` |
| Career Explorer | `/careers` | `CareerExplorerPage` | `TopMatchHero`, `CareerFilters`, `CareerCard`, `ExploreQuizModal`, `ConfirmDialog` |
| Skill Assessment | `/assessment` | `AssessmentPage` | `AssessmentIntro`, `QuestionCard`, `QuestionMatrix`, `CategoryMasteryPanel`, `AttemptHistory`, `AssessmentResults` |
| AI Learning Roadmap | `/roadmap` | `RoadmapPage` | `RoadmapKpis`, `PhaseCard`, `TaskChecklist`, `CapstoneCard`, `MentorChat (compact)`, `BenchmarkBars` |
| Project Hub | `/projects` | `ProjectHubPage` | `ProjectKpis`, `ProjectCard`, `ProjectDrawer` |
| *(not provided)* Onboarding | `/onboarding` | `OnboardingPage` | `StepShell`, `SkillLevelPicker`, `GoalPicker` |
| *(not provided)* Skill Gap | `/skill-gap` | `SkillGapPage` | `GapRadar`, `GapList`, `ImprovementPlanCard` |
| *(not provided)* Mentor | `/mentor` | `MentorPage` | `MentorChat`, `SuggestedQuestions` |
| *(not provided)* Progress / Prep / Profile | `/progress`, `/preparation`, `/profile` | respective pages | `Charts`, `BadgeGrid`, `PrepTabs`, `ProfileForm` |

Shared shell (every screen): `Sidebar` (9 nav items, engine-status footer), `Header` (search, theme toggle, notifications, user chip), `AppLayout`.

### 12. Stitch → MVP content substitutions
Sidebar footer shows real AI status (**"Live Model Active"** if the LLM responded recently, else **"Smart Fallback Mode"**). User chip = "Alex Johnson · B.Tech CSE, Year 2". Currency = indicative **₹ LPA** ranges. Remove all FAANG/Meta/"Stanford"/leaderboard/percentile copy. Header search = quick-jump to pages/careers/skills (P2: remove the input entirely if not built).
