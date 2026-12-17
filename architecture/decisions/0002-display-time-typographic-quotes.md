# 0002. Display-time typographic quotes

- Status: accepted
- Date: 2026-12-17
- Deciders: user, agent
- Related: `architecture/handoffs/2026-12-17-quote-normalization.md`

## Context

Straight quotes and apostrophes read poorly next to typeset math. The corpus inherits straight marks from extraction even where the source books print directional ones. A count on the built site found straight marks in prose across 2,878 statements, 2,606 hints, 274 rubrics, and 72 audit notes, while only 16 occurrences were already curly.

## Decision

Convert quotes at display time in `src/lib/typographic-quotes.ts`, applied in `renderMd` and to audit note strings. The Markdown sources stay verbatim. Markup, math, and code segments are protected. Measurements such as 5' and 30" keep straight marks, and digit plurals such as 7's take a directional apostrophe.

## Consequences

- The stored corpus remains the verbatim transcription.
- The copy-prompt output keeps the raw straight marks, which suits an external tutor.
- The converter is heuristic. Unusual contexts can still be wrong, so a property check asserts that only quote characters ever change across every payload.

## Alternatives considered

- Editing the 3,257 Markdown sources would churn the corpus and invalidate the verbatim contract.
- A CSS-only approach has no reliable mechanism. No OpenType feature turns straight marks into directional ones, and KaTeX output is positioned glyph by glyph.
- Leaving it keeps straight marks beside typeset math.
