# Quote normalization ledger

Directional quotation marks and apostrophes across the site, following ADR 0002. The conversion runs at display time, which keeps the verbatim Markdown sources unchanged.

| ID | Task | Files | Status |
| --- | --- | --- | --- |
| T1 | Segment-aware quote converter | `src/lib/typographic-quotes.ts` | DONE |
| T2 | Apply it in the Markdown pipeline and to audit notes | `src/lib/problems.ts` | DONE |
| T3 | Apply it on the audit page | `src/pages/audit.astro` | DONE |
| T4 | Curl the help page quotes | `src/pages/help.astro` | DONE |
| T5 | Property check, leftover scan, build, browser pass | repository | DONE |

## Results

- The property check compared every rendered payload field against the pre-change snapshot. After removing quote characters and unescaping entities, zero differences remain, which means only quotes changed.
- The leftover scan finds zero straight quotes in rendered prose.
- Math primes are unmodified. A derivative-heavy page renders 36 primes as ′ and no directional apostrophes inside math.
- The browser shows directional marks on a statement (`“proof”`), the audit page (`rubric’s`), and the help page, with no straight marks on any of them.

## Notes

- Measurements such as 5' and 30" keep straight marks by design, and no such case occurs in rendered prose today.
- The earlier estimate of 72 prime-like prose expressions was an artifact of counting MathML annotations inside pre-rendered rubric HTML. With correct segmentation zero remain, which meant no source wrapping was needed.
- The copy-prompt output intentionally keeps the verbatim straight marks.

## Log

2026-12-17: converter added, verified, and recorded.
