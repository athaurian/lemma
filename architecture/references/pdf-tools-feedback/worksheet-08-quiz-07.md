# pdf-tools friction log: worksheet 08 and quiz 07

| Attribute | Value |
| --- | --- |
| Plugin contract version | 4, from `pdf_doctor` on 2026-12-17 |
| calpdf backend | 0.3.0, contract version 2, not degraded |
| Sources | `calc_01/worksheets/worksheet_08.pdf`, `calc_01/quizzes/kuis_07_kode_a.pdf` |

This log covers the repair of `calc1-worksheet-08-q04` and `calc1-quiz-07-a-q03`. Entries keep the order in which I hit them.

## 1. JSON string results

| Attribute | Value |
| --- | --- |
| Severity | major |
| Tool | `pdf_info`, `pdf_render`, `pdf_ocr_region` |
| Arguments | `pdf_ocr_region({ path, pages, bbox, formula: true, dry_run: false })` |
| Observed | Every payload arrives as a serialized JSON string. Reading `r.latex` or `r.pages` yields `undefined` with no error. |
| Expected | A structured object with typed fields, matching the documented output tables. |
| Reproduce | Call `pdf_ocr_region` in formula mode and read `.latex` from the result. |
| Impact | A full batch of hosted math-OCR calls ran and the payloads were silently lost. The quota was spent and the batch had to run again. |

## 2. Single-crop formula OCR

| Attribute | Value |
| --- | --- |
| Severity | major |
| Tool | `pdf_ocr_region` |
| Arguments | one `bbox` per call, `formula: true`, `dry_run: false` |
| Observed | Each equation crop requires its own hosted call. The worksheet carries its integrands as separate images. |
| Expected | A batch form accepting a list of bboxes or a page range. |
| Reproduce | Pass a list of bboxes. The schema accepts one. |
| Impact | One sequential network call per crop inside one `execute` script, with no progress output and no usage field. |

## 3. Hidden hosted API dependency

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_ocr_region` |
| Arguments | `formula: true`, `dry_run: false` |
| Observed | Formula mode delegates to `calpdf math-ocr` on the NVIDIA route and requires `NVIDIA_API_KEY`. The response reports `backend: "nvidia-nim-chat"` with no token counts, cost, or remaining quota. |
| Expected | Quota or usage feedback, or an explicit error naming the missing key. |
| Reproduce | Call formula OCR and inspect the payload. The only cost signal is the README warning. |
| Impact | I cannot budget the calls. The discarded batch from entry 1 stayed invisible until I compared the returned array with what I captured. |

## 4. Dropped file parts in Code Mode

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_render` |
| Arguments | `{ path, pages, dpi, bbox }` |
| Observed | Code Mode delivers only the text part. A later `read` call on `pages[].file` attaches the PNG. |
| Expected | Documented behavior, yet it doubles the calls for every region and each `read` floods the conversation with base64. |
| Reproduce | Render a bbox in Code Mode and try to inspect the image from the result alone. |
| Impact | One render call plus one read call per region, and a large transcript. |

## 5. Mixed box tuple shapes

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_info`, `pdf_page_layout`, `pdf_render` |
| Arguments | `page_hints: true`, `views: ["images"]`, `bbox` |
| Observed | `page_hints.image_boxes[].box` is `[x0, y0, x1, y1]`. The layout images view is `[x, y, width, height]`. The render bbox is `[x0, y0, x1, y1]`. |
| Expected | One corner shape for every box-like value. |
| Reproduce | Compare one image box across `pdf_info` and the layout images view. |
| Impact | A caller can pass a width and height where a corner is expected. I padded every box by hand and double checked each one. |

## 6. Render DPI ceiling

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_render` |
| Arguments | `dpi: 300`, `bbox` |
| Observed | 300 is the maximum. Small math glyphs stay unresolved at 300 dpi in this session. |
| Expected | A higher ceiling for dense math, or a hint about the native resolution of the embedded image. |
| Reproduce | Request `dpi: 600`. The accepted range is 36 to 300. |
| Impact | I fell back to the native embedded images in `pipeline/work` and to hosted math-OCR as a cross-check. |

## 7. Dry-run default on a read-only OCR tool

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_ocr_region` |
| Arguments | `{ path, pages, bbox }` without `dry_run: false` |
| Observed | The tool runs no OCR by default. The plan payload resembles an empty result. |
| Expected | A dry default suits write tools, yet it costs an extra call for a read-only tool. |
| Reproduce | Omit `dry_run`. No OCR runs. |
| Impact | One extra call whenever the flag is forgotten. |

## 8. Hash-dependent render paths

| Attribute | Value |
| --- | --- |
| Severity | cosmetic |
| Tool | `pdf_render` |
| Arguments | `{ path, pages, dpi, bbox }` |
| Observed | Output is written to `/tmp/opencode/pdf-render-<hash>/` where the hash covers path, mtime, and size. Re-renders overwrite earlier files for the same page numbers, and a concurrent same-page render at another DPI receives a suffixed name. |
| Expected | Deterministic names fit for scripting. |
| Reproduce | Render one page twice at different DPIs and list the directory. |
| Impact | Every file path had to be parsed from the returned JSON. |

## 9. Printed page numbers against physical pages

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_info`, `pdf_text` |
| Arguments | `page_hints: true`, `pages: "5"` |
| Observed | The quiz prints its own page numbers, which differ from the physical index, for example `2` on physical page 5. `pdf_info` warns that the PDF defines no page labels, and every tool indexes by physical page. |
| Expected | A printed-label mapping, or a note in the page selection grammar. |
| Reproduce | Read page text on physical page 5 of `kuis_07_kode_a.pdf` and compare the printed footer number. |
| Impact | I mapped the page references of the task against the printed numbers by hand. |

## 10. Requested path against resolved path

| Attribute | Value |
| --- | --- |
| Severity | cosmetic |
| Tool | `pdf_info` |
| Arguments | `path: /home/renowned/Documents/university/calc_01/worksheets/worksheet_08.pdf` |
| Observed | The response echoes `path: /data/documents/university/...` and `requested_path: /home/renowned/Documents/...`. The documents tree is a symlink target. |
| Expected | The requested path is kept, or the resolution is documented up front. |
| Reproduce | Call any pdf tool with the home path. |
| Impact | Confusing against the `calc_01/...` relative paths used in `source_files`. |

## 11. Missing signatures in the Code Mode catalog

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | all `pdf_*` tools |
| Arguments | any |
| Observed | The catalog lists the pdf tools by name with no parameter schemas. I learned the arguments by reading `~/.config/opencode/plugins/pdf-tools/README.md` in the shell. |
| Expected | A signature or short description per tool, as other namespaces show. |
| Reproduce | Open the Code Mode tool catalog. |
| Impact | Repeated README reads before the first call. |

## 12. Missing ocrmypdf on the plugin PATH

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_doctor` |
| Arguments | none |
| Observed | `external_tools.ocrmypdf` is null because `~/.local/bin` is absent from the plugin PATH, so whole-page OCR through `pdf_ocr` cannot pass its preflight. |
| Expected | The plugin finds the user install present on the host. |
| Reproduce | Run `pdf_doctor` and inspect `external_tools.ocrmypdf`. |
| Impact | No effect in this task, since region OCR and renders covered the work, yet the whole-page fallback is unavailable. |
