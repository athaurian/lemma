// Curated corpus for fast UI validation: LEMMA_SUBSET=1 bun run build.
//
// Every entry exists to exercise a feature of the interface, so the entries
// below cover what a full build would. Problem ids and paper slugs both match:
// a paper keeps all of its problems, a problem keeps its paper page.
export const SUBSET_PAPERS: ReadonlySet<string> = new Set([
  // One paper per course, across the common source types.
  "alin-uas-2020", // alin, exam
  "calc1-uas-2022", // calc1, exam
  "calc2-uas-2025", // calc2, exam
  "dm2-uts-2026", // dm2, midterm
  "dm1-worksheet-latihan-himpunan", // dm1, worksheet
  "calc2-quiz-05", // quiz with rubric notes
  "calc2-slides-01-differential-review", // slides
  "dm2-slides-01-teori-bilangan-part-1-220831", // slides deck with short entries
]);

export const SUBSET_PROBLEMS: ReadonlySet<string> = new Set([
  // Features not covered by the papers above.
  "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q006", // markdown table in a folded solution
  "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q01", // TikZ SVG diagram
  "dm1-slides-fungsi-q05", // [ILLEGIBLE] marker
  "calc1-notes-varberg-calculus-c0318-q123", // diagram plus audit notes
  "alin-notes-1-1-pengenalan-sistem-persamaan-linear-q05", // alin SVG diagram
  "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q54", // multi-line worked solution
  "dm1-notes-rosen-discrete-math-8e-c0194-q05", // reference panel with APA 7th citation and excerpt
  // Choice formats, so the option design renders in every variant.
  "alin-quiz-04-undated-q23", // short letter-key MCQ, two columns
  "alin-quiz-01-2023-q36", // long math options, statement repeats them
  "alin-quiz-04-undated-q03", // true/false with word keys, keyless rows
  "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q198", // true/false with T/F keys, two columns
  "dm2-preclass-quiz-09-q07", // CMCQ, two correct answers
  "alin-uas-pilgan-uas-searchable-q32", // true/false with no recorded correct answer
]);
