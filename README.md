# Lemma - Math Archive

A static, offline-capable archive browser for Calculus 1 and Discrete Mathematics 1 past-paper problems. Problems are drawn from the SCeLE course archive, the course textbooks, and the MIT *Mathematics for Computer Science* notes. Only post-midterm material is in scope, as defined in `pipeline/scope.md`.

The site is built with Astro and KaTeX and renders in strict black and white with locally bundled Latin Modern fonts.

## Requirements

To run or build the site you need `bun` for dependency installation, the dev server, and the static build.

Untracked runtime assets (`public/fonts/` and `public/diagrams/`) are not stored in Git. Populate them from your local archive build or run the extraction pipeline before building.

Pipeline dependencies (Python 3, TeX, Poppler, and OCR tools) are only required when adding or re-extracting source material. See `pipeline/SCHEMA.md` for full pipeline setup.

## Run the site

1. Install JavaScript dependencies:

   ```bash
   bun install
   ```

2. Confirm `public/fonts/` and `public/diagrams/` exist in the workspace (otherwise diagram links and local Latin Modern fonts will fail verification)

3. Start the local dev server and verify the site loads at the printed local URL without console errors:

   ```bash
   bun run dev
   ```

4. Build the static site into `dist/` and verify the output (exits non-zero on invalid frontmatter, KaTeX errors, TypeScript errors, or broken diagram links):

   ```bash
   bun run build
   bun pipeline/scripts/verify_dist.mjs
   ```

5. Preview the built output locally:

   ```bash
   bun run preview
   ```

## Project layout

| Path                    | Contents                                                                        |
| ----------------------- | ------------------------------------------------------------------------------- |
| `src/content/problems/` | Tracked Markdown problem entries                                                |
| `src/content.config.ts` | Astro content collection and Zod schema                                         |
| `src/pages/`            | By Paper and By Topic views, paper pages, problem permalinks, topic roadmaps, `/audit` |
| `src/components/`       | Header, problem card, filter bar                                                |
| `src/scripts/app.ts`    | Progress tracking, filters, keyboard shortcuts, print modes                     |
| `src/styles/global.css` | Black-and-white design system and print stylesheet                              |
| `src/assets/fonts/`     | Locally bundled Latin Modern WOFF2 fonts                                          |
| `public/diagrams/`      | Rendered TikZ SVGs and monochrome fallback crops                                  |
| `pipeline/`             | Extraction pipeline, scope/schema docs, and taxonomy *(working data untracked, except `taxonomy.json`, `lib/problem_schema.mjs`, and `scripts/verify_dist.mjs`)* |
| `.github/workflows/`    | GitHub Pages deployment workflow                                                  |

## Topic roadmaps

Each post-midterm topic has a study roadmap at `/<course>/roadmap/<topic>`. A roadmap states the syllabus outcome, the prerequisite topics, the textbook sections in scope, and an ordered checklist of techniques to master before the final exam. Coverage counts, the difficulty split, and final exam appearances are computed from the archive at build time. Checklist ticks persist in the browser like problem progress and are included in the Progress export.

## GitHub Pages

The site deploys to GitHub Pages at `https://athaurian.github.io/lemma/`. Every push to `main` runs `.github/workflows/deploy.yml`, which installs dependencies with Bun, builds with `ASTRO_BASE=/lemma`, verifies the output with `pipeline/scripts/verify_dist.mjs`, and publishes `dist/` through `actions/deploy-pages`. Local builds keep the root base path, so the local preview URLs stay unchanged.

## Updating the archive

Problems are extracted from course and textbook PDFs by an incremental Python pipeline under `pipeline/`. Source archives are treated as read-only. Re-runs resume from the pipeline manifest without reprocessing unchanged units.

For pipeline setup, execution steps, schema contracts, and validation commands, see `pipeline/SCHEMA.md` (developers) and `pipeline/SUBAGENT_PROTOCOL.md` (subagent authors).

## Export and import progress

Progress marks, display preferences, and roadmap checklist ticks are stored in the browser under `math_archive_state_v2`. The older progress-only entry `math_archive_progress_v1` is migrated on first load. Open `Progress` in the header to see the JSON, then:

- **Export JSON** downloads a `math_archive_state.json` backup containing progress, preferences, and roadmap ticks.
- **Import JSON** pastes a backup back into the text area and applies it. Legacy progress-only backups are accepted and do not modify the current preferences.

## Verification badges and `/audit`

Every problem displays a provenance badge in its header:

- **`[Rubric-Verified]`:** Transcribed from an official rubric or answer key.
- **`[Computed]`:** Independently checked by an automated script when no official rubric exists.
- **`[Unverified]`:** Self-derived proof or conceptual answer without an official key.

Items flagged for human review are collected on the `/audit` page:

- Illegible source text
- Suspected rubric typos
- Unverified proofs
- Raster diagram fallbacks
- Proposed topics

See `pipeline/SCHEMA.md` for verification tier rules.
