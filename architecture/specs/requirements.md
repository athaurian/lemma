# Product & Content Requirements: Lemma

Status: approved
Date: 2026-12-18
Owners: user, agent
Related ADRs: 0001, 0002, 0003, 0004

## Note on structure

This requirements document keeps its numbered section layout instead of the `## Scope` through `## Test plan` headings in the record convention. The numbered sections answer the same questions. Section 1 states the scope, section 2 states the non-negotiable set, section 3 states the content policy, and section 4 states the interfaces and the behavior.

## 1. Product Goal & Scope

Lemma is a static, offline-capable, strictly black-and-white, LaTeX-typeset archive browser for the five courses in the table below. It is built with **Astro + KaTeX**.

| Course | Id | Scope |
| --- | --- | --- |
| Calculus 1 | `calc1` | Post-midterm weeks of the tracked semester |
| Discrete Mathematics 1 | `dm1` | Post-midterm weeks of the tracked semester |
| Linear Algebra | `alin` | Full semester |
| Calculus 2 | `calc2` | Full semester |
| Discrete Mathematics 2 | `dm2` | Full semester |

- **Course registry:** `src/lib/courses.ts` defines the course ids, names, and listing order. `pipeline/scope.md` defines the topics, sources, and boundaries per course.
- **Scope for `calc1` and `dm1`:** Post-midterm material only, drawn from the post-midterm weeks of the tracked semester across every source kind in the problem definition table of `pipeline/scope.md`.
- **Scope for `alin`, `calc2`, and `dm2`:** Every week from week 1 through the final exam. The archive contains material from earlier offerings, and no live teaching plan exists yet.
- **Browsing modes:** Users must be able to browse **By Paper** (reconstructing each assessment or source unit in original order) and **By Topic -> Difficulty**.
- **Language policy:** The interface and all newly authored text are in English. Problem statements and official rubrics remain verbatim in their original language (Indonesian or English).

## 2. Non-Negotiable Product & Content Invariants

1. **Zero Silent Hallucination:** Unreadable symbols, cut-off bounds, or cropped figures must never be guessed. They must be flagged explicitly and surfaced on `/audit`.
2. **Verbatim Source Fidelity:** Original problem statements, sub-part labels, point weights, and official rubric wording stay verbatim in their original language (Indonesian or English) without translation.
3. **Explicit Verification Tiers:** Every problem must be classified as `rubric-verified` (official key transcribed), `computed-verified` (computable answer without a rubric, independently verified programmatically), or `self-derived` (proof or conceptual answer without a rubric, displayed with an `[Unverified]` tag). Official rubrics with suspected errors must be preserved verbatim alongside a correction note.
4. **Build-Time Correctness:** Every problem entry must pass Astro Content Collection validation (`src/content.config.ts`) and strict compile-time KaTeX rendering with zero errors.
5. **Strict LaTeX Monochrome Aesthetic:** Pure `#FFFFFF` background on pure `#000000` foreground with hairline `1px` rules. Typography is locally bundled Latin Modern serif at a `68ch` reading measure, with zero external CDN runtime dependencies. Quotation marks and apostrophes render directionally, while straight marks stay for measurements and math primes.
6. **Read-Only Source Archives:** Source archives are never modified, renamed, or deleted in place.

## 3. Content Policy & Calibration

- **Syllabus taxonomy:** Every problem must be tagged with 1–3 canonical slugs from `pipeline/taxonomy.json` for its course (primary topic first). Problems outside the locked syllabus use the closest valid slug plus `proposed_topics` for review on `/audit`.
- **Difficulty scale:** Each problem is rated `1`, `2`, or `3`.
  - `1` (**Routine**): Direct application of a single definition, formula, or rule.
  - `2` (**Standard**): Multi-step problem combining two or more techniques, non-trivial algebra, or standard induction/proof structure.
  - `3` (**Challenging**): Non-obvious proof strategy or delicate edge cases. Multi-topic synthesis or a conceptual trap.
- **Cross-corpus deduplication:** Recycled problems across papers or sources must never be deleted from their original paper. Instead, one canonical entry (preferring the newest `rubric-verified` instance) is linked to secondary occurrences so **By Paper** remains intact while **By Topic** can collapse duplicates.
- **Diagrams:** Source diagrams are reproduced as strictly monochrome vector SVGs matching all original labels, asymptotes, and notation, falling back to cleaned monochrome raster crops only when vector reproduction fails.

For exact source inclusion lists, see `pipeline/scope.md`. For frontmatter/manifest schemas, KaTeX rules, and pipeline execution, see `pipeline/SCHEMA.md`. For subagent tasking and execution steps, see `pipeline/SUBAGENT_PROTOCOL.md`.

## 4. Astro + KaTeX Site Specification

### 4.1 Visual Design System (Strict LaTeX Minimalism)

The site should look and feel like a freshly typeset LaTeX article printed on crisp white paper:

- **Palette:**

  - Background `#FFFFFF`, primary ink `#000000`, secondary subtle ink `#333333` (used sparingly for metadata), hairline borders `1px solid #000000` (and `#CCCCCC` for minor internal dividers), active filter/pill state = inverted `#000000` background with `#FFFFFF` text.

  - Zero colors anywhere else.

- **Typography:**

  - Bundle **Latin Modern Roman** (or Computer Modern Unicode Serif) WOFF2 web fonts locally in `public/fonts/` alongside KaTeX's bundled fonts, with zero external network calls.

  - Monospace (`Latin Modern Mono` or system `ui-monospace`) strictly for tiny metadata tags, keyboard shortcut badges, and `/audit` paths.

  - Main reading measure: `max-width: 68ch` centered, generous vertical rhythm, `1.65` line height, crisp math spacing.

- **LaTeX Environment Styling:**

  - Each problem block begins with bold theorem-like numbering: **Problem 1** _(UTS 2024 , 15 pts , Standard)_ followed by compact inline provenance tag: `[Rubric-Verified]`, `[Computed]`, or `[Unverified]` (bordered hairline tag for `[Unverified]` so it catches the eye cleanly without color).

  - Diagrams render centered with a subtle `1px solid #000` frame only when needed, strictly monochrome.

  - No rounded corners (`border-radius: 0`), no box shadows, no animations/transitions that slow down rapid keyboard navigation.

### 4.2 Navigation & Views

1. **Top Academic Header (minimalist, single bar + hairline rule):**

   - Course switcher: a disclosure menu that shows the active course and opens the course list, grouped by semester. The menu lists every course from `src/lib/courses.ts`, so a later semester adds one group.

   - Primary mode tabs: **By Paper** | **By Topic**

   - Quiet utility links on the right: `Random Unsolved` | `Print` | `Progress` (JSON Export/Import popover) | `Audit` (`/audit`)

2. **By Paper View:**

   - Clean index grouped by assessment, with a summary line for each:
     - Academic year and term
     - Assessment type
     - Problem count and total points (if available)
     - Personal solved count (such as `4 / 6 solved`)

   - Clicking an assessment opens the full reconstructed paper in exact original `question_number` order (such as `/{course}/papers/calc1-2024-1-uts`), with an optional top toggle to collapse/expand all solutions for review.

3. **By Topic -> Difficulty View:**

   - Groups problems under the locked syllabus order from `taxonomy.json`, sorted internally by `difficulty` (`1` -> `2` -> `3`), then newest year first.

   - Compact, single-row filter bar (pure text/hairline controls, no bulky forms):

     - **Search** input. Matching is case-insensitive, and every word must appear in the question text or metadata. The search text syncs to the `search` URL parameter and is not persisted.

     - **Topic** selector (All or specific syllabus topic).

     - **Difficulty** toggles (`1 Routine` | `2 Standard` | `3 Challenging`).

     - **Type** toggles (`Exam` | `Quiz` | `Worksheet` | `Other`, covering textbook exercises, slides, and lecture notes).

     - **Status** filter (`All` | `Unseen` | `Solved` | `Flagged`).

     - **Verification** filter (`All` | `Verified only` | `Needs review only`, where needs review means an illegible statement or a self-derived solution).

     - **Deduplicate** checkbox (checked by default in Topic view: collapses `duplicate_of != null` entries while showing a subtle _"Also in 2022 Quiz 3"_ note on the canonical problem).

4. **Topic Roadmaps (`/<course>/roadmap/<topic>`):**

   - One study page per post-midterm topic slug, linked from the Topics index, the home course cards, and the previous and next topic in syllabus order. `calc1` carries 4 roadmaps and `dm1` carries 6, and the three semester 2 courses carry none yet.

   - Each roadmap states the verbatim syllabus outcome, prerequisite topics (linked where a roadmap exists), the in-scope textbook sections, archive coverage with a difficulty split and final exam appearances computed at build time, an ordered technique checklist, and common pitfalls. Checklist items render with KaTeX.

   - Checklist ticks persist in `math_archive_state_v2` under the `roadmap` field and travel with the Progress export and import. Legacy progress-only imports leave stored ticks unchanged.

5. **Single-Problem Permalink (`/{course}/questions/<id>`):**

   - Clean permalink for every individual problem (used by `Random Unsolved`, `/audit` links, and cross-problem `references`). The earlier `/problem/<id>` URL remains as a static redirect stub with a canonical link, and the current-question query parameter is `question`.

### 4.3 Interactive Features (Zero-Bloat Client JS)

Keep client JavaScript minimal and dependency-free (vanilla TypeScript modules or a single tiny island):

1. **Progressive Disclosure:**

   - Solutions, hints, and rubric notes are collapsed by default behind minimalist inline text toggles: `[Hint]` `[Solution]` `[Rubric Notes]` (only shown if rubric notes exist).

   - For MCQs: render choices interactively so clicking a choice lets you attempt it, with a `[Check Answer]` button that only reveals correctness when clicked (or when `[Solution]` is opened).

2. **Local Progress and Preferences Tracking (`localStorage`):**

   - Per-problem state (`unseen`, `solved`, or `flagged`) and display preferences are persisted under `math_archive_state_v2`, migrating any legacy `math_archive_progress_v1` data on first load without overwriting current preferences. Roadmap checklist ticks share the same entry under the `roadmap` field, which older exports may omit.

   - Compact inline controls on each problem header: `[Mark Solved]` / `[Flag]`.

   - Export/Import JSON controls inside the `Progress` modal/panel so progress can be backed up or moved between browsers.

3. **Random Unsolved Drill:**

   - Clicking `Random Unsolved` picks a random problem matching the **currently active** course and filter criteria whose local status is not `solved` (falling back gracefully with a clear notice if all matching problems are solved).

4. **Keyboard Shortcuts:**

   - Active whenever focus is not inside an `<input>`, `<textarea>`, or `<select>`:

     - `j` / `k`: Focus & smoothly scroll to next / previous visible problem (with a crisp left-margin `2px solid #000` active indicator)

     - `h`: Toggle `[Hint]` on active problem

     - `s`: Toggle `[Solution]` on active problem

     - `r`: Toggle `[Rubric Notes]` on active problem

     - `d`: Toggle `Solved` status on active problem

     - `f`: Toggle `Flagged` status on active problem

     - `x`: Jump to `Random Unsolved`

     - `?`: Toggle minimalist keyboard shortcut reference overlay

5. **Print-to-PDF Stylesheet (`@media print`):**

   - Clicking `Print` opens a tiny minimalist print bar offering two modes before invoking `window.print()`:

     - **Worksheet Mode (Problems Only):** Hides all hints, solutions, and rubric notes. Adds clean writing space or a compact problem listing.

     - **Answer Key Mode (Solutions at End):** Prints all filtered problems first, inserts a clean page break, then prints the matching solutions numbered cleanly at the back.

   - `@media print` hides all interactive chrome. It preserves crisp KaTeX rendering and vector SVGs, and sets `break-inside: avoid` on diagrams and short problem headers (`break-after: avoid`).

6. **`/audit` Page:**

   - Dedicated minimalist diagnostic table showing:

     - Pipeline stats (total source files, parsed units, total problems, breakdown by verification tier).

     - **Needs Manual Check** sections with direct `/{course}/questions/<id>` links:

       1. `[ILLEGIBLE]` problems (with exact file + page references).

       2. `rubric_typo_suspected` problems

       3. `self-derived` (`[Unverified]`) proofs

       4. `diagram_fallback` raster crops

       5. `proposed_topics` outside the initial syllabus

       6. Ignored or failed files from `manifest.json`.

7. **`/help` Page:**

   - Short static reference page for readers, linked from the footer. It explains the archive's labels and markers, where progress is stored, and where to report a problem.
