function canUseStorage(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const testKey = "__codecraft_storage_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

const storageAvailable = canUseStorage();

export function storageGet(key: string): string | null {
  if (!storageAvailable) return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function storageSet(key: string, value: string): void {
  if (!storageAvailable) return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage unavailable (e.g. blocked on insecure origins) — ignore.
  }
}

export function storageRemove(key: string): void {
  if (!storageAvailable) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore.
  }
}
