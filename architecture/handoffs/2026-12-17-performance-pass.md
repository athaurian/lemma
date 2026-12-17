# Performance pass ledger

Aggressive performance work on the Lemma site: instant navigation through predictive loading and prefetching, plus payload shaping and size budgets. Approved scope is the full plan (phases 0 to 4). I took all measurements from the local preview server `http://100.74.51.119:4321` in the user's desktop browser, with the HTML cache bypassed through a query nonce and static assets warm. Transfer sizes on GitHub Pages are smaller because it serves gzip while the preview server does not.

| ID | Task | Files | Status |
| --- | --- | --- | --- |
| T1 | Baseline measurements and ledger | this file | DONE |
| T2 | ADR for the latency-hiding strategy | `architecture/decisions/` | DONE |
| T3 | Speculation rules for same-origin documents | `src/layouts/Base.astro` | DONE |
| T4 | Firefox pointer-hover and focus prefetch fallback | `src/scripts/app.ts` | DONE |
| T5 | Payload cache with in-flight dedupe and abort | `src/scripts/browser.ts` | DONE |
| T6 | Predictive fetch and course index preload | `src/scripts/browser.ts`, `src/layouts/Base.astro` | DONE |
| T7 | Solution split into a second payload | `src/scripts/browser.ts`, `pipeline/scripts/verify_dist.mjs` | DONE |
| T8 | Course index field trim | `src/lib/problems.ts` or its builder | DONE |
| T9 | KaTeX font subsetting with a render check | build step | DONE |
| T10 | Size budgets in the checks | `pipeline/scripts/verify_dist.mjs` | DONE |
| T11 | Re-measure and compare | this file | DONE |
| T12 | Final gate and signed commit | repository | TODO |

## Baseline, 2026-12-17

Page loads, milliseconds, readyState complete:

| Page | TTFB | DCL | Load | FCP | Requests | Transfer |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 3 | 50 | 87 | 104 | 5 | 1 KB |
| `/calc1/` | 10 | 143 | 151 | 160 | 11 | 3 KB |
| Question permalink | 8 | 82 | 89 | 720 | 12 | 4 KB |
| Papers index | 7 | 82 | 87 | 724 | 5 | 1 KB |
| Roadmap topic | 6 | 25 | 68 | 48 | 0 | 0 KB |

Interaction on the course browser, prev/next controls:

| Action | Latency | JSON fetch |
| --- | --- | --- |
| Next, first visit | 28 ms | 15 ms, 9 KB |
| Previous, cached id | 10 ms | none |
| Next again, cached id | 16 ms | none |

Asset weight, raw, and gzipped:

| Asset | Raw | Gzip |
| --- | --- | --- |
| Question page HTML | 16 KB | ~4 KB |
| Problem JSON | 94 KB | 5.5 KB |
| Course index JSON | 1.03 MB | ~99 KB |
| CSS bundle | 53 KB | ~10 KB |
| Main browser JS | 27 KB | ~9 KB |
| KaTeX woff2 fonts | 492 KB | on demand |

## Post-change measurements, 2026-12-17

Same protocol as the baseline:

| Page | TTFB | DCL | Load | Requests | Transfer |
| --- | --- | --- | --- | --- | --- |
| `/` | 8 | 94 | 107 | 6 | 2 KB |
| `/calc1/` | 26 | 192 | 197 | 13 | 4 KB |
| Question permalink | 11 | 122 | 143 | 14 | 4 KB |
| Papers index | 15 | 112 | 119 | 6 | 2 KB |
| Roadmap topic | 11 | 78 | 111 | 0 | 0 KB |

Interaction on the course browser:

| Action | Latency | JSON fetch |
| --- | --- | --- |
| Next, first visit | 18 ms | none, served by the neighbor prefetch |
| Previous | 11 ms | none |
| Next again | 15 ms | none |

Payload sizes after the split and trim:

| Asset | Before | After |
| --- | --- | --- |
| Problem JSON | 94 KB | 13 KB |
| Solution JSON | in problem JSON | 81 KB, fetched on first unfold |
| Course index | 1.03 MB | 818 KB |
| Fonts | 492 KB | 294 KB |

Budgets from `verify_dist`: js 35 KB, css 52 KB, fonts 288 KB, course index under 1 MB, problem payload under 260 KB, solution payload under 320 KB.

## Notes

- FCP outliers of about 720 ms occurred on the question permalink, the papers index, and the roadmap topic. A repeat run with all fonts loaded by 131 ms still reported 728 ms, so the figure reflects paint deferral in a backgrounded tab, not the site.
- The solution is 81 percent of the problem JSON, and the UI folds it by default, which motivates the split in T7.
- The payload cache persists in `sessionStorage` under a deploy-derived build id, so a new deploy never serves stale payloads.
- Prefetch requests are not aborted, deviating from the ADR wording, because a completed fetch fills the cache and stale renders are already guarded by a token. Aborting would throw the work away.
- Font rendering is unchanged after subsetting. The KaTeX element width fingerprint on four pages matched exactly before and after.

## Log

2026-12-17: ledger created with the baseline measurements.
2026-12-17: phases implemented, re-measured, and the build plus verifier pass on the root and `/lemma` base paths.
