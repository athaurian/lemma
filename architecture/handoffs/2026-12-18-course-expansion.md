# Course expansion to semester 2

Adding Linear Algebra, Calculus 2, and Discrete Mathematics 2 to the site, and replacing the two-link course switcher with a disclosure menu. The expansion is a site-scope change only. Extraction for the three courses is a separate phase, recorded at the end of this handoff.

| ID | Task | Files | Status |
| --- | --- | --- | --- |
| T1 | Add the course registry and derive every course list from it | `src/lib/courses.ts`, `src/lib/problems.ts`, `src/lib/course.ts` | DONE |
| T2 | Replace the nav-bar switcher with a semester-grouped `<details>` menu | `src/components/CourseViewTabs.astro`, `src/styles/global.css` | DONE |
| T3 | Group the home page cards by semester | `src/pages/index.astro`, `src/styles/global.css` | DONE |
| T4 | Derive the route path generators from the registry | four `getStaticPaths` | DONE |
| T5 | Add the three courses to the taxonomy and the problem schema | `pipeline/taxonomy.json`, `pipeline/lib/problem_schema.mjs` | DONE |
| T6 | Add zero-course states and course-name lookup in the client script | `src/scripts/browser.ts` | DONE |
| T7 | Update the requirement spec, README, AGENTS.md, and the pipeline contract | `architecture/specs/requirements.md`, `pipeline/SCHEMA.md`, `pipeline/scope.md`, `README.md`, `AGENTS.md` | DONE |

## Registry shape

`src/lib/courses.ts` stores id, display name, and semester. The module stays free of `astro:content` imports because `src/scripts/browser.ts` imports it. `Course` and `COURSE_NAMES` moved out of `src/lib/problems.ts`, which re-exports them, and the imports in the pages and components kept working.

The switcher summary names the active course and keeps the active border. The panel lists every registry course under a semester heading, and `<details>` supplies the toggle, which keeps the control usable with keyboard focus and Escape and adds no client script.

## Scope boundary

The user chose full-semester scope for the three new courses, against the post-midterm invariant that `calc1` and `dm1` follow. The reasoning is in ADR 0004: the semester 2 archive contains material from earlier offerings, and the courses are upcoming instead of half-finished. `pipeline/scope.md` records the boundary, the BRP sources, the in-scope roots, and the exclusion rule for third-party personal work in the mirror trees.

The taxonomy gained 19 topic slugs: 8 for `alin`, 7 for `calc2`, and 4 for `dm2`, in each BRP's weekly order.

## Verification

- `bun run build && bun pipeline/scripts/verify_dist.mjs` passes with the three new courses at zero problems. The verifier is content-driven, so the empty courses build their pages and their course index JSON without a change.
- `bunx tsc --noEmit` passes, and biome check passes on the changed sources.
- Browser check on the preview server: the menu toggles by Enter, Space, and click, and every listed course resolves to a real route.
- Escape does not close a native `<details>` element in Chrome, which is the accepted tradeoff for keeping the menu script-free.
- The active course carries the border and `aria-current`, and the nav-bar height is unchanged at 49.2 px.
- Each new course page renders its zero states (`alin`: the empty-message line, 0 topic counts, and the empty papers line).
- The closed panel reports a layout box in Chrome's `::details-content`, but hit tests pass through it to the page, so it does not occlude content.
- The base-path build with `ASTRO_BASE=/lemma` was verified the same way, because the URLs in the menu and the home page are new.

## Extraction phase

Extraction starts with `dm2`, then `calc2`, then `alin`, per the user's decision. Before the first batch:

1. `pipeline/scripts/index_archive.py` requires the new source roots and the `COURSE_DIRS` map, including the two mirror trees and the `textbooks/` copies.
2. `calc2` weeks 1-2 repeat the derivative and integral techniques that `calc1` covers post-midterm. Settle the `duplicate_of` and `also_appeared_in` handling before overlapping units land, because the bloated-list defect in `backlog.md` is the reason to decide early.
3. The quiz solution sheets in the NPC Guide carry both problems and rubrics, which is the `combined_with_rubric` case the manifest already models.

## Log

2026-12-18: registry added and every course list derived from it, switcher replaced with a disclosure menu, home page grouped by semester, taxonomy and schema extended to five courses, zero states added, docs and ADR 0004 written, build and verifier green, dropdown measured in the browser.