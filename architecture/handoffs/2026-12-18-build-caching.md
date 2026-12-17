# Payload cache ledger

Payload endpoints rendered every problem on every build. This pass caches the rendered JSON on disk and reuses it across local builds and CI runs, following the content-hash approach recorded here.

| ID | Task | Files | Status |
| --- | --- | --- | --- |
| T1 | Split the summary payload so the solution renders once | `src/lib/problems.ts` | DONE |
| T2 | Source-hashed payload cache | `src/lib/payload-cache.ts`, `src/lib/node-build.d.ts` | DONE |
| T3 | Cache-aware payload endpoints | `src/pages/data/problems/` | DONE |
| T4 | Restore and save the cache on GitHub Actions | `.github/workflows/deploy.yml`, `.gitignore` | DONE |
| T5 | Cold and warm builds, byte comparison, browser check | repository | DONE |

## Design

- Each problem's cache file stores the final summary and solution JSON strings under `.cache/payloads/<id>.json`, with a hash over the cache version, the site base, the Markdown body, and the frontmatter.
- The site base participates because payload HTML embeds it in diagram URLs, which keeps a local root build and a `/lemma` CI build from sharing stale entries.
- A cache miss writes a temporary file and renames it, which means an interrupted build cannot produce a half file.
- The CI cache key is `payloads-v1-<sha>` with `payloads-v1-` as the restore prefix. Every run restores the most recent cache, and only changed problems re-render.

## Results

- Cold build (empty cache): 93 s, 3,257 cache files written (116 MB).
- Warm build (full cache): 49 s, zero cache files rewritten, which means every payload was a hit.
- Every payload file is byte-identical to the pre-change build, and the dist verifier passes both times.

## Notes

- The render memo considered earlier became unnecessary. The shared cache file renders each payload once per problem, so no duplicate render remains to dedupe.
- A further step is possible: move payload emission out of Astro into a postbuild script, which would skip the 6,514 payload routes entirely instead of serving them cheaply. It requires decoupling `src/lib/problems.ts` from `astro:content`, so it is left as a documented option.

## Log

2026-12-18: payload cache added and measured, CI cache wired.
