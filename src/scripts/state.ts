// Persisted application state for the archive browser.
//
// Progress marks and display preferences share one versioned schema, one
// storage entry and one change event. Reads are validated field by field, so a
// corrupt entry or an older export falls back to safe defaults instead of
// failing the app.
//
// The `math_archive_state_v2` entry stores `version`, `progress` (problem id to
// `solved` or `flagged`), `preferences` (`dedupe`, `types`, `status`,
// `verification`, `theme`, `typography`, `difficulty`, `years`, and `attention`), `papers`
// (paper slug to review state), and `roadmap` (roadmap item id to ticked).
// Preference, paper, and roadmap fields are additive within version 2, so older
// exports without them import cleanly and leave stored marks unchanged. The pre-v2 progress-only
// entry `math_archive_progress_v1` is migrated on first load and left in place
// so saved study marks are never discarded.

export type ProgressStatus = "solved" | "flagged";
export type ProgressMap = Record<string, ProgressStatus>;

export type StatusFilter = "all" | "unseen" | "solved" | "flagged";
export type ThemePreference = "light" | "dark";
export type TypographyPreference = "merriweather" | "cmu";
export type VerificationFilter = "all" | "verified" | "review";
export type AttentionMarker = "illegible" | "rubric-typo" | "diagram-fallback" | "unverified";

export const ATTENTION_MARKERS: AttentionMarker[] = [
  "illegible",
  "rubric-typo",
  "diagram-fallback",
  "unverified",
];

export interface AppPreferences {
  dedupe: boolean;
  types: string[];
  status: StatusFilter;
  verification: VerificationFilter;
  theme: ThemePreference;
  typography: TypographyPreference;
  difficulty: number[];
  years: string[];
  attention: AttentionMarker[];
}

export type RoadmapMap = Record<string, boolean>;

export interface PaperReview {
  reviewed: boolean;
  count: number;
}

export type PaperReviewMap = Record<string, PaperReview>;

export interface AppState {
  progress: ProgressMap;
  preferences: AppPreferences;
  papers: PaperReviewMap;
  roadmap: RoadmapMap;
}

export type StateChange =
  | { kind: "progress"; id: string; status: ProgressStatus | null }
  | { kind: "preferences"; preferences: AppPreferences }
  | { kind: "paper"; slug: string; reviewed: boolean }
  | { kind: "roadmap"; id: string; ticked: boolean };

const STATE_KEY = "math_archive_state_v2";
const LEGACY_PROGRESS_KEY = "math_archive_progress_v1";
const STATE_VERSION = 2;
const STATE_EVENT = "lemma:state";

export const DEFAULT_PREFERENCES: AppPreferences = {
  dedupe: true,
  types: [],
  status: "all",
  verification: "all",
  theme: "light",
  typography: "merriweather",
  difficulty: [],
  years: [],
  attention: [],
};

const TYPE_FILTERS = ["exam", "quiz", "worksheet", "other"];
const STATUS_FILTERS: StatusFilter[] = ["all", "unseen", "solved", "flagged"];
const THEMES: ThemePreference[] = ["light", "dark"];
const TYPOGRAPHIES: TypographyPreference[] = ["merriweather", "cmu"];
const VERIFICATION_FILTERS: VerificationFilter[] = ["all", "verified", "review"];
const DIFFICULTIES = [1, 2, 3];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStatus(value: unknown): value is ProgressStatus {
  return value === "solved" || value === "flagged";
}

export function parseProgress(value: unknown): ProgressMap {
  if (!isRecord(value)) return {};
  const progress: ProgressMap = {};
  for (const [id, status] of Object.entries(value)) {
    if (id && isStatus(status)) progress[id] = status;
  }
  return progress;
}

export function parseDifficulty(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const selected = new Set<number>();
  for (const item of value) {
    if (typeof item === "number" && DIFFICULTIES.includes(item)) selected.add(item);
  }
  return [...selected].sort((a, b) => a - b);
}

export function parseYears(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [
    ...new Set(value.filter((item): item is string => typeof item === "string" && item.length > 0)),
  ];
}

export function parseAttention(value: unknown): AttentionMarker[] {
  if (!Array.isArray(value)) return [];
  return ATTENTION_MARKERS.filter((marker) => value.includes(marker));
}

export function parsePapers(value: unknown): PaperReviewMap {
  if (!isRecord(value)) return {};
  const papers: PaperReviewMap = {};
  for (const [slug, review] of Object.entries(value)) {
    if (!slug || !isRecord(review) || review.reviewed !== true) continue;
    const count =
      typeof review.count === "number" && Number.isInteger(review.count) && review.count >= 0
        ? review.count
        : 0;
    papers[slug] = { reviewed: true, count };
  }
  return papers;
}

export function parseRoadmap(value: unknown): RoadmapMap {
  if (!isRecord(value)) return {};
  const roadmap: RoadmapMap = {};
  for (const [id, ticked] of Object.entries(value)) {
    if (id && ticked === true) roadmap[id] = true;
  }
  return roadmap;
}

export function parsePreferences(value: unknown): AppPreferences {
  const record = isRecord(value) ? value : {};
  const types = Array.isArray(record.types)
    ? record.types.filter(
        (item): item is string => typeof item === "string" && TYPE_FILTERS.includes(item),
      )
    : [];
  const status = STATUS_FILTERS.includes(record.status as StatusFilter)
    ? (record.status as StatusFilter)
    : DEFAULT_PREFERENCES.status;
  const verification = VERIFICATION_FILTERS.includes(record.verification as VerificationFilter)
    ? (record.verification as VerificationFilter)
    : DEFAULT_PREFERENCES.verification;
  const theme = THEMES.includes(record.theme as ThemePreference)
    ? (record.theme as ThemePreference)
    : DEFAULT_PREFERENCES.theme;
  const typography = TYPOGRAPHIES.includes(record.typography as TypographyPreference)
    ? (record.typography as TypographyPreference)
    : DEFAULT_PREFERENCES.typography;
  return {
    dedupe: typeof record.dedupe === "boolean" ? record.dedupe : DEFAULT_PREFERENCES.dedupe,
    types,
    status,
    verification,
    theme,
    typography,
    difficulty: parseDifficulty(record.difficulty),
    years: parseYears(record.years),
    attention: parseAttention(record.attention),
  };
}

function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? undefined : (JSON.parse(raw) as unknown);
  } catch {
    return undefined;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or a full quota disables persistence. The in-memory session continues.
  }
}

function loadState(): AppState {
  const stored = readJson(STATE_KEY);
  if (isRecord(stored)) {
    return {
      progress: parseProgress(stored.progress),
      preferences: parsePreferences(stored.preferences),
      papers: parsePapers(stored.papers),
      roadmap: parseRoadmap(stored.roadmap),
    };
  }
  const legacy = readJson(LEGACY_PROGRESS_KEY);
  if (legacy !== undefined) {
    const migrated: AppState = {
      progress: parseProgress(legacy),
      preferences: { ...DEFAULT_PREFERENCES },
      papers: {},
      roadmap: {},
    };
    writeJson(STATE_KEY, { version: STATE_VERSION, ...migrated });
    return migrated;
  }
  return { progress: {}, preferences: { ...DEFAULT_PREFERENCES }, papers: {}, roadmap: {} };
}

const state = loadState();

function storedState(): {
  version: number;
  progress: ProgressMap;
  preferences: AppPreferences;
  papers: PaperReviewMap;
  roadmap: RoadmapMap;
} {
  return {
    version: STATE_VERSION,
    progress: state.progress,
    preferences: state.preferences,
    papers: state.papers,
    roadmap: state.roadmap,
  };
}

function persist(): void {
  writeJson(STATE_KEY, storedState());
}

function announce(change: StateChange): void {
  document.dispatchEvent(new CustomEvent(STATE_EVENT, { detail: change }));
}

export function allProgress(): ProgressMap {
  return { ...state.progress };
}

export function statusOf(id: string): ProgressStatus | undefined {
  return state.progress[id];
}

export function preferences(): AppPreferences {
  return { ...state.preferences };
}

export function setStatus(id: string, status: ProgressStatus | null): void {
  if (!id) return;
  if (status === null) delete state.progress[id];
  else state.progress[id] = status;
  persist();
  announce({ kind: "progress", id, status });
}

export function toggleStatus(id: string, status: ProgressStatus): void {
  setStatus(id, state.progress[id] === status ? null : status);
}

export function replaceProgress(next: ProgressMap): void {
  state.progress = { ...next };
  persist();
  announce({ kind: "progress", id: "", status: null });
}

export function setPreferences(patch: Partial<AppPreferences>): void {
  state.preferences = parsePreferences({ ...state.preferences, ...patch });
  persist();
  announce({ kind: "preferences", preferences: preferences() });
}

export function clearProgress(): void {
  replaceProgress({});
}

export function isTicked(id: string): boolean {
  return state.roadmap[id] === true;
}

export function setTick(id: string, ticked: boolean): void {
  if (!id) return;
  if (ticked) state.roadmap[id] = true;
  else delete state.roadmap[id];
  persist();
  announce({ kind: "roadmap", id, ticked });
}

export function paperReview(slug: string): PaperReview | undefined {
  return state.papers[slug];
}

export function setPaperReview(slug: string, reviewed: boolean, count: number): void {
  if (!slug) return;
  // Clearing a review deletes the entry, so no stale count remains.
  if (reviewed) state.papers[slug] = { reviewed: true, count };
  else delete state.papers[slug];
  persist();
  announce({ kind: "paper", slug, reviewed });
}

export function onStateChange(handler: (change: StateChange) => void): () => void {
  const listener = (event: Event) => {
    handler((event as CustomEvent<StateChange>).detail);
  };
  document.addEventListener(STATE_EVENT, listener);
  return () => document.removeEventListener(STATE_EVENT, listener);
}

// The Progress menu exports the whole persisted state. Imports accept this
// envelope and the legacy progress-only map, so old backups keep working.
export function serializeState(): string {
  return JSON.stringify(storedState(), null, 2);
}

export interface ImportedState {
  progress: ProgressMap;
  preferences: AppPreferences | undefined;
  papers: PaperReviewMap | undefined;
  roadmap: RoadmapMap | undefined;
}

export function parseImportedState(value: unknown): ImportedState | null {
  if (!isRecord(value)) return null;
  // A present version must be numeric and no newer than this build understands.
  // An absent version stays accepted for hand-written and legacy backups.
  if ("version" in value && (typeof value.version !== "number" || value.version > STATE_VERSION)) {
    return null;
  }
  if (isRecord(value.progress)) {
    // A present roadmap record replaces stored ticks after sanitizing, even
    // when every value was corrupt and the result is empty. An absent or
    // non-record roadmap leaves stored ticks unchanged, matching how legacy
    // progress-only backups treat preferences.
    return {
      progress: parseProgress(value.progress),
      preferences: isRecord(value.preferences) ? parsePreferences(value.preferences) : undefined,
      papers: isRecord(value.papers) ? parsePapers(value.papers) : undefined,
      roadmap: isRecord(value.roadmap) ? parseRoadmap(value.roadmap) : undefined,
    };
  }
  const progress = parseProgress(value);
  if (!Object.keys(progress).length && Object.keys(value).length) return null;
  return { progress, preferences: undefined, papers: undefined, roadmap: undefined };
}

export function importState(value: unknown): boolean {
  const imported = parseImportedState(value);
  if (!imported) return false;
  state.progress = imported.progress;
  if (imported.preferences) state.preferences = imported.preferences;
  if (imported.papers) state.papers = imported.papers;
  if (imported.roadmap) state.roadmap = imported.roadmap;
  persist();
  announce({ kind: "progress", id: "", status: null });
  if (imported.preferences) announce({ kind: "preferences", preferences: preferences() });
  if (imported.papers) announce({ kind: "paper", slug: "", reviewed: false });
  if (imported.roadmap) announce({ kind: "roadmap", id: "", ticked: false });
  return true;
}
