# 0001. Latency hiding with speculation rules and a payload cache

- Status: accepted
- Date: 2026-12-17
- Deciders: user (approved phases 0 to 4), agent
- Related: `architecture/handoffs/2026-12-17-performance-pass.md`

## Context

The site is static on GitHub Pages and already transfer-light. The measured sizes are about 99 KB gzipped for the course index, 5.5 KB for a problem payload, 10 KB for the CSS bundle, and 9 KB for the main browser script. The remaining latency is round trips. Every page-to-page click is a full document load, every question selection is a fresh JSON fetch, and the 1 MB course index loads at boot with nothing overlapping it. The full baseline is recorded in the performance ledger.

## Decision

Hide the latency instead of rewriting the architecture.

1. Speculation Rules prerender same-origin documents with moderate eagerness, and a pointer-over or focus link prefetch covers browsers without the API.
2. An in-page payload cache (memory plus `sessionStorage`, keyed by build id) dedupes in-flight requests and aborts stale ones. Predictive fetch warms the next and previous question and the course index.
3. Payload shaping. The folded solution moves to a second payload, unused course index fields are trimmed, and the KaTeX fonts are subset.
4. Size budgets in the verification script guard the gains against regression.

## Consequences

- No SPA rewrite, so the existing scripts keep their multi-page assumptions.
- Prerendering executes page scripts in a hidden context, so every script must stay idempotent.
- `sessionStorage` adds a staleness risk, bounded by the build id in the cache key.
- A service worker stays out of scope. Offline use was not requested, and cache invalidation over the corpus is a maintenance hazard.

## Alternatives considered

- Astro `ClientRouter` or a full SPA would produce smoother transitions, but the regression risk across the existing scripts is high for the same perceived gain.
- Service worker caching would add offline and repeat-visit gains, with invalidation risk and no requested offline requirement.
- Doing nothing leaves two real round trips per interaction.
