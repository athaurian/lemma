import type { Course, CourseIndexEntry, ProblemPayload } from "../lib/problems";
import { icon } from "./icons";
import { onStateChange, preferences, setPreferences, statusOf, toggleStatus } from "./state";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

interface BrowserState {
  all: CourseIndexEntry[];
  filtered: CourseIndexEntry[];
  currentId: string;
  topic: string;
  dedupe: boolean;
  reviewOnly: boolean;
  topicTitles: Map<string, string>;
  cache: Map<string, ProblemPayload>;
}

function q<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector(selector) as T | null;
}

function qa<T extends Element>(selector: string, root: ParentNode = document): T[] {
  return [...root.querySelectorAll(selector)] as T[];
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

function assessmentLabel(type: string): string {
  switch (type) {
    case "uts":
      return "Midterm";
    case "uas":
      return "Final";
    case "quiz":
      return "Quiz";
    case "worksheet":
      return "Worksheet";
    default:
      return "Other";
  }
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
    reviewOnly: false,
    topicTitles: new Map(
      topicButtons.map((button) => [button.dataset.topic ?? "", button.dataset.topicTitle ?? ""]),
    ),
    cache: new Map(),
  };

  let loadToken = 0;

  function syncControls(): void {
    for (const button of topicButtons) {
      button.setAttribute("aria-pressed", String((button.dataset.topic ?? "all") === state.topic));
    }
    const dedupe = q<HTMLInputElement>('[data-browser-filter="dedupe"]', root);
    const review = q<HTMLInputElement>('[data-browser-filter="review"]', root);
    if (dedupe) dedupe.checked = state.dedupe;
    if (review) review.checked = state.reviewOnly;
  }

  function updateUrl(): void {
    const url = new URL(window.location.href);
    if (state.topic !== "all") url.searchParams.set("topic", state.topic);
    else url.searchParams.delete("topic");
    if (state.dedupe) url.searchParams.delete("dedupe");
    else url.searchParams.set("dedupe", "0");
    if (state.reviewOnly) url.searchParams.set("review", "1");
    else url.searchParams.delete("review");
    if (state.currentId) {
      if (urlMode === "path") {
        url.pathname = `${BASE}/problem/${state.currentId}`;
        url.searchParams.delete("q");
      } else {
        url.searchParams.set("q", state.currentId);
      }
    }
    window.history.replaceState(null, "", url);
  }

  function updateControls(): void {
    const index = state.filtered.findIndex((entry) => entry.id === state.currentId);
    const progress = q<HTMLElement>("#question-progress", root);
    if (progress) {
      progress.textContent = state.filtered.length
        ? `Question ${index >= 0 ? index + 1 : 1} of ${state.filtered.length}`
        : "No questions match these filters";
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

  function populateJump(): void {
    const jump = q<HTMLSelectElement>("#jump-select", root);
    if (!jump) return;
    jump.innerHTML = state.filtered
      .map(
        (entry) =>
          `<option value="${escapeAttr(entry.id)}">Question ${escapeHtml(entry.label)}, ${escapeHtml(entry.paperTitle)}</option>`,
      )
      .join("");
    if (state.currentId) jump.value = state.currentId;
  }

  function applyFilters(load = true): void {
    state.filtered = state.all.filter((entry) => {
      if (state.topic !== "all" && !entry.topics.includes(state.topic)) return false;
      if (state.dedupe && entry.duplicate) return false;
      if (state.reviewOnly && !(entry.hasIllegible || entry.verification === "self-derived"))
        return false;
      return true;
    });
    populateJump();
    if (!state.filtered.length) {
      updateControls();
      stage.innerHTML = `<div class="empty-state">${icon("search")}<p>No questions match these filters.</p><button type="button" data-action="reset-filters">Reset filters</button></div>`;
      return;
    }
    if (!state.filtered.some((entry) => entry.id === state.currentId)) {
      state.currentId = state.filtered[0]?.id ?? "";
      if (load && state.currentId) void loadQuestion(state.currentId);
    }
    updateControls();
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
      state.reviewOnly = false;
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

  function loadingHtml(): string {
    return `<p class="sr-only">Loading question...</p>
      <div class="question-skeleton" aria-hidden="true">
        <div class="sk sk-title"></div>
        <div class="sk sk-line sk-w90"></div>
        <div class="sk sk-line sk-w75"></div>
        <div class="sk sk-line sk-w60"></div>
        <div class="sk-row">
          <span class="sk sk-btn"></span>
          <span class="sk sk-btn"></span>
          <span class="sk sk-btn"></span>
        </div>
        <div class="sk sk-line sk-w85"></div>
        <div class="sk sk-line sk-w50"></div>
      </div>`;
  }

  async function loadQuestion(id: string): Promise<void> {
    const token = ++loadToken;
    stage.setAttribute("aria-busy", "true");
    stage.innerHTML = loadingHtml();
    try {
      let detail = state.cache.get(id);
      if (!detail) {
        const response = await fetch(`${BASE}/data/problems/${id}.json`);
        if (!response.ok) throw new Error(`Question request failed with ${response.status}`);
        detail = (await response.json()) as ProblemPayload;
        state.cache.set(id, detail);
      }
      if (token !== loadToken) return;
      stage.innerHTML = questionHtml(detail);
      stage.setAttribute("aria-busy", "false");
      syncStatusButtons();
      const title = q<HTMLElement>(".question-title", stage);
      title?.focus({ preventScroll: true });
    } catch {
      if (token !== loadToken) return;
      stage.innerHTML = `<div class="empty-state">${icon("circle-alert")}<p>This question could not be loaded.</p><button type="button" data-action="retry">Try again</button></div>`;
      stage.setAttribute("aria-busy", "false");
    }
  }

  function infoRows(detail: ProblemPayload): string {
    const rows: [string, string][] = [
      [
        "Paper",
        `<a href="${BASE}/paper/${escapeAttr(detail.paper.slug)}">${escapeHtml(detail.paper.title)}</a>`,
      ],
      ["Year", escapeHtml(yearLabel(detail.paper.year, detail.paper.term))],
      ["Assessment", escapeHtml(assessmentLabel(detail.paper.type))],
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

  function infoPanel(detail: ProblemPayload): string {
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
        `<p>Duplicate of <a href="${BASE}/problem/${escapeAttr(detail.duplicateOf)}">${escapeHtml(detail.duplicateOf)}</a>.</p>`,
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
      ? `<ul class="source-list">${detail.sourceFiles.map((source) => `<li><code>${escapeHtml(source)}</code></li>`).join("")}</ul>`
      : "<p>No source files recorded.</p>";
    const rubricList = detail.rubricFiles.length
      ? `<ul class="source-list">${detail.rubricFiles.map((source) => `<li><code>${escapeHtml(source)}</code></li>`).join("")}</ul>`
      : "";
    const referenceList = detail.references.length
      ? `<ul>${detail.references
          .map((reference) => {
            const label = escapeHtml(
              reference.label ?? reference.id ?? reference.source ?? "Reference",
            );
            return `<li>${reference.id ? `<a href="${BASE}/problem/${escapeAttr(reference.id)}">${label}</a>` : label}</li>`;
          })
          .join("")}</ul>`
      : "";
    const alsoList = detail.alsoAppearedIn.length
      ? `<p>Also appeared in ${detail.alsoAppearedIn
          .map((id) => `<a href="${BASE}/problem/${escapeAttr(id)}">${escapeHtml(id)}</a>`)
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
      <section class="info-section"><h3>Source citations</h3>${sourceList}${rubricList ? `<h4>Rubric files</h4>${rubricList}` : ""}${referenceList ? `<h4>References</h4>${referenceList}` : ""}${alsoList}</section>
    </div>`;
  }

  function foldHtml(name: string, label: string, html: string): string {
    if (!html.trim()) return "";
    return `<div class="fold" data-fold-name="${name}" hidden>
      <div class="fold-label">${escapeHtml(label)}</div>
      <div class="fold-body">${html}</div>
    </div>`;
  }

  function choicesHtml(detail: ProblemPayload): string {
    if (!detail.choices.length) return "";
    return `<ol class="choices" data-correct="${escapeAttr(JSON.stringify(detail.correctChoice))}">
      ${detail.choices
        .map(
          (choice) =>
            `<li><button type="button" data-choice="${escapeAttr(choice.key)}"><span class="choice-key">${escapeHtml(choice.key)}.</span><span class="choice-text">${choice.html}</span></button></li>`,
        )
        .join("")}
    </ol>
    <div class="choice-actions"><button type="button" data-action="check-answer">Check answer</button><span class="choice-feedback" data-role="choice-feedback"></span></div>`;
  }

  function fenceSource(source: string): string {
    const longest = (source.match(/`+/g) ?? []).reduce((max, run) => Math.max(max, run.length), 0);
    const fence = "`".repeat(Math.max(3, longest + 1));
    return `${fence}markdown\n${source}\n${fence}`;
  }

  function studyPrompt(detail: ProblemPayload): string {
    const topics = detail.topics.map((slug) => state.topicTitles.get(slug) ?? slug);
    const courseName = detail.course === "calc1" ? "Calculus 1" : "Discrete Mathematics 1";
    const language = languageLabel(detail.language).toLowerCase();
    const lines = [
      "You are my study tutor for a university mathematics problem. Work through it with me interactively instead of handing me the solution.",
      "",
      "## Context",
      `- Course: ${courseName}`,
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
    const detail = state.cache.get(state.currentId);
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

  function referenceLabel(reference: ProblemPayload["references"][number], index: number): string {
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

  function referencesHtml(detail: ProblemPayload): string {
    if (!detail.references.length) return "";
    const items = detail.references
      .map(
        (reference, index) => `<li class="reference-item">
          <button type="button" class="reference-toggle" data-action="toggle-reference" data-ref="${index}" aria-expanded="false" aria-controls="reference-panel-${index}">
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
    const detail = state.cache.get(state.currentId);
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
        let target = state.cache.get(reference.id);
        if (!target) {
          const response = await fetch(`${BASE}/data/problems/${reference.id}.json`);
          if (!response.ok) throw new Error(`Reference request failed with ${response.status}`);
          target = (await response.json()) as ProblemPayload;
          state.cache.set(reference.id, target);
        }
        parts.push(`<div class="reference-target">
          <p class="reference-target-meta">${escapeHtml(target.paper.title)}, Question ${escapeHtml(target.label)}</p>
          <div class="reference-statement">${target.statement}</div>
          <a class="reference-open" href="${BASE}/problem/${escapeAttr(reference.id)}">Open full question</a>
        </div>`);
      } catch {
        parts.push(`<p class="reference-note">This referenced question could not be loaded.</p>`);
      }
    }
    if (reference.source) {
      const page = reference.page === null ? "" : ` (p. ${reference.page})`;
      parts.push(
        `<p class="reference-source"><code>${escapeHtml(reference.source)}${escapeHtml(page)}</code></p>`,
      );
    }
    panel.innerHTML =
      parts.join("") || `<p class="reference-note">No context recorded for this reference.</p>`;
    panel.dataset.loaded = "true";
  }

  function questionHtml(detail: ProblemPayload): string {
    const hasRubric = detail.rubric.trim().length > 0;
    const attention =
      detail.hasIllegible || detail.rubricTypoSuspected || detail.verification === "self-derived";
    return `<article class="question" data-id="${escapeAttr(detail.id)}">
      <header class="question-head">
        <h1 class="question-title" tabindex="-1">Question ${escapeHtml(detail.label)}</h1>
        <button type="button" class="icon-button info-button" data-action="toggle-info" aria-expanded="false" aria-controls="info-${escapeAttr(detail.id)}" aria-label="Question information" title="Question information"${attention ? ' data-attention="true"' : ""}>${icon("info")}</button>
      </header>
      ${infoPanel(detail)}
      <div class="problem-statement" lang="${detail.language === "en" ? "en" : "id"}">${detail.statement}</div>
      ${referencesHtml(detail)}
      ${choicesHtml(detail)}
      <div class="question-actions">
        <button type="button" data-action="fold" data-fold="hint" aria-expanded="false">${icon("lightbulb")}<span>Hint</span></button>
        <button type="button" data-action="fold" data-fold="solution" aria-expanded="false">${icon("list-checks")}<span>Solution</span></button>
        ${hasRubric ? `<button type="button" data-action="fold" data-fold="rubric" aria-expanded="false">${icon("file-text")}<span>Rubric notes</span></button>` : ""}
        <button type="button" data-action="copy-prompt">${icon("copy")}<span>Copy prompt to study further</span></button>
        <button type="button" data-action="solved" aria-pressed="false">${icon("circle-check")}<span data-status-label>Mark solved</span></button>
        <button type="button" data-action="flagged" aria-pressed="false">${icon("flag")}<span data-status-label>Flag</span></button>
        <a class="action-link" href="${BASE}/problem/${escapeAttr(detail.id)}">${icon("link-2")}<span>Permalink</span></a>
      </div>
      ${foldHtml("hint", "Hint", detail.hint)}
      ${foldHtml("solution", "Solution", detail.solution)}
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
    for (const item of qa<HTMLButtonElement>("button[data-choice]", list)) {
      item.classList.remove("selected", "correct", "wrong");
    }
    button.classList.add("selected");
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
    const selected = buttons.find((button) => button.classList.contains("selected"));
    const feedback = q<HTMLElement>('[data-role="choice-feedback"]', stage);
    if (!selected) {
      if (feedback) feedback.textContent = "Select a choice first.";
      return;
    }
    for (const button of buttons) {
      if (keys.includes(button.dataset.choice ?? "")) button.classList.add("correct");
    }
    const ok = keys.includes(selected.dataset.choice ?? "");
    if (!ok) selected.classList.add("wrong");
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
        state.topic = "all";
        setPreferences({ dedupe: true, reviewOnly: false });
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
        if (input.dataset.browserFilter === "review") setPreferences({ reviewOnly: input.checked });
        updateUrl();
      });
    });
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
      if (change.kind === "roadmap") return;
      state.dedupe = change.preferences.dedupe;
      state.reviewOnly = change.preferences.reviewOnly;
      syncControls();
      applyFilters();
    });
  }

  async function boot(): Promise<void> {
    bind();
    try {
      const response = await fetch(`${BASE}/data/courses/${course}.json`);
      if (!response.ok) throw new Error(`Index request failed with ${response.status}`);
      const data = (await response.json()) as { problems: CourseIndexEntry[] };
      state.all = data.problems;
      const params = new URLSearchParams(window.location.search);
      const hash = window.location.hash.replace(/^#/, "");
      const requestedTopic = params.get("topic") ?? root.dataset.initialTopic ?? "all";
      state.topic = topicButtons.some((button) => button.dataset.topic === requestedTopic)
        ? requestedTopic
        : "all";
      const stored = preferences();
      const dedupeParam = params.get("dedupe");
      const reviewParam = params.get("review");
      state.dedupe = dedupeParam !== null ? dedupeParam !== "0" : stored.dedupe;
      state.reviewOnly = reviewParam !== null ? reviewParam === "1" : stored.reviewOnly;
      syncControls();
      applyFilters(false);
      const initial = root.dataset.initialId || params.get("q") || hash || state.filtered[0]?.id;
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
