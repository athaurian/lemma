# pdf-tools feedback: worksheet 11

Status: active
Date: 2026-12-17
Contract: tool_contract_version 4, calpdf 0.3.0, backend contract_version 2 (non-degraded)
Source PDF: `calc_01/worksheets/worksheet_11_reg.pdf`, requested as `/home/renowned/Documents/university/calc_01/worksheets/worksheet_11_reg.pdf` and resolved to `/data/documents/university/calc_01/worksheets/worksheet_11_reg.pdf`

This report records the friction met while repairing `calc1-worksheet-11-q03`, `calc1-worksheet-11-q04`, and `calc1-worksheet-11-q05`, whose statements are embedded equation rasters on pages 4 to 8. The pdf-tools plugin worked for this task and no call was blocked. I ordered the entries below by cost, highest first.

## 1. Render upscaling of a smaller source raster

- **Tools and arguments:** `pdf_render({ path, pages: "4", dpi: 300, bbox: [108, 101, 178, 130], output_dir: "/tmp/opencode/w11" })`.
- **What happened:** The call returned a 292x122 PNG described as a 300 dpi render. The embedded image is only 233x96 pixels, so the render is an upscale with no added detail, and the payload never reports the native size.
- **Expected:** The native pixel size of the embedded image, or a warning that the requested dpi exceeds the source resolution.
- **Reproduce:** Render the page 4 box at 300 dpi, then decode the `<image>` element from an SVG render of the same box and compare the pixel sizes.
- **Impact:** The equation glyphs stayed blurry at the maximum dpi, which sent me into pixel-mask analysis for every part. The same limitation is recorded in `fungsi-diagrams.md` entry 6 from the diagram side.
- **Severity:** major.

## 2. Full page content inside a bbox SVG

- **Tools and arguments:** `pdf_render({ path, pages: "4", bbox: [108, 101, 178, 130], format: "svg" })` and the same call with `bbox: [108, 321, 206, 349]`.
- **What happened:** Both SVGs were 59619 bytes and contained the whole page drawing content, clipped by the viewBox only. Each carried two `<image>` elements, `source-5` and `source-8`, and only the `<clipPath>` ids associate an image with the region.
- **Expected:** An SVG limited to the requested region, or a sentence in the tool description that the region is a viewBox clip over the full page content.
- **Reproduce:** Render two disjoint bboxes on the same page as SVG and compare the `<image>` ids and the clipPath rectangles.
- **Impact:** A first parse compared part a's raster against part b's bbox and produced a false contradiction, then an extra round of checks. The identical byte size also suggested a caching bug at first.
- **Severity:** major.

## 3. No native-resolution embedded image extraction

- **Tools and arguments:** `pdf_page_layout({ path, pages: "4", views: ["images"] })`, `pdf_info({ path, page_hints: true })`, and `pdf_render({ ..., format: "svg" })`.
- **What happened:** The tools report image boxes only. The native 233x96 raster was reachable only by parsing the base64 payload out of the SVG XML by hand.
- **Expected:** A documented extraction option, matching the `pdfimages` CLI.
- **Reproduce:** Ask any of the tools for the embedded image at page 4 box `[108, 101, 178, 130]`.
- **Impact:** A custom parser, plus the risk in entry 2 of reading the wrong `<image>`.
- **Severity:** major.

## 4. Two coordinate shapes for image boxes

- **Tools and arguments:** `pdf_info({ path, page_hints: true })` against `pdf_page_layout({ path, pages: "4", views: ["images"] })`.
- **What happened:** The same image is `[108, 101, 178, 130]` (x0, y0, x1, y1) in page hints and `[108, 101, 70, 29]` (x, y, width, height) in the images view. The lists look alike.
- **Expected:** One convention, or a field name that states the shape.
- **Reproduce:** Run both tools on page 4 and compare the first image entry.
- **Impact:** A manual conversion before every render bbox call. This repeats `fungsi-diagrams.md` entry 5.
- **Severity:** minor.

## 5. Auto-generated boilerplate in structure alt text

- **Tools and arguments:** `pdf_info({ path, structure: true })`.
- **What happened:** All 18 Figure entries carried auto-generated alt text such as "A black text on a white background", none of it the equation. The first page 4 entry reads "A number and plus symbol".
- **Expected:** No alt text when the PDF has none, or the real equation text when Word stored it.
- **Reproduce:** Request structure entries on this worksheet.
- **Impact:** No help for transcription and a long payload to read past.
- **Severity:** minor.

## 6. Missing confidence and model fields in hosted formula OCR

- **Tools and arguments:** `pdf_ocr_region({ path, pages: "4", bbox: [108, 101, 178, 130], formula: true, dry_run: false })`.
- **What happened:** The result is `{ latex: "\\int_{3}^{7} (4x + 6) dx", backend: "nvidia-nim-chat" }` with no score, no model name and no per-token uncertainty.
- **Expected:** At least a confidence value or the exact model id to weigh a proposal against the render.
- **Reproduce:** Run formula mode on any equation box.
- **Impact:** I treated the LaTeX as a proposal and cross-checked every digit against the pixel masks, which is the expensive path the tool is meant to shorten.
- **Severity:** minor.

## 7. Tesseract region OCR on equations returns noise

- **Tools and arguments:** `pdf_ocr_region({ path, pages: "4", bbox: [108, 101, 178, 130], dry_run: false })`.
- **What happened:** The text was `[J@ax+ 6)ax` for a clean equation. A second box returned `5\nf3(24-2x-x2) dx`, which is closer but still garbled.
- **Expected:** The tool description already limits region OCR to text, but it does not warn that equation crops produce noise, and no confidence is returned.
- **Reproduce:** Run Tesseract region OCR on any equation image box.
- **Impact:** One extra call per box with no usable result. The pilot documented this behavior too.
- **Severity:** minor.

## 8. Stringified JSON payloads

- **Tools and arguments:** `pdf_render`, `pdf_info`, and `pdf_ocr_region` inside `execute`.
- **What happened:** Every result was a JSON string, so the script had to `JSON.parse` each payload before reading `pages[].file` or `latex`.
- **Expected:** A structured object.
- **Reproduce:** Return any of these tool results directly from an execute script.
- **Impact:** Extra parsing boilerplate in every script. This repeats `fungsi-diagrams.md` entry 9.
- **Severity:** minor.

## 9. Layout text leaves silent gaps where equations sit

- **Tools and arguments:** `pdf_text({ path, pages: "4", layout: true })`.
- **What happened:** The page text was `a.` followed by five blank lines, then `b.` and more blank lines. The equation positions are invisible in the default output.
- **Expected:** An inline `[image ...]` marker by default, or a pointer to the `inline_figures` option in the tool description.
- **Reproduce:** Run layout text on page 4.
- **Impact:** A separate `pdf_page_layout` call to learn where the equations are.
- **Severity:** minor.

## 10. Code Mode drops file parts

- **Tools and arguments:** every `pdf_render` call inside `execute`.
- **What happened:** The PNG paths return as text and each image requires a separate `read` call outside the script.
- **Expected:** The documented limitation is there, but it is still one round trip per crop.
- **Reproduce:** Render two boxes in one script and try to view them inside it.
- **Impact:** A long chain of read calls for 19 boxes. This repeats `fungsi-diagrams.md` entry 8.
- **Severity:** minor.

## 11. No page filter for structure entries

- **Tools and arguments:** `pdf_info({ path, structure: true })`.
- **What happened:** Structure entries arrived for every page when only pages 4 to 8 mattered.
- **Expected:** A page selection like the one `pdf_render` and `pdf_page_layout` accept.
- **Reproduce:** Request structure on this worksheet.
- **Impact:** Noise in an already long payload.
- **Severity:** minor.

## 12. SVG responses still report a dpi

- **Tools and arguments:** `pdf_render({ path, pages: "4", bbox: [...], format: "svg" })`.
- **What happened:** The payload reports `"dpi": 150` even though the tool description says SVG ignores dpi.
- **Expected:** Omit the field for SVG, or report that dpi is not applicable.
- **Reproduce:** Render any SVG.
- **Impact:** A moment of doubt about which settings were applied.
- **Severity:** cosmetic.

## 13. Full-page frame coordinates in `pixel_box`

- **Tools and arguments:** `pdf_render({ path, pages: "4", dpi: 300, bbox: [108, 101, 178, 130] })`.
- **What happened:** The crop is 292x122 but `pixel_box` is `[450, 420, 742, 542]`, coordinates in the full-page 300 dpi raster.
- **Expected:** A crop-local box, or an explicit `origin` field.
- **Reproduce:** Render any bbox and compare `pixel_box` with `width_px` and `height_px`.
- **Impact:** A short pause to confirm the crop was correct.
- **Severity:** cosmetic.

## 14. Resolved path differs from the requested path

- **Tools and arguments:** `pdf_info({ path: "/home/renowned/Documents/university/calc_01/worksheets/worksheet_11_reg.pdf" })`.
- **What happened:** The payload reports `path` as `/data/documents/university/...` and `requested_path` as the home path I passed.
- **Expected:** This is a symlinked tree, but the two paths look like different files at a glance.
- **Reproduce:** Call `pdf_info` on any file under the symlinked university directory.
- **Impact:** One check that I was reading the intended file.
- **Severity:** cosmetic.
