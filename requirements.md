# Master Prompt: Calculus 1 & Discrete Mathematics 1 Past-Paper Archive Browser

## 0. Configuration

- **`ARCHIVE_ROOT`:** `~/Documents/university/` (Read-only! Never modify, rename, or delete anything inside this directory.)

- **`PROJECT_DIR`:** `/data/projects/github/athaurian/lemma/`

- **`COURSES`:**

  - `calc_01` — Calculus 1

  - `md_01` — Discrete Mathematics 1

- **`MAX_CONCURRENT_SUBAGENTS`:** `10` (adjust down to `2` if local TeX compilation saturates CPU)

- **`UI_LANGUAGE`:** English

- **`CONTENT_LANGUAGE`:** Verbatim (preserve original Indonesian or English wording in problem statements and official rubrics; author new hints, metadata, and self-derived solutions in English)

## 1. Mission & System Architecture

You are the **Orchestrator Agent** running in **OpenCode**. Your job is to transform a complete SCeLE course archive for **Calculus 1** and **Discrete Mathematics 1** into a static, offline-capable, strictly black-and-white, LaTeX-typeset web application built with **Astro + KaTeX**.

The finished site must catalogue **every** past assessment problem in the archive—including **quizzes, midterms (UTS), finals (UAS), and official worksheets/tutorials**—and allow browsing either **By Paper** (reconstructing each original assessment in exact order) or **By Topic -> Difficulty**.

### Orchestration Model (OpenCode Rules)

1. **Keep Orchestrator Context Lean:** Do **not** read full PDFs, scanned images, or dozens of transcribed Markdown files directly into your own context window. Delegate all transcription, diagram compilation, and solution verification to isolated **subagents** invoked via OpenCode's subagent/task mechanism.

2. **File-Backed Resumable State:** Maintain all pipeline progress in `PROJECT_DIR/pipeline/manifest.json`. Every assessment unit has an explicit status (`pending`, `in_progress`, `done`, `needs_review`, `failed`). If execution is interrupted, resume cleanly from `manifest.json` without redoing completed units.

3. **Self-Contained Subagent Dispatches:** Subagents do not inherit full conversation history. Every subagent call must explicitly include:

   - The exact file paths for its assigned assessment pair (problem file(s) + matching rubric file(s), if any).

   - The paths to `pipeline/taxonomy.json`, `pipeline/SCHEMA.md`, and `pipeline/verify_katex.mjs`.

   - The complete **Subagent Operating Protocol** from **Section 4**.

4. **Batched Parallelism:** Dispatch at most `MAX_CONCURRENT_SUBAGENTS` subagents concurrently. After each batch completes, update `manifest.json`, verify outputs exist on disk, and check validation status before launching the next batch.

## 2. Non-Negotiable Invariants

Every agent (orchestrator and subagents) must strictly obey these six rules:

1. **Zero Silent Hallucination:** Never guess smeared exponents, cut-off integral bounds, blurry subscripts, or cropped diagrams. Insert an explicit `[ILLEGIBLE: <source_file>, page <n> — <brief description>]` marker in the Markdown body and set `has_illegible: true` in frontmatter.

2. **Verbatim Source Fidelity:** Preserve original problem statements, sub-part labels, point weights, and official rubric wording verbatim in their original language (Indonesian or English). Do not translate problem statements.

3. **Hard Verification Rule (`sympy` / Python):**

   - Every problem must carry an explicit `verification` status: `rubric-verified`, `computed-verified`, or `self-derived`.

   - Whenever an official rubric is absent and a problem (or sub-part) involves **any** calculation, simplification, limit, derivative, integral, series convergence, root-finding, combinatorics, recurrence, modular arithmetic, set/relation/function property, truth table, Boolean equivalence, or finite graph property, the subagent **must** write and run a Python verification script (`sympy` + standard library) and confirm exit code `0` before marking it `computed-verified`.

   - Pure proofs without a rubric must be marked `self-derived` and surfaced in the UI with a subtle `[Unverified]` indicator.

4. **Build-Time Correctness:** Every problem file must pass Astro Content Collection **Zod schema validation** and **compile-time KaTeX rendering** with zero errors (`strict` mode / `throwOnError: true`).

5. **Strict LaTeX Monochrome Aesthetic:** Pure `#FFFFFF` background, pure `#000000` foreground, hairline `1px` rules, Latin Modern / Computer Modern serif typography, `68ch` reading measure. No gradients, no drop shadows, no rounded SaaS cards, no colored accent palettes, no external CDN runtime dependencies.

6. **Clean Archive Isolation:** Treat `ARCHIVE_ROOT` as strictly read-only. Extract nested archives into `PROJECT_DIR/pipeline/unpacked/`.

## 3. Orchestrator Workflow

Execute the following phases in order. Do not skip verification gates between phases.

### Phase 0: Environment Preflight & Workspace Setup

1. Create `PROJECT_DIR` and subdirectories:

   - `pipeline/unpacked/`

   - `pipeline/work/`

   - `pipeline/verify/`

   - `pipeline/diagrams_src/`

2. Run a single preflight shell check for available tools:

   - Node.js (`node`, `npm`)

   - Python 3 (`python3`) + `sympy` + `PIL` (Pillow) + `pymupdf` (`fitz`) or `pypdf`

   - TeX toolchain (`pdflatex` or `tectonic`) + `dvisvgm`

   - PDF/image utilities (`pdftoppm`, `pdfinfo`, `pdftotext`, `magick` or `convert`)

   - Document/archive utilities (`unzip`, `7z` or `unrar`, `pandoc`, `libreoffice`)

3. If a non-fatal helper (e.g., `pymupdf` or `sympy`) is missing, install it into a local Python virtual environment (`PROJECT_DIR/pipeline/.venv`) or use the equivalent installed tool. If a critical binary (`pdflatex`/`tectonic` or `dvisvgm`) is unavailable, record that fact in `pipeline/preflight.json` and abort with a clear missing-dependency message before transcribing diagrams.

### Phase 1: Archive Indexing, Unpacking & Rubric Pairing

Write and run a Python indexing script (`pipeline/scripts/index_archive.py`) against `ARCHIVE_ROOT`:

1. **Unpack Archives:** Recursively extract `.zip`, `.rar`, `.7z`, and `.tar.*` files into `pipeline/unpacked/` preserving relative folder hierarchy so course/semester/week context is never lost.

2. **Convert Auxiliary Formats:**

   - Keep `.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`, and Moodle `.html`/`.htm` files directly inspectable.

   - Convert `.docx`/`.odt` assessments to PDF (via `libreoffice --headless --convert-to pdf`) and Markdown (via `pandoc`) into `pipeline/unpacked/_converted/` so both layout and text are available.

   - For `.pptx`/`.ppt` lecture slides, extract text outlines for syllabus taxonomy building (only inspect slides for problems if they are explicitly titled as practice/review problem sets).

3. **Deduplicate Files:** Compute SHA-256 hashes of all candidate files. Deduplicate exact byte duplicates; record duplicate paths in the manifest rather than processing them twice.

4. **Classify Every File:** Assign each file a `course` (`calc1`, `dm1`, or `unknown`) and a `role`:

   - `assessment_exam` (UTS / Midterm, UAS / Final, Make-up / Susulan)

   - `assessment_quiz` (Kuis / Quiz, Moodle quiz exports, online quiz PDFs/HTMLs)

   - `assessment_worksheet` (LTM, Tugas, Tutorial, Latihan Soal, Problem Set)

   - `rubric` (Solusi, Pembahasan, Kunci Jawaban, Rubric, Marking Scheme)

   - `syllabus` (SAP, RPS, Course Outline, Silabus)

   - `slides` (Lecture slides/notes — used for taxonomy extraction, not problem scraping unless marked as exercises)

   - `ignored` (Administrative announcements, attendance lists, grade sheets, empty templates, media files)

5. **Pair Assessments with Rubrics:** Match each assessment file with its corresponding rubric/solution file(s) using folder hierarchy, academic year/semester, exam/quiz number, and class/parallel code. If a single PDF contains both problems and solutions together, mark `combined_with_rubric: true`.

6. **Output `pipeline/manifest.json`:** Each assessment unit gets a deterministic `unit_id` (e.g., `calc1-2024-1-uts`, `dm1-2023-1-quiz-03`), source file path(s), paired rubric path(s), `status: "pending"`, and an `ignored_files` list for `/audit`.

### Phase 2: Locked Syllabus Taxonomy Extraction

Prevent inconsistent topic tags across subagents by locking a single canonical taxonomy before transcription begins:

1. Inspect `syllabus` files and `slides` titles/tables of contents for `calc1` and `dm1`.

2. Produce `PROJECT_DIR/pipeline/taxonomy.json` defining an ordered list of canonical topics for each course. Each topic entry must include:

   - `slug`: kebab-case English identifier (e.g., `limits-and-continuity`, `mathematical-induction`, `recurrence-relations`)

   - `title`: clean English display title (e.g., `Limits and Continuity`, `Mathematical Induction`)

   - `order`: syllabus sequence integer (`1`, `2`, ...)

   - `aliases`: list of English and Indonesian keywords/subtopics to guide subagents (e.g., `["induksi matematika", "strong induction", "structural induction"]`)

3. Subagents **must** select `topics` strictly from `taxonomy.json`. If a problem genuinely falls outside the syllabus taxonomy, the subagent assigns the closest valid slug plus an optional `proposed_topics: ["..."]` array for `/audit`.

### Phase 3: Early Astro Scaffold & Validation Contract

Before spawning subagents, initialize the Astro project in `PROJECT_DIR` so subagents validate against the real schema and KaTeX renderer immediately:

1. Initialize Astro (TypeScript, static output) with `remark-math`, `rehype-katex`, and `katex`.

2. Define the Zod schema in `src/content/config.ts` (exact fields in **Section 5**).

3. Write `pipeline/SCHEMA.md` documenting the exact Markdown file structure, frontmatter fields, allowed KaTeX subset, and TikZ template.

4. Write a fast CLI validator `pipeline/verify_problem.mjs <file.md>` that checks:

   - Frontmatter passes the exact Zod schema and every `topics` slug exists in `pipeline/taxonomy.json`.

   - Every `$...$` and `$$...$$` math block compiles cleanly under `katex.renderToString(..., { throwOnError: true, strict: "error" })`.

   - Every referenced diagram path exists in `public/diagrams/` and (if `.svg`) is valid non-empty XML.

   - Required sections (`## Problem`, `## Hint`, `## Solution`) are present and non-empty.

### Phase 4: Batched Subagent Transcription (OpenCode Subagents)

Iterate through all `pending` units in `pipeline/manifest.json` in batches of up to `MAX_CONCURRENT_SUBAGENTS`.

- Dispatch **one subagent per assessment unit** (1 exam, 1 quiz, or 1 worksheet + its paired rubric).

- Pass each subagent:

  1. Its `manifest.json` unit object.

  2. Paths to `pipeline/taxonomy.json`, `pipeline/SCHEMA.md`, and `pipeline/verify_problem.mjs`.

  3. The full **Section 4 Subagent Operating Protocol**.

- When a subagent returns its JSON completion summary, update `pipeline/manifest.json` (`done`, `needs_review`, or `failed`), log any skipped pages or unresolved issues, and continue until zero `pending` units remain.

- For any `failed` unit, retry once with targeted diagnostics before recording it in the audit report.

### Phase 5: Cross-Corpus Deduplication & Audit Aggregation

After all subagents complete, run an orchestrator post-processing script (`pipeline/scripts/dedupe_and_audit.py`):

1. **Duplicate / Recycled Problem Detection:**

   - Normalize problem statements (strip whitespace, formatting, and trivial numbering; compare token n-grams and mathematical expression similarity).

   - Identify exact or near-identical recycled problems across different years, quizzes, or exams (e.g., identical wording or identical structure with slightly changed constants).

   - **Never delete** a problem from its original past paper. Instead, elect one canonical entry (preferring the newest `rubric-verified` occurrence) and populate `also_appeared_in: ["<other-problem-id>", ...]` and `duplicate_of: "<canonical-id>"` on secondary occurrences so **By Paper** remains 100% intact while **By Topic** can collapse duplicates cleanly.

2. **Generate Audit Data:** Aggregate all of the following into `src/data/audit.json` and `pipeline/audit-report.md`:

   - Ignored or unclassifiable archive files from Phase 1.

   - Failed or partially parsed assessment units.

   - Problems with `has_illegible: true` (including exact `[ILLEGIBLE]` notes).

   - Problems with `verification: "self-derived"` (unverified proofs).

   - Problems with `diagram_fallback: true` (raster fallbacks where TikZ failed).

   - Any `proposed_topics` suggested by subagents.

   - Any rubric discrepancies noted during verification (`rubric_typo_suspected: true`).

### Phase 6: Build the Astro + KaTeX Application

Implement all pages, components, styles, client interactivity, print stylesheet, and `/audit` route according to **Section 6**.

### Phase 7: End-to-End Verification Gate

Before declaring completion, run all checks and fix every failure:

1. `npm run build` exits `0` with zero Zod schema errors, zero TypeScript errors, and zero KaTeX compilation errors.

2. Run a verification script over `dist/` confirming:

   - Every problem in `src/content/problems/` is indexed and reachable.

   - Zero broken diagram links (`/diagrams/...`).

   - Zero unrendered raw LaTeX error spans (`.katex-error`) anywhere in generated HTML.

   - All fonts and KaTeX assets are bundled locally (zero external Google Fonts / jsDelivr / unpkg requests).

3. If a headless browser (e.g., Playwright/Chromium) is available, run a smoke test verifying:

   - Course switcher, By Paper / By Topic views, filters, progressive toggles, `localStorage` persistence, and keyboard shortcuts work without console errors.

4. Print a concise final build report to the user summarizing total papers, total problems per course, verification breakdown (`rubric-verified` / `computed-verified` / `self-derived`), diagram counts (TikZ SVG vs B&W fallback), and any items requiring manual attention on `/audit`.

## 4. Subagent Operating Protocol

_(Orchestrator: include this entire section verbatim in every subagent task prompt.)_

You are a **Transcription & Verification Subagent**. You have been assigned **one assessment unit** (an exam, quiz, or worksheet, plus its paired official rubric if available).

### Step 1: Dual-Channel Reading (Never Trust Raw Text Extraction Alone)

- **PDFs:** Extract text with `pdftotext` or `pymupdf` _and_ render pages to PNG (`pdftoppm -png -r 250`) into `pipeline/work/<unit_id>/pages/`. Visually inspect the rendered PNGs for **every** page containing equations, limits, matrices, set notation, quantifiers, tables, diagrams, or handwritten/scanned content.

- **Scanned Images:** Inspect at full resolution. If rotated or skewed, deskew a working copy before reading.

- **Moodle HTML Quiz Exports:** Parse the DOM carefully to extract question stems, embedded images/MathJax/LaTeX source, MCQ choices, correct-choice markers, teacher feedback, and point weights. Do not accidentally leak the correct answer inside the question stem.

- **Multi-Part Problems:** Keep sub-parts `(a)`, `(b)`, `(c)` that share a common setup in a **single** Markdown file, preserving exact sub-part labels and per-part point weights. If a standalone problem explicitly refers to an earlier standalone problem (e.g., "Using your result from Problem 2..."), record the earlier problem's ID in `references`.

### Step 2: File Naming & Strict Verbatim Transcription

Create one Markdown file per problem at:
`src/content/problems/<unit_id>-q<NN>.md` (zero-padded two-digit question number, e.g., `calc1-2024-1-uts-q01.md`).

- Transcribe the problem statement **verbatim** in its original language (Indonesian or English). Do not translate or paraphrase.

- Convert all math into **KaTeX-compatible LaTeX**:

  - Inline math: `$ ... $`, display math: `$$ ... $$`.

  - Avoid unsupported LaTeX packages or custom macros (`\newcommand`, `\def`, `\cancel` unless configured, exotic `tabular` environments). Use standard environments: `aligned`, `cases`, `bmatrix`, `pmatrix`, `vmatrix`, `array`, `gathered`.

  - Never use raw Unicode math symbols when LaTeX commands exist (e.g., use `$\le$`, `$\ge$`, `$\neq$`, `$\in$`, `$\subseteq$`, `$\forall$`, `$\exists$`, `$\infty$`, `$\to$`, `$\iff$`).

- For **MCQs / True-False**: Store options in the structured `choices` frontmatter array (keeping option labels like `A`, `B`, `C`, `D` and KaTeX-valid text) and store the correct key in `correct_choice` so the UI keeps answers hidden until revealed.

- If any text or symbol is unreadable or cut off, write `[ILLEGIBLE: <filename>, page <n> — <reason>]` and set `has_illegible: true`. Never guess.

### Step 3: Diagrams (TikZ -> SVG Pipeline with Visual Check & Fallback)

Whenever a problem or solution includes a diagram (graph, tree, Hasse diagram, Venn diagram, finite automaton, 2D function plot, geometric figure, sign chart, etc.):

1. Author a minimal standalone LaTeX file in `pipeline/diagrams_src/<problem_id>-fig<k>.tex` using `\documentclass[dvisvgm]{standalone}` with `tikz` and/or `pgfplots` (`\pgfplotsset{compat=1.18}`), strictly monochrome black ink (`#000000`) on transparent/white background, matching all labels, arrows, asymptotes, shading patterns, and tick marks from the original figure.

2. Compile to SVG with vectorized TeX glyphs so fonts render identically everywhere:

   - `pdflatex -interaction=nonstopmode -output-directory=... <file>.tex` (producing `.dvi` via `latex` or compiling PDF/DVI cleanly -> `dvisvgm --no-fonts --exact-bbox ...`, or `latex` -> `dvisvgm --no-fonts --exact-bbox`). Ensure the output `.svg` contains `<path>` / vector elements and zero external font references.

3. **Mandatory Visual Verification:** Rasterize the compiled `.svg` to PNG (e.g., via `rsvg-convert`, `magick`, or `inkscape`/`cairosvg`) and visually compare it side-by-side against the cropped original diagram from the source page. Check:

   - Are all labels legible and non-overlapping?

   - Do curves, asymptotes, open/closed endpoints, directed edges, and node positions accurately match the original?

4. **Capped Retries & Clean Fallback (Max 3 Attempts):**

   - If compilation fails or visual inspection still reveals inaccuracies after 3 attempts (common for dense 3D multivariable sketches or messy handwritten drawings), crop the original diagram tightly from the high-DPI page PNG, apply contrast normalization and clean monochrome thresholding (pure black lines on pure `#FFFFFF` background), save as `public/diagrams/<problem_id>-fig<k>-fallback.png`, set `diagram_fallback: true` in frontmatter, and explain why in `audit_notes`.

5. Save accepted SVGs to `public/diagrams/<problem_id>-fig<k>.svg` and reference them cleanly in Markdown (`![Descriptive alt text](/diagrams/<problem_id>-fig<k>.svg)`).

### Step 4: Solution Authoring & Hard Verification Hierarchy

Every problem file must include:

- `## Hint` — A concise 1–2 sentence conceptual nudge in English (naming the theorem, identity, substitution, or proof technique to try) without spoiling the answer.

- `## Solution` — Complete, clear, step-by-step mathematical solution.

- `## Rubric Notes` — _(Only when an official rubric exists)_ Point breakdown, partial-credit criteria, common mistakes warned by graders, or alternative accepted methods verbatim from the rubric.

Follow this strict verification hierarchy:

1. **Tier 1 — `rubric-verified` (Official rubric/answer key available):**

   - Transcribe the official solution accurately and include grading points in `## Rubric Notes`.

   - Sanity-check computational final answers using a quick Python/`sympy` script. If you discover a genuine mathematical error in the official rubric, **keep the official rubric intact**, set `rubric_typo_suspected: true`, and append a clearly marked `[Verification Note: ...]` showing the SymPy-checked correction.

2. **Tier 2 — `computed-verified` (No official rubric, verifiable by Python/`sympy`):**

   - **Mandatory:** Write a standalone script `pipeline/verify/<problem_id>.py` using `sympy` (for limits, derivatives, integrals, series, extrema, Taylor polynomials, equations, matrices) or Python discrete-math verification (exhaustive truth tables, set/relation checks, recurrence simulation vs closed form, modular arithmetic, counting via brute force on small $n$ + symbolic check, graph property checks).

   - Execute `python3 pipeline/verify/<problem_id>.py` and confirm it passes all `assert` statements with exit code `0`.

   - Record `verification_script: "pipeline/verify/<problem_id>.py"` in frontmatter.

3. **Tier 3 — `self-derived` (No official rubric, pure proof or non-computable conceptual question):**

   - Write a rigorous, publication-quality proof (explicitly stating hypotheses, base cases, inductive hypotheses, quantifier scope, and edge cases).

   - If a proof admits sanity-checking on small examples or boundary values, run a Python check on examples while **still** tagging the problem `verification: "self-derived"` (never falsely mark an unverified general proof as `computed-verified`).

### Step 5: Tagging & Difficulty Calibration

- **Topics:** Assign 1–3 slugs strictly from `pipeline/taxonomy.json` matching the problem's course. Put the primary topic first.

- **Difficulty (`1`, `2`, or `3`):** Anchor strictly to this rubric:

  - `1` (**Routine**): Direct application of a single definition, formula, rule, or standard computation.

  - `2` (**Standard**): Multi-step exam problem combining 2+ techniques, non-trivial algebra/manipulation, or standard induction/proof structure.

  - `3` (**Challenging**): Non-obvious proof strategy, delicate edge cases, multi-topic synthesis, or tricky conceptual trap.

### Step 6: Self-Validation & Return Contract

Before finishing your task:

1. Run `node pipeline/verify_problem.mjs <file>` on every Markdown file you created. Fix every schema, KaTeX, or missing-asset error until all files exit `0`.

2. Return a concise JSON summary to the orchestrator containing: `unit_id`, `status` (`done` | `needs_review` | `failed`), `files_created`, `verification_counts`, `diagram_stats` (`svg` vs `fallback`), `illegible_flags`, and `notes`.

## 5. Content Schema (`src/content/config.ts`)

Every file in `src/content/problems/` must conform to this exact Astro Content Collection Zod schema:

```
---
id: "calc1-2024-1-uts-q01"
course: "calc1" # "calc1" | "dm1"
academic_year: "2024/2025"
term: "Odd" # "Odd" | "Even" | "Short" | "Unknown"
assessment_type: "uts" # "quiz" | "uts" | "uas" | "worksheet" | "other"
assessment_title: "UTS Calculus 1 (2024/2025)"
paper_slug: "calc1-2024-1-uts"
question_number: 1
question_label: "1" # Original label, e.g., "1", "2a-c", "Bonus"
points: 15 # Optional number or null
language: "id" # "id" | "en" | "mixed"
topics:
  - "limits-and-continuity"
proposed_topics: [] # Optional; only if outside locked taxonomy
difficulty: 2 # 1 | 2 | 3
question_format: "open" # "open" | "mcq" | "true-false" | "short-answer"
choices: [] # For MCQ/TF: [{ key: "A", text: "$0$" }, ...]
correct_choice: null # e.g., "B" or ["A", "C"] for multi-select
verification: "rubric-verified" # "rubric-verified" | "computed-verified" | "self-derived"
verification_script: null # Relative path in pipeline/verify/ if computed-verified
rubric_typo_suspected: false
source_files:
  - "Calc1/2024/UTS_Calc1_2024.pdf (p. 1)"
rubric_files:
  - "Calc1/2024/Rubrik_UTS_Calc1_2024.pdf (p. 1)"
references: [] # IDs of prerequisite problems if dependent
also_appeared_in: [] # Populated in Phase 5
duplicate_of: null # Populated in Phase 5 on secondary duplicates
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: [] # Short strings explaining fallbacks, illegible spots, or caveats
---

## Problem

<Verbatim problem statement here, with KaTeX math and diagram embeds.>

## Hint

<1-2 sentence conceptual nudge in English.>

## Solution

<Step-by-step solution.>

## Rubric Notes

<Optional: official grading breakdown and partial credit notes.>

```

## 6. Astro + KaTeX Site Specification

### 6.1 Visual Design System (Strict LaTeX Minimalism)

The site should look and feel like a freshly typeset LaTeX article printed on crisp white paper:

- **Palette:** Background `#FFFFFF`, primary ink `#000000`, secondary subtle ink `#333333` (used sparingly for metadata), hairline borders `1px solid #000000` (and `#CCCCCC` for minor internal dividers), active filter/pill state = inverted `#000000` background with `#FFFFFF` text. Zero colors anywhere else.

- **Typography:**

  - Bundle **Latin Modern Roman** (or Computer Modern Unicode Serif) WOFF2 web fonts locally in `public/fonts/` alongside KaTeX's bundled fonts—zero external network calls.

  - Monospace (`Latin Modern Mono` or system `ui-monospace`) strictly for tiny metadata tags, keyboard shortcut badges, and `/audit` paths.

  - Main reading measure: `max-width: 68ch` centered, generous vertical rhythm, `1.65` line height, crisp math spacing.

- **LaTeX Environment Styling:**

  - Each problem block begins with bold theorem-like numbering: **Problem 1** _(UTS 2024 , 15 pts , Standard)_ followed by compact inline provenance tag: `[Rubric-Verified]`, `[Computed]`, or `[Unverified]` (bordered hairline tag for `[Unverified]` so it catches the eye cleanly without color).

  - Diagrams render centered with a subtle `1px solid #000` frame only when needed, strictly monochrome.

  - No rounded corners (`border-radius: 0`), no box shadows, no animations/transitions that slow down rapid keyboard navigation.

### 6.2 Navigation & Views

1. **Top Academic Header (minimalist, single bar + hairline rule):**

   - Course switcher: **Calculus 1** | **Discrete Mathematics 1**

   - Primary mode tabs: **By Paper** | **By Topic**

   - Quiet utility links on the right: `Random Unsolved` | `Print` | `Progress` (JSON Export/Import popover) | `Audit` (`/audit`)

2. **By Paper View:**

   - Clean index grouped by `Academic Year / Term -> Assessment` (Exams, Quizzes, Worksheets), showing problem count, total points (if available), and personal solved count (e.g., `4 / 6 solved`).

   - Clicking an assessment opens the full reconstructed paper in exact original `question_number` order (e.g., `/paper/calc1-2024-1-uts`), with an optional top toggle to collapse/expand all solutions for review.

3. **By Topic -> Difficulty View:**

   - Groups problems under the locked syllabus order from `taxonomy.json`, sorted internally by `difficulty` (`1` -> `2` -> `3`), then newest year first.

   - Compact, single-row filter bar (pure text/hairline controls, no bulky forms):

     - **Topic** selector (All or specific syllabus topic)

     - **Difficulty** toggles (`1 Routine` | `2 Standard` | `3 Challenging`)

     - **Type** toggles (`Exam` | `Quiz` | `Worksheet`)

     - **Status** filter (`All` | `Unseen` | `Solved` | `Flagged`)

     - **Verification** filter (`All` | `Verified Only` | `Unverified Only`)

     - **Deduplicate** checkbox (checked by default in Topic view: collapses `duplicate_of != null` entries while showing a subtle _"Also in 2022 Quiz 3"_ note on the canonical problem)

4. **Single-Problem Permalink (`/problem/<id>`):**

   - Clean permalink for every individual problem (used by `Random Unsolved`, `/audit` links, and cross-problem `references`).

### 6.3 Interactive Features (Zero-Bloat Client JS)

Keep client JavaScript minimal and dependency-free (vanilla TypeScript modules or a single tiny island):

1. **Progressive Disclosure:**

   - Solutions, hints, and rubric notes are collapsed by default behind minimalist inline text toggles: `[Hint]` `[Solution]` `[Rubric Notes]` (only shown if rubric notes exist).

   - For MCQs: render choices interactively so clicking a choice lets you attempt it, with a `[Check Answer]` button that only reveals correctness when clicked (or when `[Solution]` is opened).

2. **Local Progress Tracking (`localStorage`):**

   - Per-problem state: `unseen` (default), `solved`, or `flagged`, persisted under a versioned key (`math_archive_progress_v1`).

   - Compact inline controls on each problem header: `[Mark Solved]` / `[Flag]`.

   - Export/Import JSON controls inside the `Progress` modal/panel so progress can be backed up or moved between browsers.

3. **Random Unsolved Drill:**

   - Clicking `Random Unsolved` picks a random problem matching the **currently active** course and filter criteria whose local status is not `solved` (falling back gracefully with a clear notice if all matching problems are solved).

4. **Keyboard Shortcuts:**

   - Active whenever focus is not inside an `<input>`, `<textarea>`, or `<select>`:

     - `j` / `k` — Focus & smoothly scroll to next / previous visible problem (with a crisp left-margin `2px solid #000` active indicator)

     - `h` — Toggle `[Hint]` on active problem

     - `s` — Toggle `[Solution]` on active problem

     - `r` — Toggle `[Rubric Notes]` on active problem

     - `d` — Toggle `Solved` status on active problem

     - `f` — Toggle `Flagged` status on active problem

     - `x` — Jump to `Random Unsolved`

     - `?` — Toggle minimalist keyboard shortcut reference overlay

5. **Print-to-PDF Stylesheet (`@media print`):**

   - Clicking `Print` opens a tiny minimalist print bar offering two modes before invoking `window.print()`:

     - **Worksheet Mode (Problems Only):** Hides all hints, solutions, and rubric notes; adds clean writing space or compact problem listing.

     - **Answer Key Mode (Solutions at End):** Prints all filtered problems first, inserts a clean page break, then prints the matching solutions numbered cleanly at the back.

   - `@media print` hides navigation chrome, filter bars, progress buttons, and interactive toggles; preserves crisp KaTeX rendering and vector SVGs; sets `break-inside: avoid` on diagrams and short problem headers (`break-after: avoid`).

6. **`/audit` Page:**

   - Dedicated minimalist diagnostic table showing:

     - Pipeline stats (total source files, parsed units, total problems, breakdown by verification tier).

     - **Needs Manual Check** sections with direct `/problem/<id>` links:

       1. `[ILLEGIBLE]` problems (with exact file + page references).

       2. `rubric_typo_suspected` problems.

       3. `self-derived` (`[Unverified]`) proofs.

       4. `diagram_fallback` raster crops.

       5. `proposed_topics` outside the initial syllabus.

       6. Ignored or failed files from `manifest.json`.

## 7. Deliverables & Final Output

When Phase 7 passes completely:

1. Ensure `npm run dev`, `npm run build`, and `npm run preview` all work cleanly from `PROJECT_DIR`.

2. Add a concise `PROJECT_DIR/README.md` explaining how to run the site locally, how to re-run the pipeline incrementally if new SCeLE files are added later, and how to export/import progress JSON.

3. Report the final summary statistics and highlight any high-priority items from `/audit`.
