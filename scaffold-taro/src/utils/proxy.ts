// External-data proxy client. Same shape/intent as scaffold-native/utils/proxy.js.

import Taro from '@tarojs/taro'
import * as cache from './cache'

export const PROXY_BASE = 'https://REPLACE_WITH_YOUR_PROXY.vercel.app/api/proxy'
const TTL_12H = 12 * 3600 * 1000

export interface SeriesMeta {
  label: string
  unit: string
  note: string
}

// EXAMPLE — replace with the series your book actually consumes.
export const SERIES: Record<string, SeriesMeta> = {
  // DGS10: { label: '10Y 国债收益率', unit: '%', note: '股票折现率基石' }
}

export function proxyConfigured(): boolean {
  return PROXY_BASE.indexOf('REPLACE_WITH_YOUR_PROXY') === -1
}

export interface SeriesResult extends SeriesMeta {
  id: string
  value: number | null
  display?: string
  date?: string
  fromCache?: boolean
  error?: string
}

export async function fetchSeries(seriesId: string, opts: { force?: boolean } = {}): Promise<SeriesResult> {
  if (!proxyConfigured()) throw new Error('proxy not configured')
  if (!SERIES[seriesId])  throw new Error('Unknown series: ' + seriesId)

  const cacheKey = 'series_' + seriesId
  if (!opts.force) {
    const cached = cache.get<SeriesResult>(cacheKey)
    if (cached) return Object.assign({ fromCache: true }, cached)
  }

  const sep = PROXY_BASE.indexOf('?') === -1 ? '?' : '&'
  const res = await Taro.request({
    url: PROXY_BASE + sep + 'series=' + encodeURIComponent(seriesId),
    method: 'GET',
    timeout: 8000
  })
  if (res.statusCode !== 200 || !res.data) throw new Error('proxy error ' + res.statusCode)

  const meta = SERIES[seriesId]
  const out: SeriesResult = Object.assign({}, meta, { id: seriesId }, res.data as object)
  cache.set(cacheKey, out, TTL_12H)
  return Object.assign({ fromCache: false }, out)
}

export async function fetchPanel(force?: boolean): Promise<SeriesResult[]> {
  const ids = Object.keys(SERIES)
  return Promise.all(ids.map(id => fetchSeries(id, { force }).catch(err => Object.assign({}, SERIES[id], {
    id, value: null, display: '—', error: (err && err.message) || 'fetch failed'
  } as Partial<SeriesResult>) as SeriesResult)))
}
