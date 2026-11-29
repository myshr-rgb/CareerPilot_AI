# CareerPilot AI — Product Requirements Document

### 1. Problem
College students pick careers from hearsay, don't know which skills they're missing, and quit self-made learning plans. They lack one place that (a) helps them choose a direction, (b) measures where they stand, (c) turns the gap into a time-boxed plan, and (d) keeps them accountable with a mentor.

### 2. Product in one line
An AI-powered career development platform that takes a student from "what should I become?" to "here's my 12-week plan, and here's today's task."

### 3. Users
| Persona | Description | Used for |
|---|---|---|
| **Alex Johnson** (primary, seeded demo) | B.Tech CSE, 2nd year. Goal: AI/ML Engineer. Skills: Python, HTML/CSS, Basic SQL. Interests: AI, Data Science. 2 hrs/day, 12-week timeline. | Default app state; demo video |
| **Unsure / Explore student** | No goal yet. Takes a short interest quiz, gets ranked careers, picks one. | Onboarding branch + Career Explorer card |

### 4. Goals and non-goals
**Goals:** end-to-end flow works with zero setup; every visible control does something; the AI Mentor never fails visibly (LLM with deterministic fallback); polished, consistent UI.
**Non-goals:** real auth, backend/database, real recruiter/peer data, GitHub/LeetCode sync, voice input, file attachments, multi-user, payments.

### 5. Core user flow
`Onboarding (or "Use Alex demo")` → `Dashboard` → `Career Explorer (confirm goal)` → `Skill Assessment` → `Skill Gap Analysis (+ AI plan)` → `AI Learning Roadmap (tick tasks)` → `Progress updates everywhere` ↔ `AI Mentor` at any point.

### 6. Feature specs
Each module lists the **flow** and the **must-haves** (acceptance criteria).

**6.1 Onboarding** (`/onboarding`, 4 steps)
Flow: (1) name, college year, branch → (2) interests + current skills with level (Beginner/Intermediate/Advanced) → (3) goal: pick one of 8 careers or **Unsure / Explore** (6-question interest quiz → ranked careers → pick) → (4) hours/day (1–6) and weeks (4–24, default 12) → "Building your plan…" → Dashboard.
Must: validation per step, Back/Next work, step 1 has a **"Use Alex demo profile"** button that loads the seed, finishing generates the roadmap and sets `onboarded=true`.

**6.2 Student Dashboard** (`/dashboard`)
Flow: greeting + streak → KPI cards → weekly activity chart → skill proficiency list → active goal card → AI recommendation → upcoming milestones → recent badges.
Must: 4 KPIs (Readiness %, Skills Mastered x/y, Weekly Hours vs target, Projects completed x/y) all **derived** from state; weekly chart (Recharts) driven by the activity log; "Start Daily Sprint" jumps to the first incomplete roadmap task; "Ask Mentor" opens `/mentor`; AI recommendation = highest-priority gap's next unfinished task.
Cut from Stitch: cohort leaderboard, "Top 12%", peer-median deltas (fabricated data).

**6.3 Career Explorer** (`/careers`)
Flow: browse 8 careers + **Unsure / Explore** card → search/filter/sort → set goal or preview gap/roadmap.
Careers (8): AI/ML Engineer, Data Scientist, Data Analyst, Full Stack Developer, Cloud Engineer, DevOps Engineer, Cybersecurity Analyst, UI/UX Designer.
Must: match % computed from the profile (formula in `ARCHITECTURE.md`); text search, difficulty filter, category pills (counts computed), sort (match / salary / runway); top-match hero card; "Set as Active Goal" updates the profile (confirm if it will reset roadmap progress); "Skill Gap" → `/skill-gap?career=<id>`; "Roadmap" → confirm → set goal + regenerate roadmap → `/roadmap`; **Unsure / Explore** opens the interest quiz modal and highlights the result.

**6.4 Skill Assessment** (`/assessment`)
Flow: choose career domain (default = goal) → intro → 10 MCQs → submit → results.
Must: one question per screen, radio options with keyboard support, Previous/Next, question matrix with jump (answered / active / pending), flag-for-review, optional timer (auto-submit at 0), submit-with-unanswered confirmation, answers survive refresh mid-attempt. Results: overall score %, per-skill proficiency (Beginner / Developing / Proficient / Advanced) as a bar chart, strengths/weaknesses, correct-answer review, CTAs (View Skill Gap, Retake). Attempts persist (last 10) and update effective skill levels.
Nice: AI hint with penalty (cut first if late).

**6.5 Skill Gap Analysis** (`/skill-gap`)
Flow: career selector → radar (current vs target) → gap list by severity → "Generate AI Improvement Plan" → "Apply to Roadmap".
Must: severity rules **Critical ≥35, Moderate 15–34, Low 1–14, Strength ≤0** (points below target); summary counts; radar chart; sortable gap list with current/target bars; AI plan (via `aiService`, with fallback) listing priority order, actions per skill and weekly time split; banner if no assessment taken yet ("using self-rated levels").

**6.6 AI Learning Roadmap** (`/roadmap`)
Flow: header KPIs → vertical timeline of phases → expand active phase → tick tasks → milestone/progress updates → capstone project link.
Must: roadmap is generated deterministically from (career, gaps, weeks, hours/day), phases of 2–4 weeks, 3–5 tasks per phase, each task with estimated minutes and a resource link; **dynamic checkboxes** persist and update progress %, milestone count, projected completion, Dashboard KPIs and the activity log immediately; milestone-complete toast + badge; first incomplete phase is "Active", completed phases "Mastered", later phases "Upcoming" (still viewable). Right column: compact Mentor chat (same component as `/mentor`) and benchmark bars.

**6.7 AI Career Mentor** (`/mentor`)
Flow: open → suggested questions (context-aware: top gap, next task, interview prep) → ask → streamed-style reply → continue.
Must: chat UI (user/mentor bubbles, timestamps), suggested-question chips, **Clear chat** (confirm), Enter to send, typing indicator, history persisted (cap 50), reply source badge ("AI" or "Smart fallback"), **never** shows a raw error: LLM timeout/failure/no key → deterministic fallback. Calls go only through `aiService`.

**6.8 Project Hub** (`/projects`)
Must: project cards (per-career curated list, ≥4 for AI/ML, ≥2 for others), status (Not started / In progress / Completed), Start Project, milestone checklist with progress %, mark complete (optional repo URL), "Recommended gap closure" tag derived from gaps, search, category filter, KPI row (Completed x/y, In progress, Portfolio readiness % derived). Cut: LoC, recruiter signal, GitHub sync, PDF export, DevContainer.

**6.9 My Progress** (`/progress`)
Must: weekly hours (Recharts), cumulative task completion, skill levels (start vs now), streak, badge gallery (locked/unlocked with criteria), assessment history table.

**6.10 Career Preparation** (`/preparation`)
Must: three tabs. (1) Readiness checklist (resume, LinkedIn, GitHub, portfolio, 3 projects, mock interview) with persisted ticks; (2) Interview question bank for the goal career with reveal-answer cards; (3) Resume tips. "Start mock interview" opens `/mentor` with a prefilled prompt.

**6.11 My Profile** (`/profile`)
Must: edit all onboarding fields (changing goal/hours/weeks asks to regenerate roadmap), theme toggle, **Reset to Alex demo**, **Start fresh (clear all)**.

### 7. MVP prioritization
| Priority | Scope | Rule |
|---|---|---|
| **P0 — must work end-to-end** | Shell/nav/theme, seed + persistence, Dashboard, Career Explorer, Assessment (take → results), Skill Gap (+AI plan w/ fallback), Roadmap (checkboxes → progress), AI Mentor (chat + fallback + clear), README + video | Demo path cannot break |
| **P1 — should work** | Onboarding incl. Unsure/Explore quiz, Project Hub, My Progress, toasts everywhere, responsive layout | Build after P0 is green |
| **P2 — polish, cut freely** | Career Prep tab content depth, header quick-search, notifications dropdown, assessment hints, badge animations, sidebar collapse | Only if time remains |

### 8. Success metrics (hackathon)
A judge can: open the app → see Alex's populated dashboard in <5 s → finish an assessment → see gaps → get an AI plan → tick a task and watch progress change → chat with the mentor, all without console errors or dead buttons.

### 9. Demo script (≈3 min, for the video)
Dashboard (10s) → Career Explorer, set goal (20s) → Assessment, answer 3–4 quickly + submit (40s) → Skill Gap + generate AI plan (30s) → Roadmap, tick tasks, show progress change (40s) → Mentor, ask a suggested question + clear chat (30s) → Project Hub + Progress (20s) → theme toggle (5s).
