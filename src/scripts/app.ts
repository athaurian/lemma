import { clearProgress, importState, serializeState, statusOf } from "./state";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

interface RandomEntry {
  id: string;
  duplicate: boolean;
}

const randomCache = new Map<string, RandomEntry[]>();

function q<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector(selector) as T | null;
}

function qa<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return [...root.querySelectorAll(selector)] as T[];
}

function toggleOverlay(id: string, open?: boolean): void {
  const element = document.getElementById(id);
  if (!element) return;
  const next = open ?? !element.classList.contains("open");
  element.classList.toggle("open", next);
  if (next) {
    const focusable = q<HTMLElement>("button, a, textarea, input", element);
    focusable?.focus();
  }
}

function closeOverlays(): void {
  qa(".overlay.open").forEach((overlay) => {
    overlay.classList.remove("open");
  });
}

let toastTimer: number | undefined;
function toast(message: string): void {
  const element = document.getElementById("toast");
  if (!element) return;
  element.textContent = message;
  element.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    element.hidden = true;
  }, 3500);
}

async function randomUnsolved(): Promise<void> {
  const course = document.body.dataset.course;
  if (!course) {
    toast("Open a course to use random.");
    return;
  }
  let entries = randomCache.get(course);
  if (!entries) {
    try {
      const response = await fetch(`${BASE}/data/courses/${course}.json`);
      if (!response.ok) throw new Error(`Index request failed with ${response.status}`);
      const data = (await response.json()) as { problems: RandomEntry[] };
      entries = data.problems;
      randomCache.set(course, entries);
    } catch {
      toast("The question index could not be loaded.");
      return;
    }
  }
  const candidates = entries.filter((entry) => !entry.duplicate && statusOf(entry.id) !== "solved");
  if (!candidates.length) {
    toast("No unsolved questions match this course.");
    return;
  }
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  if (pick) window.location.href = `${BASE}/${course}/questions/${pick.id}`;
}

function syncProgressArea(): void {
  const area = q<HTMLTextAreaElement>("#progress-area");
  if (area) area.value = serializeState();
}

function initGlobalActions(): void {
  document.addEventListener("click", (event) => {
    const target = (event.target as HTMLElement).closest("[data-action]") as HTMLElement | null;
    if (!target) return;
    switch (target.dataset.action) {
      case "random":
        void randomUnsolved();
        break;
      case "shortcuts":
        toggleOverlay("shortcut-overlay");
        break;
      case "close-shortcuts":
        closeOverlays();
        break;
      case "progress":
        syncProgressArea();
        toggleOverlay("progress-overlay");
        break;
      case "progress-close":
        closeOverlays();
        break;
      case "progress-export": {
        const blob = new Blob([serializeState()], { type: "application/json" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "math_archive_state.json";
        link.click();
        URL.revokeObjectURL(link.href);
        break;
      }
      case "progress-import": {
        const area = q<HTMLTextAreaElement>("#progress-area");
        let parsed: unknown;
        try {
          parsed = JSON.parse(area?.value ?? "{}");
        } catch {
          toast("Import failed: the text is not valid JSON.");
          break;
        }
        if (!importState(parsed)) {
          toast("Import failed: unrecognized progress format.");
          break;
        }
        syncProgressArea();
        toast("Progress imported.");
        break;
      }
      case "progress-clear":
        clearProgress();
        syncProgressArea();
        toast("Progress cleared.");
        break;
      default:
        break;
    }
  });
}

function initKeyboard(): void {
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target instanceof HTMLElement ? event.target : document.activeElement;
    if (
      target instanceof HTMLElement &&
      target.closest('input, textarea, select, [contenteditable="true"]')
    )
      return;
    if (event.key === "?") {
      toggleOverlay("shortcut-overlay");
    } else if (event.key === "x") {
      void randomUnsolved();
    } else if (event.key === "Escape") {
      closeOverlays();
    } else {
      return;
    }
    event.preventDefault();
  });
}

initGlobalActions();
initKeyboard();
