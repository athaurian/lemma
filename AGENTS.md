# AGENTS.md

Repository guidance for coding agents working on Lemma, a static archive browser for past-paper problems in five courses. `src/lib/courses.ts` lists the course ids, names, and listing order, and every route and filter derives its course list from it.

## Repository map

- `src/content/problems/` contains the corpus of about 3,250 Markdown problem entries.
- `src/pages/` defines every route, from the course browser to paper pages and `/audit`. The shared `404.astro` shell serves question URLs.
- `src/components/` and `src/layouts/` contain the UI shell.
- `src/scripts/` and `src/styles/` contain the client scripts and the design system.
- `src/lib/problem-core.ts` contains the Markdown rendering pipeline and payload types. `pipeline/scripts/build_data.ts` builds the runtime JSON corpus, and `src/lib/site-data.ts` reads its manifest for the UI build.
- `pipeline/` is the extraction pipeline, and `pipeline/SCHEMA.md` is its contract.
- `pipeline/taxonomy.json`, `pipeline/lib/problem_schema.mjs`, and `pipeline/scripts/verify_dist.mjs` are tracked build inputs. Everything else in `pipeline/` is working data.
- `public/diagrams/` contains rendered diagrams referenced from Markdown.
- `architecture/` is the internal engineering record. Read `architecture/README.md` first.

## Commands

For setup and the dev server, see `README.md`. The checks agents run:

```bash
NODE_OPTIONS="--max-old-space-size=8192 --max-semi-space-size=64" UV_THREADPOOL_SIZE=16 NODE_COMPILE_CACHE=.cache/node-compile bun run build && bun pipeline/scripts/verify_dist.mjs
bunx tsc --noEmit
bunx @biomejs/biome check <files>
pipeline/.venv/bin/python pipeline/scripts/run_verify.py   # cached, parallel SymPy checks
LEMMA_SUBSET=1 bun run build                                # fast UI subset for style work
```

The preview server runs on the Tailscale interface: `bunx astro preview --host 100.74.51.119 --port 4321`.

`bunx biome` resolves to an unrelated npm package. Always use `bunx @biomejs/biome`.

## Builds and verification

- **Parallelize builds.** Astro already renders pages across all cores, so one `bun run build` is the fully parallel build. Never split it into per-page, per-course, or per-section runs, and never rebuild for a check that can read the existing `dist/`.
- **Batch independent commands.** Combine related checks into one shell call (`build && verify_dist`), and run independent tool calls together instead of one after another. The CPU quota is shared, so concurrent heavy jobs must not compete for the same cores.
- **Verify URL changes with the base path.** After adding or changing links, build once with `ASTRO_BASE=/lemma` and run the verifier with the same value. GitHub Pages serves under `/lemma/`.
- **Verify behavior, not just types.** Run the narrowest relevant check (a targeted browser measurement, a verifier, or a script) in addition to `tsc`.

## Content rules

- **Statements are verbatim.** Keep problem statement text exactly as transcribed, and never fill in illegible math. Presentation-only wrappers are allowed.
- **Never hand-edit derived artifacts.** Regenerate `src/data/audit.json` with `pipeline/scripts/dedupe_and_audit.py --audit-only`, and edit Markdown sources instead of built output.
- **Every problem carries one verification tier.** A `computed-verified` entry has a passing script under `pipeline/verify/`, and `pipeline/SCHEMA.md` lists the tier names.
- **Source PDFs:** read-only.

## Change discipline

- Keep the UI desktop-only and monochrome, with no external assets.
- Use the `documentation-style` skill's checker for Markdown and comments (`--strict` before finishing).
- Record durable engineering context in `architecture/` and update its index in the same change.
