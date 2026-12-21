<div align="center">
<img src="public/favicon.svg" alt="Lemma monogram" width="128">

# Lemma - Math archive

[![Calculus 1](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.calc1&label=Calculus%201&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/calc1/)
[![Discrete Mathematics 1](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.dm1&label=Discrete%20Mathematics%201&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/dm1/)
[![Linear Algebra](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.alin&label=Linear%20Algebra&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/alin/)
[![Calculus 2](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.calc2&label=Calculus%202&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/calc2/)
[![Discrete Mathematics 2](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.dm2&label=Discrete%20Mathematics%202&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/dm2/)
[![all courses](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fathaurian.github.io%2Flemma%2Fdata%2Fcounts.json&query=%24.total&label=all%20courses&style=flat-square&color=1f1f1f)](https://athaurian.github.io/lemma/)

</div>

Hi. This is my math archive.

It gathers mathematics learning materials, primarily from courses at the Faculty of Computer Science, Universitas Indonesia (Fasilkom UI), and preserves them for the long term. Exams, quizzes, and other course materials are transcribed in full. The original wording, numbering, and structure are kept. Individual problems are also indexed so they can be searched, browsed, and studied independently.

Every archived problem is accompanied by a typeset solution. When an original document includes a solution, it is also preserved verbatim as a Rubric Note, keeping the source material distinguishable from the accompanying solutions.

Materials come from Fasilkom UI course archives, including SCeLE, course textbooks, lecture slides, open-access textbooks, and other educational references such as MIT's _Mathematics for Computer Science_ notes. The source documents remain the property of their authors, publishers, and institutions. This is a personal study archive, not a publication, and it is not intended for wide distribution. Rights holders can reach the maintainer through the repository.

## Explore the archive

- **Search and browse:** Find problems by keyword and filter by topic, material type, status, and verification. Navigate between problems with previous and next controls or keyboard shortcuts.
- **Papers:** Browse the original materials through a document index, with a list of their individual questions.
- **Topics:** Explore mathematical subjects through a topic index and study roadmaps.
- **Solutions and notes:** Read typeset solutions alongside original Rubric Notes where available.
- **Progress:** Mark problems as solved or flagged. Progress and display preferences are saved in your browser and can be exported as JSON.
- **Verification:** Each problem has a verification status. Items flagged for human review are collected in the `/audit` view.

## Course coverage

The archive currently covers five university courses. Calculus 1 and Discrete Mathematics 1 cover material from after the midterm, while Linear Algebra, Calculus 2, and Discrete Mathematics 2 cover the entire semester.

## For maintainers

### Local development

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

The build has two stages. `bun run build:data` writes the runtime JSON corpus and keeps a manifest of source hashes. An unchanged corpus is skipped, and a content edit re-renders only the changed problems.

`bun run build:ui` renders the pages and shell, links the cached data into `dist/`, and subsets fonts. It also removes legacy WOFF/TTF fonts and minifies diagrams. `bun run build` runs both stages. A UI-only change can run `bun run build:ui` without repeating the data build.

Python 3, TeX, Poppler, and OCR are only needed to re-extract source material. See `pipeline/SCHEMA.md`.

### Deployment

Every push to `main` deploys to GitHub Pages at <https://athaurian.github.io/lemma/> through `.github/workflows/deploy.yml`.

### Archive extraction

The incremental extraction pipeline under `pipeline/` processes read-only source PDFs and resumes from its manifest without reprocessing unchanged units. Its contracts are documented in `pipeline/SCHEMA.md`, and subagent instructions are in `pipeline/SUBAGENT_PROTOCOL.md`.
