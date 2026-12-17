# pdf-tools feedback: Varberg span repairs

Contract versions at the time of this session, from `pdf_doctor`:

| Field | Value |
| --- | --- |
| `tool_contract_version` | 4 |
| calpdf | 0.3.0, `contract_version` 2, `degraded` false |
| Features available | `ocr`, `ocr_text_layer`, `search`, `annotations`, `pages`, `forms`, `model`, `layout`, `cascade`, `correction` |
| External tools | tesseract 5.5.5, qpdf 12.4.3, pdftotext 26.12.0, pdftoppm 26.12.0, gs 10.08.1 |
| `ocrmypdf` | null on the plugin PATH |

Source PDF: `/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf`. `pdf_info` resolves it to `/data/media/calibre/Dale Varberg/...` and echoes the requested path.

Work in this session: repair of `calc1-notes-varberg-calculus-c0268-q203` (PDF p. 304), `calc1-notes-varberg-calculus-c0431-q027` (PDF p. 434) and `calc1-notes-varberg-calculus-c0431-q028` (PDF p. 435).

## Entries

### 1. Inconsistent result type between calls

| Field | Value |
| --- | --- |
| Tool and arguments | `tools.pdf_page_layout({ path: src, pages: "304", max_chars: 100000 })` inside `execute` |
| What happened | The same tool that returned a parsed object for a `bbox` call returned a JSON string for the full-page call, and `r.pages[0]` threw `TypeError: Cannot read properties of undefined (reading '0')`. I lost two calls to type probing (`Object.keys(r)` returned character indices) before parsing defensively |
| What I expected | A stable result type, always an object |
| How to reproduce | Call `pdf_page_layout` with `pages: "304"` and no `bbox`, then index `r.pages[0]` directly |
| Impact | Two failed calls plus defensive parsing in every later script |
| Severity | major |

### 2. Font index scope differs between bbox and full-page responses

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_page_layout` with `bbox` versus without |
| What happened | With a `bbox` the `fonts` array had 7 entries for page 304 and span tuples indexed into it (`Rads2K` at index 5). Without a `bbox` the same page returned a 13-entry document-wide `fonts` array where `Rads2K` is index 10. My first filter used the wrong index and returned integrals and italic letters instead of the symbol fonts |
| What I expected | Span font indexes always resolving in the `fonts` array of the same response |
| How to reproduce | Compare the `fonts` array of a `bbox` call and a full-page call on page 304 |
| Impact | One wasted analysis round and a wrong interim conclusion about which glyphs were radical pieces |
| Severity | major |

### 3. Unfiltered rules view

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_page_layout({ pages: "435", bbox: [30, 55, 300, 240], views: ["rules"] })` |
| What happened | The response contained rules for the whole page, including a figure at y 581-710 far outside the requested box, and I filtered client-side afterwards |
| What I expected | Rules clipped or filtered to the bbox, as spans are |
| How to reproduce | Request `views: ["rules"]` with a small bbox on a busy page |
| Impact | Extra payload and manual filtering on every rules call |
| Severity | minor |

### 4. Unpruned SVG renders for a bbox

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_render({ pages: "304", bbox: [155, 194, 176, 212], format: "svg" })` and `pdf_render({ pages: "304", bbox: [82, 194, 240, 214], format: "svg" })` |
| What happened | Both files were exactly 386948 bytes and contained every glyph of the page under a clip. The README says glyph outlines that cannot intersect the region are removed |
| What I expected | A small SVG with only the glyphs in the region, per the documented pruning |
| How to reproduce | Render two different tiny bboxes of the same page as SVG and compare the byte sizes |
| Impact | I had to parse the SVG XML and isolate glyphs by `<use>` coordinates myself, which was the bulk of the work on q203 |
| Severity | major |

### 5. Opaque SVG output with no alternative vector view

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_render` with `format: "svg"`, then `read` on the file |
| What happened | The file is 300KB of glyph path data. As text it carries no readable formula information, and the PNG at the 300 dpi cap was too small for the superscripts |
| What I expected | A way to request a magnified or structured view of a small formula region |
| How to reproduce | Render a 20pt wide math region and try to read the expression from the outputs |
| Impact | I rasterized the SVG with `rsvg-convert` and wrote ASCII-art and per-glyph path analysis scripts in scratch space to decode it |
| Severity | minor |

### 6. 300 dpi cap for superscript-sized glyphs

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_render({ pages: "304", dpi: 300, bbox: [82, 194, 240, 214] })` |
| What happened | The strip was 660x84 pixels and the overlapping superscripts stayed unreadable |
| What I expected | Enough resolution to read the printed superscripts, or a documented path for magnifying a region |
| How to reproduce | Render the problem 34 line on page 304 at 300 dpi |
| Impact | Forced the SVG detour described in entry 5 |
| Severity | minor |

### 7. Span height differs from ink for symbol-font glyphs

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_page_layout` spans for page 304, glyph `IndcTT2k` at (166.655, 199.904) |
| What happened | The span reported height 12.303, but the glyph path spans y -8.656 to -4.391, a 4.27pt ink height. The README states span boxes are the exact ink box |
| What I expected | A height matching the actual ink |
| How to reproduce | Compare the span tuple with the glyph path extracted from the SVG render |
| Impact | I overestimated the glyph's role (an extension piece) before checking the path |
| Severity | minor |

### 8. Symbol-font characters delivered as ordinary digits

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_page_layout` spans on page 304 |
| What happened | The radical sign arrives as the character `2` from font `Rads2K`, which makes the text layer read `sec(...)2 5 tan(...)` and the `lines` view reads `sec 1x -3 1225tan`. Nothing in the text signals that `2` is not a digit |
| What I expected | The span text or a flag to mark unmapped and symbol-font characters, since this is exactly the garbled-text case the docs mention |
| How to reproduce | Read problem 34 on page 304 as text, then as spans |
| Impact | The original archive entry carried a `[?]` exponent for this reason, and only the font column plus the rules geometry resolved it |
| Severity | minor |

### 9. Dropped file parts in Code Mode force a follow-up read

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_render` inside `execute` |
| What happened | The Code Mode runtime drops the PNG file parts, so I had to call the built-in `read` tool on each path as a separate step |
| What I expected | Documented behavior, so no surprise, but it doubles the steps per render |
| How to reproduce | Call `pdf_render` in Code Mode and inspect the returned parts |
| Impact | Extra round trips, and no way to view more than one render per call |
| Severity | minor |

### 10. Label ranges only in pdf_info

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_info({ path: src, page_labels: "summary" })` |
| What happened | The labels arrive as ranges (`{"from":6,"to":855,"first":"1","last":"850"}`), so resolving book page 299 to PDF page 304 was manual arithmetic. `pdf_page_layout` accepts label selections but `pdf_info`, `pdf_text`, and `pdf_render` do not |
| What I expected | A label-to-page resolver, or label support on all page-based tools |
| How to reproduce | Ask for the PDF page of a printed page number in this book |
| Impact | A small arithmetic step per source page |
| Severity | cosmetic |

### 11. Full-page span payloads truncated downstream

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_page_layout({ pages: "304" })` returning all spans |
| What happened | The full span list for one page is hundreds of KB. When I returned a filtered summary through `execute` the harness cut the last line and pointed at a saved file. The plugin itself did not truncate (no `truncated` marker), but the workflow did |
| What I expected | A way to request only certain fonts or spans, or a more compact default |
| How to reproduce | Dump all spans of a dense textbook page through a Code Mode return value |
| Impact | I re-ran the call and returned a tiny projection instead |
| Severity | minor |

### 12. No page-addressable hints for vector figures

| Field | Value |
| --- | --- |
| Tool and arguments | `pdf_info({ page_hints: true })` and `pdf_text` on pages 434-435 |
| What happened | The figure pages carry no image boxes because the figures are vector, and the text layer of a figure contains only scattered labels (`C`, `D`, `t`, `O B A(1, 0)`), with no hint that a vector drawing exists on the page |
| What I expected | `page_hints` to mention vector figures, or a way to ask whether a page contains a drawing, since the `images` ranges count raster images only |
| How to reproduce | Run `pdf_info` with `page_hints` on page 434 |
| Impact | I discovered the figure from the text and then queried `rules` on a guessed region |
| Severity | minor |
