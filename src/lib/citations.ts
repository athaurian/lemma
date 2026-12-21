// APA 7th edition citations for source metadata.
//
// Problem frontmatter records internal archive paths and textbook file names.
// This module maps the known editions to APA 7th reference entries for display
// and leaves archive-relative course files as escaped text. Returned strings
// are HTML-safe, and textbook titles use <em>.

interface Work {
  match: RegExp;
  authors: string;
  year: string;
  title: string;
  edition: string | null;
  publisher: string;
}

const WORKS: Work[] = [
  {
    match: /Discrete Mathematics and Its Applications.*8th Edition/i,
    authors: "Rosen, K. H.",
    year: "2019",
    title: "Discrete mathematics and its applications",
    edition: "8th ed.",
    publisher: "McGraw-Hill Education",
  },
  {
    match: /Discrete Mathematics and Its Applications.*7th/i,
    authors: "Rosen, K. H.",
    year: "2012",
    title: "Discrete mathematics and its applications",
    edition: "7th ed.",
    publisher: "McGraw-Hill",
  },
  {
    match: /Calculus, 9th Edition/i,
    authors: "Varberg, D., Purcell, E. J., & Rigdon, S. E.",
    year: "2006",
    title: "Calculus",
    edition: "9th ed.",
    publisher: "Prentice Hall",
  },
  {
    match: /Dale Varberg|Varberg.*Pearson/i,
    authors: "Varberg, D., Purcell, E. J., & Rigdon, S. E.",
    year: "2014",
    title: "Calculus: Early transcendentals",
    edition: "Pearson new international ed.",
    publisher: "Pearson Education",
  },
  {
    match: /Elementary Linear Algebra Applications, 11th Edition/i,
    authors: "Anton, H., & Rorres, C.",
    year: "2013",
    title: "Elementary linear algebra: Applications version",
    edition: "11th ed.",
    publisher: "Wiley",
  },
  {
    match: /anton_elementary_linear_algebra_12th/i,
    authors: "Anton, H., & Kaul, A.",
    year: "2019",
    title: "Elementary linear algebra",
    edition: "12th ed.",
    publisher: "Wiley",
  },
  {
    match: /mcs_mit\.pdf/i,
    authors: "Lehman, E., Leighton, F. T., & Meyer, A. R.",
    year: "2018",
    title: "Mathematics for computer science",
    edition: null,
    publisher: "Massachusetts Institute of Technology",
  },
];

const PAGE_SUFFIX = /\s*\((?:PDF\s+)?((?:pp?\.)\s+[^)]+)\)\s*$/i;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function findWork(source: string): Work | null {
  return WORKS.find((work) => work.match.test(source)) ?? null;
}

function formatWork(work: Work, page: string | null): string {
  const details = [work.edition, page].filter(Boolean).join(", ");
  const tail = details ? ` (${escapeHtml(details)})` : "";
  return `${escapeHtml(work.authors)} (${work.year}). <em>${escapeHtml(work.title)}</em>${tail}. ${escapeHtml(work.publisher)}.`;
}

// Formats a frontmatter source_files or rubric_files entry, including an
// optional trailing "(p. 123)" or "(PDF p. 123-124)" locator.
export function formatSourceEntryHtml(entry: string): string {
  const match = entry.match(PAGE_SUFFIX);
  const source = match ? entry.slice(0, match.index).trim() : entry;
  const page = match?.[1] ? match[1].replace(/\s+/g, " ") : null;
  const work = findWork(source);
  if (work) return formatWork(work, page);
  return escapeHtml(entry);
}

// Formats a reference source with its separate page field.
export function formatReferenceSourceHtml(source: string, page: number | null): string {
  const pageLabel = page === null ? null : `p. ${page}`;
  const work = findWork(source);
  if (work) return formatWork(work, pageLabel);
  return `${escapeHtml(source)}${pageLabel ? ` (${escapeHtml(pageLabel)})` : ""}`;
}
