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

`dm2` is fully processed: all 66 units in the manifest are extracted, dispatched, and recorded, with 58 done and 8 needs_review and none pending. The build reports 4,757 problems site-wide with 932 diagram references and no external assets.

The eight `needs_review` units:

- `dm2-ik22-tutorial-01`: q04 rubric is a handwritten scan.
- `dm2-postclass-quiz-01`: solution-only sheet, task type inferred.
- `dm2-preclass-quiz-02`: one illegible example line in q01.
- `dm2-preclass-quiz-10`: adjacency-matrix diagonal inferred from a wrong-marked attempt.
- `dm2-slides-04-graf-part-2`: one raster Contoh skipped.
- Rosen chunks `c0558` (8.4), `c0662` (10.x), `c0712` (10.x): 10 figure exercises unreadable in `c0712`, one exercise cut at the page boundary in `c0558`, and raster fallbacks where the source figures are raster.

The textbook ranges are mapped from the BRP: Rosen 7e sections 4.1-4.4, 8.1, 8.4, 9.1-9.6, 10.1-10.5 at PDF pages 258-307, 522-535, 558-572, 594-661, 662-727. That replaced the 22 whole-book chunks with 7 targeted ones.

Direct image reading works in this deployment, so render-based transcription is the accepted local method. The hosted math OCR remains an optional cross-check.

## Alin preparation

The alin tree review covered the NPC guide, the IK 22 mirror and the textbook mirror. It settled three questions:

- Quiz units split by year: `unit_key_sem2` appends a year tag for alin quizzes from the file name or nearest directory, so `alin-quiz-01` no longer mixes four different papers, and other courses keep their grouping so completed progress persists.
- Drive material is indexed as course material: the `alin drive kak sean` dump contributes quizzes, exams, worksheets, slides, and asistensi, while student submissions, notebooks, and grade recaps stay ignored.
- File classification: markdown link notes and docx-derived notes become notes, a BRP file anywhere in the name becomes syllabus, and the FGD report, the refleksi documents, the textbook copies, and the duplicate quiz files stay ignored.

The tree mixes Ganjil and Genap material, so units record the semester from the file dates, not from the parent directory. Alin has 284 pending units.
## Open items

- `calc2` extraction is the next batch (73 units). `alin` follows its preparation notes above (284 units).
- Duplicate metadata: `dedupe_and_audit.py` matches across resources only, with raw-text similarity of at least 0.9 on top of the masked 0.82 threshold. The full run reports 111 clusters (from 558) and 222 linked files, and the rule defect is closed.
- Next courses: `calc2` first, then `alin`.

## Log

2026-12-19: indexer extended to the five course roots, protocol revised to pdf-tools only, and math OCR blocked by the hosted 503.

2026-12-19: dm2 extraction completed, all 66 manifest units processed (58 done, 8 needs_review). Textbook page ranges narrowed from the BRP, and the audit regenerated with --audit-only.

2026-12-19: dedupe matching rule fixed and the full pass re-run (111 clusters, 222 linked files). Alin tree review settled quiz splitting, drive indexing and classifications (284 units).
