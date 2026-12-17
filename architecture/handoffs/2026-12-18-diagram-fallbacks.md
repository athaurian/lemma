# Diagram fallback survey

Raster fallbacks for diagrams, following the report of broken low-resolution renders on `calc1-uas-2025-q02`.

| ID | Task | Files | Status |
| --- | --- | --- | --- |
| T1 | Survey every fallback against its embedded source raster | scratch script | DONE |
| T2 | Redraw `calc1-uas-2025-q02` as a vector TikZ figure | problem file, `public/diagrams/`, `pipeline/diagrams_src/` | REVERTED |
| T3 | Standardize figure display, centered with a height cap | `src/styles/global.css` | DONE |
| T4 | Extract the 14 skipped vector figures as SVG | problem files, `public/diagrams/` | DONE |
| T5 | Replace 11 vector-source raster fallbacks with exact SVG extraction | problem files, `public/diagrams/` | DONE |
| T6 | Audit the bounding boxes of the 14 remaining raster crops | problem files, `public/diagrams/` | DONE |
| T7 | Restore the destroyed shading in the UAS 2025 q05 and q06 fallbacks | `public/diagrams/` | DONE |

## Survey

Nineteen problems carry `diagram_fallback: true`, with 26 raster fallback images. A fallback cannot carry more detail than the raster embedded in its source PDF. The classification below uses the resolution of that embedded image.

| Class | Problems | Evidence |
| --- | --- | --- |
| Vector source, repairable by a high dpi render | 11 (`calc1-notes-varberg-calculus-c0318-q123` to `q132`, `c0431-q028`) | The source pages embed no raster image at all |
| Raster source below 250 ppi | 5 (`calc1-uas-2025-q02`, `calc1-uas-2025-q06`, `dm1-slides-fungsi-q05`, `dm1-slides-fungsi-q06`, `calc1-worksheet-12-q03`) | Embedded rasters of 128 to 227 ppi, upscaled exactly 3x into the fallback files |
| Adequate | 3 (`calc1-ti-04-q05`, `calc1-uas-2025-q03`, `calc1-uas-2025-q05`) | Embedded rasters of 549 to 570 ppi |

Tesseract on the fallback files at native size finds 0 to 6 words in most of them, so their labels are not reliably readable.

## Repairs

- `calc1-uas-2025-q02` keeps its raster fallback, whose 229x401 source at about 128 ppi is the ceiling. The TikZ redraw did not faithfully reproduce the original, so the SVG and its source stay unreferenced in `public/diagrams/` and `pipeline/diagrams_src/`.
- All figures share one display rule: centered, capped at the column width and at `min(70vh, 40rem)` tall, with the aspect ratio preserved. Before this, 20 of the 26 fallbacks displayed taller than 500 px at the desktop width, and `q02` displayed at 687x1203.

## Notes

- Upscaling a raster cannot add information, and the fallback files are already 3x upscales of their sources. The remaining repairs are high dpi renders where the source is vector, and redraws where it is not.
- The extraction route replaced the redraw route. A PDF region rendered as SVG keeps the original geometry and labels exactly, which makes extraction the default for every vector-source figure.
- The extraction pass reported these content discrepancies, which remain unchanged: `c0268-q43/q44` describe $y=x^2+1$ while the source figure is $y=x+1$, and `c0268-q47/q48` describe $y=x+1$ while the figure is $\frac{1}{2}x^2+1$. The answer keys agree with the figures.

## Log

2026-12-18: survey run, `q02` redraw reverted after review, figure display standardized, 25 figures extracted exactly as SVG across five delegated groups, 14 crop boxes audited as correct, two destroyed fallbacks restored from their embedded rasters.
