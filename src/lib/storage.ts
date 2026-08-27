export const STORAGE_KEYS = {
  offer: "funnel.offer",
  leadEmail: "funnel.leadEmail",
  campaign: "funnel.campaign",
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export function readJson<T>(key: StorageKey, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? fallback : (JSON.parse(stored) as T);
  } catch {
    return fallback;
  }
}

export function readText(key: StorageKey, fallback = ""): string {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveJson(key: StorageKey, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable (private mode, blocked) — the UI must still render
  }
}

export function saveLeadEmail(email: string): void {
  try {
    localStorage.setItem(STORAGE_KEYS.leadEmail, email);
  } catch {
    // ignore
  }
}
