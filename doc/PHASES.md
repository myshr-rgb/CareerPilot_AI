# CareerPilot AI — 6-Hour Execution Roadmap

Total 6:00. Each phase ends with a smoke test; **do not start the next phase until it passes.** If a phase overruns >20%, execute its **cut line**.

### Phase 1 — Core Scaffold & Navigation (0:00 – 1:15)
**Deliverables**
1. `npm create vite@latest` (react-ts); install `react-router-dom tailwindcss lucide-react recharts framer-motion` (+ `clsx`); Tailwind config with token mapping; fonts in `index.html`.
2. `index.css` with dark/light CSS variables; `ThemeProvider` + working toggle persisted.
3. `types/`, `data/constants.ts`, `utils/storage.ts` (safe read/write), `data/seed.ts` (Alex), `AppContext` with slices + selectors.
4. Shell: `AppLayout`, `Sidebar` (9 items + footer), `Header`, mobile drawer. Router with all 12 routes (stub pages using `PageHeader`) + `NotFoundPage`.
5. UI kit: `Button, Card, Chip, ProgressBar, StatCard, Modal, ConfirmDialog, Toast, EmptyState, Skeleton, ErrorBoundary`.

**Acceptance:** fresh load opens `/dashboard` with Alex in the header; every sidebar link navigates and highlights; theme toggle switches and persists after refresh; mobile drawer opens/closes; no TS errors.
**Smoke test:** clear localStorage → reload → lands on Dashboard stub with seeded user chip. Toggle theme → refresh → persists. Visit `/nope` → 404 page. Resize to 375px → no horizontal scroll.
**Cut line:** skip sidebar collapse, header search, notifications dropdown.

### Phase 2 — Dashboard + Career Explorer + Assessment + Skill Gap (1:15 – 3:15)
**Deliverables**
1. `matchEngine`, `skillEngine` (effective levels, gaps, readiness), `data/careers.ts` (8 careers), `data/skills.ts`.
2. **Dashboard** fully derived from state, Recharts weekly chart, all cards.
3. **Career Explorer**: 8 cards, filters/sort/search, hero, set goal (with confirm), Explore quiz modal.
4. **Assessment**: `data/questions.ts` (≥10 AI/ML questions + shared bank for others), quiz UI, matrix, flag, timer, submit confirm, results with Recharts, persistence + in-progress resume.
5. **Skill Gap**: radar, severity list, AI plan button (calls `aiService`; if Phase 3 isn't ready, temporarily use the fallback module directly through the same interface).

**Acceptance:** completing an assessment changes Dashboard skill bars, Readiness % and the Skill Gap list; changing goal in Explorer changes Dashboard goal card and Skill Gap target; all filters work.
**Smoke test:** Explorer → search "data" shows 2 cards; sort by salary reorders. Assessment → answer 10 → results show per-skill bars → "View Skill Gap" shows updated severities. Refresh mid-quiz → answers retained.
**Cut line:** drop assessment hints and Live Pace panel; keep timer simple or optional; Explore quiz → 4 questions.

### Phase 3 — Roadmap + AI Mentor + Secondary Views + Theme/Toasts (3:15 – 4:45)
**Deliverables**
1. `roadmapEngine` + **Roadmap page**: phases, checkboxes, progress, milestones, badges, projected date, capstone link, resource links.
2. `services/ai/*` (provider interface, `llmProvider`, `fallbackProvider`, `aiService`), **Mentor page**, compact chat on Roadmap, suggested questions, clear chat.
3. **Onboarding** (4 steps + demo shortcut + Unsure branch).
4. **Project Hub**, **My Progress**, **Career Preparation**, **My Profile** (edit, regenerate prompt, reset, start fresh).
5. Toast wiring for all P0 events; empty states.

**Acceptance:** ticking a task updates Roadmap %, milestone count, Dashboard KPIs, weekly chart (activity), Progress page — instantly and after refresh. Mentor replies with **no API key** and with a **bad API key** (fallback, no error shown).
**Smoke test:** tick 3 tasks → Dashboard "Weekly Hours" rises. Mentor: click a suggestion → reply appears with source badge; Clear chat → empty state with suggestions. Set `VITE_AI_API_KEY=bad` → still replies. Profile → Reset to Alex demo → state restored. Onboarding as new user → lands on Dashboard with a generated roadmap.
**Cut line (in order):** Career Prep depth → Progress extra charts → notifications dropdown → badge animations → Project Hub drawer (use inline expand).

### Phase 4 — Final QA, Demo Video, README, Repo (4:45 – 6:00)
1. **QA (35 min):** run the checklist below; fix only bugs (no new features).
2. **README (15 min):** video link placeholder at top, features, stack, AI tools/APIs, setup, env vars, screenshots, limitations.
3. **Video (15 min):** record following the PRD demo script (screen + voice, ≤3 min), upload (YouTube unlisted / Drive with public link), **paste link in README**.
4. **Repo (10 min):** `.env.example`, `.gitignore`, remove unused files, `npm run build` passes, push to public repo, **fresh-clone test** in a new folder without `.env`.

**Final QA checklist**
- [ ] Every sidebar route loads; no console errors or React warnings
- [ ] Every button/link/chip on every page does something (click-through audit)
- [ ] Demo script runs end-to-end twice in a row
- [ ] Refresh on each route keeps state and doesn't 404 (Vite SPA fallback ok in dev)
- [ ] Dark + light theme both readable; charts recolor
- [ ] 375 / 768 / 1280 widths OK
- [ ] No API key in repo or bundle history; `.env` ignored
- [ ] Empty/new-user path (Start fresh → Onboarding → Dashboard) works
- [ ] `npm run build` + `npm run lint` clean
