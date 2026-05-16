// TTL cache on top of Taro.storage. Same contract as scaffold-native/utils/cache.js.

import Taro from '@tarojs/taro'

const NS = 'book_cache_'

interface Entry<T> { value: T; exp: number }

export function get<T = any>(key: string): T | null {
  try {
    const raw = Taro.getStorageSync(NS + key) as Entry<T> | ''
    if (!raw) return null
    if (typeof raw.exp === 'number' && raw.exp > 0 && raw.exp < Date.now()) return null
    return raw.value
  } catch { return null }
}

export function set<T = any>(key: string, value: T, ttlMs?: number) {
  try {
    Taro.setStorageSync(NS + key, { value, exp: ttlMs ? Date.now() + ttlMs : 0 })
  } catch { /* swallow — storage full/unavailable */ }
}

export function clear(key: string) {
  try { Taro.removeStorageSync(NS + key) } catch { /* swallow */ }
}
