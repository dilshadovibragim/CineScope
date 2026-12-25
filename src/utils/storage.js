/** localStorage wrapper that never throws (private mode, quota, disabled storage). */
export const storage = {
  read(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  readRaw(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  writeRaw(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },
};
