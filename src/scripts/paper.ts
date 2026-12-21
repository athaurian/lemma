// Paper page review controls. Every control renders from the shared state
// module, so this page and the question page never disagree.

import { formatCount } from "../lib/plural";
import { onStateChange, paperReview, setPaperReview, statusOf, toggleStatus } from "./state";

const paperRoot = document.querySelector<HTMLElement>("[data-paper-slug]");
const paperSlug = paperRoot?.dataset.paperSlug ?? "";
const paperCount = Number(paperRoot?.dataset.paperCount ?? "0");

function markButtons(): HTMLButtonElement[] {
  return [...document.querySelectorAll<HTMLButtonElement>("[data-paper-mark]")];
}

function questionIds(): string[] {
  return [...new Set(markButtons().map((button) => button.dataset.id ?? ""))].filter(Boolean);
}

function syncRow(id: string): void {
  const status = statusOf(id);
  for (const button of markButtons()) {
    if (button.dataset.id !== id) continue;
    const kind = button.dataset.paperMark;
    const on = status === kind;
    button.dataset.state = on ? "on" : "off";
    button.setAttribute("aria-pressed", String(on));
    let label: string;
    if (kind === "solved") label = on ? "Clear solved mark" : "Mark question solved";
    else label = on ? "Clear flag" : "Flag question";
    button.setAttribute("aria-label", label);
    button.title = label;
  }
}

function syncHeader(): void {
  const ids = questionIds();
  const solved = ids.filter((id) => statusOf(id) === "solved").length;
  const flagged = ids.filter((id) => statusOf(id) === "flagged").length;
  const solvedCount = document.querySelector<HTMLElement>("[data-paper-solved]");
  if (solvedCount) solvedCount.textContent = formatCount(solved);
  const flaggedCount = document.querySelector<HTMLElement>("[data-paper-flagged]");
  if (flaggedCount) {
    flaggedCount.hidden = flagged === 0;
    flaggedCount.textContent = flagged ? `, ${formatCount(flagged)} flagged` : "";
  }
  const review = paperSlug ? paperReview(paperSlug) : undefined;
  const reviewed = review?.reviewed === true;
  const toggle = document.querySelector<HTMLButtonElement>('[data-action="paper-reviewed"]');
  if (toggle) {
    toggle.disabled = paperCount === 0;
    toggle.setAttribute("aria-pressed", String(reviewed));
    const label = toggle.querySelector<HTMLElement>("[data-paper-reviewed-label]");
    if (label) label.textContent = reviewed ? "Paper reviewed" : "Mark paper reviewed";
  }
  const stale = document.querySelector<HTMLElement>("[data-paper-stale]");
  if (stale) stale.hidden = !(reviewed && review?.count !== paperCount);
}

document.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest(
    "[data-paper-mark], [data-action]",
  ) as HTMLElement | null;
  if (!target) return;
  const mark = target.dataset.paperMark;
  if (mark === "solved" || mark === "flagged") {
    const id = target.dataset.id;
    if (id) toggleStatus(id, mark);
    return;
  }
  if (target.dataset.action === "paper-reviewed" && paperSlug) {
    setPaperReview(paperSlug, paperReview(paperSlug)?.reviewed !== true, paperCount);
  }
});

onStateChange((change) => {
  if (change.kind === "progress") {
    if (change.id) syncRow(change.id);
    else for (const id of questionIds()) syncRow(id);
    syncHeader();
    return;
  }
  if (change.kind === "paper") syncHeader();
});

for (const id of questionIds()) syncRow(id);
syncHeader();
