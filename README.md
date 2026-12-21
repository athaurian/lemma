<div align="center">
<img src="public/favicon.svg" alt="Lemma monogram" width="128">

# Lemma - Math Archive

[![Calculus 1](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.calc1&label=Calculus%201&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/calc1/)
[![Discrete Mathematics 1](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.dm1&label=Discrete%20Mathematics%201&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/dm1/)
[![Linear Algebra](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.alin&label=Linear%20Algebra&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/alin/)
[![Calculus 2](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.calc2&label=Calculus%202&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/calc2/)
[![Discrete Mathematics 2](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.dm2&label=Discrete%20Mathematics%202&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/dm2/)
[![all courses](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.total&label=all%20courses&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/)

</div>

Hi. This is my math archive.

It contains past-paper problems and typeset solutions for five university courses. Calculus 1 and Discrete Mathematics 1 cover material from after the midterm, while Linear Algebra, Calculus 2, and Discrete Mathematics 2 cover the entire semester. The scope for each course is outlined in "pipeline/scope.md".

- **Sources:** the SCeLE course archive, the course textbooks, and the MIT _Mathematics for Computer Science_ notes.
- **Stack:** Astro and KaTeX, strictly black and white, locally bundled Merriweather, Geist Mono, and Latin Modern fonts, no external assets.
- **Browse:** search and filter by topic, type, status, and verification, with previous and next navigation and keyboard shortcuts.
- **Papers and topics:** a paper index with per-paper question lists, and a Topics index with study roadmaps.
- **Progress:** solved and flagged marks plus display preferences are stored in the browser and exportable as JSON.
- **Verification:** every problem carries a verification badge, and `/audit` collects items flagged for human review.

## Local development

Requires Bun.

```bash
bun install
bun run dev
```

Build, verify, and preview:

```bash
bun run build
bun pipeline/scripts/verify_dist.mjs
bun run preview
```

Python 3, TeX, Poppler, and OCR are only needed to re-extract source material. See `pipeline/SCHEMA.md`.

## Deployment

Every push to `main` deploys to GitHub Pages at https://athaurian.github.io/lemma/ through `.github/workflows/deploy.yml`.

## Archive extraction

The incremental pipeline under `pipeline/` extracts problems from read-only source PDFs and resumes from the manifest without reprocessing unchanged units. Contracts are in `pipeline/SCHEMA.md`, and subagent rules are in `pipeline/SUBAGENT_PROTOCOL.md`.
