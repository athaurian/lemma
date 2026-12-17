# Backlog

Deferred work for this repository. Each entry records what, why it was deferred, and what would make it worth doing.

| Item | Reason | Revisit condition |
| --- | --- | --- |
| Remaining illegible repair pass | 16 problems still carry `[ILLEGIBLE]` markers after the 2026-12-15 pilot repaired 5. Recovery routes per problem are listed in `references/pdf-tools-assessment.md` | When a repair session is scheduled, starting with the worksheet 11 equation images behind `calc1-worksheet-11-q03` to `q05` |
| Cascade and document model evaluation | `calpdf cascade` and `calpdf model` are CLI-only, and accepted patches operate on the calpdf document model rather than on Lemma Markdown files. An adapter and a quality comparison against the current extractor are needed first | When re-extraction of a slide deck or worksheet is next required, run the balanced tier cascade on that source and compare views side by side |
| Dedupe `also_appeared_in` audit | 264 problem files carry more than 50 entries, and Varberg c0378 and c0399 files carry about 263. Short integral statements appear to link across whole textbook chunks, which pollutes the already-appeared-in lists | Before the next `dedupe_and_audit.py` run, inspect the matching rule for short statements and add a size guard |
| `astro dev` startup hang | `bun run dev` produces no ready line and does not bind a port in this environment, while `bun run preview` works. The cause is unconfirmed | When live editing without a rebuild is next needed, reproduce with verbose logging and check the format plugin hook that logs `SKIP_FORMAT` |
| Plugin PATH for ocrmypdf | The pdf-tools plugin cannot find `ocrmypdf` because `~/.local/bin` is absent from its PATH, so `pdf_ocr` fails strict preflight. The CLI route with a prefixed PATH works | When whole page OCR through the plugin is next required, decide between adding `~/.local/bin` to the server environment and keeping OCR on the CLI |
