// Straight quotes read poorly next to typeset math, so prose renders with
// directional quotes. Math, code spans, and fenced code are unmodified,
// and measurements such as 5' or 30" keep their straight marks.

const SEGMENT =
  /(```[\s\S]*?```|~~~[\s\S]*?~~~|\$\$[\s\S]*?\$\$|\$[^$\n]*?\$|`[^`\n]*`|<math[\s\S]*?<\/math>|<[^>]+>)/g;

const WORD = /[A-Za-z0-9\u00C0-\u024F]/;
const OPENS_AFTER = /[\s([{<\-–—]/;

export function smartQuotes(text: string): string {
  let out = "";
  let openSingles = 0;
  let openDoubles = 0;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i] ?? "";
    let prev = text[i - 1] ?? "";
    const next = text[i + 1] ?? "";
    if (prev === "\\" && (char === '"' || char === "'")) {
      // Drop the escape backslash so the converted quote is not left escaped.
      out = out.slice(0, -1);
      prev = text[i - 2] ?? "";
    }
    if (char === '"') {
      if (/\d/.test(prev) && !/[A-Za-z]/.test(next) && openDoubles === 0) {
        // Inch marks stay straight.
        out += char;
      } else if (prev === "" || OPENS_AFTER.test(prev)) {
        out += "\u201C";
        openDoubles += 1;
      } else {
        out += "\u201D";
        openDoubles = Math.max(0, openDoubles - 1);
      }
    } else if (char === "'") {
      if (/\d/.test(prev) && /[A-Za-z]/.test(next)) {
        // Digit plural, as in 7's.
        out += "\u2019";
      } else if (/\d/.test(prev) && openSingles === 0) {
        // Foot marks stay straight.
        out += char;
      } else if (/\d/.test(prev)) {
        // Closing quote of a token such as '11'.
        out += "\u2019";
        openSingles -= 1;
      } else if (WORD.test(prev) && next === "(") {
        // A prime after a name, as in f'(x), belongs to math.
        out += char;
      } else if (WORD.test(prev)) {
        // Apostrophe in a contraction, a possessive, or a plural possessive.
        out += "\u2019";
      } else if (prev === "" || OPENS_AFTER.test(prev)) {
        out += "\u2018";
        openSingles += 1;
      } else {
        out += "\u2019";
      }
    } else {
      out += char;
    }
  }
  return out;
}

export function normalizeQuotes(markdown: string): string {
  return markdown
    .split(SEGMENT)
    .map((part, index) => (index % 2 === 0 ? smartQuotes(part) : part))
    .join("");
}
