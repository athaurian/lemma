// Persisted application state for the archive browser.
//
// Progress marks and display preferences share one versioned schema, one
// storage entry and one change event. Reads are validated field by field, so a
// corrupt entry or an older export falls back to safe defaults instead of
// failing the app.
//
// The `math_archive_state_v2` entry stores `version`, `progress` (problem id to
// `solved` or `flagged`) and `preferences` (`dedupe` and `reviewOnly`). The
// pre-v2 progress-only entry `math_archive_progress_v1` is migrated on first
// load and left in place as a fallback.

export type ProgressStatus = "solved" | "flagged";
export type ProgressMap = Record<string, ProgressStatus>;

export interface AppPreferences {
  dedupe: boolean;
  reviewOnly: boolean;
}

export interface AppState {
  progress: ProgressMap;
  preferences: AppPreferences;
}

export type StateChange =
  | { kind: "progress"; id: string; status: ProgressStatus | null }
  | { kind: "preferences"; preferences: AppPreferences };

const STATE_KEY = "math_archive_state_v2";
const LEGACY_PROGRESS_KEY = "math_archive_progress_v1";
const STATE_VERSION = 2;
const STATE_EVENT = "lemma:state";

export const DEFAULT_PREFERENCES: AppPreferences = { dedupe: true, reviewOnly: false };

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

export function parsePreferences(value: unknown): AppPreferences {
  const record = isRecord(value) ? value : {};
  return {
    dedupe: typeof record.dedupe === "boolean" ? record.dedupe : DEFAULT_PREFERENCES.dedupe,
    reviewOnly:
      typeof record.reviewOnly === "boolean" ? record.reviewOnly : DEFAULT_PREFERENCES.reviewOnly,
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
    };
  }
  const legacy = readJson(LEGACY_PROGRESS_KEY);
  if (legacy !== undefined) {
    const migrated: AppState = {
      progress: parseProgress(legacy),
      preferences: { ...DEFAULT_PREFERENCES },
    };
    writeJson(STATE_KEY, { version: STATE_VERSION, ...migrated });
    return migrated;
  }
  return { progress: {}, preferences: { ...DEFAULT_PREFERENCES } };
}

const state = loadState();

function storedState(): { version: number; progress: ProgressMap; preferences: AppPreferences } {
  return { version: STATE_VERSION, progress: state.progress, preferences: state.preferences };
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
}

export function parseImportedState(value: unknown): ImportedState | null {
  if (!isRecord(value)) return null;
  if (typeof value.version === "number" && value.version > STATE_VERSION) return null;
  if (isRecord(value.progress)) {
    return {
      progress: parseProgress(value.progress),
      preferences: isRecord(value.preferences) ? parsePreferences(value.preferences) : undefined,
    };
  }
  const progress = parseProgress(value);
  if (!Object.keys(progress).length && Object.keys(value).length) return null;
  return { progress, preferences: undefined };
}

export function importState(value: unknown): boolean {
  const imported = parseImportedState(value);
  if (!imported) return false;
  state.progress = imported.progress;
  if (imported.preferences) state.preferences = imported.preferences;
  persist();
  announce({ kind: "progress", id: "", status: null });
  if (imported.preferences) announce({ kind: "preferences", preferences: preferences() });
  return true;
}
