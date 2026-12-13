# Lemma - Math Archive

A static, offline-capable archive browser for Calculus 1 and Discrete Mathematics 1 past-paper problems. Problems are drawn from the SCeLE course archive in `~/Documents/university/`, from the course textbooks in `~/Library/`, and from the MIT Mathematics for Computer Science notes. Only post-midterm material is in scope, as defined in `pipeline/scope.md`.

The site is built with Astro and KaTeX and renders in strict black and white with locally bundled Latin Modern fonts.

## Requirements

- `bun` for package management and scripts
- Python 3 with the pipeline virtual environment (`pipeline/.venv`), which contains `sympy`, `Pillow`, `PyMuPDF`, `pypdf`, and `PyYAML`
- `pdflatex` or `latex` with `dvisvgm` for TikZ diagrams
- `pdftotext`, `pdfinfo`, `pdftoppm` from poppler
- `tesseract` and `ocrmypdf` for scanned pages

## Run the site

```bash
bun install
bun run dev      # local dev server
bun run build    # static build into dist/
bun run preview  # serve the built site
```

The build fails on any invalid problem frontmatter, any KaTeX error, and any TypeScript error.

## Project layout

| Path | Contents |
| --- | --- |
| `src/content/problems/` | One Markdown file per problem |
| `src/content.config.ts` | Astro content collection and Zod schema |
| `src/pages/` | By Paper and By Topic views, paper pages, problem permalinks, `/audit` |
| `src/components/` | Header, problem card, filter bar |
| `src/scripts/app.ts` | Progress tracking, filters, keyboard shortcuts, print modes |
| `src/styles/global.css` | The black and white design system |
| `public/fonts/` | Bundled Latin Modern WOFF2 fonts |
| `public/diagrams/` | Rendered diagrams (TikZ SVG or monochrome fallback crops) |
| `pipeline/` | Manifest, taxonomy, schema docs and all pipeline scripts |
| `pipeline/manifest.json` | Every indexed file and unit with its status |
| `pipeline/taxonomy.json` | Locked syllabus taxonomy for both courses |

## Re-running the pipeline

The pipeline is incremental. Add new files to the archive (never edit the archive in place), then:

```bash
# 1. Re-index the archive and pair rubrics (keeps existing unit statuses)
pipeline/.venv/bin/python pipeline/scripts/index_archive.py

# 2. Extract text, spans and OCR for units whose source changed
pipeline/.venv/bin/python pipeline/scripts/extract_sources.py

# 3. Regenerate per-unit dispatch briefs
pipeline/.venv/bin/python pipeline/scripts/make_dispatch.py

# 4. Run subagents on the pending units (see pipeline/SUBAGENT_PROTOCOL.md),
#    each updating the manifest when it finishes
pipeline/.venv/bin/python pipeline/scripts/update_manifest.py <unit_id> done '<json summary>'

# 5. Deduplicate across the corpus and regenerate the audit data
pipeline/.venv/bin/python pipeline/scripts/dedupe_and_audit.py

# 6. Build and verify
bun run build
bun pipeline/scripts/verify_dist.mjs
```

`index_archive.py` skips work already recorded in `pipeline/manifest.json`, and `extract_sources.py` skips units whose source files are unchanged (size and mtime fingerprints). A unit moves through `pending`, `in_progress`, `done`, `needs_review` or `failed`, so an interrupted run resumes from the manifest.

To validate a single problem file by hand:

```bash
bun pipeline/verify_problem.mjs src/content/problems/calc1-uas-2024-q01.md
```

## Export and import progress

Progress marks and display preferences are stored in the browser under `math_archive_state_v2`. The older progress-only entry `math_archive_progress_v1` is migrated on first load. Open `Progress` in the header to see the JSON, then:

- **Export JSON** downloads a `math_archive_state.json` backup containing progress and preferences.
- **Import JSON** pastes a backup back into the text area and applies it. Legacy progress-only backups are accepted and do not modify the current preferences.

## Scope and verification

Every problem carries a verification tier. `rubric-verified` means an official rubric exists and was transcribed. `computed-verified` means a `sympy` or Python check in `pipeline/verify/` passed with exit code 0. `self-derived` marks proofs without an official key, and the UI shows them with an `[Unverified]` tag.

Items that need a human look are listed on the `/audit` page: illegible source text, suspected rubric typos, unverified proofs, diagram fallbacks, and proposed topics.
