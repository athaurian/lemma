import { fetchJson, prefetchJson } from "../lib/prefetch";
import {
  clearProgress,
  importState,
  preferences,
  serializeState,
  setPreferences,
  statusOf,
} from "./state";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

interface RandomEntry {
  id: string;
  duplicate: boolean;
}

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
  let entries: RandomEntry[];
  try {
    const data = await fetchJson<{ problems: RandomEntry[] }>(
      `${BASE}/data/courses/${course}.json`,
    );
    entries = data.problems;
  } catch {
    toast("The question index could not be loaded.");
    return;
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

function syncTheme(): void {
  document.documentElement.dataset.theme = preferences().theme;
  const button = q<HTMLButtonElement>('[data-action="theme"]');
  if (!button) return;
  const dark = preferences().theme === "dark";
  button.setAttribute("aria-pressed", String(dark));
  button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
}

function syncTypography(): void {
  document.documentElement.dataset.type = preferences().typography;
  const button = q<HTMLButtonElement>('[data-action="typography"]');
  if (!button) return;
  const cmu = preferences().typography === "cmu";
  button.setAttribute("aria-pressed", String(cmu));
  button.setAttribute(
    "aria-label",
    cmu ? "Use the Merriweather typography" : "Use the CMU typography",
  );
}

function initGlobalActions(): void {
  syncTheme();
  syncTypography();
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
      case "theme":
        setPreferences({ theme: preferences().theme === "dark" ? "light" : "dark" });
        syncTheme();
        break;
      case "typography":
        setPreferences({
          typography: preferences().typography === "cmu" ? "merriweather" : "cmu",
        });
        syncTypography();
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

// Speculation Rules handle document prefetch where supported (Base.astro emits
// the rules). Elsewhere, warm the HTTP cache for links the pointer or focus
// reaches, one hint per URL, capped so a long list cannot flood the network.
const speculationSupported = HTMLScriptElement.supports?.("speculationrules") ?? false;
if (!speculationSupported) {
  const warmed = new Set<string>();
  const warm = (event: Event): void => {
    const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!link || link.hasAttribute("download") || link.target === "_blank") return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (/\/(data|_astro)\//.test(url.pathname) || url.pathname.endsWith(".pdf")) return;
    const key = `${url.origin}${url.pathname}${url.search}`;
    if (warmed.has(key) || warmed.size >= 24) return;
    warmed.add(key);
    const hint = document.createElement("link");
    hint.rel = "prefetch";
    hint.as = "document";
    hint.href = key;
    document.head.append(hint);
  };
  document.addEventListener("pointerover", warm, { passive: true });
  document.addEventListener("focusin", warm, { passive: true });
}

// A hovered summary row on a paper page warms the payload its question page
// will fetch on boot.
document.addEventListener(
  "pointerover",
  (event) => {
    const row = (event.target as Element | null)?.closest?.(
      ".question-summary",
    ) as HTMLElement | null;
    const id = row?.dataset.id;
    if (id) prefetchJson(`${BASE}/data/problems/${id}.json`);
  },
  { passive: true },
);
