# pdf-tools feedback: Varberg Figures 22-24 repair

Friction log kept while repairing the illegible transcriptions of `calc1-notes-varberg-calculus-c0366-q36`, `q37`, and `q38` on 2026-12-17.

- **Plugin contract:** `tool_contract_version` 4 (pdf-tools, non-degraded).
- **Backend:** calpdf 0.3.0, backend `contract_version` 2, `degraded: false`.
- **Source PDF:** `/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf` (read-only), physical page 368, printed page 363.

## 1. Partial tool catalog and argument guessing

- **Tool and arguments:** `tools.pdf_search({path: <varberg>, pattern: "Moments and Center of Mass", first_page: 700})`.
- **What happened:** the call failed with `Invalid arguments for tool "pdf_search": query: Missing key`. The real arguments are `query` and `pages`, and `pattern` and `first_page` do not exist.
- **Expected:** the signature to be discoverable from the catalog, or the error to list every unknown key instead of only the missing one.
- **Reproduce:** call `pdf_search` with `pattern` instead of `query`.
- **Impact:** one wasted call and a detour through `search` to read the signature.
- **Severity:** minor.

## 2. No page scoping in `pdf_info`

- **Tool and arguments:** `tools.pdf_info({path: <varberg>, page_hints: true, page_labels: "summary"})`.
- **What happened:** reading page hints for one page ran two poppler passes over the whole book and returned hints for every page, which I filtered in Code Mode.
- **Expected:** a `pages` or page range argument like the one on `pdf_text` and `pdf_render`.
- **Reproduce:** run the same call on any large book and look for one page's hints.
- **Impact:** slower than necessary and a large payload to filter by hand.
- **Severity:** minor.

## 3. `image_boxes` limited to raster images

- **Tool and arguments:** `tools.pdf_info({path: <varberg>, page_hints: true})`.
- **What happened:** `image_boxes` listed 5 boxes in the whole book, none on page 368, although that page carries three figures. The figures are vector drawings, so no box exists to pass to `pdf_render`.
- **Expected:** per the task brief, embedded image boxes for the figures. A vector-figure book has nothing to pass along.
- **Reproduce:** run `pdf_info` with `page_hints: true` on page 368 of this book.
- **Impact:** figure bounding boxes had to be reconstructed from span and rule coordinates.
- **Severity:** minor.

## 4. JSON string results in every call

- **Tool and arguments:** all `pdf_*` calls, for example `tools.pdf_render(...)`.
- **What happened:** each result is a serialized JSON string, which requires `JSON.parse(typeof r === "string" ? r : JSON.stringify(r))` boilerplate in every Code Mode script before a field can be read.
- **Expected:** structured objects in Code Mode, where composition is the point.
- **Reproduce:** log `typeof` on any `pdf_*` result inside `execute`.
- **Impact:** repeated boilerplate in every script and a risk of double-encoding mistakes.
- **Severity:** minor.

## 5. Positional, unnamed layout tuple fields

- **Tool and arguments:** `tools.pdf_page_layout({path: <varberg>, pages: "368", views: ["lines"]})`.
- **What happened:** lines arrived as arrays such as `[31.4985, "Section 6.6 Moments and Center of Mass 363", 371.0464, 204.9545]` and spans as `["6.5", 348.5469, 83.8158, 7.5, 5.496, 6, 0, 0, 0]`, with no field names.
- **Expected:** named fields, or the tuple order stated in the description.
- **Reproduce:** the same call.
- **Impact:** I inferred the order (`[y, text, x, width]` for lines, `[text, x, y, width, height, ...]` for spans) by checking values against known texts before trusting them.
- **Severity:** minor.

## 6. `rules` view limited to bounding boxes

- **Tool and arguments:** `tools.pdf_page_layout({path: <varberg>, pages: "368", views: ["rules"], bbox: [300, 40, 400, 260]})`.
- **What happened:** each primitive arrived as `[kind, x, y, w, h]` with no path points and no orientation for curves, for example `["line", 342.53, 85.88, 20.5, 0]`. The dimension line, its two arrowheads, and its number are four unrelated primitives.
- **Expected:** at least the path points of lines and curves, or a grouping that ties an arrow pair to its dimension line and label.
- **Reproduce:** the same call on page 368.
- **Impact:** label-to-line pairing and the symmetry question could not be settled from this view, and I fell back to a pixel scan of a render (ink extent per row) to show the straight left edge. The workaround covers the task's hardest geometry step.
- **Severity:** major.

## 7. SVG label text as glyph outlines

- **Tool and arguments:** `tools.pdf_render({path: <varberg>, pages: "368", format: "svg", bbox: [315, 45, 395, 260]})`.
- **What happened:** the output was 357403 bytes because every text label is converted to glyph outlines, which makes the SVG a wall of path data. The pdf skill says to read SVG output as text, and that fails for any region with labels.
- **Expected:** a text-preserving SVG mode, or a graphics-only option that keeps the vector geometry readable without the glyphs.
- **Reproduce:** render any labeled figure region to SVG and try to read it.
- **Impact:** the SVG route was useless for the figure geometry and cost one render plus one inspection.
- **Severity:** minor.

## 8. Two round trips per render in Code Mode

- **Tool and arguments:** `tools.pdf_render({path: <varberg>, pages: "368", dpi: 300, bbox: [425, 55, 505, 260]})` followed by `read({path: <pages[0].file>})`.
- **What happened:** the render returns file paths and the Code Mode runtime drops file parts, so every visual check costs a render call plus a read call.
- **Expected:** nothing different, since this behavior is documented. It still doubles the round trips for each crop needed to verify a figure.
- **Reproduce:** render an image and try to view it without the read tool.
- **Impact:** roughly twice the calls per visual check.
- **Severity:** cosmetic.

## 9. Physical page against printed page label

- **Tool and arguments:** `tools.pdf_info({path: <varberg>, page_labels: "summary"})` then `tools.pdf_render({path: <varberg>, pages: "368", dpi: 150})`.
- **What happened:** labels run from physical page 6 = printed 1 to physical 855 = printed 850, which places printed page 363 at physical 368. The `pages` argument accepts `label:363`, but `page_hints` cannot be scoped to a page at all.
- **Expected:** page hints and other per-page arguments to accept the printed label.
- **Reproduce:** ask for page hints of printed page 363.
- **Impact:** an extra conversion step in every call, with a real risk of rendering the wrong page.
- **Severity:** minor.

## 10. `pdf_text` layout mixing columns and labels

- **Tool and arguments:** `tools.pdf_text({path: <varberg>, pages: "368", layout: true})`.
- **What happened:** the two text columns and the inline figure labels (5, 6.5, 8, 9, 40, 10, 10.5, ...) occur in the same lines, which means statements and labels had to be disentangled by position.
- **Expected:** pdftotext `-layout` behavior is the cause, and a bbox or window is available to narrow the read. The noise still makes a figure label easy to misread as part of a sentence.
- **Reproduce:** the same call on page 368.
- **Impact:** one noisy read that had to be cross-checked against the spans view.
- **Severity:** minor.

## 11. The `path` key containing the source

- **Tool and arguments:** `tools.pdf_render({path: <varberg>, pages: "368"})`.
- **What happened:** the result contains `"path": "/data/media/calibre/.../....pdf"` (the source) while the rendered files are stored under `pages[].file`. `pdf_text` results have the same shape.
- **Expected:** a `source` key for the input, with `path` or `file` reserved for outputs.
- **Reproduce:** inspect any `pdf_render` or `pdf_text` result.
- **Impact:** a moment of confusion when I looked for the render under `path`.
- **Severity:** cosmetic.

## 12. Compact string ranges instead of arrays

- **Tool and arguments:** `tools.pdf_info({path: <varberg>, page_hints: true})`.
- **What happened:** hints arrive as strings such as `"1-855"` for text and `"1,181,254,447,711"` for images, which require splitting and parsing.
- **Expected:** arrays of ranges or page numbers.
- **Reproduce:** the same call.
- **Impact:** extra parsing in the script.
- **Severity:** cosmetic.

## 13. Every PDF action inside an `execute` wrapper

- **Tool and arguments:** `tools.pdf_doctor({})`, and every other `pdf_*` call.
- **What happened:** all pdf tools are Code Mode tools, which means a single command such as `pdf_doctor` requires a full `execute` program.
- **Expected:** frequently used read-only tools to be directly callable, as `read` and `grep` are.
- **Reproduce:** try to call `pdf_doctor` outside `execute`.
- **Impact:** a small constant overhead per PDF action.
- **Severity:** cosmetic.
