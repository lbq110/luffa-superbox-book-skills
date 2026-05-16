// Thin TTL cache on top of wx.storage.
// External data sources (FRED, Yahoo, etc) update daily at most, so 12h
// client-side TTL is the safe default. The cache key is namespaced so
// you can flush just cached API responses without nuking saved progress.

const NS = 'book_cache_';

function get(key) {
  try {
    const raw = wx.getStorageSync(NS + key);
    if (!raw) return null;
    const { value, exp } = raw;
    if (typeof exp === 'number' && exp > 0 && exp < Date.now()) return null;
    return value;
  } catch (e) {
    return null;
  }
}

function set(key, value, ttlMs) {
  try {
    wx.setStorageSync(NS + key, {
      value,
      exp: ttlMs ? Date.now() + ttlMs : 0
    });
  } catch (e) {}
}

function clear(key) {
  try { wx.removeStorageSync(NS + key); } catch (e) {}
}

module.exports = { get, set, clear };
