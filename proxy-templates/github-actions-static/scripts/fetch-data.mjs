#!/usr/bin/env node
/**
 * Fetch public data on a schedule, write to data/*-latest.json, commit to repo.
 *
 * Best for FREE public APIs (Yahoo Finance, government open data, etc) — no
 * API key required, no server costs. Trade-off: data is daily-fresh, not
 * realtime.
 *
 * Run locally:  node scripts/fetch-data.mjs
 * Run on GitHub Actions:  .github/workflows/data-sync.yml triggers this daily
 */

import { writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = resolve(__dirname, '../data');

// EXAMPLE — replace with the tickers / endpoints your book needs.
// Pattern: each source becomes one JSON file in data/.
const SOURCES = {
  // Yahoo Finance quote endpoint (no auth required).
  'mag7': {
    tickers: ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'NVDA', 'TSLA'],
    fetch: fetchYahoo,
    outfile: 'mag7-latest.json'
  },
  'vix': {
    tickers: ['^VIX9D', '^VIX', '^VIX3M'],
    fetch: fetchYahoo,
    outfile: 'vix-latest.json'
  }
};

async function fetchYahoo(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=2d`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; book-data-sync/1.0)' }
  });
  if (!res.ok) throw new Error(`Yahoo ${symbol}: HTTP ${res.status}`);
  const json = await res.json();
  const meta = json?.chart?.result?.[0]?.meta;
  if (!meta) throw new Error(`Yahoo ${symbol}: no meta`);
  const price = meta.regularMarketPrice;
  const prev  = meta.chartPreviousClose ?? price;
  return {
    symbol,
    price,
    changePct: prev ? ((price - prev) / prev) * 100 : 0,
    time: new Date(meta.regularMarketTime * 1000).toISOString()
  };
}

async function run() {
  await mkdir(DATA_DIR, { recursive: true });
  const updated = new Date().toISOString();

  for (const [name, source] of Object.entries(SOURCES)) {
    console.log(`\n── fetching ${name} ──`);
    const data = {};
    for (const t of source.tickers) {
      try {
        data[t] = await source.fetch(t);
        console.log(`  ✓ ${t}  ${data[t].price?.toFixed(2)}  ${data[t].changePct?.toFixed(2)}%`);
      } catch (e) {
        console.log(`  ✗ ${t}  ${e.message}`);
        data[t] = { symbol: t, error: e.message };
      }
    }
    const outPath = resolve(DATA_DIR, source.outfile);
    await writeFile(outPath, JSON.stringify({ updated, data }, null, 2));
    console.log(`  → ${source.outfile}`);
  }

  console.log('\n✓ all sources synced');
}

run().catch(e => { console.error(e); process.exit(0); /* don't fail CI on transient errors */ });
