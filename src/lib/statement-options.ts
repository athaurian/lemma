export interface StatementChoice {
  key: string;
  text: string;
}

// Comparison form for an option line. Math delimiters are dropped so a
// statement's "$(n-2)$" matches a choice stored as "(n-2)", and whitespace is
// collapsed so line wrapping does not matter.
function optionForm(value: string): string {
  return value.replace(/\$/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// The printed form of one statement line, if it is this choice: either the
// choice text alone or the text behind a printed key such as "a." or "(A)".
function choiceLineForm(line: string, choice: StatementChoice): string | null {
  const trimmed = line.trim();
  const textForm = optionForm(choice.text);
  if (optionForm(trimmed) === textForm) return textForm;
  const key = choice.key.trim();
  if (!key) return null;
  const prefix = new RegExp(`^\\(?${escapeRegExp(key)}\\)?[.):]?\\s+`, "i");
  if (!prefix.test(trimmed)) return null;
  const rest = optionForm(trimmed.replace(prefix, ""));
  return rest === textForm ? textForm : null;
}

// Marker lines that introduce the options, matched only in the exact forms
// seen in the corpus.
const OPTIONS_MARKER = /^\s*select one( or more)?\s*:\s*$/i;

// Removes a trailing block that repeats the structured choices as plain text,
// so the interactive option buttons are the only place the options appear.
// Returns the statement unchanged unless every choice matches, in order.
export function stripRepeatedChoices(statement: string, choices: StatementChoice[]): string {
  if (!choices.length) return statement;
  const lines = statement.split("\n");
  const lineAt = (index: number): string => lines[index] ?? "";
  let end = lines.length - 1;
  while (end >= 0 && !lineAt(end).trim()) end--;
  if (end < 0) return statement;

  let cursor = end;
  for (let i = choices.length - 1; i >= 0; i--) {
    const choice = choices[i];
    if (!choice) return statement;
    while (cursor >= 0 && !lineAt(cursor).trim()) cursor--;
    if (cursor < 0) return statement;
    const form = choiceLineForm(lineAt(cursor), choice);
    if (form === null || form !== optionForm(choice.text)) return statement;
    cursor--;
  }

  let marker = cursor;
  while (marker >= 0 && !lineAt(marker).trim()) marker--;
  if (marker >= 0 && OPTIONS_MARKER.test(lineAt(marker))) cursor = marker;

  const kept = lines
    .slice(0, cursor + 1)
    .join("\n")
    .replace(/\s+$/, "");
  const stripped = lines
    .slice(cursor + 1)
    .join("\n")
    .replace(/\s+$/, "");
  // Never empty the statement: when the options are the whole content, keep them.
  if (!kept.trim() && stripped) return statement;
  return kept ? `${kept}\n` : "";
}
