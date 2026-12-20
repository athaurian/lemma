// Stages the curated UI corpus for subset builds.
//
// The content layer always reads its whole glob base, so a post-filter in
// getProblems() still syncs and bundles every problem. A subset build instead
// points the loader at this staged copy, which contains only the allowlisted
// papers and problems.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { SUBSET_PAPERS, SUBSET_PROBLEMS } from "../../src/data/ui-subset";

if (process.env.LEMMA_SUBSET !== "1") process.exit(0);

const source = join(import.meta.dir, "../../src/content/problems");
const target = join(import.meta.dir, "../../.cache/subset-content");

rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

let copied = 0;
for (const file of readdirSync(source)) {
  if (!file.endsWith(".md")) continue;
  const text = readFileSync(join(source, file), "utf8");
  const id = text.match(/^id:\s*"?([^"\n]+)"?/m)?.[1].trim();
  const paper = text.match(/^paper_slug:\s*"?([^"\n]+)"?/m)?.[1].trim();
  if ((paper && SUBSET_PAPERS.has(paper)) || (id && SUBSET_PROBLEMS.has(id))) {
    cpSync(join(source, file), join(target, file));
    copied++;
  }
}
console.log(`[subset] staged ${copied} problem files in ${target}`);
