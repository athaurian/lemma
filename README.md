<div align="center">
<img src="public/favicon.svg" alt="Lemma monogram" width="128">

# Lemma - Math Archive

</div>

Hi. This is my math archive for Calculus 1 and Discrete Mathematics 1 past-paper problems, drawn from the SCeLE course archive, the course textbooks, and the MIT *Mathematics for Computer Science* notes. Only post-midterm material is in scope, as defined in `pipeline/scope.md`.

It's built with Astro and KaTeX, renders in strict black and white with locally bundled Latin Modern fonts, and loads no external assets.

## Requirements

- **Bun** for dependency installation, the dev server, and the static build.
- **Pipeline tools** (Python 3, TeX, Poppler, and OCR) only when adding or re-extracting source material. See `pipeline/SCHEMA.md`.

## Local development

```bash
bun install
bun run dev
```

Build and verify the static output, then preview it:

```bash
bun run build
bun pipeline/scripts/verify_dist.mjs
bun run preview
```

## Features

- **Question browser:** search plus topic, type, status, and verification filters, with previous and next navigation and keyboard shortcuts.
- **Papers and topics:** a paper index with per-paper question lists, and a Topics index that opens study roadmaps for post-midterm topics.
- **Progress:** solved and flagged marks, display preferences, and roadmap checklist ticks are stored in the browser. Export or import them as JSON from Progress in the header.
- **Verification:** every problem carries a badge (Rubric verified, Computed check, or Self-derived), and the `/audit` page collects items flagged for human review.

## Deployment

Every push to `main` deploys to GitHub Pages at https://athaurian.github.io/lemma/ through `.github/workflows/deploy.yml`.

## Archive extraction

Problems are extracted from source PDFs by the incremental pipeline under `pipeline/`. Sources are read-only, and re-runs resume from the manifest without reprocessing unchanged units. Setup, schema contracts, and validation commands are in `pipeline/SCHEMA.md` for developers and `pipeline/SUBAGENT_PROTOCOL.md` for subagent authors.
