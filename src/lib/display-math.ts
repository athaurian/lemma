// remark-math only produces display math when a $$ block is its own Markdown
// block. When source text places $$ directly after a sentence, remark-math
// parses the expression as inline math, and KaTeX's zero-height fraction boxes
// can paint over the next line. Insert blank lines around $$ blocks before
// parsing.
export function normalizeDisplayMath(markdown: string): string {
  const lines = markdown.split("\n");
  const out: string[] = [];
  let fence: string | null = null;
  let inDisplay = false;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    const trimmed = line.trim();
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (fence) {
      out.push(line);
      if (fenceMatch && trimmed.startsWith(fence)) fence = null;
      continue;
    }
    if (fenceMatch) {
      fence = fenceMatch[1] ?? null;
      out.push(line);
      continue;
    }
    if (!inDisplay && trimmed.startsWith("$$")) {
      const close = trimmed.indexOf("$$", 2);
      if (close === -1) {
        if (out.length && out[out.length - 1]?.trim() !== "") out.push("");
        out.push(line);
        inDisplay = true;
        continue;
      }
      // Leave $$...$$ followed by text inline so the trailing text stays on
      // the same line instead of becoming a stray paragraph.
      if (trimmed.slice(close + 2).trim() !== "") {
        out.push(line);
        continue;
      }
      if (out.length && out[out.length - 1]?.trim() !== "") out.push("");
      const indent = line.slice(0, line.length - line.trimStart().length);
      const inner = trimmed.slice(2, close).trim();
      out.push(`${indent}$$`, `${indent}${inner}`, `${indent}$$`);
      if (i + 1 < lines.length && lines[i + 1]?.trim() !== "") out.push("");
      continue;
    }
    if (inDisplay) {
      out.push(line);
      if (trimmed.endsWith("$$")) {
        inDisplay = false;
        if (i + 1 < lines.length && lines[i + 1]?.trim() !== "") out.push("");
      }
      continue;
    }
    out.push(line);
  }
  return out.join("\n");
}
