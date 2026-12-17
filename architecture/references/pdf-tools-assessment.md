# pdf-tools assessment for Lemma

Status: active
Date: 2026-12-15
Sources:

- The pdf-tools plugin README at `~/.config/opencode/plugins/pdf-tools/README.md` (contract v4)
- The calpdf command documentation under `~/Projects/github/athaurian/calpdf/docs/commands/`
- Live `pdf_doctor` output from 2026-12-15
- The pilots recorded below

## Summary

The pdf-tools plugin exposes 23 tools over calpdf backend contract 2 (calpdf 0.3.0, non-degraded). For Lemma the value is repair of flagged transcriptions, not new extraction. Every in-scope unit in `pipeline/manifest.json` is already extracted, so expansion within the locked scope in `pipeline/scope.md` has no unextracted source left to add. The remaining gains are in the 16 illegible problems left after the pilot, the 16 diagram fallbacks, and future re-extractions.

## Relevant capabilities

| Capability | Entry point | Lemma use |
| --- | --- | --- |
| Page hints with image boxes | `pdf_info` | Locates every embedded equation image before reading, with a reusable bbox per image |
| Layout views for lines, tables, and rules | `pdf_page_layout` | Recovers script attachment, fraction structure, and drawn rules that text extraction drops |
| Region renders to PNG or SVG | `pdf_render` | The reliable visual source for image-only regions and for checking superscripts |
| Hosted formula transcription | `pdf_ocr_region` with `formula: true` | Returns LaTeX for one equation crop, as a cross-check against a render |
| Page tools and outline tools | `pdf_extract_pages`, `pdf_crop_pages`, `pdf_propose_toc`, `pdf_export_outline`, `pdf_audit_toc` | Cuts clean source regions and verifies textbook section pages without guessing |
| Document model, cascade, and corrections | `calpdf model`, `calpdf cascade`, `calpdf patch`, `calpdf review` (CLI only) | A staged extraction path with a ledger, budgets, and human-gated patches |

## Pilot results on 2026-12-15

The doctor output for this assessment reports contract v4 with calpdf 0.3.0 from the venv binary, and every feature this assessment requires reports as available (`model`, `layout`, `cascade`, `correction`). Tesseract 5.5.5 is present with English and Indonesian data. The plugin reports `ocrmypdf` as unavailable because `~/.local/bin` is not on the plugin PATH. The existing user install at `~/.local/bin/ocrmypdf` (version 17.15.1) works when the calpdf CLI runs with that directory prefixed on PATH, as the OCR pilot below shows.

1. **Worksheet 11, question 1.** `pdf_info` page hints place one embedded equation image on page 1 at box `[270,147,342,180]`. A 200 dpi render crop reads $\int \frac{x^4+1}{x^3+9x}\,dx$ without ambiguity. Hosted math-OCR returned the same integrand. Tesseract region OCR returned garbled text, which confirms that region OCR stays a cross-check and renders carry the evidence. The problem file carries the recovered integrand, a partial fraction solution, and a SymPy verification script.
2. **Varberg Problem Set 7.1, problems 13-16 (PDF page 382).** Renders at 200 and 300 dpi show that problems 13 and 14 print no limits, problem 15 runs from $0$ to $\pi/4$, and problem 16 runs from $0$ to $3/4$. The corpus had attached $\pi/4$ to problem 13 and $3/4$ to problem 14, because the old span dump paired superscripts with the wrong row. All four files are repaired. Hosted math-OCR returned the two indefinite integrals correctly and returned $\pi$ and $1$ for the two upper limits, so math-OCR loses on small superscripts exactly where verification matters most. Crops that bleed into the next row also produced a spurious extra integral line.
3. **Worksheet 11 document model.** `calpdf model --view markdown` on page 1 returns the text layer with blank lines where the equation image sits. The model alone does not recover image-only formulas. Recovery requires the cascade cloud tier or a render plus math-OCR step.
4. **Kuis 07 kode A, page 5 cascade plan.** `calpdf cascade --dry-run` classifies the page as text plus formula with good quality and plans a segment heuristic stage at the balanced tier. The piecewise formula flagged illegible in `calc1-quiz-07-a-q03` is in an embedded image on this page, so the route to recovery is a render crop or a cloud tier run, not the text layer.
5. **Whole page OCR.** `calpdf ocr` with `~/.local/bin` prefixed on PATH wrote a text layer PDF for worksheet 11 page 1 to scratch space. The plugin tool `pdf_ocr` still fails its strict preflight in this session because the plugin process PATH lacks that directory. The CLI route is the working fallback until the plugin PATH changes.

## Remaining illegible problems by recovery route

| Route | Problems | Evidence needed |
| --- | --- | --- |
| Render crop, then transcribe | `calc1-worksheet-08-q04`, `calc1-worksheet-11-q03`, `calc1-worksheet-11-q04`, `calc1-worksheet-11-q05`, `calc1-quiz-07-a-q03` | `pdf_info` image boxes provide a bbox per embedded equation image. Page 1, 4, and 5-8 of worksheet 11 carry 19 image boxes in total |
| Render crop plus layout geometry | `calc1-notes-varberg-calculus-c0268-q203`, `calc1-notes-varberg-calculus-c0366-q36`, `calc1-notes-varberg-calculus-c0366-q37`, `calc1-notes-varberg-calculus-c0366-q38`, `calc1-notes-varberg-calculus-c0431-q027`, `calc1-notes-varberg-calculus-c0431-q028` | Span positions pair figure labels with dimension lines. The rules view adds drawn dimension lines and fraction bars |
| Render crop for glyphs without unicode mapping | `dm1-notes-mcs-mit-c0713-q10`, `dm1-notes-mcs-mit-c0713-q25` | Suit symbols render visibly and transcribe as suit names |
| Render crop as a diagram, redesign or fallback | `dm1-slides-fungsi-q05`, `dm1-slides-fungsi-q06`, `dm1-notes-mcs-mit-c0264-q034` | Candidate function diagrams are raster images. A crop can be embedded as a fallback, or redrawn as TikZ after reading the render |

Update 2026-12-17. The repair pass cleared 12 of these 16 problems. The remaining 4 keep their markers.

- `calc1-notes-varberg-calculus-c0431-q028`
- `dm1-notes-mcs-mit-c0264-q034`
- `dm1-slides-fungsi-q05`
- `dm1-slides-fungsi-q06`

See `architecture/handoffs/2026-12-17-illegible-repair-pass.md` for the per-problem reasons and `pdf-tools-feedback/` for the friction logs from the pass.

## Limits that stay in force

- Hosted math-OCR sends one crop per call to a hosted service and spends account quota. Every call requires the crop consent rule from the math-ocr command documentation, and the returned LaTeX is a model proposal, never the source. Renders outrank math-OCR whenever they disagree, as the $\pi/4$ and $3/4$ cases show.
- `pdf_page_layout` lines view drops or misplaces bullet subscripts on CambriaMath slide pages. The spans view stays correct per glyph, so slide sources should use spans grouped by position. The plugin backlog already tracks the lines flaw.
- `pdf_ocr` whole page mode requires `ocrmypdf` on the plugin PATH. Region OCR with Tesseract works today and stays a cross-check only.
- Textbook PDFs under `~/Library` and `/data/media/calibre` stay read-only. Write tools must target scratch copies, and `pdf_crop_pages` or `pdf_extract_pages` output belongs in scratch or in `pipeline/work`, never beside the source.
- The cascade cloud tier and segment model stages were not run in this pilot. Only the balanced tier dry run was exercised, so cloud quality and cost on Lemma sources remain unmeasured.

## Recommended adoption order

1. **Repair pass with current tools.** Clear the remaining illegible problems through render crops and `pdf_info` image boxes. This needs no pipeline change and each repair is verifiable against a render.
2. **Diagram fallbacks.** Revisit the 16 raster fallbacks with region renders and layout rules. Vector originals in the textbook PDFs may redraw cleanly as TikZ once label geometry is measured from spans.
3. **Cascade and model evaluation.** Run `calpdf cascade` at the balanced tier over one slide deck and one worksheet, then compare its markdown view against the files in `pipeline/work`. Adopt only if it beats `pdftotext -layout` plus PyMuPDF spans on reading order or formula placement. The patch and review workflow maps well onto audit corrections, but it operates on the calpdf document model, so Lemma requires an adapter that writes accepted patches back into Markdown problem files.
4. **Plugin PATH for ocrmypdf.** Decide whether the OpenCode server environment should include `~/.local/bin`, or whether OCR work stays on the CLI route with an explicit PATH prefix. No install is required either way, since the user install already exists.

## Unrelated defect noticed during the pilot

264 problem files carry more than 50 entries in `also_appeared_in`, and the Varberg c0378 and c0399 files carry lists of about 263 IDs. The dedupe pass appears to link short integral statements across large parts of two textbook chunks. The backlog records an audit of `dedupe_and_audit.py` before the next dedupe run.
