// Problem sources place lettered sub-items ("a. ...", "(ii) ...") on
// consecutive lines of one paragraph. Markdown collapses the single
// newlines, so insert a blank line before every item that follows another
// item in the same paragraph.

const ROMAN = "(?=[ivxlcdm])m{0,4}(?:cm|cd|d?c{0,3})(?:xc|xl|l?x{0,3})(?:ix|iv|v?i{0,3})";

const LETTERED_ITEM = new RegExp(
  `^(?:[a-z][.)]|\\([a-z]\\)|[A-Z]\\.|\\(${ROMAN}\\)|${ROMAN}\\.)\\s+\\S`,
);

// Block starts interrupt a paragraph, so they end the run of lettered items.
const BLOCK_START = /^(?:#{1,6}\s|>|[-*+]\s|\d+[.)]\s|(?:-{3,}|\*{3,}|_{3,})\s*$|\|)/;

export function normalizeLetteredLists(markdown: string): string {
  const lines = markdown.split("\n");
  const out: string[] = [];
  let fence: string | null = null;
  let inDisplay = false;
  let seenItem = false;
  for (const line of lines) {
    const trimmed = line.trim();
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (fence) {
      out.push(line);
      if (fenceMatch && trimmed.startsWith(fence)) {
        fence = null;
        seenItem = false;
      }
      continue;
    }
    if (fenceMatch) {
      fence = fenceMatch[1] ?? null;
      seenItem = false;
      out.push(line);
      continue;
    }
    if (!inDisplay && trimmed.startsWith("$$")) {
      out.push(line);
      if (trimmed.indexOf("$$", 2) === -1) {
        inDisplay = true;
        seenItem = false;
      }
      continue;
    }
    if (inDisplay) {
      out.push(line);
      if (trimmed.endsWith("$$")) {
        inDisplay = false;
        seenItem = false;
      }
      continue;
    }
    if (trimmed === "") {
      seenItem = false;
      out.push(line);
      continue;
    }
    if (BLOCK_START.test(trimmed)) seenItem = false;
    if (LETTERED_ITEM.test(line)) {
      if (seenItem) out.push("");
      seenItem = true;
    }
    out.push(line);
  }
  return out.join("\n");
}
