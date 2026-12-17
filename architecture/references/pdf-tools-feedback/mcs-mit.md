# pdf-tools feedback: mcs_mit.pdf repair session

Status: active
Date: 2026-12-17
Plugin contract: tool_contract_version 4
calpdf: 0.3.0 (backend contract_version 2, not degraded)
Source PDF: `/home/renowned/Documents/university/md_01/refs/mcs_mit.pdf` (MCS 2018)
Problems touched: `dm1-notes-mcs-mit-c0264-q034` (PDF p. 294), `dm1-notes-mcs-mit-c0713-q10` (PDF p. 718), `dm1-notes-mcs-mit-c0713-q25` (PDF pp. 724-725)

This report lists friction hit while using the pdf-tools plugin and its calpdf backend during the repair session above. It is factual and includes issues that were worked around.

## 1. JSON string results in Code Mode

- **Tool:** `pdf_info`, `pdf_page_layout`, `pdf_render`, for example `pdf_page_layout({path, pages: "718", views: ["lines"]})`.
- **What happened:** The returned value behaved as a string: `r.pages` was `undefined` and `Object.keys(r)` listed character indices. `JSON.stringify(r)` returned a quoted JSON document with escaped quotes.
- **Expected:** The payload object described in the README, with `r.pages[0].lines` working directly.
- **Reproduction:** In Code Mode, call any pdf tool and evaluate `typeof result` or `result.pages`.
- **Impact:** Three early calls (page hints and two layout calls) silently returned empty filtered data, and I nearly concluded that pages 294, 718, and 724 had no image boxes or layout lines. All later calls were wrapped in a parse helper.
- **Severity:** major.

## 2. Dropped render file parts in Code Mode

- **Tool:** `pdf_render({path, pages: "294,718,724", dpi: 150})`.
- **What happened:** Only the text part was delivered. The PNGs existed on disk, but the paths were buried inside a JSON string, so I had to call the `read` tool on each `pages[].file` to see anything.
- **Expected:** A way to receive or reference the rendered images directly from the tool result.
- **Reproduction:** Any `pdf_render` call inside Code Mode.
- **Impact:** Every visual inspection cost an extra `read` round trip per image.
- **Severity:** minor.

## 3. Whole-document page hints with a document-wide image box cap

- **Tool:** `pdf_info({path, page_hints: true})`.
- **What happened:** The hints covered the whole book, and `image_boxes` was capped at 40 entries with `image_boxes_omitted` counting the rest. I needed pages 294, 718, 724, and 725 and had to filter client side, with no guarantee that boxes for my pages were not omitted.
- **Expected:** A `pages` selector for `page_hints`, or a documented per-page lookup.
- **Reproduction:** `pdf_info` with `page_hints: true` on any long PDF.
- **Impact:** The hints answer was unreliable for late pages, and I could not trust it as evidence that my pages had no embedded images.
- **Severity:** minor.

## 4. Collapsed symbol runs in the spans view

- **Tool:** `pdf_page_layout({path, pages: "294", views: ["spans"], bbox: [300, 290, 380, 312]})`.
- **What happened:** The whole set display arrived as a single span `"ffff;gggg"` at x 321.2 with width 41.5, with no per-glyph positions. The README says the spans view stays correct per glyph, but this run was merged.
- **Expected:** One span per glyph, or a documented way to request glyph granularity.
- **Reproduction:** Inspect spans around the display line on page 294.
- **Impact:** The nesting of the set display could not be resolved from spans. I had to read per-character positions with PyMuPDF `get_texttrace`.
- **Severity:** minor.

## 5. Silent substitution of unmapped symbol glyphs

- **Tool:** `pdf_page_layout` spans and `pdf_text` on pages 718, 724, and 725.
- **What happened:** The suit symbols returned as ASCII lookalikes (`~`, `|`, `}`), as an empty string, and as U+FFFD for one glyph family. Nothing said which font code was drawn or that a glyph failed to map, and the text read like ordinary math (`5~ 6~ 7 8...`).
- **Expected:** A documented replacement marker per unmapped glyph, ideally with the font name and code.
- **Reproduction:** Extract the hand line with suits on page 718.
- **Impact:** This was the core illegibility problem, since the tool output alone cannot distinguish a real tilde from a heart. Resolution needed PyMuPDF text trace, embedded font extraction, and the book's suit legend on page 679.
- **Severity:** major.

## 6. Mixed symbol-font codes for one glyph family

- **Tool:** `pdf_page_layout` spans on page 718.
- **What happened:** Four suits were drawn from `MT2SYT`, but the 8's suit came from `MT2SYAT` with a different code (U+FFFD). The span text gave no hint that a second font was involved.
- **Expected:** A warning when a line mixes symbol fonts, since the same suit can occur under different codes.
- **Reproduction:** Compare the spans for the 8 against the other cards on page 718.
- **Impact:** I could not assume that equal codes mean equal suits or that different codes mean different suits, which meant verifying each one.
- **Severity:** minor.

## 7. Render dpi cap of 300

- **Tool:** `pdf_render({path, pages: "718", bbox: [363.5, 598, 376, 611], dpi: 300})`.
- **What happened:** An 8 pt suit glyph is about 33 px at 300 dpi, and the PNG crops were not reliably readable. PIL upscaling adds no information.
- **Expected:** Either a higher dpi ceiling or a documented SVG route for glyph work.
- **Reproduction:** Render any 8 pt symbol at 300 dpi.
- **Impact:** Unreadable PNGs at 300 dpi pushed me to `format: "svg"` rasterized with rsvg-convert at arbitrary width. That route works well once found.
- **Severity:** major.

## 8. Mixed bbox conventions between spans and render

- **Tool:** `pdf_page_layout` spans `[text, x, y, width, height, ...]` against `pdf_render` `bbox: [x0, y0, x1, y1]`.
- **What happened:** Every crop box had to be converted by hand, and an off-by-one in the height clipped glyphs at the bottom. The 8's suit was clipped twice before a taller box showed the full shape.
- **Expected:** The corner box shape shared by `pdf_render`, the `pdf_page_layout` bbox filter, and the `pdf_crop_pages` box, applied to span geometry too.
- **Reproduction:** Take any span and pass its geometry to `pdf_render`.
- **Impact:** Repeated re-rendering of clipped regions.
- **Severity:** minor.

## 9. Physical page and printed page label mismatch

- **Tool:** `pdf_info`, `pdf_page_layout`, and `pdf_render` page arguments.
- **What happened:** The book prints page 286 where the PDF has page 294, and 710 against 718. The `pdf_info` page labels are a compact summary, and the offset had to be tracked by hand from the problem file's `source_files`.
- **Expected:** The page label selection (`label:286`) to surface in the labels summary, not only in the documentation.
- **Reproduction:** Compare the printed folio with the physical page in mcs_mit.pdf.
- **Impact:** Risk of reading the wrong page. I matched extracted text against the problem statement before trusting each page.
- **Severity:** minor.

## 10. Symbol search without a unicode mapping

- **Tool:** `pdf_search({path, query: "spades"})`.
- **What happened:** Word search worked, but the suit glyph itself cannot be searched because the text layer has no unicode for it (`~`, `|`, `}` are the stand-ins).
- **Expected:** Search by font code or glyph id, or an explicit statement that symbol search is impossible.
- **Reproduction:** Search for a heart symbol in mcs_mit.pdf.
- **Impact:** Extra page reads to find the legend line, which was only usable because it spells the suit names next to the glyphs.
- **Severity:** minor.

## 11. Expensive full page raster reads

- **Tool:** `read` on full page renders from `pdf_render`.
- **What happened:** Full page PNGs at 150 dpi are 200 to 280 kB each and inline as base64, which consumes a large part of the context window per image.
- **Expected:** Nothing from the plugin itself, though a note to render small bboxes first would help.
- **Reproduction:** Read a full page render from this book.
- **Impact:** I switched to tight bbox renders and SVG strips. Full pages were only worth it for orientation.
- **Severity:** cosmetic.
