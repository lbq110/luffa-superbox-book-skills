// Luffa SuperBox native bridge, Taro flavor. Identical contract to scaffold-native/utils/luffa.js
// so books can switch stacks without rewriting calls.

import Taro from '@tarojs/taro'

export function luffa<T = any>(methodName: string, data?: Record<string, any>): Promise<T> {
  return new Promise((resolve, reject) => {
    // @ts-ignore — invokeNativePlugin is a Luffa runtime extension on top of wx.*
    const fn = (Taro as any)?.invokeNativePlugin || (typeof wx !== 'undefined' ? (wx as any).invokeNativePlugin : null)
    if (typeof fn !== 'function') {
      return reject(new Error('Not running inside Luffa SuperBox'))
    }
    fn({
      api_name: 'luffaWebRequest',
      data: Object.assign({ methodName }, data || {}),
      success: resolve,
      fail: reject
    })
  })
}

export function safeLuffa<T = any>(methodName: string, data?: Record<string, any>): Promise<T | null> {
  return luffa<T>(methodName, data).catch(() => null)
}

export function shareToLuffa(title: string, desc: string, url: string) {
  return safeLuffa('share', { title, desc, url })
}
