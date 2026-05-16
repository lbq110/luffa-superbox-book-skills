// Cloudflare Worker · generic data proxy (drop-in equivalent of the Vercel one).
//
// Differences from Vercel:
//   - Single file. No /api routing — the entire Worker is the proxy.
//   - env.UPSTREAM_API_KEY comes from wrangler secrets (`wrangler secret put`)
//   - Cache uses Cloudflare's edge cache API directly (caches.default).
//
// Deploy:
//   1. `npm install -g wrangler`
//   2. `wrangler login`
//   3. `wrangler secret put UPSTREAM_API_KEY`  ← paste your key
//   4. `wrangler deploy`
//   5. Worker URL = https://<worker-name>.<account>.workers.dev

const ALLOWED_PATHS = new Set([
  // EXAMPLE — replace with your own. Keep in sync with the Vercel version
  // if you maintain both.
  'DGS10',
  'DGS2',
  'T10Y2Y',
  'DFF',
  'UNRATE',
  'CPIAUCSL'
]);

function buildUpstreamUrl(seriesId, limit, apiKey) {
  // EXAMPLE: FRED.
  return 'https://api.stlouisfed.org/fred/series/observations' +
    '?series_id=' + encodeURIComponent(seriesId) +
    '&api_key=' + encodeURIComponent(apiKey) +
    '&file_type=json' +
    '&sort_order=desc' +
    '&limit=' + limit;
}

export default {
  async fetch(request, env, ctx) {
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS'
    };

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'GET')     return new Response(JSON.stringify({ error: 'method not allowed' }), { status: 405, headers });

    const key = env.UPSTREAM_API_KEY;
    if (!key) return json({ error: 'UPSTREAM_API_KEY secret not set' }, 500);

    const url = new URL(request.url);
    const series = url.searchParams.get('series') || '';
    const rawLimit = url.searchParams.get('limit') || '2';
    const limit = Math.max(1, Math.min(50, parseInt(rawLimit, 10) || 2));

    if (!series) return json({ error: 'missing series', allowed: [...ALLOWED_PATHS] }, 400);
    if (!ALLOWED_PATHS.has(series)) return json({ error: 'series not in whitelist', series }, 400);

    // Edge cache lookup keyed by series+limit
    const cacheKey = new Request(new URL('/api/proxy?series=' + series + '&limit=' + limit, request.url).toString());
    const cache = caches.default;
    const cached = await cache.match(cacheKey);
    if (cached) return cached;

    try {
      const upstream = await fetch(buildUpstreamUrl(series, limit, key));
      if (!upstream.ok) {
        const text = await upstream.text().catch(() => '');
        return json({ error: 'upstream non-2xx', status: upstream.status, body: text.slice(0, 500) }, 502);
      }
      const data = await upstream.json();
      const res = json(data, 200, {
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        'X-Proxy-Series': series
      });
      ctx.waitUntil(cache.put(cacheKey, res.clone()));
      return res;
    } catch (e) {
      return json({ error: 'upstream fetch failed', detail: String(e) }, 502);
    }

    function json(obj, status, extra) {
      return new Response(JSON.stringify(obj), {
        status,
        headers: Object.assign({ 'Content-Type': 'application/json' }, headers, extra || {})
      });
    }
  }
};
