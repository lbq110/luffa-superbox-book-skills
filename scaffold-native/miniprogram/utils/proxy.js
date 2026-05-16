// Generic external API client.
//
// Talks to a proxy you control (Vercel / Cloudflare Workers / GitHub Actions
// static JSON) that holds the upstream API key. NEVER put a real API key in
// this bundle — the miniprogram package is publicly downloadable.
//
// To wire this up:
//   1. Deploy one of the templates in proxy-templates/ — get a public URL.
//   2. Paste the URL into PROXY_BASE below.
//   3. Update SERIES with the data series your simulator wants to pull.
//   4. Add the proxy domain to Luffa console → request 合法域名.

const cache = require('./cache.js');

// Replace this with your deployed proxy URL. Until you do, fetchSeries() will
// surface a "未配置代理" warning and the UI will still work without live data.
const PROXY_BASE = 'https://REPLACE_WITH_YOUR_PROXY.vercel.app/api/proxy';

const TTL_12H = 12 * 3600 * 1000;

// Whitelisted series — describe what each one means so the index page hero
// can render human-readable labels without re-encoding meaning in the page.
// 'unit' decides how the value is rendered. 'note' is one-line educational
// context tied to a chapter.
const SERIES = {
  // EXAMPLE — replace with series relevant to your book.
  // DGS10: { label: '10Y 国债收益率', unit: '%', note: '股票折现率的基石' },
  // UNRATE:{ label: '失业率',         unit: '%', note: '低位 + 高估值 → 熊市信号' }
};

function proxyConfigured() {
  return PROXY_BASE.indexOf('REPLACE_WITH_YOUR_PROXY') === -1;
}

function fetchSeries(seriesId, opts) {
  opts = opts || {};
  const force = !!opts.force;

  if (!proxyConfigured()) {
    return Promise.reject(new Error('proxy not configured'));
  }
  if (!SERIES[seriesId]) {
    return Promise.reject(new Error('Unknown series: ' + seriesId));
  }

  const cacheKey = 'series_' + seriesId;
  if (!force) {
    const cached = cache.get(cacheKey);
    if (cached) return Promise.resolve(Object.assign({ fromCache: true }, cached));
  }

  return new Promise((resolve, reject) => {
    const sep = PROXY_BASE.indexOf('?') === -1 ? '?' : '&';
    wx.request({
      url: PROXY_BASE + sep + 'series=' + encodeURIComponent(seriesId),
      method: 'GET',
      timeout: 8000,
      success: (res) => {
        if (res.statusCode !== 200 || !res.data) {
          return reject(new Error('proxy error ' + res.statusCode));
        }
        const meta = SERIES[seriesId];
        const out = Object.assign({}, meta, { id: seriesId }, res.data);
        cache.set(cacheKey, out, TTL_12H);
        resolve(Object.assign({ fromCache: false }, out));
      },
      fail: (err) => reject(err)
    });
  });
}

function fetchPanel(force) {
  const ids = Object.keys(SERIES);
  return Promise.all(ids.map(id =>
    fetchSeries(id, { force }).catch(err => Object.assign({}, SERIES[id], {
      id, value: null, display: '—', error: (err && err.message) || 'fetch failed'
    }))
  ));
}

module.exports = { fetchSeries, fetchPanel, SERIES, PROXY_BASE, proxyConfigured };
