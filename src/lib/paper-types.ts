// Paper type taxonomy shared by the server build and the client browser.
// Keep this module free of astro:content imports so client scripts can use it.

export const PAPER_TYPES = [
  "uas",
  "uts",
  "quiz",
  "worksheet",
  "textbook",
  "notes",
  "slides",
  "other",
] as const;

export type PaperType = (typeof PAPER_TYPES)[number];

// Sort order for paper listings: exams first, then coursework, then sources.
export const TYPE_ORDER = PAPER_TYPES;

const LABELS: Record<PaperType, string> = {
  uas: "Final",
  uts: "Midterm",
  quiz: "Quiz",
  worksheet: "Worksheet",
  textbook: "Textbook",
  notes: "Notes",
  slides: "Slides",
  other: "Other",
};

export function assessmentLabel(type: string): string {
  return LABELS[type as PaperType] ?? "Other";
}
