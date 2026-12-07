const KEYS = { favourites:"toolsy.favourites", recent:"toolsy.recent", preferences:"toolsy.preferences" };

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const storageKeys = KEYS;
export const getFavourites = () => {
  const favourites = readStorage(KEYS.favourites, []);
  return Array.isArray(favourites) ? favourites.filter((id) => typeof id === "string") : [];
};
export const getRecent = () => {
  const recent = readStorage(KEYS.recent, []);
  return Array.isArray(recent) ? recent.filter((id) => typeof id === "string") : [];
};
export const getPreferences = () => {
  const preferences = readStorage(KEYS.preferences, {});
  return preferences && typeof preferences === "object" && !Array.isArray(preferences) ? preferences : {};
};
export function trackTool(id) {
  const recent = getRecent().filter((item) => item !== id);
  writeStorage(KEYS.recent, [id, ...recent].slice(0, 8));
}
