# Illegible repair pass ledger

A pass over all 16 problems carrying `[ILLEGIBLE]` markers, run in six parallel subagent groups on 2026-12-17 with the pdf-tools plugin at tool contract version 4 and calpdf 0.3.0. Each group rendered its source regions, cross-checked with layout spans, rules, text layers, and hosted math-OCR where a render was ambiguous, then updated its problem files and verification scripts.

| ID | Task | Files | Status |
| --- | --- | --- | --- |
| T1 | Worksheet 11 q03, q04, q05 (18 markers) | problem files plus three verify scripts | DONE |
| T2 | Worksheet 08 q04 (14 markers) and quiz 07 q03 | problem files plus one verify script | DONE |
| T3 | Varberg c0366 q36, q37, q38 (Figures 22 to 24) | problem files, three TikZ figures, two verify scripts | DONE |
| T4 | Varberg c0268 q203, c0431 q027, q028 | problem files, one TikZ figure, one raster fallback, two verify scripts | PARTIAL |
| T5 | MCS-MIT c0264 q034, c0713 q10, q25 | problem files | PARTIAL |
| T6 | Fungsi slides q05, q06 | problem files plus four raster fallbacks | PARTIAL |
| T7 | Consolidate: regenerate audit, batch verify, build, commit | repository | DONE |

## Result

12 of the 16 problems are fully repaired and carry no marker. Every repaired file passes `pipeline/verify_problem.mjs`, and each new verification script exits 0.

## Remaining markers

| Problem | Reason |
| --- | --- |
| `calc1-notes-varberg-calculus-c0431-q028` | Figure 3 labels and point E were recovered, but the relations that define x and y are still undetermined. The source figure is embedded as a raster fallback. |
| `dm1-notes-mcs-mit-c0264-q034` | The source PDF itself draws only `{{{{,}}}}`, so the inner set elements do not exist in the document. Recovering them would mean inventing them. |
| `dm1-slides-fungsi-q05` | The candidate diagrams are embedded as monochrome fallbacks, but their element labels stay unreadable at the 300 dpi cap, so surjectivity cannot be decided. |
| `dm1-slides-fungsi-q06` | Same label limitation for the injective, surjective, or bijective classification. |

## Notes

- Figures were redrawn as TikZ where the geometry was measurable, and embedded as thresholded raster fallbacks otherwise, per the Diagram Artifact Contract.
- q37 of the Varberg figures keeps self-derived status because its computed centroid disagrees vertically with the book's printed answer by about 1.9 cm. Both values are recorded in its audit notes.
- The friction logs from the six groups are in `references/pdf-tools-feedback/`, indexed by `references/README.md`.
- `src/data/audit.json` lists 4 illegible entries after the pass, down from 16.

## Log

2026-12-17: pass launched, six groups completed, audit regenerated, batch verification and build passed.
