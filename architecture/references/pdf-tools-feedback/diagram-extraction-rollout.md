# pdf-tools friction log: diagram extraction rollout

| Attribute | Value |
| --- | --- |
| Plugin contract version | 5, from `pdf_doctor` on 2026-12-18 |
| calpdf backend | 0.3.0, contract version 2, not degraded |
| Sources | five delegated groups over the Varberg book, `worksheet_12_reg.pdf`, `uas_2025_official.pdf`, `ti_04.pdf`, and `fungsi.pdf` |

This log covers the rollout that extracted 25 figures exactly as SVG and audited 14 raster crop boxes. Entries keep the order in which the groups hit them, deduplicated across the five reports. No pdf tool failed outright, and no group needed the `calpdf` CLI or the Poppler fallback.

## 1. Unavailable pdf tools inside Code Mode `execute`

| Attribute | Value |
| --- | --- |
| Severity | major |
| Tool | every `pdf_*` tool |
| Arguments | `tools.pdf_info(...)`, `tools.pdf_page_layout(...)` inside `execute` |
| Observed | `Unknown tool 'pdf_info'`. The tools work as direct harness calls, and `search` does not list them in the Code Mode catalog. |
| Expected | The read-only pdf tools callable from `execute`, as the skill text suggests. |
| Reproduce | Call `tools.pdf_info({ path })` inside `execute` and read the error. |

## 2. `pdf_page_layout` ignores `image_output_dir`

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_page_layout` |
| Arguments | `{ path, pages, views: ["images"], extract_images: true, image_output_dir: "/tmp/opencode/uas-images-q05" }` |
| Observed | The images are written to an automatically named hash directory (`/tmp/opencode/pdf-spans-native-XXXX`). The payload reports that directory, and the requested one stays empty. |
| Expected | Rasters written to the requested directory, or the parameter documented as unsupported. |
| Reproduce | Extract images from `uas_2025_official.pdf` page 9 with an explicit `image_output_dir`. |

## 3. `pdf_info` resolves symlinked sources to a second path identity

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_info` |
| Arguments | `{ path: "/home/renowned/Documents/university/calc_01/..." }` |
| Observed | `source` reports `/data/documents/university/...` while `requested_source` keeps the requested path. Both name the same file through a symlink. |
| Expected | One documented identity, or the resolution explained in the payload. |
| Reproduce | Call `pdf_info` on any path under `~/Documents/university`. |

## 4. Figure group rectangles exclude labels drawn outside the group

| Attribute | Value |
| --- | --- |
| Severity | minor |
| Tool | `pdf_page_layout` (rules and lines views) |
| Arguments | Figure group rectangles on Varberg PDF page 327 |
| Observed | Axis names and labels placed outside the rectangle are missing, so a bbox taken from the group clips them. Every figure needed about 4 pt of padding. |
| Expected | The group extent to cover its own labels, or the exclusion documented. |
| Reproduce | Take the q123 group rectangle on page 327 and render it unmodified. The `y` label is cut. |

## 5. Duplicate rule entries

| Attribute | Value |
| --- | --- |
| Severity | nit |
| Tool | `pdf_page_layout` (rules view) |
| Arguments | Varberg PDF page 327 |
| Observed | Shaded rectangles are listed twice as duplicate entries. |
| Expected | One entry per drawn rule. |
| Reproduce | Request the rules view for page 327 and count entries against the render. |

## 6. Pages without labels

| Attribute | Value |
| --- | --- |
| Severity | nit |
| Tool | `pdf_info` |
| Arguments | `uas_2025_official.pdf` |
| Observed | Warning "the PDF defines no page labels", so page selection uses physical numbers only. |
| Expected | Fine for this archive, which already cites physical pages. Recorded for completeness. |
| Reproduce | Call `pdf_info` on the exam PDF. |
