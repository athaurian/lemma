// Client-side payload cache and prefetch helpers shared by the browser scripts.
// This module stays free of astro:content so client bundles can import it.

const PREFIX = "lemma:cache:";
const INDEX_KEY = `${PREFIX}index`;
const ENTRY_LIMIT = 60;
const BYTE_BUDGET = 3_500_000;

const memory = new Map<string, unknown>();
const inFlight = new Map<string, Promise<unknown>>();

function deployId(): string {
  // Asset names change on every build, so the CSS href identifies the deploy.
  const css = document.querySelector('link[rel="stylesheet"]')?.getAttribute("href") ?? "dev";
  let hash = 5381;
  for (let i = 0; i < css.length; i++) hash = ((hash << 5) + hash + css.charCodeAt(i)) >>> 0;
  return hash.toString(36);
}

let prefix: string | undefined;
let staleCleared = false;

function keyOf(key: string): string {
  prefix ??= `${PREFIX}${deployId()}:`;
  const current = prefix;
  if (!staleCleared) {
    staleCleared = true;
    // Entries from an earlier deploy would outlive their payloads otherwise.
    try {
      const rows = readIndex();
      for (const row of rows) {
        if (!row.key.startsWith(current)) sessionStorage.removeItem(row.key);
      }
      writeIndex(rows.filter((row) => row.key.startsWith(current)));
    } catch {
      // Storage unavailable. Memory still serves this page view.
    }
  }
  return `${current}${key}`;
}

interface CacheIndexRow {
  key: string;
  size: number;
}

function readIndex(): CacheIndexRow[] {
  try {
    const raw = sessionStorage.getItem(INDEX_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (row): row is CacheIndexRow =>
        typeof row === "object" &&
        row !== null &&
        typeof (row as CacheIndexRow).key === "string" &&
        typeof (row as CacheIndexRow).size === "number",
    );
  } catch {
    return [];
  }
}

function writeIndex(rows: CacheIndexRow[]): void {
  try {
    sessionStorage.setItem(INDEX_KEY, JSON.stringify(rows));
  } catch {
    // Quota exceeded. A missing index only weakens pruning.
  }
}

function store(key: string, value: unknown): void {
  memory.set(key, value);
  try {
    const text = JSON.stringify(value);
    if (text.length > BYTE_BUDGET) return;
    sessionStorage.setItem(keyOf(key), text);
    const rows = readIndex().filter((row) => row.key !== keyOf(key));
    rows.push({ key: keyOf(key), size: text.length });
    let total = rows.reduce((sum, row) => sum + row.size, 0);
    while ((total > BYTE_BUDGET || rows.length > ENTRY_LIMIT) && rows.length > 1) {
      const dropped = rows.shift();
      if (!dropped) break;
      total -= dropped.size;
      sessionStorage.removeItem(dropped.key);
    }
    writeIndex(rows);
  } catch {
    // Storage full or unavailable (private mode). Memory still serves this page view.
  }
}

export function cachedJson<T>(key: string): T | undefined {
  if (memory.has(key)) return memory.get(key) as T;
  try {
    const raw = sessionStorage.getItem(keyOf(key));
    if (raw === null) return undefined;
    const value = JSON.parse(raw) as T;
    memory.set(key, value);
    return value;
  } catch {
    return undefined;
  }
}

// Requests are shared instead of aborted. A completed fetch always fills the
// cache, and stale renders are already guarded by a token in the browser script.
export function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const cached = cachedJson<T>(url);
  if (cached !== undefined) return Promise.resolve(cached);
  const pending = inFlight.get(url);
  if (pending) return pending as Promise<T>;
  const request = fetch(url, init)
    .then(async (response) => {
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      const value = (await response.json()) as T;
      store(url, value);
      return value;
    })
    .finally(() => {
      inFlight.delete(url);
    });
  inFlight.set(url, request);
  return request as Promise<T>;
}

export function prefetchJson(url: string): void {
  if (cachedJson(url) !== undefined) return;
  fetchJson(url).catch(() => {
    // A prefetch failure is silent. The real load reports its own error.
  });
}

export function whenIdle(run: () => void): void {
  const idle = window.requestIdleCallback;
  if (idle) idle(run, { timeout: 1500 });
  else window.setTimeout(run, 200);
}
