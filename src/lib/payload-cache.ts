// Build-time cache for the rendered payload endpoints. A payload only changes
// when its problem Markdown, its frontmatter, the site base, or the rendering
// pipeline changes, so a source hash decides whether the cached JSON is reused.
// The directory is gitignored, and actions/cache restores it between CI runs.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import type { Problem } from "./problem-core";

declare const process: { env: Record<string, string | undefined> };

// Bump when the rendering pipeline changes in a way the source hash misses.
const CACHE_VERSION = "4";
const CACHE_DIR = ".cache/payloads";

export interface CachedPayloads {
  summary: string;
  solution: string;
}

interface CacheFile extends CachedPayloads {
  hash: string;
}

function sourceHash(problem: Problem): string {
  // Payloads embed the site base in diagram URLs, so it is part of the key.
  const base = process.env.ASTRO_BASE ?? "/";
  const hash = createHash("sha256");
  hash.update(CACHE_VERSION);
  hash.update("\0");
  hash.update(base);
  hash.update("\0");
  hash.update(problem.body ?? "");
  hash.update("\0");
  hash.update(JSON.stringify(problem.data));
  return hash.digest("hex");
}

export async function cachedPayloads(
  problem: Problem,
  render: () => Promise<CachedPayloads>,
): Promise<CachedPayloads> {
  const file = `${CACHE_DIR}/${problem.data.id}.json`;
  const hash = sourceHash(problem);
  if (existsSync(file)) {
    try {
      const cached = JSON.parse(readFileSync(file, "utf8")) as CacheFile;
      if (cached.hash === hash) {
        return { summary: cached.summary, solution: cached.solution };
      }
    } catch {
      // A corrupt cache file is regenerated below.
    }
  }
  const payloads = await render();
  mkdirSync(CACHE_DIR, { recursive: true });
  // Write then rename, so an interrupted build never produces a half file.
  writeFileSync(`${file}.tmp`, JSON.stringify({ hash, ...payloads }));
  renameSync(`${file}.tmp`, file);
  return payloads;
}
