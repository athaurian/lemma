# URL normalization ledger

Phase 2 of the navigation work: mirror the site hierarchy in URLs. Approved decisions: full hierarchy (problems move too), and the current-question query parameter renames from `q` to `question` with legacy support.

| ID | Task | Files | Status |
| --- | --- | --- | --- |
| T1 | Move paper pages to `/{course}/papers/{slug}` and stub `/paper/{slug}` | `src/pages/[course]/papers/[slug].astro`, `src/pages/paper/[slug].astro` | DOING |
| T2 | Move problem pages to `/{course}/questions/{id}` and stub `/problem/{id}` | `src/pages/[course]/questions/[id].astro`, `src/pages/problem/[id].astro` | DOING |
| T3 | Update every internal link to the new URLs | `src/scripts/browser.ts`, `src/scripts/app.ts`, `src/components/QuestionSummary.astro`, `src/pages/audit.astro`, `src/pages/[course]/papers/index.astro`, `src/pages/[course]/roadmap/[topic].astro` | TODO |
| T4 | Rename `q` to `question`, still reading legacy `q` | `src/scripts/browser.ts`, `architecture/specs/requirements.md` | TODO |
| T5 | Add canonical link tags to every page | `src/layouts/Base.astro` | TODO |
| T6 | Extend `verify_dist` to check canonical pages and stubs | `pipeline/scripts/verify_dist.mjs` | TODO |
| T7 | Verify: `tsc`, Biome, root build, `verify_dist`, `/lemma` base build, browser pass | repo | TODO |

## Notes

- GitHub Pages cannot send redirects, so old URLs become static stubs with a canonical link, a meta refresh, a script redirect, and a visible fallback link.
- Problem ids already start with the course name, so the course for an id is derived by prefix (`courseOfId`).
- Nothing is committed until the user approves.

## Log

2026-12-17: ledger created from the approved Phase 2 decisions.
