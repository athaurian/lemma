// Link or copy prebuilt runtime JSON into the static output after the UI build.
import {
  copyFileSync,
  existsSync,
  linkSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
} from "node:fs";
import { join } from "node:path";

declare const process: { env: Record<string, string | undefined>; cwd(): string };

const root = process.cwd();
const subset = process.env.LEMMA_SUBSET === "1";
const source = join(root, subset ? ".cache/site-data-subset/data" : ".cache/site-data/data");
const target = join(root, "dist", "data");
if (!existsSync(source)) {
  console.error(`Missing ${source}. Run bun run build:data first.`);
  process.exit(1);
}

function linkTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from)) {
    const src = join(from, name);
    const dst = join(to, name);
    if (statSync(src).isDirectory()) {
      linkTree(src, dst);
      continue;
    }
    try {
      linkSync(src, dst);
    } catch {
      copyFileSync(src, dst);
    }
  }
}

rmSync(target, { recursive: true, force: true });
linkTree(source, target);
console.log(`[data] linked runtime JSON from ${source}`);
