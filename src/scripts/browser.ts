import { courseOfId } from "../lib/course";
import { courseName } from "../lib/courses";
import { assessmentLabel, PAPER_TYPES, TYPE_ORDER } from "../lib/paper-types";
import { formatCount, plural } from "../lib/plural";
import { fetchJson, prefetchJson, whenIdle } from "../lib/prefetch";
import type { Course, CourseIndexEntry, ProblemSummaryPayload } from "../lib/problem-core";
import { icon } from "./icons";
import {
  ATTENTION_MARKERS,
  type AttentionMarker,
  onStateChange,
  preferences,
  type StatusFilter,
  setPreferences,
  statusOf,
  toggleStatus,
  type VerificationFilter,
} from "./state";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

interface BrowserState {
  all: CourseIndexEntry[];
  filtered: CourseIndexEntry[];
  currentId: string;
  topic: string;
  dedupe: boolean;
  query: string;
  types: string[];
  status: StatusFilter;
  verification: VerificationFilter;
  difficulty: number[];
  years: string[];
  attention: AttentionMarker[];
  topicTitles: Map<string, string>;
  current?: ProblemSummaryPayload;
}

// Each type filters itself, and the legacy "exam" key keeps old URLs and
// saved preferences working by covering both exam types.
const TYPE_EXPANSION: Record<string, string[]> = {
  exam: ["uas", "uts"],
  ...Object.fromEntries(PAPER_TYPES.map((type) => [type, [type]])),
};
const TYPE_FILTER_KEYS = Object.keys(TYPE_EXPANSION);
const STATUS_FILTERS: StatusFilter[] = ["all", "unseen", "solved", "flagged"];
const VERIFICATION_FILTERS: VerificationFilter[] = ["all", "verified", "review"];
const DIFFICULTIES = [1, 2, 3];

function q<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector(selector) as T | null;
}

function qa<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return [...root.querySelectorAll(selector)] as T[];
}

function sameItems<T>(a: T[], b: T[]): boolean {
  return a.length === b.length && a.every((item, index) => item === b[index]);
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(value: unknown): string {
  return escapeHtml(value);
}

function languageLabel(language: string): string {
  return language === "id" ? "Indonesian" : language === "en" ? "English" : "Mixed";
}

function yearLabel(year: string, term: string): string {
  const parts = [year === "Unknown" ? "Year unknown" : year];
  if (term !== "Unknown") parts.push(term);
  return parts.join(", ");
}

function initQuestionBrowser(root: HTMLElement, stage: HTMLElement): void {
  const course = root.dataset.course as Course;
  const urlMode = root.dataset.urlMode === "path" ? "path" : "query";
  const topicButtons = qa<HTMLButtonElement>("[data-topic]", root);
  const state: BrowserState = {
    all: [],
    filtered: [],
    currentId: "",
    topic: "all",
    dedupe: true,
    query: "",
    types: [],
    status: "all",
    verification: "all",
    difficulty: [],
    years: [],
    attention: [],
    topicTitles: new Map(
      topicButtons.map((button) => [button.dataset.topic ?? "", button.dataset.topicTitle ?? ""]),
    ),
  };

  let loadToken = 0;
  let lastPreferences = preferences();
  let searchTimer: number | undefined;
  let searchTextPromise: Promise<void> | undefined;
  const searchHaystacks = new Map<string, string>();
  const searchInput = q<HTMLInputElement>("#browser-search", root);
  const searchClear = q<HTMLButtonElement>("#browser-search-clear", root);

  // Statement text ships separately from the course index, so it loads on the
  // first search only. The next search retries a failed fetch.
  function loadSearchText(): Promise<void> {
    searchTextPromise ??= fetchJson<{ texts: string[] }>(
      `${BASE}/data/courses/${course}-search.json`,
    )
      .then((data) => {
        data.texts.forEach((text, index) => {
          const id = state.all[index]?.id;
          if (!id) return;
          const base = searchHaystacks.get(id) ?? "";
          searchHaystacks.set(id, `${base} ${text}`.toLowerCase());
        });
      })
      .catch(() => {
        searchTextPromise = undefined;
      });
    return searchTextPromise;
  }

  function syncControls(): void {
    for (const button of topicButtons) {
      button.setAttribute("aria-pressed", String((button.dataset.topic ?? "all") === state.topic));
    }
    const dedupe = q<HTMLInputElement>('[data-browser-filter="dedupe"]', root);
    if (dedupe) dedupe.checked = state.dedupe;
    if (searchInput && document.activeElement !== searchInput) searchInput.value = state.query;
    if (searchClear) searchClear.hidden = !(searchInput?.value ?? state.query);
    qa<HTMLInputElement>("[data-browser-filter-type]", root).forEach((input) => {
      input.checked = state.types.includes(input.dataset.browserFilterType ?? "");
    });
    qa<HTMLInputElement>('input[name="browser-status-filter"]', root).forEach((input) => {
      input.checked = input.value === state.status;
    });
    qa<HTMLInputElement>('input[name="browser-verification-filter"]', root).forEach((input) => {
      input.checked = input.value === state.verification;
    });
    qa<HTMLInputElement>("[data-browser-filter-difficulty]", root).forEach((input) => {
      input.checked = state.difficulty.includes(Number(input.value));
    });
    qa<HTMLInputElement>("[data-browser-filter-year]", root).forEach((input) => {
      input.checked = state.years.includes(input.value);
    });
    qa<HTMLInputElement>("[data-browser-filter-attention]", root).forEach((input) => {
      input.checked = state.attention.includes(input.value as AttentionMarker);
    });
    const roadmapLink = q<HTMLAnchorElement>("#topic-roadmap-link", root);
    if (roadmapLink) {
      const selected = topicButtons.find(
        (button) => (button.dataset.topic ?? "all") === state.topic,
      );
      const hasRoadmap = selected?.dataset.roadmap === "true";
      roadmapLink.hidden = !hasRoadmap;
      if (hasRoadmap) roadmapLink.href = `${BASE}/${course}/roadmap/${state.topic}`;
    }
  }

  function updateUrl(): void {
    // A prerendered page must not write history. The activation handler resyncs.
    if ((document as Document & { prerendering?: boolean }).prerendering) return;
    const url = new URL(window.location.href);
    if (state.topic !== "all") url.searchParams.set("topic", state.topic);
    else url.searchParams.delete("topic");
    if (state.dedupe) url.searchParams.delete("dedupe");
    else url.searchParams.set("dedupe", "0");
    if (state.query) url.searchParams.set("search", state.query);
    else url.searchParams.delete("search");
    if (state.types.length) url.searchParams.set("type", state.types.join(","));
    else url.searchParams.delete("type");
    if (state.status !== "all") url.searchParams.set("status", state.status);
    else url.searchParams.delete("status");
    if (state.verification !== "all") url.searchParams.set("verification", state.verification);
    else url.searchParams.delete("verification");
    if (state.difficulty.length) url.searchParams.set("difficulty", state.difficulty.join(","));
    else url.searchParams.delete("difficulty");
    if (state.years.length) url.searchParams.set("year", state.years.join(","));
    else url.searchParams.delete("year");
    if (state.attention.length) url.searchParams.set("attention", state.attention.join(","));
    else url.searchParams.delete("attention");
    if (state.currentId) {
      if (urlMode === "path") {
        url.pathname = `${BASE}/${course}/questions/${state.currentId}`;
        url.searchParams.delete("question");
      } else {
        url.searchParams.set("question", state.currentId);
      }
    }
    window.history.replaceState(null, "", url);
  }

  // A prerendered page skips history writes while hidden. Resync once activated.
  document.addEventListener("prerenderingchange", () => updateUrl());

  function updateControls(): void {
    const index = state.filtered.findIndex((entry) => entry.id === state.currentId);
    const progress = q<HTMLElement>("#question-progress", root);
    if (progress) {
      const position = index >= 0 ? index + 1 : 0;
      progress.textContent = `${formatCount(position)} of ${plural(state.filtered.length, "matched question")}`;
    }
    const previous = q<HTMLButtonElement>('[data-action="prev"]', root);
    const next = q<HTMLButtonElement>('[data-action="next"]', root);
    const jump = q<HTMLSelectElement>("#jump-select", root);
    if (previous) previous.disabled = index <= 0;
    if (next) next.disabled = index < 0 || index >= state.filtered.length - 1;
    if (jump) {
      jump.disabled = !state.filtered.length;
      if (state.currentId) jump.value = state.currentId;
    }
  }

  function typeRank(type: string): number {
    const index = TYPE_ORDER.indexOf(type as (typeof TYPE_ORDER)[number]);
    return index === -1 ? TYPE_ORDER.length : index;
  }

  function populateJump(): void {
    const jump = q<HTMLSelectElement>("#jump-select", root);
    if (!jump) return;
    // Group by paper type, then paper title. The sort is stable, so questions
    // inside one paper keep their original order.
    const entries = [...state.filtered].sort(
      (a, b) => typeRank(a.type) - typeRank(b.type) || a.paperTitle.localeCompare(b.paperTitle),
    );
    const groups = new Map<string, CourseIndexEntry[]>();
    for (const entry of entries) {
      const list = groups.get(entry.type) ?? [];
      list.push(entry);
      groups.set(entry.type, list);
    }
    jump.innerHTML = [...groups.entries()]
      .map(
        ([type, list]) =>
          `<optgroup label="${escapeAttr(assessmentLabel(type))}">${list
            .map(
              (entry) =>
                `<option value="${escapeAttr(entry.id)}">Question ${escapeHtml(entry.label)}, ${escapeHtml(entry.paperTitle)}</option>`,
            )
            .join("")}</optgroup>`,
      )
      .join("");
    if (state.currentId) jump.value = state.currentId;
  }

  function filtersActive(): boolean {
    return (
      state.query.length > 0 ||
      state.types.length > 0 ||
      state.status !== "all" ||
      state.verification !== "all" ||
      state.difficulty.length > 0 ||
      state.years.length > 0 ||
      state.attention.length > 0 ||
      state.topic !== "all" ||
      !state.dedupe
    );
  }

  function updateMatchLine(): void {
    const match = q<HTMLElement>("#filter-match", root);
    const count = q<HTMLElement>("#filter-match-count", root);
    if (count)
      count.textContent = `${plural(state.filtered.length, "matched question")} out of ${plural(state.all.length, "available question")}`;
    if (match) match.hidden = !filtersActive();
  }

  // Every active filter except topic, so per-topic counts share this set.
  function matchesNonTopicFilters(
    entry: CourseIndexEntry,
    terms: string[],
    typeSet: Set<string>,
  ): boolean {
    if (state.dedupe && entry.duplicate) return false;
    if (state.types.length && !typeSet.has(entry.type)) return false;
    if (state.status !== "all" && (statusOf(entry.id) ?? "unseen") !== state.status) return false;
    if (state.verification !== "all") {
      const needsReview = entry.hasIllegible || entry.verification === "self-derived";
      if (state.verification === "review" ? !needsReview : needsReview) return false;
    }
    if (state.difficulty.length && !state.difficulty.includes(entry.difficulty)) return false;
    if (state.years.length && !state.years.includes(entry.year)) return false;
    if (state.attention.length) {
      const markers: AttentionMarker[] = [];
      if (entry.hasIllegible) markers.push("illegible");
      if (entry.rubricTypoSuspected) markers.push("rubric-typo");
      if (entry.diagramFallback) markers.push("diagram-fallback");
      if (entry.verification === "self-derived") markers.push("unverified");
      if (!state.attention.some((marker) => markers.includes(marker))) return false;
    }
    if (terms.length) {
      const haystack = searchHaystacks.get(entry.id) ?? "";
      if (!terms.every((term) => haystack.includes(term))) return false;
    }
    return true;
  }

  function updateTopicCounts(pool: CourseIndexEntry[]): void {
    for (const button of topicButtons) {
      const topic = button.dataset.topic ?? "all";
      const count =
        topic === "all" ? pool.length : pool.filter((entry) => entry.topics.includes(topic)).length;
      const label = button.querySelector<HTMLElement>(".topic-count");
      if (label) label.textContent = formatCount(count);
    }
  }

  function applyFilters(load = true): void {
    const terms = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    const typeSet = new Set(state.types.flatMap((key) => TYPE_EXPANSION[key] ?? []));
    const pool = state.all.filter((entry) => matchesNonTopicFilters(entry, terms, typeSet));
    state.filtered = pool.filter(
      (entry) => state.topic === "all" || entry.topics.includes(state.topic),
    );
    updateTopicCounts(pool);
    populateJump();
    updateMatchLine();
    if (!state.filtered.length) {
      updateControls();
      // A course with no extracted problems reads differently from a filtered
      // subset, so the reset button appears only when filters can change.
      if (!state.all.length) {
        stage.innerHTML = `<div class="empty-state"><p>No problems have been transcribed yet for this course.</p></div>`;
        return;
      }
      stage.innerHTML = `<div class="empty-state empty-state-row"><div class="empty-state-text"><p>No questions match these filters.</p><button type="button" data-action="reset-filters">Reset filters</button></div></div>`;
      return;
    }
    if (!state.filtered.some((entry) => entry.id === state.currentId)) {
      state.currentId = state.filtered[0]?.id ?? "";
      if (load && state.currentId) void loadQuestion(state.currentId);
    }
    updateControls();
  }

  function resetFilters(): void {
    window.clearTimeout(searchTimer);
    state.topic = "all";
    state.query = "";
    state.dedupe = true;
    state.types = [];
    state.status = "all";
    state.verification = "all";
    state.difficulty = [];
    state.years = [];
    state.attention = [];
    setPreferences({
      dedupe: true,
      types: [],
      status: "all",
      verification: "all",
      difficulty: [],
      years: [],
      attention: [],
    });
    syncControls();
    applyFilters();
    updateUrl();
  }

  function selectQuestion(id: string, updateLocation = true): void {
    let entry = state.filtered.find((item) => item.id === id);
    if (!entry) {
      const anyEntry = state.all.find((item) => item.id === id);
      if (!anyEntry) return;
      // Show the requested question even when the current filters hide it.
      // This override lasts for the page view and does not rewrite preferences.
      state.topic = "all";
      state.dedupe = false;
      state.query = "";
      state.types = [];
      state.status = "all";
      state.verification = "all";
      state.difficulty = [];
      state.years = [];
      state.attention = [];
      syncControls();
      applyFilters(false);
      entry = state.filtered.find((item) => item.id === id);
    }
    if (!entry) return;
    state.currentId = entry.id;
    if (updateLocation) updateUrl();
    updateControls();
    void loadQuestion(entry.id);
  }

  function step(delta: number): void {
    const index = state.filtered.findIndex((entry) => entry.id === state.currentId);
    const next = state.filtered[index + delta];
    if (next) selectQuestion(next.id);
  }

  // Warm the payloads the prev and next controls would load next.
  function prefetchNeighbors(): void {
    const index = state.filtered.findIndex((entry) => entry.id === state.currentId);
    if (index < 0) return;
    for (const neighbor of [state.filtered[index - 1], state.filtered[index + 1]]) {
      if (neighbor) prefetchJson(`${BASE}/data/problems/${neighbor.id}.json`);
    }
  }

  function loadingHtml(): string {
    return `<p class="sr-only">Loading question...</p>
      <div class="question-skeleton" aria-hidden="true">
        <div class="sk sk-title"></div>
        <div class="sk sk-line"></div>
        <div class="sk sk-line sk-mid"></div>
        <div class="sk sk-line sk-short"></div>
        <div class="sk-row">
          <span class="sk sk-btn"></span>
          <span class="sk sk-btn"></span>
          <span class="sk sk-btn"></span>
        </div>
        <div class="sk sk-line"></div>
        <div class="sk sk-line sk-short"></div>
      </div>`;
  }

  function escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Wrap search terms in the statement and info panel. KaTeX spans are
  // skipped to keep math rendering intact.
  function highlightMatches(): void {
    const terms = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return;
    const sorted = [...terms].sort((a, b) => b.length - a.length);
    const pattern = new RegExp(`(${sorted.map(escapeRegExp).join("|")})`, "gi");
    const containers = qa<HTMLElement>(".problem-statement, .info-panel", stage);
    for (const container of containers) {
      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent || parent.closest(".katex")) return NodeFilter.FILTER_REJECT;
          pattern.lastIndex = 0;
          return pattern.test(node.nodeValue ?? "")
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT;
        },
      });
      const nodes: Text[] = [];
      let current = walker.nextNode();
      while (current) {
        nodes.push(current as Text);
        current = walker.nextNode();
      }
      for (const node of nodes) {
        pattern.lastIndex = 0;
        const parts = (node.nodeValue ?? "").split(pattern);
        if (parts.length < 3) continue;
        const fragment = document.createDocumentFragment();
        parts.forEach((part, index) => {
          if (index % 2 === 1) {
            const mark = document.createElement("mark");
            mark.textContent = part;
            fragment.append(mark);
          } else if (part) {
            fragment.append(document.createTextNode(part));
          }
        });
        node.replaceWith(fragment);
      }
    }
  }

  async function loadQuestion(id: string): Promise<void> {
    const token = ++loadToken;
    stage.setAttribute("aria-busy", "true");
    stage.innerHTML = loadingHtml();
    try {
      const detail = await fetchJson<ProblemSummaryPayload>(`${BASE}/data/problems/${id}.json`);
      if (token !== loadToken) return;
      state.current = detail;
      stage.innerHTML = questionHtml(detail);
      highlightMatches();
      stage.setAttribute("aria-busy", "false");
      syncStatusButtons();
      const title = q<HTMLElement>(".question-title", stage);
      title?.focus({ preventScroll: true });
      whenIdle(prefetchNeighbors);
    } catch {
      if (token !== loadToken) return;
      stage.innerHTML = `<div class="empty-state">${icon("circle-alert")}<p>This question could not be loaded.</p><button type="button" data-action="retry">Try again</button></div>`;
      stage.setAttribute("aria-busy", "false");
    }
  }

  function infoRows(detail: ProblemSummaryPayload): string {
    const rows: [string, string][] = [
      ["Year", escapeHtml(yearLabel(detail.paper.year, detail.paper.term))],
      ["Assessment Type", escapeHtml(assessmentLabel(detail.paper.type))],
      ["Points", detail.paper.points === null ? "Not listed" : escapeHtml(detail.paper.points)],
      ["Difficulty", escapeHtml(detail.difficultyLabel)],
      ["Format", escapeHtml(detail.questionFormat)],
      ["Language", escapeHtml(languageLabel(detail.language))],
      [
        "Verification",
        `${icon(detail.verification === "self-derived" ? "shield-question" : "shield-check")}<span>${escapeHtml(detail.verificationLabel)}</span>`,
      ],
    ];
    return rows
      .map(
        ([label, value]) =>
          `<div class="info-row"><dt>${escapeHtml(label)}</dt><dd>${value}</dd></div>`,
      )
      .join("");
  }

  function infoPanel(detail: ProblemSummaryPayload): string {
    const topics = detail.topics
      .map(
        (slug) =>
          `<span class="meta-chip">${escapeHtml(state.topicTitles.get(slug) ?? slug)}</span>`,
      )
      .join("");
    const notices: string[] = [];
    if (detail.hasIllegible) {
      notices.push(
        `<p class="audit-warning">${icon("triangle-alert")}<span>Contains illegible source text. Verify this transcription against the original page.</span></p>`,
      );
    }
    if (detail.rubricTypoSuspected) {
      notices.push(
        `<p class="audit-warning">${icon("circle-alert")}<span>Rubric typo suspected.</span></p>`,
      );
    }
    if (detail.duplicateOf) {
      notices.push(
        `<p>Duplicate of <a href="${BASE}/${course}/questions/${escapeAttr(detail.duplicateOf)}">${escapeHtml(detail.duplicateOf)}</a>.</p>`,
      );
    }
    if (detail.hasDiagram) {
      notices.push(
        `<p>Includes a diagram${detail.diagramFallback ? " rendered as a raster fallback" : ""}.</p>`,
      );
    }
    if (detail.auditNotes.length) {
      notices.push(
        `<ul>${detail.auditNotes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>`,
      );
    }
    const sourceList = detail.sourceFiles.length
      ? `<ul class="source-list">${detail.sourceFiles.map((source) => `<li>${source}</li>`).join("")}</ul>`
      : "<p>No source files recorded.</p>";
    const rubricList = detail.rubricFiles.length
      ? `<ul class="source-list">${detail.rubricFiles.map((source) => `<li>${source}</li>`).join("")}</ul>`
      : "";
    const alsoList = detail.alsoAppearedIn.length
      ? `<p>Also appeared in ${detail.alsoAppearedIn
          .map(
            (id) =>
              `<a href="${BASE}/${courseOfId(id)}/questions/${escapeAttr(id)}">${escapeHtml(id)}</a>`,
          )
          .join(", ")}.</p>`
      : "";
    const verificationScript = detail.verificationScript
      ? `<p>Verification script: <code>${escapeHtml(detail.verificationScript)}</code></p>`
      : "";
    return `<div class="info-panel" id="info-${escapeAttr(detail.id)}" hidden>
      <div class="info-panel-head">
        <h2>Question information</h2>
        <button type="button" class="icon-button" data-action="close-info" aria-label="Close question information">${icon("x")}</button>
      </div>
      <dl class="info-list">${infoRows(detail)}</dl>
      <section class="info-section"><h3>Topics</h3><div class="meta-chips">${topics}</div></section>
      <section class="info-section"><h3>Audit status</h3>${verificationScript}${notices.join("") || "<p>No audit warnings.</p>"}</section>
      <section class="info-section"><h3>Source citations</h3>${sourceList}${rubricList ? `<h4>Rubric files</h4>${rubricList}` : ""}${alsoList}</section>
    </div>`;
  }

  function foldHtml(name: string, label: string, html: string): string {
    if (!html.trim()) return "";
    return `<div class="fold" data-fold-name="${name}" hidden>
      <div class="fold-label">${escapeHtml(label)}</div>
      <div class="fold-body">${html}</div>
    </div>`;
  }

  function choicesHtml(detail: ProblemSummaryPayload): string {
    if (!detail.choices.length) return "";
    const multi = Array.isArray(detail.correctChoice);
    // Short options read better in two columns.
    const short =
      detail.choices.length > 1 && detail.choices.every((choice) => choice.source.length <= 20);
    const classes = ["choices", multi ? "multi" : "", short ? "two-col" : ""]
      .filter(Boolean)
      .join(" ");
    return `<ol class="${classes}" data-correct="${escapeAttr(JSON.stringify(detail.correctChoice))}">
      ${detail.choices
        .map((choice) => {
          const keyless = choice.key.trim().toLowerCase() === choice.source.trim().toLowerCase();
          const keyText = keyless ? "" : `${escapeHtml(choice.key)}.`;
          const keyHtml = multi
            ? `<span class="choice-key"><span class="control"></span>${keyText}</span>`
            : keyless
              ? ""
              : `<span class="choice-key">${keyText}</span>`;
          return `<li><button type="button" data-choice="${escapeAttr(choice.key)}"${
            keyless && !multi ? ' class="keyless"' : ""
          }>${keyHtml}<span class="choice-text">${choice.html}</span></button></li>`;
        })
        .join("")}
    </ol>
    <div class="choice-actions"><button type="button" data-action="check-answer">Check answer</button><span class="choice-feedback" data-role="choice-feedback"></span></div>`;
  }

  function fenceSource(source: string): string {
    const longest = (source.match(/`+/g) ?? []).reduce((max, run) => Math.max(max, run.length), 0);
    const fence = "`".repeat(Math.max(3, longest + 1));
    return `${fence}markdown\n${source}\n${fence}`;
  }

  function studyPrompt(detail: ProblemSummaryPayload): string {
    const topics = detail.topics.map((slug) => state.topicTitles.get(slug) ?? slug);
    const language = languageLabel(detail.language).toLowerCase();
    const lines = [
      "You are my study tutor for a university mathematics problem. Work through it with me interactively instead of handing me the solution.",
      "",
      "## Context",
      `- Course: ${courseName(detail.course)}`,
      `- Paper: ${detail.paper.title}`,
      `- Question: ${detail.label}`,
      `- Topics: ${topics.join(", ")}`,
      `- Difficulty: ${detail.difficultyLabel}`,
      `- Original language: ${languageLabel(detail.language)}`,
      "",
      "## Problem (verbatim source)",
      fenceSource(detail.statementSource),
    ];
    if (detail.choices.length) {
      lines.push(
        "",
        "## Answer options (verbatim source)",
        fenceSource(detail.choices.map((choice) => `${choice.key}. ${choice.source}`).join("\n")),
      );
    }
    lines.push(
      "",
      "## How to work with me",
      "1. Restate the problem in your own words and confirm what is being asked before we start.",
      "2. List the concepts and techniques the problem involves, from the most elementary to the most advanced.",
      "3. Ask for my first step or attempt, then wait for my reply.",
      "4. Respond to my attempt: confirm what is correct, point out the first error, and give a hint instead of the answer.",
      "5. Increase the strength of your hints only when I ask or when I am clearly stuck.",
      "6. If the problem has answer options, discuss why each option is plausible or not, without revealing which one is correct until I choose.",
      "7. When I reach an answer, check it with me and summarize what I learned.",
      "",
      "## Potentially missing prerequisite knowledge",
      "Treat this as the most important part of the session. Many mistakes in this kind of problem come from a gap in earlier material rather than from the problem itself. Before using any theorem, identity, definition, or technique, check whether I actually know it. If I might not, stop and teach the prerequisite first, with a definition, the intuition, and one worked micro-example. Do not assume I remember something just because it is standard.",
      "",
      "## Rules",
      "- Do not give away the solution outright. Do not state the final answer unless I explicitly ask for it.",
      "- Work one step at a time and keep the conversation interactive. End each turn with a question or a concrete task for me.",
      "- If I ask for the full solution, give the reasoning step by step and explain why each step is valid, not just the result.",
      "- Point out when my reasoning is wrong, and explain the misconception instead of just correcting it.",
      "",
      "## Response language",
      `Respond in English even if the problem is written in another language (this one is ${language}). When the original text uses a term that is specific to its language, mention the original term next to the English one, so I learn the terminology in both languages rather than only in English.`,
      "",
      "## Formatting",
      "Use Markdown. Write mathematics in LaTeX, with $...$ for inline math and $$...$$ for display equations.",
    );
    return lines.join("\n");
  }

  async function writeClipboard(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fall through to the legacy path when the Clipboard API is unavailable or denied.
    }
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      return copied;
    } catch {
      return false;
    }
  }

  let copyReset: number | undefined;

  async function copyPrompt(button: HTMLButtonElement): Promise<void> {
    const detail = state.current;
    if (!detail) return;
    if (!(await writeClipboard(studyPrompt(detail)))) return;
    const svg = button.querySelector("svg");
    if (svg) svg.outerHTML = icon("check");
    button.dataset.copied = "true";
    window.clearTimeout(copyReset);
    copyReset = window.setTimeout(() => {
      const current = q<HTMLButtonElement>('[data-action="copy-prompt"]', stage);
      if (!current) return;
      const check = current.querySelector("svg");
      if (check) check.outerHTML = icon("copy");
      delete current.dataset.copied;
    }, 2000);
  }

  function referenceLabel(
    reference: ProblemSummaryPayload["references"][number],
    index: number,
  ): string {
    if (reference.label) return reference.label;
    if (reference.id) {
      const entry = state.all.find((item) => item.id === reference.id);
      return entry ? `Question ${entry.label}` : reference.id;
    }
    if (reference.source) return reference.source;
    return `Reference ${index + 1}`;
  }

  function referenceKindLabel(kind: string): string {
    return kind.charAt(0).toUpperCase() + kind.slice(1);
  }

  function referencesHtml(detail: ProblemSummaryPayload): string {
    if (!detail.references.length) return "";
    const items = detail.references
      .map(
        (reference, index) => `<li class="reference-item">
          <button type="button" class="reference-toggle icon-label" data-action="toggle-reference" data-ref="${index}" aria-expanded="false" aria-controls="reference-panel-${index}">
            ${icon("link-2")}
            <span class="reference-kind">${escapeHtml(referenceKindLabel(reference.kind))}</span>
            <span class="reference-label">${escapeHtml(referenceLabel(reference, index))}</span>
          </button>
          <div class="reference-panel" id="reference-panel-${index}" hidden></div>
        </li>`,
      )
      .join("");
    return `<section class="reference-block" aria-label="Referenced context">
      <h2 class="reference-heading">Referenced context</h2>
      <ul class="reference-list">${items}</ul>
    </section>`;
  }

  async function toggleReference(button: HTMLButtonElement): Promise<void> {
    const index = Number(button.dataset.ref);
    const panel = q<HTMLElement>(`#reference-panel-${index}`, stage);
    const detail = state.current;
    const reference = detail?.references[index];
    if (!panel || !reference) return;
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
    if (expanded || panel.dataset.loaded === "true") return;
    panel.innerHTML = `<p class="reference-note">${icon("loader-circle", "icon spin")}Loading reference...</p>`;
    const parts: string[] = [];
    if (reference.excerptHtml)
      parts.push(`<div class="reference-excerpt">${reference.excerptHtml}</div>`);
    if (reference.id) {
      try {
        const target = await fetchJson<ProblemSummaryPayload>(
          `${BASE}/data/problems/${reference.id}.json`,
        );
        parts.push(`<div class="reference-target">
          <p class="reference-target-meta">${escapeHtml(target.paper.title)}, Question ${escapeHtml(target.label)}</p>
          <div class="reference-statement">${target.statement}</div>
          <a class="reference-open" href="${BASE}/${courseOfId(reference.id)}/questions/${escapeAttr(reference.id)}">Open full question</a>
        </div>`);
      } catch {
        parts.push(`<p class="reference-note">This referenced question could not be loaded.</p>`);
      }
    }
    if (reference.source) {
      parts.push(`<p class="reference-source">${reference.source}</p>`);
    }
    panel.innerHTML =
      parts.join("") || `<p class="reference-note">No context recorded for this reference.</p>`;
    panel.dataset.loaded = "true";
  }

  function questionHtml(detail: ProblemSummaryPayload): string {
    const hasRubric = detail.rubric.trim().length > 0;
    const attention =
      detail.hasIllegible || detail.rubricTypoSuspected || detail.verification === "self-derived";
    const courseTitle = courseName(detail.course);
    const topicSlug = detail.topics[0];
    const topicTitle = topicSlug ? (state.topicTitles.get(topicSlug) ?? topicSlug) : "";
    const context = `<p class="question-context">
        <a class="context-link" href="${BASE}/${escapeAttr(detail.course)}">${courseTitle}</a>${
          topicSlug
            ? `<span aria-hidden="true"> / </span><a class="context-link" href="${BASE}/${escapeAttr(detail.course)}?topic=${escapeAttr(topicSlug)}">${escapeHtml(topicTitle)}</a>`
            : ""
        }<span aria-hidden="true"> / </span><a class="context-link" href="${BASE}/${course}/papers/${escapeAttr(detail.paper.slug)}">${escapeHtml(detail.paper.title)}</a>
      </p>`;
    return `<article class="question" data-id="${escapeAttr(detail.id)}">
      ${context}
      <header class="question-head">
        <h1 class="question-title" tabindex="-1">Question ${escapeHtml(detail.label)}</h1>
        <button type="button" class="icon-button info-button" data-action="toggle-info" aria-expanded="false" aria-controls="info-${escapeAttr(detail.id)}" aria-label="Question information" title="Question information"${attention ? ' data-attention="true"' : ""}>${icon("info")}</button>
      </header>
      ${infoPanel(detail)}
      <div class="problem-statement" lang="${detail.language === "en" ? "en" : "id"}">${detail.statement}</div>
      ${referencesHtml(detail)}
      ${choicesHtml(detail)}
      <div class="question-actions">
        <button type="button" class="icon-label" data-action="fold" data-fold="hint" aria-expanded="false">${icon("lightbulb")}<span>Hint</span></button>
        <button type="button" class="icon-label" data-action="fold" data-fold="solution" aria-expanded="false">${icon("list-checks")}<span>Solution</span></button>
        ${hasRubric ? `<button type="button" class="icon-label" data-action="fold" data-fold="rubric" aria-expanded="false">${icon("file-text")}<span>Rubric notes</span></button>` : ""}
        <button type="button" class="icon-label" data-action="copy-prompt">${icon("copy")}<span>Copy prompt to study further</span></button>
        <button type="button" class="icon-label" data-action="solved" aria-pressed="false">${icon("circle-check")}<span data-status-label>Mark solved</span></button>
        <button type="button" class="icon-label" data-action="flagged" aria-pressed="false">${icon("flag")}<span data-status-label>Flag</span></button>
        ${urlMode === "query" ? `<a class="action-link icon-label" href="${BASE}/${course}/questions/${escapeAttr(detail.id)}">${icon("link-2")}<span>Permalink</span></a>` : ""}
      </div>
      ${foldHtml("hint", "Hint", detail.hint)}
      <div class="fold" data-fold-name="solution" hidden>
        <div class="fold-label">Solution</div>
        <div class="fold-body"></div>
      </div>
      ${foldHtml("rubric", "Rubric notes", detail.rubric)}
    </article>`;
  }

  function syncStatusButtons(): void {
    const solved = statusOf(state.currentId) === "solved";
    const flagged = statusOf(state.currentId) === "flagged";
    const solvedButton = q<HTMLButtonElement>('[data-action="solved"]', stage);
    const flaggedButton = q<HTMLButtonElement>('[data-action="flagged"]', stage);
    if (solvedButton) {
      solvedButton.dataset.state = solved ? "on" : "off";
      solvedButton.setAttribute("aria-pressed", String(solved));
      const label = q<HTMLElement>("[data-status-label]", solvedButton);
      if (label) label.textContent = solved ? "Solved" : "Mark solved";
    }
    if (flaggedButton) {
      flaggedButton.dataset.state = flagged ? "on" : "off";
      flaggedButton.setAttribute("aria-pressed", String(flagged));
      const label = q<HTMLElement>("[data-status-label]", flaggedButton);
      if (label) label.textContent = flagged ? "Flagged" : "Flag";
    }
  }

  function toggleFold(name: string): void {
    const fold = q<HTMLElement>(`.fold[data-fold-name="${name}"]`, stage);
    if (!fold) return;
    fold.hidden = !fold.hidden;
    const button = q<HTMLButtonElement>(`[data-action="fold"][data-fold="${name}"]`, stage);
    button?.setAttribute("aria-expanded", String(!fold.hidden));
    if (name === "solution" && !fold.hidden) void loadSolution();
  }

  // The solution ships separately. Fetch it on the first unfold and let the
  // shared cache serve later opens.
  async function loadSolution(): Promise<void> {
    const fold = q<HTMLElement>('.fold[data-fold-name="solution"]', stage);
    if (!fold || fold.dataset.loaded) return;
    fold.dataset.loaded = "loading";
    const body = q<HTMLElement>(".fold-body", fold);
    if (body)
      body.innerHTML = `<p class="reference-note">${icon("loader-circle", "icon spin")}Loading solution...</p>`;
    try {
      const { solution } = await fetchJson<{ id: string; solution: string }>(
        `${BASE}/data/problems/solution/${state.currentId}.json`,
      );
      if (body) body.innerHTML = solution;
      fold.dataset.loaded = "done";
    } catch {
      if (body) body.innerHTML = `<p class="reference-note">The solution could not be loaded.</p>`;
      delete fold.dataset.loaded;
    }
  }

  function toggleInfo(): void {
    const button = q<HTMLButtonElement>('[data-action="toggle-info"]', stage);
    const panel = q<HTMLElement>(".info-panel", stage);
    if (!button || !panel) return;
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
  }

  function closeInfo(): void {
    const button = q<HTMLButtonElement>('[data-action="toggle-info"]', stage);
    const panel = q<HTMLElement>(".info-panel", stage);
    if (!button || !panel || panel.hidden) return;
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    button.focus();
  }

  function choose(button: HTMLButtonElement): void {
    const list = button.closest(".choices");
    if (!list) return;
    if (list.classList.contains("multi")) {
      button.classList.toggle("selected");
      button.classList.remove("correct", "wrong", "missed");
    } else {
      for (const item of qa<HTMLButtonElement>("button[data-choice]", list)) {
        item.classList.remove("selected", "correct", "wrong");
      }
      button.classList.add("selected");
    }
    const feedback = q<HTMLElement>('[data-role="choice-feedback"]', stage);
    if (feedback) feedback.textContent = "";
  }

  function checkAnswer(): void {
    const list = q<HTMLElement>(".choices", stage);
    if (!list) return;
    let correct: string | string[] | null = null;
    try {
      correct = JSON.parse(list.dataset.correct || "null") as string | string[] | null;
    } catch {
      correct = null;
    }
    const keys = correct == null ? [] : Array.isArray(correct) ? correct : [correct];
    const buttons = qa<HTMLButtonElement>("button[data-choice]", list);
    const selected = buttons.filter((button) => button.classList.contains("selected"));
    const feedback = q<HTMLElement>('[data-role="choice-feedback"]', stage);
    if (!selected.length) {
      if (feedback) feedback.textContent = "Select a choice first.";
      return;
    }
    if (list.classList.contains("multi")) {
      let right = 0;
      let wrong = 0;
      let missed = 0;
      for (const button of buttons) {
        const key = button.dataset.choice ?? "";
        const isSelected = button.classList.contains("selected");
        button.classList.remove("correct", "wrong", "missed");
        if (isSelected && keys.includes(key)) {
          button.classList.add("correct");
          right += 1;
        } else if (isSelected) {
          button.classList.add("wrong");
          wrong += 1;
        } else if (keys.includes(key)) {
          button.classList.add("missed");
          missed += 1;
        }
      }
      if (feedback) {
        feedback.textContent =
          right === keys.length && !wrong && !missed
            ? "Correct."
            : `Partially correct: ${formatCount(right)} of ${formatCount(keys.length)} correct options selected, ${formatCount(missed)} missed, ${formatCount(wrong)} wrong.`;
      }
      return;
    }
    for (const button of buttons) {
      if (keys.includes(button.dataset.choice ?? "")) button.classList.add("correct");
    }
    const ok = keys.includes(selected[0]?.dataset.choice ?? "");
    if (!ok) selected[0]?.classList.add("wrong");
    if (feedback) feedback.textContent = ok ? "Correct." : "Incorrect.";
  }

  function handleStageClick(event: MouseEvent): void {
    const target = (event.target as HTMLElement).closest(
      "[data-action], [data-choice]",
    ) as HTMLElement | null;
    if (!target || !stage.contains(target)) return;
    const choice = target.dataset.choice;
    if (choice !== undefined) {
      choose(target as HTMLButtonElement);
      return;
    }
    switch (target.dataset.action) {
      case "fold":
        toggleFold(target.dataset.fold ?? "");
        break;
      case "toggle-info":
        toggleInfo();
        break;
      case "toggle-reference":
        void toggleReference(target as HTMLButtonElement);
        break;
      case "close-info":
        closeInfo();
        break;
      case "solved":
        toggleStatus(state.currentId, "solved");
        break;
      case "flagged":
        toggleStatus(state.currentId, "flagged");
        break;
      case "check-answer":
        checkAnswer();
        break;
      case "copy-prompt":
        void copyPrompt(target as HTMLButtonElement);
        break;
      case "retry":
        if (state.currentId) void loadQuestion(state.currentId);
        break;
      case "reload":
        window.location.reload();
        break;
      case "reset-filters":
        resetFilters();
        break;
      default:
        break;
    }
  }

  function bind(): void {
    for (const button of topicButtons) {
      button.addEventListener("click", () => {
        state.topic = button.dataset.topic ?? "all";
        syncControls();
        applyFilters();
        updateUrl();
      });
    }
    qa<HTMLInputElement>("[data-browser-filter]", root).forEach((input) => {
      input.addEventListener("change", () => {
        if (input.dataset.browserFilter === "dedupe") setPreferences({ dedupe: input.checked });
        updateUrl();
      });
    });
    qa<HTMLInputElement>("[data-browser-filter-type]", root).forEach((input) => {
      input.addEventListener("change", () => {
        state.types = qa<HTMLInputElement>("[data-browser-filter-type]:checked", root).map(
          (item) => item.dataset.browserFilterType ?? "",
        );
        setPreferences({ types: state.types });
        updateUrl();
      });
    });
    qa<HTMLInputElement>('input[name="browser-status-filter"]', root).forEach((input) => {
      input.addEventListener("change", () => {
        if (!input.checked) return;
        state.status = input.value as StatusFilter;
        setPreferences({ status: state.status });
        updateUrl();
      });
    });
    qa<HTMLInputElement>('input[name="browser-verification-filter"]', root).forEach((input) => {
      input.addEventListener("change", () => {
        if (!input.checked) return;
        state.verification = input.value as VerificationFilter;
        setPreferences({ verification: state.verification });
        updateUrl();
      });
    });
    const checkedValues = (selector: string): string[] =>
      qa<HTMLInputElement>(`${selector}:checked`, root).map((input) => input.value);
    qa<HTMLInputElement>("[data-browser-filter-difficulty]", root).forEach((input) => {
      input.addEventListener("change", () => {
        state.difficulty = checkedValues("[data-browser-filter-difficulty]")
          .map(Number)
          .filter((value) => DIFFICULTIES.includes(value));
        setPreferences({ difficulty: state.difficulty });
        updateUrl();
      });
    });
    qa<HTMLInputElement>("[data-browser-filter-year]", root).forEach((input) => {
      input.addEventListener("change", () => {
        state.years = checkedValues("[data-browser-filter-year]");
        setPreferences({ years: state.years });
        updateUrl();
      });
    });
    qa<HTMLInputElement>("[data-browser-filter-attention]", root).forEach((input) => {
      input.addEventListener("change", () => {
        state.attention = checkedValues("[data-browser-filter-attention]").filter(
          (marker): marker is AttentionMarker =>
            ATTENTION_MARKERS.includes(marker as AttentionMarker),
        );
        setPreferences({ attention: state.attention });
        updateUrl();
      });
    });
    searchInput?.addEventListener("input", () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(async () => {
        const next = (searchInput.value ?? "").trim();
        if (searchClear) searchClear.hidden = !searchInput.value;
        if (next === state.query) return;
        state.query = next;
        if (next) await loadSearchText();
        applyFilters();
        updateUrl();
      }, 250);
    });
    searchInput?.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && searchInput.value) {
        window.clearTimeout(searchTimer);
        searchInput.value = "";
        state.query = "";
        if (searchClear) searchClear.hidden = true;
        applyFilters();
        updateUrl();
      }
    });
    searchClear?.addEventListener("click", () => {
      if (!searchInput) return;
      window.clearTimeout(searchTimer);
      searchInput.value = "";
      state.query = "";
      searchClear.hidden = true;
      applyFilters();
      updateUrl();
      searchInput.focus();
    });
    q<HTMLButtonElement>("#filter-clear-all", root)?.addEventListener("click", () =>
      resetFilters(),
    );
    q<HTMLButtonElement>('[data-action="prev"]', root)?.addEventListener("click", () => step(-1));
    q<HTMLButtonElement>('[data-action="next"]', root)?.addEventListener("click", () => step(1));
    q<HTMLSelectElement>("#jump-select", root)?.addEventListener("change", (event) => {
      const select = event.currentTarget as HTMLSelectElement;
      if (select.value) selectQuestion(select.value);
    });
    stage.addEventListener("click", handleStageClick);
    document.addEventListener("keydown", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target instanceof HTMLElement ? event.target : document.activeElement;
      if (
        target instanceof HTMLElement &&
        target.closest('input, textarea, select, [contenteditable="true"]')
      )
        return;
      switch (event.key) {
        case "ArrowLeft":
        case "k":
          step(-1);
          break;
        case "ArrowRight":
        case "j":
          step(1);
          break;
        case "h":
          toggleFold("hint");
          break;
        case "s":
          toggleFold("solution");
          break;
        case "r":
          toggleFold("rubric");
          break;
        case "d":
          toggleStatus(state.currentId, "solved");
          break;
        case "f":
          toggleStatus(state.currentId, "flagged");
          break;
        case "i":
          toggleInfo();
          break;
        case "Escape":
          closeInfo();
          break;
        case "/":
          event.preventDefault();
          searchInput?.focus();
          searchInput?.select();
          break;
        default:
          return;
      }
      event.preventDefault();
    });
    document.addEventListener("click", (event) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".info-panel") && !target.closest('[data-action="toggle-info"]'))
        closeInfo();
    });
    onStateChange((change) => {
      if (change.kind === "progress") {
        if (change.id === state.currentId || change.id === "") syncStatusButtons();
        return;
      }
      if (change.kind === "roadmap" || change.kind === "paper") return;
      const next = change.preferences;
      const filtersUnchanged =
        next.dedupe === lastPreferences.dedupe &&
        next.status === lastPreferences.status &&
        next.verification === lastPreferences.verification &&
        sameItems(next.types, lastPreferences.types) &&
        sameItems(next.difficulty, lastPreferences.difficulty) &&
        sameItems(next.years, lastPreferences.years) &&
        sameItems(next.attention, lastPreferences.attention);
      lastPreferences = next;
      if (filtersUnchanged) return;
      state.dedupe = next.dedupe;
      state.types = next.types;
      state.status = next.status;
      state.verification = next.verification;
      state.difficulty = next.difficulty;
      state.years = next.years;
      state.attention = next.attention;
      syncControls();
      applyFilters();
    });
  }

  async function boot(): Promise<void> {
    bind();
    try {
      const data = await fetchJson<{ problems: CourseIndexEntry[] }>(
        `${BASE}/data/courses/${course}.json`,
      );
      state.all = data.problems;
      for (const entry of state.all) {
        searchHaystacks.set(
          entry.id,
          `${entry.id} ${entry.label} ${entry.paperTitle} ${entry.topics.join(" ")}`.toLowerCase(),
        );
      }
      const params = new URLSearchParams(window.location.search);
      const hash = window.location.hash.replace(/^#/, "");
      const requestedTopic = params.get("topic") ?? root.dataset.initialTopic ?? "all";
      state.topic = topicButtons.some((button) => button.dataset.topic === requestedTopic)
        ? requestedTopic
        : "all";
      const stored = preferences();
      const dedupeParam = params.get("dedupe");
      state.dedupe = dedupeParam !== null ? dedupeParam !== "0" : stored.dedupe;
      state.query = params.get("search") ?? "";
      const typeParam = params.get("type");
      state.types =
        typeParam !== null
          ? typeParam.split(",").filter((key) => TYPE_FILTER_KEYS.includes(key))
          : stored.types;
      const statusParam = params.get("status");
      state.status =
        statusParam !== null && STATUS_FILTERS.includes(statusParam as StatusFilter)
          ? (statusParam as StatusFilter)
          : stored.status;
      const verificationParam = params.get("verification");
      state.verification =
        verificationParam !== null &&
        VERIFICATION_FILTERS.includes(verificationParam as VerificationFilter)
          ? (verificationParam as VerificationFilter)
          : stored.verification;
      const difficultyParam = params.get("difficulty");
      state.difficulty =
        difficultyParam !== null
          ? difficultyParam
              .split(",")
              .map(Number)
              .filter((value) => DIFFICULTIES.includes(value))
          : stored.difficulty;
      const yearParam = params.get("year");
      state.years = yearParam !== null ? yearParam.split(",").filter(Boolean) : stored.years;
      const attentionParam = params.get("attention");
      state.attention =
        attentionParam !== null
          ? attentionParam
              .split(",")
              .filter((marker): marker is AttentionMarker =>
                ATTENTION_MARKERS.includes(marker as AttentionMarker),
              )
          : stored.attention;
      syncControls();
      if (state.query) await loadSearchText();
      applyFilters(false);
      const initial =
        root.dataset.initialId || params.get("question") || hash || state.filtered[0]?.id;
      if (initial) selectQuestion(initial, false);
      else applyFilters();
    } catch {
      stage.innerHTML = `<div class="empty-state">${icon("circle-alert")}<p>The question index could not be loaded.</p><button type="button" data-action="reload">Reload</button></div>`;
    }
  }

  void boot();
}

const root = q<HTMLElement>("#question-browser");
const stage = root ? q<HTMLElement>("#question-stage", root) : null;
const narrowViewport = window.matchMedia("(max-width: 900px)");
let browserStarted = false;

function startQuestionBrowser(): void {
  if (browserStarted || !root || !stage) return;
  if (document.documentElement.dataset.mobileDevice === "true" || narrowViewport.matches) return;
  browserStarted = true;
  initQuestionBrowser(root, stage);
}

startQuestionBrowser();
narrowViewport.addEventListener("change", startQuestionBrowser);
