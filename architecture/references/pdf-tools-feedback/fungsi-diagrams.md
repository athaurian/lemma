# pdf-tools feedback: fungsi diagrams

Status: active
Date: 2026-12-17
Contract: tool_contract_version 4, calpdf 0.3.0, backend contract_version 2 (non-degraded)
Source PDF: `md_01/slides/fungsi.pdf` (960x540 pt slides), requested as `/home/renowned/Documents/university/md_01/slides/fungsi.pdf` and resolved to `/data/documents/university/md_01/slides/fungsi.pdf`

This report records the friction met while repairing `dm1-slides-fungsi-q05` and `dm1-slides-fungsi-q06`, whose source figures are low-resolution embedded rasters.

## 1. Silent stripping of unknown arguments

- **Tools and arguments:** `pdf_render({ path, page: 11, dpi: 150, bbox: [100, 240, 900, 470] })` and `pdf_render({ path, pages: "11", dpi: 150, output: "/tmp/opencode/fungsi-p11-150.png" })`.
- **What happened:** The host dropped `page` and `output` without a word, rendered every page, and failed on the bbox. The second call wrote into the default hash directory.
- **Expected:** A warning or an error naming the unknown argument, because a typo changes behavior silently.
- **Reproduce:** Pass any undeclared field, such as `page` or `output`, to `pdf_render`.
- **Impact:** One wasted render of the full document and a hunt for the output files.
- **Severity:** major.

## 2. Late error for a bbox render without `pages`

- **Tools and arguments:** `pdf_render({ path, page: 11, dpi: 300, bbox: [100, 240, 900, 470] })`.
- **What happened:** The call failed with `PDF_TOOLS_INVALID_ARGUMENT`, whose message says a bbox renders exactly one page while the selection covers the whole document.
- **Expected:** The message, or the tool description, to name `pages` as the argument that selects one page. The message names neither argument.
- **Reproduce:** Omit `pages` and pass a bbox.
- **Impact:** One extra round trip to discover the accepted argument name.
- **Severity:** minor.

## 3. Whole-document default for renders

- **Tools and arguments:** `pdf_render({ path, dpi: 150 })`.
- **What happened:** Every page was rendered and listed, though only pages 11 and 13 matter here.
- **Expected:** A required page selection, or a visible statement of the default page range.
- **Reproduce:** Call `pdf_render` without `pages` on this deck.
- **Impact:** Extra files and a long payload to read past.
- **Severity:** minor.

## 4. `output` versus `output_dir` across tools

- **Tools and arguments:** `pdf_render({ ..., output: "..." })` compared with the documented `pdf_ocr({ ..., output })`.
- **What happened:** `pdf_render` takes `output_dir` for an image directory while other tools take `output` for a file path. The wrong name was silently stripped (see entry 1).
- **Expected:** One name for one concept, or an alias.
- **Reproduce:** Compare the `pdf_render` and `pdf_ocr` argument lists in the plugin README.
- **Impact:** The first render call wrote to the wrong place.
- **Severity:** minor.

## 5. Two coordinate shapes for image boxes

- **Tools and arguments:** `pdf_page_layout({ path, pages: "11", views: ["images"] })` against `pdf_info({ path, page_hints: true })` and `pdf_render({ ..., bbox })`.
- **What happened:** For the same header logo, the images view returned `[30, 15, 132, 55]` (x, y, width, height) while page hints returned `[30, 15, 162, 70]` (x0, y0, x1, y1). The values agree once the shape is known, but the two forms look alike.
- **Expected:** A single convention, or an explicit shape marker next to each list.
- **Reproduce:** Run both tools on page 11 and compare the first image box.
- **Impact:** A manual conversion and a double check before every bbox call.
- **Severity:** minor.

## 6. No native-resolution embedded image extraction

- **Tools and arguments:** `pdf_render({ path, pages: "11", dpi: 300, format: "svg", bbox: [160, 267, 396, 450] })` and `pdf_page_layout({ ..., views: ["images"] })`.
- **What happened:** The figures are embedded rasters of 195x151 and 274x198 pixels, and the 300 dpi render is a five-times upscale with no added detail. The native pixels were reachable only by decoding the base64 data from the returned SVG, an undocumented route.
- **Expected:** A documented way to read an embedded image at native size, or at least the native dimensions in the tool output.
- **Reproduce:** Render the page 11 figure box at 300 dpi and compare it with the native image inside the SVG `<image>` element.
- **Impact:** An SVG parse, a native extraction, and an upscale before the real source pixels could be inspected.
- **Severity:** major.

## 7. Region SVG with every page image

- **Tools and arguments:** `pdf_render({ path, pages: "11", format: "svg", bbox: [160, 267, 396, 450] })` and the same call with `bbox: [640, 293, 853, 452]`.
- **What happened:** Both outputs were 130288 bytes and carried the same four embedded images, header logo included. Only glyphs are pruned to the region, and the renderer draws the images with transforms outside the requested viewBox.
- **Expected:** An SVG pruned to the region, or a statement that image elements are never pruned.
- **Reproduce:** Render two disjoint bboxes as SVG and compare the `<image>` ids.
- **Impact:** I matched images to a region by reading their transforms instead of trusting the crop.
- **Severity:** minor.

## 8. Code Mode image viewing

- **Tools and arguments:** every `pdf_render` call inside `execute`.
- **What happened:** The payload says to call the built-in `read` tool on each path, but `read` is not in the Code Mode catalog and the file parts are dropped there. Each image takes a separate tool call outside the script.
- **Expected:** A hint that names the limitation, or a read path that works inside Code Mode.
- **Reproduce:** Return a `pdf_render` result from an `execute` script and try to view it there.
- **Impact:** One round trip per image, and a long chain of calls for a dozen crops.
- **Severity:** minor.

## 9. Stringified render payload

- **Tools and arguments:** `pdf_render(...)` inside `execute`, returned directly from the script.
- **What happened:** The payload fields arrived as a stringified JSON document, which forced the script to parse text before it could use `pages[].file`.
- **Expected:** A structured object, as the other tools return.
- **Reproduce:** `return await tools.pdf_render({ path, pages: "11", dpi: 150 })` from an execute script.
- **Impact:** Extra parsing and awkward scripting.
- **Severity:** minor.

## 10. Output dpi versus source resolution

- **Tools and arguments:** `pdf_render({ path, pages: "11", dpi: 300, bbox })`.
- **What happened:** 300 dpi is the maximum and produced a sharp-looking 1022x813 PNG, but the underlying image is 195x151. The output looks detailed with no more information than the native raster.
- **Expected:** The native size of an embedded image in the render payload or in page hints, to tell an upscale from detail.
- **Reproduce:** Render the page 11 figure box at 300 dpi and compare with the native image.
- **Impact:** I spent six upscaled crops before switching to the native pixels.
- **Severity:** minor.

## 11. Header logo noise in page hints

- **Tools and arguments:** `pdf_info({ path, page_hints: true })`.
- **What happened:** Every page reports the header logo as an image box, and the two real figure boxes on pages 11 and 13 are buried among them.
- **Expected:** An option to filter repeated images, or a short statement that the logo is a template element.
- **Reproduce:** Run `pdf_info` with page hints on this deck.
- **Impact:** Small. I filtered the boxes by eye.
- **Severity:** cosmetic.

## 12. No page filter for page hints

- **Tools and arguments:** `pdf_info({ path, page_hints: true })`.
- **What happened:** The tool returned hints for every page when only pages 11 and 13 were needed.
- **Expected:** A page selection for hints, matching `pdf_page_layout` and `pdf_render`.
- **Reproduce:** Request page hints on a long document.
- **Impact:** Noise in the payload.
- **Severity:** minor.
