# Navigation consolidation ledger

Task ledger for deduplicating the navigation system, from the audit on 2026-12-17. Approved decisions:

- Course switching moves into the course tabs bar and leaves the Questions sidebar.
- Audit stays in the header only and leaves the footer.
- Roadmap pages drop the breadcrumb and keep the prev/next row with its "All topics" index link.

Status: `TODO`, `DOING`, `DONE`, `VERIFIED` (change built and checked).

| ID | Task | Files | Status |
| --- | --- | --- | --- |
| T1 | Add the two-course switch to the course tabs bar | `src/components/CourseViewTabs.astro` | VERIFIED |
| T2 | Reduce the sidebar to filters: remove the course switch and Papers link | `src/components/TopicBrowser.astro` | VERIFIED |
| T3 | Remove the footer Audit link | `src/layouts/Base.astro` | VERIFIED |
| T4 | Remove the roadmap breadcrumb, keep prev/next and All topics | `src/pages/[course]/roadmap/[topic].astro` | VERIFIED |
| T5 | Give the Topics index count link an explicit affordance | `src/pages/[course]/topics/index.astro` | VERIFIED |
| T6 | Rename home card links to the tab nouns | `src/pages/index.astro` | VERIFIED |
| T7 | Content-level dedupe: drop the info Paper row and plain reference list, hide the self Permalink | `src/scripts/browser.ts` | VERIFIED |
| T8 | Move course-switch styles into the tabs bar and delete dead CSS rules | `src/styles/global.css` | VERIFIED |
| T9 | Verify: `tsc`, Biome, root build, `verify_dist`, `/lemma` base build, preview pages | repo | VERIFIED |
| T10 | Make the footer sticky and compact, matching the persistent toolbar pattern | `src/styles/global.css` | VERIFIED |
| T11 | Replace the footer Source text with an accessible inline GitHub mark | `src/layouts/Base.astro`, `src/styles/global.css` | VERIFIED |
| T12 | Align the sidebar top with the question panel and fix the sticky offset jump | `src/styles/global.css` | VERIFIED |
| T13 | Anchor the footer to the viewport bottom on short pages as well | `src/styles/global.css` | VERIFIED |
| T14 | Remove the Search eyebrow label above the search box | `src/components/TopicBrowser.astro` | VERIFIED |
| T15 | Match the loading skeleton to the 72ch question content column | `src/styles/global.css`, `src/components/QuestionBrowser.astro`, `src/scripts/browser.ts` | VERIFIED |
| T16 | Keep trailing punctuation attached to inline math | `src/lib/problems.ts`, `src/styles/global.css` | VERIFIED |
| T17 | Restore the full-width page under the flex body and fix the toolbar select width | `src/styles/global.css` | VERIFIED |

## Notes

- The working tree also carries the uncommitted search and filtering work from the same session. Nothing is committed until the user approves.
- `.sidebar-title` and `.topic-browser-head` CSS is already dead. `.sidebar-links`, `.course-switch`, `.course-link` and `.breadcrumb` become dead after T2 and T4.

## Log

2026-12-17: ledger created from the approved audit.

- 2026-12-17: T1-T8 implemented. `tsc` clean, Biome 23 warnings (all pre-existing CSS), root build 3382 pages with `verify_dist` OK, `/lemma` base build of the staged tree also passes `verify_dist`.
- 2026-12-17: Built HTML confirms two-course switch in the tabs bar with an active state on browser and paper pages, no sidebar Papers link, no footer Audit link, no roadmap breadcrumb, and the explicit arrow on Topics index count links.
- 2026-12-17: T9 verified. The change set stays uncommitted until the user approves.
- 2026-12-17: T10-T12 implemented. The footer is sticky at the bottom in a single compact line, the Source link is an inline GitHub mark with an accessible label, and the sidebar's first section aligns with the question toolbar. Root build 3382 pages with `verify_dist` OK. The `/lemma` base build was skipped because no new internal URL was added.
- 2026-12-17: T13-T14 implemented. Body is now a 100vh flex column with a growing main, so the footer sits at the viewport bottom on short pages while staying sticky on long ones. The Search heading is removed and the input keeps its own accessible label. Root build 3382 pages with `verify_dist` OK.
- 2026-12-17: T15 implemented. The skeleton is capped at the same 72ch column as `.question` with full-width paragraph lines, so nothing shifts horizontally when the question loads. Root build 3382 pages with `verify_dist` OK.
- 2026-12-17: T16 investigated. KaTeX emits an atomic inline box, so breaks before trailing punctuation are allowed. 22,193 adjacent math+punctuation pairs across about 3,090 files were at risk. A rehype pass now wraps each pair in a nowrap `math-punct` span, and a sibling-aware check of all built payloads finds 0 unwrapped adjacent pairs. Seven pairs with a literal space in the source (`$...$ ?`) remain and belong to the verbatim transcription, not this bug.
- 2026-12-17: T17 implemented. Live browser measurement showed `main.page` shrink-wrapping to 972px of a 1340px viewport because auto margins prevent flex stretch. `width: 100%` restores 1340px in both loading and loaded states, and the jump select is fixed at 18rem. Rebuild 3382 pages with `verify_dist` OK.
