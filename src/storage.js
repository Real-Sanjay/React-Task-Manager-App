// Simple storage helpers for localStorage and sessionStorage
// All values are JSON-serialized. Functions return parsed values or null on miss/error.

function _safeParse(value) {
  try {
    return JSON.parse(value);
  } catch (e) {
    return value;
  }
}

export function setLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('setLocal error', e);
    return false;
  }
}

export function getLocal(key) {
  try {
    const v = localStorage.getItem(key);
    if (v === null) return null;
    return _safeParse(v);
  } catch (e) {
    console.error('getLocal error', e);
    return null;
  }
}

export function removeLocal(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (e) {
    console.error('removeLocal error', e);
    return false;
  }
}

export function clearLocal() {
  try {
    localStorage.clear();
    return true;
  } catch (e) {
    console.error('clearLocal error', e);
    return false;
  }
}

export function setSession(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('setSession error', e);
    return false;
  }
}

export function getSession(key) {
  try {
    const v = sessionStorage.getItem(key);
    if (v === null) return null;
    return _safeParse(v);
  } catch (e) {
    console.error('getSession error', e);
    return null;
  }
}

export function removeSession(key) {
  try {
    sessionStorage.removeItem(key);
    return true;
  } catch (e) {
    console.error('removeSession error', e);
    return false;
  }
}

export function clearSession() {
  try {
    sessionStorage.clear();
    return true;
  } catch (e) {
    console.error('clearSession error', e);
    return false;
  }
}

const storage = {
  setLocal,
  getLocal,
  removeLocal,
  clearLocal,
  setSession,
  getSession,
  removeSession,
  clearSession,
};

export default storage;
