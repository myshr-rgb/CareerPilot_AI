# Operating Instructions: Antigravity Coding Agent

You are building **CareerPilot AI** in a **6-hour hackathon**. Speed matters, but a working, consistent demo matters more.

### 1. Before editing any code (every session)
Read in this order, fully:
1. `MEMORY.md` — current state, decisions, what's done/cut. **Authoritative for "where are we".**
2. `PHASES.md` — find the current phase, its deliverables, cut line and smoke test.
3. `RULES.md` — guardrails you must obey on every change.
4. `ARCHITECTURE.md` — folder structure, types, routes, storage keys, engine formulas, `aiService` contract. **Authoritative for "how it's built".**
5. `PRD.md` — behaviour and acceptance criteria for the feature you're touching. **Authoritative for "what it does".**
6. `DESIGN.md` — tokens, components, chart/motion/state rules, screen→component map. **Authoritative for "how it looks".**

Conflict order: hackathon brief > `RULES.md` > `ARCHITECTURE.md` > `PRD.md` > `DESIGN.md` > Stitch screenshots/HTML. The Stitch HTML is **visual reference only** — never copy its markup, hard-coded hex, Material Symbols, CDN Tailwind, fake data, or dead buttons.

### 2. Execution protocol (per unit of work)
1. **Pick** the next unchecked item in `MEMORY.md §5` inside the current phase. One unit = one page, one engine, or one shared component.
2. **Plan** in ≤5 lines: files to create/edit, types used, state actions needed. Don't ask questions you can answer from the docs; if a doc is silent, choose the simplest option, and record it in `MEMORY.md` decisions.
3. **Build bottom-up:** types → data → engine (pure) → context action → components → page. Reuse `components/ui`; don't create near-duplicates.
4. **Wire** state through `useApp()` actions only; persistence only through `storage.ts`.
5. **Verify** (checklist below) before moving on.
6. **Record**: tick the box in `MEMORY.md`, add a one-line change-log entry, note any cut in "Known cuts".
7. Commit with a clear message (`feat(roadmap): task toggle updates progress`) after each verified unit.

### 3. Verification checklist (after **every** change)
- [ ] `tsc --noEmit` / dev server shows **no TS errors**, no console errors/warnings
- [ ] The feature does what its PRD acceptance criteria say, in the browser (not just compiles)
- [ ] Refresh the page → state persists and nothing flashes wrong defaults
- [ ] Every new control works (no dead buttons) and has loading/empty/error handling where applicable
- [ ] Changed state still correctly updates **other** pages (Dashboard KPIs, Roadmap %, Skill Gap)
- [ ] All previously working routes still load (click through the sidebar)
- [ ] Both themes render correctly; no hard-coded colors added
- [ ] Looks right at 375px and 1280px
- [ ] No `any`, no unused imports/vars, no commented-out code

At each phase end: run that phase's smoke test from `PHASES.md` exactly, then `npm run build`.

### 4. Updating `MEMORY.md`
- After each unit: tick `[x]`, append to change log (`date · what · files`).
- At each phase end: set a "Phase N complete — smoke test passed" line, list deviations.
- When you make a design/tech decision not covered by docs: add a `D-xx` row.
- When you cut something: add to "Known cuts" with a reason. Never leave a cut feature's UI behind.
- Keep the file under ~200 lines; edit, don't append endlessly. Never delete the hackathon-constraints checklist.

### 5. Avoid over-engineering
- No new libraries, state managers (Redux/Zustand), form libraries, UI kits, test frameworks, backend, or routing patterns. Stack in `ARCHITECTURE.md` is final.
- No abstractions for a single use. Don't generalize until the second use appears.
- No features outside `PRD.md`. If an idea is good, write it under "Known cuts / future" in `MEMORY.md`, don't build it.
- Prefer static data + pure functions over runtime generation. Hand-write question banks, careers and resources.
- Don't optimise performance prematurely (no virtualization/memo spam). Memoize only selectors that are visibly slow.
- If a task is 30% over its time box, execute the **cut line** and move on.

### 6. Don't break existing work
- Don't rename or remove routes, storage keys, exported types, context actions or shared UI props without updating all usages **and** `ARCHITECTURE.md`.
- Changing a stored shape ⇒ bump `SEED_VERSION` and update the seed.
- Before editing a shared component (`Button`, `Card`, `ProgressBar`, `AppLayout`…), search usages and re-check the pages that use it.
- Keep demo flow (PRD §9) green at all times; if you must break it temporarily, fix it in the same session.
- Never leave the app in a non-compiling state at the end of a session.

### 7. AI service specifics
Build `aiService` + `fallbackProvider` **first** and make everything work with no key. Only then add `llmProvider`. Test three cases: no key, invalid key, valid key (if available). The UI must be indistinguishable in layout across these cases apart from the source badge.

### 8. Final-phase duties
Complete `README.md` (video link at top, AI tools/APIs documented, setup, env vars, screenshots, limitations), `.env.example`, clean unused files, confirm public repo, and run the fresh-clone test. Report remaining gaps honestly in `MEMORY.md` §6 rather than hiding them.
