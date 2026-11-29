# Engineering and Coding Guardrails (Antigravity)

### 1. TypeScript
1. `strict: true`. **No `any`** (use `unknown` + narrowing). Exception only with `// any-justified: <reason>` on the line.
2. All domain types live in `src/types/` and are imported, never redefined. Use string-literal unions for enums (`type Severity = 'critical' | 'moderate' | 'low' | 'strength'`).
3. Every function that crosses a boundary (storage, AI, engines) has explicit input/return types.
4. No non-null `!` assertions on data from storage/AI. Validate with small type guards.
5. Components: typed props interface, named exports, one component per file (small private subcomponents may share a file).

### 2. Component modularity
1. Pages orchestrate; **components render**; **engines (`src/utils/*Engine.ts`) compute**. No business logic (scoring, gap math, roadmap generation) inside JSX.
2. Max ~200 lines per component file; split beyond that.
3. Shared UI lives in `components/ui`; feature components in `components/<feature>`; never import page → page.
4. Styling via Tailwind tokens only (`bg-surface`, `text-muted`…). **No hard-coded hex** in components, except inside `useChartColors` / tokens file.
5. Data (careers, skills, questions, projects) lives in `src/data/`, never inline in components.

### 3. No dead UI
1. Every `<button>`, link, chip, tab, select and input must work or be **removed**. "Coming soon" buttons, `href="#"`, empty `onClick`, and decorative controls are forbidden.
2. If a feature is cut, delete its control. Don't disable-and-hide.
3. Destructive or progress-resetting actions (change goal, regenerate roadmap, clear chat, reset data) require `ConfirmDialog`.
4. Every async/AI action shows loading state, success/error feedback, and re-enables its control.
5. Final audit: click every control on every page before marking a phase done.

### 4. State and `localStorage`
1. All persistence goes through `utils/storage.ts` (`readKey<T>`, `writeKey<T>`), which wraps `try/catch`, JSON parse, and a type guard. **No raw `localStorage` calls elsewhere.**
2. Keys are namespaced and versioned: `careerpilot:v1:<slice>`. Changing a stored shape → bump `SEED_VERSION`.
3. **Safe hydration:** initialize state from storage inside the provider (lazy `useState` initializer or a `hydrated` flag); never write defaults before reading; render a skeleton until hydrated; guard everything with `typeof window !== 'undefined'`.
4. Do not store derived data (progress %, readiness, streak, severities, match %). Store facts (task ids done, answers, activity entries) and compute.
5. Write on state change via a single effect per slice (debounce chat/typing writes 300 ms). Cap chat at 50 messages, attempts at 10, activity at 365 days.
6. Mutations go through context actions (`toggleTask`, `setGoal`, `submitAssessment`…) that are pure and immutable (no in-place array mutation).

### 5. AI service boundary
1. UI code **only** imports from `services/ai/aiService.ts`. No `fetch` to an LLM anywhere else.
2. `aiService` calls `llmProvider` (if configured) with an 8 s timeout and 1 retry max, then **falls back** to `fallbackProvider` on: missing key, network/HTTP error, timeout, empty reply, or invalid structured output.
3. Every result is `{ ok: true, data, source: 'llm' | 'fallback' }`. The service **never throws** to the UI.
4. Structured outputs (improvement plan) are requested as JSON, parsed in `try/catch`, validated with a type guard; invalid → fallback.
5. Fallback is deterministic, uses real profile/gap/roadmap data (not canned lorem), and covers: next task, top gap, resources, interview prep, motivation, roadmap explanation, generic default.
6. Prompts live in `services/ai/prompts.ts`. Send only the needed context (goal, top 5 gaps, progress %, last 6 messages), never raw storage dumps.
7. Config from `import.meta.env.VITE_AI_PROVIDER | VITE_AI_API_KEY | VITE_AI_MODEL`. Never hard-code keys. Never log keys.
8. UI shows an honest badge ("AI" vs "Smart fallback") and the sidebar footer reflects the last result source.

### 6. Responsive and layout
Mobile-first Tailwind. Verify 375 / 768 / 1280. Sidebar → drawer under 1024. Grids collapse to 1 col under 768. No fixed pixel widths on containers; no horizontal page scroll; tables → stacked cards on mobile; touch targets ≥ 40px. Charts always inside a sized `ResponsiveContainer` parent.

### 7. Accessibility
1. Semantic elements (`nav`, `main`, `header`, `button`, `fieldset/legend` for MCQs). No clickable `div`s.
2. Visible `focus-visible` ring on all interactive elements. Full keyboard path for the quiz (arrow keys/Tab, Enter) and chat (Enter send, Shift+Enter newline).
3. Icon-only buttons have `aria-label`. Progress bars use `role="progressbar"` with `aria-valuenow`. Active nav `aria-current="page"`. Toasts `aria-live="polite"`. Modals trap focus, close on Esc, restore focus.
4. Contrast ≥ 4.5:1 for text in both themes; severity is never color-only.
5. Respect `prefers-reduced-motion`.

### 8. Error handling
1. Top-level `ErrorBoundary` with "Reset demo data" recovery.
2. Guard all `.find()` results and array index access; pages handle "career/skill not found" with an empty state.
3. Query params (`?career=`) validated against known ids; invalid → fall back to goal.
4. Never `console.log` in committed code; `console.error` only inside boundaries.
5. Defensive math: clamp percentages 0–100, divide-by-zero guards in all engines.

### 9. Process rules
1. Smallest change that satisfies the spec. No new dependencies beyond the approved stack without a note in `MEMORY.md`.
2. Don't rename routes, storage keys, or exported types once merged without updating `ARCHITECTURE.md`.
3. No dead code, commented-out blocks, or unused files at submission. `npm run lint` and `npm run build` must pass.
4. Copy text: plain, student-friendly, no fabricated statistics or company claims.
