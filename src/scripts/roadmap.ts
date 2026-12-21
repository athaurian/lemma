// Roadmap checklist ticks.
//
// Each roadmap page renders one checkbox per study item. Ticks persist
// through the shared state module, so they survive reloads and travel with
// the Progress export and import. A progress line reports how many items on
// the current page are ticked.

import { formatCount } from "../lib/plural";
import { isTicked, onStateChange, setTick } from "./state";

const boxes = [...document.querySelectorAll<HTMLInputElement>("[data-roadmap-tick]")];
const progress = document.getElementById("roadmap-progress");

function syncBox(box: HTMLInputElement): void {
  box.checked = isTicked(box.dataset.roadmapTick ?? "");
}

function syncProgress(): void {
  if (!progress) return;
  const ticked = boxes.filter((box) => box.checked).length;
  progress.textContent =
    boxes.length === 0
      ? ""
      : `${formatCount(ticked)} of ${formatCount(boxes.length)} checked on this roadmap.`;
}

for (const box of boxes) {
  syncBox(box);
  box.addEventListener("change", () => {
    setTick(box.dataset.roadmapTick ?? "", box.checked);
  });
}
syncProgress();

onStateChange((change) => {
  if (change.kind !== "roadmap") return;
  if (change.id === "") {
    for (const box of boxes) syncBox(box);
  } else {
    for (const box of boxes) {
      if (box.dataset.roadmapTick === change.id) syncBox(box);
    }
  }
  syncProgress();
});
