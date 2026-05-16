// Promise-ified wrapper around the Luffa SuperBox native bridge.
// Even if your MVP is content-only, keep this wired so future features
// (NFT badges, share-to-Luffa, login) don't need a refactor.

function luffa(methodName, data) {
  return new Promise((resolve, reject) => {
    if (typeof wx === 'undefined' || typeof wx.invokeNativePlugin !== 'function') {
      return reject(new Error('Not running inside Luffa SuperBox'));
    }
    wx.invokeNativePlugin({
      api_name: 'luffaWebRequest',
      data: Object.assign({ methodName }, data || {}),
      success: resolve,
      fail: reject
    });
  });
}

// Same as luffa() but never throws — returns null on failure. Use for
// optional features (share, language detect) that must degrade gracefully.
function safeLuffa(methodName, data) {
  return luffa(methodName, data).catch(() => null);
}

function shareToLuffa(title, desc, url) {
  return safeLuffa('share', { title, desc, url });
}

module.exports = { luffa, safeLuffa, shareToLuffa };
