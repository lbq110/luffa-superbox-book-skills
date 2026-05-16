// Vercel serverless function: generic data proxy for interactive-book miniprograms.
//
// Routed to /api/proxy automatically by Vercel.
// Reads UPSTREAM_API_KEY from Vercel env vars — NEVER ship the key in the mini-program bundle.
//
// Deploy:
//   1. Push this repo to GitHub.
//   2. Import on vercel.com → New Project → pick the repo.
//   3. Add env var UPSTREAM_API_KEY in the project settings.
//   4. Deploy. Function URL = https://<your-project>.vercel.app/api/proxy
//
// To wire this proxy to your book:
//   - Edit ALLOWED_PATHS below for your data source.
//   - Edit buildUpstreamUrl() to point at your upstream API.
//   - Paste the Vercel URL into miniprogram/utils/proxy.js as PROXY_BASE.
//   - Add the domain to Luffa console → request 合法域名 (etc 1 minute for propagation).

// Whitelist — any 'series' value not in this set returns 400.
// Stops random URLs from being proxied through your function.
const ALLOWED_PATHS = new Set([
  // EXAMPLE — replace with your own. Each entry should be a stable identifier
  // the miniprogram knows about (e.g. 'DGS10', 'CPIAUCSL', 'VIX', 'AAPL'...)
  'DGS10',
  'DGS2',
  'T10Y2Y',
  'DFF',
  'UNRATE',
  'CPIAUCSL'
]);

// Map a whitelisted id to an upstream URL. Customize for your data source.
function buildUpstreamUrl(seriesId, limit, apiKey) {
  // EXAMPLE: FRED. Replace with your own upstream.
  return 'https://api.stlouisfed.org/fred/series/observations' +
    '?series_id=' + encodeURIComponent(seriesId) +
    '&api_key=' + encodeURIComponent(apiKey) +
    '&file_type=json' +
    '&sort_order=desc' +
    '&limit=' + limit;
}

module.exports = async (req, res) => {
  // CORS — miniprograms send no Origin header so '*' is safe; for web previews this also works.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET')     return res.status(405).json({ error: 'method not allowed' });

  const key = process.env.UPSTREAM_API_KEY;
  if (!key) {
    return res.status(500).json({ error: 'UPSTREAM_API_KEY env not set on Vercel project' });
  }

  const series = (req.query && req.query.series) || '';
  const rawLimit = (req.query && req.query.limit) || '2';
  const limit = Math.max(1, Math.min(50, parseInt(rawLimit, 10) || 2));

  if (!series) {
    return res.status(400).json({
      error: 'missing series query param',
      allowed: [...ALLOWED_PATHS]
    });
  }
  if (!ALLOWED_PATHS.has(series)) {
    return res.status(400).json({ error: 'series not in whitelist', series });
  }

  const upstreamUrl = buildUpstreamUrl(series, limit, key);

  try {
    const upstream = await fetch(upstreamUrl);
    if (!upstream.ok) {
      const text = await upstream.text().catch(() => '');
      return res.status(502).json({
        error: 'upstream non-2xx',
        status: upstream.status,
        body: text.slice(0, 500)
      });
    }
    const data = await upstream.json();

    // 1h edge cache. The client also caches 12h, so upstream gets hit ~daily.
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
    res.setHeader('X-Proxy-Series', series);
    return res.status(200).json(data);
  } catch (e) {
    return res.status(502).json({ error: 'upstream fetch failed', detail: String(e) });
  }
};
