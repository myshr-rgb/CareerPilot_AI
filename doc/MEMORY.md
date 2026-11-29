# CareerPilot AI — Project Memory

> Read this first, update it last. Keep it short and true.

### 1. Snapshot
- **Product:** CareerPilot AI, AI career development platform for college students.
- **Event:** UnsaidTalks AI-Powered Career Development Platform hackathon, **6-hour build**, coded in **Antigravity**.
- **Stack:** React + Vite + TypeScript + Tailwind + Lucide + Recharts + Framer Motion + React Router. **No backend.**
- **Demo persona:** Alex Johnson (B.Tech CSE Yr 2; goal AI/ML Engineer; Python / HTML-CSS / Basic SQL; interests AI + Data Science; 2 hrs/day; 12 weeks).

### 2. Decisions log
| ID | Decision | Why |
|---|---|---|
| D-01 | Leather & Parchment palette is canonical; Ink Navy/Playfair spec discarded | All 5 screens use it |
| D-02 | Dark default, light theme via CSS variables | Header has a working toggle |
| D-03 | All state in React context + `localStorage` (namespaced, versioned) | No backend in 6 hrs |
| D-04 | Derived values (progress, readiness, streak, severity) are **computed, never stored** | Avoids stale/inconsistent UI |
| D-05 | `aiService` = LLM provider → deterministic fallback; UI never calls a provider directly | Demo must never fail |
| D-06 | Roadmap/gap/match logic is deterministic TypeScript (not LLM) | Predictable, testable; LLM only adds text |
| D-07 | Assessment questions are hand-written static data, tagged by skill | Correct answers must be trustworthy |
| D-08 | Salaries shown as indicative **₹ LPA** ranges, labelled "indicative" | Audience is Indian students; avoid false precision |
| D-09 | Cut: leaderboard, peer percentiles, GitHub sync, voice, attachments, PDF export, DevContainer | Fabricated or non-functional in MVP |
| D-10 | All roadmap tasks are toggleable; "Active" = first incomplete phase | Simpler, fewer demo bugs than locking |
| D-11 | Roadmap page embeds compact `MentorChat`; `/mentor` is the full page | One component, two layouts |
| D-12 | LLM key is client-side (`VITE_AI_API_KEY`) — acceptable for hackathon only, never committed | No backend; documented in README |

### 3. Seed data rules
- On first load, if `careerpilot:v1:seeded` ≠ `SEED_VERSION`, write the **Alex Johnson** seed to all keys, set `onboarded=true`. App must open straight into a populated Dashboard.
- Seed contents: profile (above); self-rated levels Python 60, HTML/CSS 55, SQL 35 (others 0 or low); one completed AI/ML assessment attempt (≈5/10); roadmap for AI/ML (12 weeks) with phase 1 fully done and ~2 tasks done in phase 2 (≈25% overall); activity log covering the last 10 days **relative to today's date** (never hard-coded dates) giving a visible streak and a weekly chart with a peak day; 2 chat messages; projects: 1 completed, 1 in progress, rest not started; 2–3 unlocked badges.
- "Reset to Alex demo" (Profile) rewrites everything from seed. "Start fresh" clears all keys, sets `onboarded=false`, routes to `/onboarding`. Onboarding's "Use Alex demo profile" calls the same seed function.
- Corrupt/unparseable storage → catch, reseed, toast "Saved data was reset".
- Bump `SEED_VERSION` whenever a stored type changes shape.

### 4. Hackathon constraints (non-negotiable)
- [ ] Public GitHub repo, clean commit history, no secrets committed (`.env` ignored, `.env.example` present)
- [ ] `README.md` contains the **live screen-recording video link** (mandatory) near the top
- [x] `README.md` documents **AI tools/APIs used**: which LLM + model, where it's called (`src/services/ai/*`), fallback behaviour, and that Antigravity was used to build the app
- [x] README has: problem, features, tech stack, setup (`npm i && npm run dev`), env vars, screenshots, demo persona, known limitations
- [ ] App runs from a fresh clone with **no env vars** (fallback mode)
- Follow any additional rules in the official hackathon brief; if it conflicts with this file, the brief wins.

### 5. Build state tracker
**Phase 1 — Scaffold & Navigation (COMPLETE — smoke test passed)**
- [x] Vite + TS + Tailwind + deps installed, fonts loaded
- [x] Tokens/theme variables, light/dark switch
- [x] Router, `AppLayout`, Sidebar (9 items), Header
- [x] Types, constants, `storage.ts`, seed, `AppContext`
- [x] Toast, Modal/ConfirmDialog, EmptyState, Skeleton, ErrorBoundary
- [x] All 12 routes render a page shell, 404 page

**Phase 2 — Core flows (COMPLETE — smoke test passed)**
- [x] Dashboard
- [x] Career Explorer (+ match engine, goal change, Explore quiz)
- [x] Skill Assessment (question bank, quiz, results, persistence)
- [x] Skill Gap (engine, radar, list, AI plan + fallback)

**Phase 3 — Roadmap, Mentor, secondary (COMPLETE — smoke test passed)**
- [x] Roadmap engine + page (checkboxes → live progress)
- [x] `aiService` (LLM provider + fallback) + Mentor page + compact chat
- [x] Onboarding
- [x] Project Hub
- [x] My Progress
- [x] Career Preparation
- [x] My Profile (edit, reset, theme)
- [x] Toasts wired to all P0 events

**Phase 4 — Local cleanup, README and build verification complete; publication pending**
- [ ] Full smoke test (PHASES.md §Phase 4) passes, no console errors
- [ ] Responsive check (375 / 768 / 1280)
- [x] TypeScript, production build and lint pass
- [x] Submission README, dashboard screenshot and requested link placeholders added
- [ ] Demo video recorded, uploaded, link in README
- [x] Fresh local clone without .env: locked dependency install and production build passed
- [ ] Public repository visibility and hosted Vercel app verified

### 6. Known cuts / deferred
- Sidebar collapse deferred per Phase 1 cut line (using clean responsive mobile drawer + fixed desktop layout).

### 7. Change log
- 2026-11-29 · Phase 4 local submission work complete. Replaced the README, captured the dashboard, defaulted .env.example to keyless mode, verified Git ignore rules and removed unreferenced code. TypeScript, lint, production build and fresh local clone build passed. Checked production routes and a keyless mentor reply in Edge. Vite reports a main-chunk size warning. Video and Vercel URLs remain placeholders. Exhaustive final click-through and public hosting verification remain open.
- 2026-11-29 · Phase 3 complete. Verified three roadmap toggles, persisted completion and weekly hours, mentor suggestions and clear, Alex reset, and fresh onboarding via the six-question interest quiz in headless Edge. Checked secondary routes, project milestones, profile regeneration, theme persistence, corrupt JSON recovery, and overflow at 375/768/1280 px. Build, standalone TypeScript, and lint passed. A separate bad-key build used intercepted HTTP 401 and stalled requests to verify fallback and the 8-second deadline. Personalized mentor guidance stays local. With a provider configured, users may explicitly send only their composed question to the named provider.
- 2026-11-29 · Phase 2 verification passed in Chromium against the production bundle. Fixed Explorer search and goal navigation, short question pools, assessment expiry and draft validation, career-specific gap previews, and improvement-plan validation. Verified quiz refresh, single expiry submission, per-skill results, Dashboard readiness updates, and fallback plan generation. Build and standalone TypeScript checks passed.
- 2026-11-29 13:00 · Phase 1 Complete: Scaffolded Vite+TS+Tailwind, design tokens, safe storage, seed builder, pure engines, AppContext, full UI kit, layout shell, 12 routed pages, 404 page, build passed with zero errors · src/*, package.json, tsconfig.json
- 2026-11-29 13:30 · Phase 2 Complete: Built aiService boundary (LLM + fallback), wired Dashboard (derived KPIs, Recharts weekly activity chart, proficiency list), Career Explorer (search, filter, sort, match engine, quiz modal), Skill Assessment (quiz loop, keyboard support, question matrix, draft persistence, timer, Recharts results), and Skill Gap (radar chart, severity list, AI improvement plan) · src/components/{dashboard,careers,assessment,skillgap}/*, src/pages/*, src/services/ai/*
