// Count labels: "1 question", "2 questions", with thousands separators.
// Bare counts use formatCount so every number on the site reads the same way.
export function formatCount(count: number): string {
  return count.toLocaleString("en-US");
}

export function plural(count: number, singular: string, pluralForm = `${singular}s`): string {
  return `${formatCount(count)} ${count === 1 ? singular : pluralForm}`;
}
