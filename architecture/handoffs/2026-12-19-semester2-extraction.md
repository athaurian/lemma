# Semester 2 extraction

Content extraction for the three semester 2 courses, beginning with `dm2`. The site-scope expansion is recorded in `handoffs/2026-12-18-course-expansion.md`. This entry records the pipeline changes, the revised subagent protocol, and the batch state so a later session can resume without re-deriving them.

## Indexing support

The pipeline scripts are untracked working data. The behavior below is recorded here as well as in the scripts.

- `index_archive.py` treats course roots as multi-part prefixes: the NPC Guide mirror (`npc-guide/semester-2/...`), the IK 22' mirror (`previous-years/ik-22/semester-2/...`), and the textbook mirror (`textbooks/...`). The longest matching prefix selects the course.
- A semester 2 classifier maps the mirror directory names (Kuis, LP, LK, PR, Tutorial, Asistensi, Postclass, Preclass, UAS, UTS, Slides, Materi) to the existing file roles. Third-party personal work (summaries, cheatsheets, named submissions, notebooks, templates) is excluded per the scope boundary rule.
- `full-semester` is a new unit scope, accepted by `extract_sources.py` next to `post-midterm`. Every semester 2 unit is in scope.
- Exact duplicates resolve to a usable copy before an ignored one. This keeps a textbook copy from being dropped in favor of an ignored file.
- Semester 2 unit ids are slug-case. The existing calc1 and dm1 ids keep their historical underscores so their recorded progress persists.

## Extraction protocol revision

Subagents read sources through the pdf-tools plugin (`pdf_text`, `pdf_page_layout`, `pdf_search`, `pdf_render`, `pdf_ocr`, `pdf_ocr_region`) inside Code Mode, never through shell Poppler or Tesseract commands. Complicated formulas are rendered with `pdf_render` and read directly, since the model accepts image input, then cross-checked against the span dump. Hosted math OCR (`pdf_ocr_region` formula mode) is an optional third opinion when the service is available, not a requirement. When the readings disagree, the subagent marks the uncertain token `[ILLEGIBLE]` and the unit `needs_review` instead of guessing.

## Hosted math OCR

Formula transcription can use the hosted math OCR, which requires `NVIDIA_API_KEY`. The key is in the user's `~/.config/opencode/secrets.env` and is loaded into the running OpenCode server environment, and it is not stored in `service.json`. The service returned `503 content safety screening is temporarily unavailable` on every attempt so far. Direct image reading covers formula transcription locally, so the hosted service is an optional cross-check and does not block extraction.

## Batch state

`dm2` has 81 units, all extracted to text and spans.

| Unit | Status | Result |
| --- | --- | --- |
| `dm2-preclass-quiz-01` | done | 5 problems, rubric-verified |
| `dm2-preclass-quiz-03` | done | 6 problems, rubric-verified |
| `dm2-ik22-pr-01` | done | 10 problems, rubric-verified, one rubric slip flagged |
| `dm2-uas-2026` | done | 7 problems, computed-verified, 7 SVG diagrams |
| `dm2-preclass-quiz-02` | needs_review | 6 problems, one illegible example line in q01 |
| `dm2-postclass-quiz-01` | needs_review | solution-only sheet, task type inferred |
| `dm2-ik22-tutorial-01` | needs_review | q04 rubric is a handwritten scan |

The other 74 units are pending.

Direct image reading works in this deployment, so render-based transcription is the accepted local method and the three `needs_review` units do not need a cloud re-check. The hosted math OCR remains an optional cross-check.

## Open items

- `alin` classification: the `alin drive kak sean` tree requires a review pass before its batch. Multi-year quiz papers also merge under one quiz number because the token parser ignores the year.
- `calc2` overlap: settle `duplicate_of` and `also_appeared_in` handling before the calc2 batch, per `backlog.md`.
- The dm2 batch, the switcher styling tweaks, and this record are uncommitted at the time of writing.

## Log

2026-12-19: indexer extended to the five course roots, protocol revised to pdf-tools only, seven dm2 units dispatched (four done, three needs_review), math OCR blocked by the hosted 503.
