# Lemma - Math Archive

A static, offline-capable archive browser for Calculus 1 and Discrete Mathematics 1 past-paper problems.

- **Scope:** Post-midterm material only, as defined in `pipeline/scope.md`. Sources are the SCeLE course archive, the course textbooks, and the MIT _Mathematics for Computer Science_ notes.
- **Stack:** Astro for the static build and KaTeX for math typesetting.
- **Presentation:** Strict black and white with locally bundled Latin Modern fonts. No external assets load at runtime.

## Requirements

You need the following to run or build the site:

- **Bun:** Installs dependencies, runs the dev server, and runs the static build.
- **Tracked assets:** Fonts (`src/assets/fonts/`) and diagrams (`public/diagrams/`) are stored in the repository. A fresh clone builds after `bun install` with no extra asset setup.
- **Pipeline tools:** Python 3, TeX, Poppler, and OCR tooling are required only when you add or re-extract source material. See `pipeline/SCHEMA.md` for the full list.

## Local development

1. **Install JavaScript dependencies:**

   ```bash
   bun install
   ```

   Dependencies install into `node_modules/`.

2. **Start the dev server:**

   ```bash
   bun run dev
   ```

   Open the printed local URL and confirm the site loads.

3. **Build and verify the static output:**

   ```bash
   bun run build
   bun pipeline/scripts/verify_dist.mjs
   ```

   The build exits non-zero on any validation failure. The verifier rechecks the built `dist/` output and confirms that no external assets are referenced.

4. **Preview the built output:**

   ```bash
   bun run preview
   ```

   Open the printed preview URL to browse the built site.

## Project layout

The repository has the following parts:

| Path                    | Contents                                                                                                                                                         |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/content/problems/` | Tracked Markdown problem entries                                                                                                                                 |
| `src/content.config.ts` | Astro content collection and Zod schema                                                                                                                          |
| `src/pages/`            | By Paper and By Topic views, paper pages, problem permalinks, topic roadmaps, `/audit`                                                                           |
| `src/components/`       | Header, problem card, filter bar                                                                                                                                 |
| `src/scripts/app.ts`    | Progress tracking, filters, keyboard shortcuts, print modes                                                                                                      |
| `src/styles/global.css` | Black-and-white design system and print stylesheet                                                                                                               |
| `src/assets/fonts/`     | Locally bundled Latin Modern WOFF2 fonts                                                                                                                         |
| `public/diagrams/`      | Rendered TikZ SVGs and monochrome fallback crops                                                                                                                 |
| `pipeline/`             | Extraction pipeline, scope/schema docs, and taxonomy _(working data untracked, except `taxonomy.json`, `lib/problem_schema.mjs`, and `scripts/verify_dist.mjs`)_ |
| `.github/workflows/`    | GitHub Pages deployment workflow                                                                                                                                 |

## Topic roadmaps

Each post-midterm topic has a study roadmap at `/<course>/roadmap/<topic>`. A roadmap page contains:

- **Syllabus outcome:** The verbatim BRP outcome for the topic.
- **Prerequisites:** Earlier topics with links to their roadmaps where a roadmap exists.
- **Textbook sections:** The sections in scope for the topic.
- **Coverage:** Question counts, the difficulty split, and final exam appearances computed from the archive at build time.
- **Study checklist:** An ordered list of techniques to master before the final exam. Ticks persist in the browser like problem progress and travel with the Progress export.

## GitHub Pages

- **URL:** The live site is https://athaurian.github.io/lemma/.
- **Trigger:** Every push to `main` runs `.github/workflows/deploy.yml`.
- **Install:** Dependencies install with Bun from the locked versions.
- **Build:** Runs with `ASTRO_BASE=/lemma`, so asset and link URLs carry the project prefix.
- **Verify:** `pipeline/scripts/verify_dist.mjs` checks the built output before upload. The deploy fails if verification fails.
- **Publish:** `actions/deploy-pages` publishes `dist/`.
- **Local builds:** Keep the root base path, so local preview URLs stay unchanged.

## Archive extraction

- **Pipeline:** An incremental Python pipeline under `pipeline/` extracts problems from course and textbook PDFs.
- **Sources:** Read-only. Extraction never modifies the source archives.
- **Resuming:** Re-runs resume from the pipeline manifest without reprocessing unchanged units.
- **References:** `pipeline/SCHEMA.md` documents the pipeline for developers. `pipeline/SUBAGENT_PROTOCOL.md` covers the subagent authoring protocol.

## Export and import progress

Progress marks, display preferences, and roadmap checklist ticks are stored in the browser under `math_archive_state_v2`. The older progress-only entry `math_archive_progress_v1` migrates on first load. Open `Progress` in the header to see the JSON, then:

- **Storage:** One versioned entry stores progress, preferences, and roadmap ticks together.
- **Export JSON:** Downloads a `math_archive_state.json` backup containing all three.
- **Import JSON:** Pastes a backup back into the text area and applies it. Legacy progress-only backups are accepted and leave current preferences and ticks unchanged.
- **Clear:** Removes problem marks only. Roadmap ticks change by importing a backup.

## Verification badges and `/audit`

Every problem displays a verification badge in its header:

- **`[Rubric-Verified]`:** Transcribed from an official rubric or answer key.
- **`[Computed]`:** Independently checked by an automated script when no official rubric exists.
- **`[Unverified]`:** Self-derived proof or conceptual answer without an official key.

The `/audit` page collects items flagged for human review:

- **Illegible:** Source text that could not be read with confidence.
- **Rubric typos:** Suspected errors in official rubrics.
- **Unverified proofs:** Proofs with no official key and no automated check.
- **Diagram fallbacks:** Raster crops used where a vector recreation was not possible.
- **Proposed topics:** Topic slugs proposed during extraction that await confirmation.

See `pipeline/SCHEMA.md` for the verification tier rules.
