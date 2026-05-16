#!/usr/bin/env node
/**
 * Scan skills/ and write a static index.html at repo root.
 *
 * The generated index.html bakes the skill manifest into a <script> block so
 * it works as a pure file:// page — no build tool, no server needed.
 * Double-click the file or push to GitHub Pages and you've got a picker.
 *
 * Re-run after adding/changing any skill folder:
 *   node scripts/build-index.mjs
 */

import { readdirSync, existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(__dirname, '..');
const SKILLS_DIR = resolve(REPO, 'skills');

function parseFrontmatter(raw) {
  const m = /^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/m.exec(raw);
  if (!m) return null;
  const block = m[1];
  const fm = {};
  for (const line of block.split(/\r?\n/)) {
    const mm = /^([a-zA-Z_][a-zA-Z0-9_]*)\s*:\s*(.*)$/.exec(line);
    if (!mm) continue;
    const key = mm[1];
    let val = mm[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1).replace(/\\"/g, '"');
    }
    if (/^\[(.*)\]$/.test(val)) {
      const inner = /^\[(.*)\]$/.exec(val)[1];
      fm[key] = inner.split(',').map(s => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    } else if (/^-?\d+(\.\d+)?$/.test(val)) {
      fm[key] = Number(val);
    } else {
      fm[key] = val;
    }
  }
  return fm;
}

const skills = [];
for (const id of readdirSync(SKILLS_DIR).sort()) {
  if (id.startsWith('.')) continue;
  const dir = join(SKILLS_DIR, id);
  if (!statSync(dir).isDirectory()) continue;
  const skillMd = join(dir, 'SKILL.md');
  if (!existsSync(skillMd)) continue;
  const fm = parseFrontmatter(readFileSync(skillMd, 'utf8'));
  if (!fm) continue;
  skills.push({
    id,
    name: fm.name || id,
    zh: fm.zh_name || id,
    en: fm.en_name || id,
    emoji: fm.emoji || '✨',
    description: fm.description || '',
    category: fm.category || 'other',
    scenario: fm.scenario || 'other',
    tier: fm.tier || null,
    recommended: typeof fm.recommended === 'number' ? fm.recommended : null,
    tags: Array.isArray(fm.tags) ? fm.tags : [],
    hasExample: existsSync(join(dir, 'example.html')),
    examplePath: `skills/${id}/example.html`,
    skillPath: `skills/${id}/SKILL.md`
  });
}

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Luffa SuperBox · Interactive Book Skills</title>
<style>
  :root {
    --bg: #0e1218; --panel: #161c25; --border: #2a323d;
    --text: #e6e8eb; --muted: #8a93a0;
    --accent: #f0b429; --green: #22c55e; --blue: #3b82f6; --pink: #ec4899;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--bg); color: var(--text);
    font: 14px/1.55 -apple-system, BlinkMacSystemFont, "Inter", "PingFang SC", sans-serif;
    height: 100vh; overflow: hidden;
    display: grid; grid-template-columns: 360px 1fr;
  }
  /* ── Left sidebar ─────────────────────────────────────────── */
  aside {
    background: var(--panel);
    border-right: 1px solid var(--border);
    overflow-y: auto;
    display: flex; flex-direction: column;
  }
  .topbar {
    padding: 20px 18px 14px;
    border-bottom: 1px solid var(--border);
    background: var(--panel);
    position: sticky; top: 0;
  }
  .topbar h1 { font-size: 16px; margin: 0; font-weight: 600; }
  .topbar p { font-size: 11px; color: var(--muted); margin: 4px 0 0; }
  .filter {
    display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 18px;
    border-bottom: 1px solid var(--border);
  }
  .filter button {
    background: transparent; border: 1px solid var(--border);
    color: var(--muted); padding: 4px 10px; font-size: 11px;
    border-radius: 100px; cursor: pointer; font-family: inherit;
  }
  .filter button.active { background: var(--accent); color: #0e1218; border-color: var(--accent); }
  .skill-list { padding: 8px 0; flex: 1; }
  .skill {
    display: grid; grid-template-columns: 32px 1fr;
    gap: 10px; padding: 12px 18px;
    cursor: pointer; border-left: 3px solid transparent;
  }
  .skill:hover  { background: rgba(255,255,255,0.03); }
  .skill.sel    { background: rgba(240,180,41,0.08); border-left-color: var(--accent); }
  .skill-emoji  { font-size: 22px; line-height: 1.2; }
  .skill-row1   { display: flex; align-items: baseline; gap: 6px; }
  .skill-name   { font-size: 14px; font-weight: 500; }
  .skill-id     { font-size: 10px; color: var(--muted); font-family: ui-monospace, monospace; }
  .skill-desc   { font-size: 12px; color: var(--muted); margin-top: 2px; line-height: 1.45; }
  .skill-tags   { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
  .tag {
    font-size: 9px; background: rgba(255,255,255,0.05);
    color: var(--muted); padding: 1px 6px; border-radius: 8px;
  }
  .badge-cat-simulator { color: var(--blue); }
  .badge-cat-style     { color: var(--pink); }
  .badge-rec {
    background: var(--accent); color: #0e1218; padding: 0 5px;
    border-radius: 3px; font-size: 9px; margin-left: auto;
    font-weight: 600;
  }
  /* ── Right preview pane ────────────────────────────────────── */
  main { display: flex; flex-direction: column; overflow: hidden; }
  .preview-head {
    padding: 18px 24px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 12px;
  }
  .preview-head .h-emoji { font-size: 28px; }
  .preview-head .h-title { font-size: 18px; font-weight: 600; }
  .preview-head .h-meta  { font-size: 11px; color: var(--muted); margin-top: 2px; font-family: ui-monospace, monospace; }
  .preview-head .h-tags  { margin-left: auto; display: flex; gap: 6px; }
  .preview-head .h-tags .tag { font-size: 10px; padding: 2px 8px; }
  .preview-frame {
    flex: 1; background: #f4f5f7;
    border: none; width: 100%;
  }
  .empty {
    flex: 1; display: flex; align-items: center; justify-content: center;
    color: var(--muted); font-size: 13px;
  }
  /* ── Counts ────────────────────────────────────────────────── */
  .footer {
    padding: 8px 18px; border-top: 1px solid var(--border);
    font-size: 10px; color: var(--muted);
    display: flex; justify-content: space-between;
  }
  .footer a { color: var(--muted); text-decoration: none; }
  .footer a:hover { color: var(--accent); }
</style>
</head>
<body>

<aside>
  <div class="topbar">
    <h1>📖 Luffa Book Skills</h1>
    <p>${skills.length} skills · click any card to preview</p>
  </div>

  <div class="filter" id="filter"></div>

  <div class="skill-list" id="skillList"></div>

  <div class="footer">
    <a href="README.md">README</a>
    <a href="CONTRIBUTING.md">Add a skill</a>
    <a href="https://github.com/nexu-io/html-anything">pattern: html-anything</a>
  </div>
</aside>

<main>
  <div class="preview-head" id="previewHead">
    <span class="h-emoji">👈</span>
    <div>
      <div class="h-title">选一个 skill 看预览</div>
      <div class="h-meta">从左侧列表点击 — example.html 会在下方加载</div>
    </div>
  </div>
  <div class="empty" id="emptyState">
    Pick a skill from the left.
  </div>
  <iframe id="previewFrame" class="preview-frame" style="display:none;" sandbox="allow-same-origin"></iframe>
</main>

<script>
const SKILLS = ${JSON.stringify(skills, null, 2)};

const filters = [
  { id: 'all',       label: 'All',        test: () => true },
  { id: 'simulator', label: 'Simulator',  test: s => s.category === 'simulator' },
  { id: 'style',     label: 'Style',      test: s => s.category === 'style' },
  { id: 'starter',   label: 'Starter Kit', test: s => s.tier === 'starter-kit' },
  { id: 'finance',   label: 'Finance',    test: s => s.scenario === 'finance' },
  { id: 'business',  label: 'Business',   test: s => s.scenario === 'business' },
  { id: 'research',  label: 'Research',   test: s => s.scenario === 'research' },
  { id: 'macro',     label: 'Macro',      test: s => s.scenario === 'macro' }
];

let activeFilter = 'all';
let activeSkill = null;

function render() {
  // Filter buttons
  const fEl = document.getElementById('filter');
  fEl.innerHTML = filters.map(f => {
    const n = SKILLS.filter(f.test).length;
    return '<button data-id="' + f.id + '" class="' + (activeFilter === f.id ? 'active' : '') + '">' +
           f.label + ' · ' + n + '</button>';
  }).join('');
  fEl.querySelectorAll('button').forEach(b => {
    b.onclick = () => { activeFilter = b.dataset.id; render(); };
  });

  // Skill list
  const f = filters.find(x => x.id === activeFilter);
  const list = SKILLS.filter(f.test).sort((a, b) => {
    // Recommended first, then by name
    if (a.recommended != null && b.recommended == null) return -1;
    if (a.recommended == null && b.recommended != null) return 1;
    if (a.recommended != null && b.recommended != null) return a.recommended - b.recommended;
    return a.id.localeCompare(b.id);
  });
  const listEl = document.getElementById('skillList');
  listEl.innerHTML = list.map(s => {
    const tags = s.tags.slice(0, 3).map(t => '<span class="tag">' + t + '</span>').join('');
    const catBadge = '<span class="tag badge-cat-' + s.category + '">' + s.category + '</span>';
    const recBadge = s.recommended != null ? '<span class="badge-rec">#' + s.recommended + '</span>' : '';
    return '<div class="skill ' + (activeSkill === s.id ? 'sel' : '') + '" data-id="' + s.id + '">' +
      '<div class="skill-emoji">' + s.emoji + '</div>' +
      '<div>' +
        '<div class="skill-row1">' +
          '<span class="skill-name">' + s.zh + '</span>' +
          '<span class="skill-id">· ' + s.id + '</span>' +
          recBadge +
        '</div>' +
        '<div class="skill-desc">' + s.description + '</div>' +
        '<div class="skill-tags">' + catBadge + tags + '</div>' +
      '</div>' +
    '</div>';
  }).join('');
  listEl.querySelectorAll('.skill').forEach(el => {
    el.onclick = () => { activeSkill = el.dataset.id; render(); openPreview(activeSkill); };
  });
}

function openPreview(id) {
  const s = SKILLS.find(x => x.id === id);
  if (!s) return;
  const head = document.getElementById('previewHead');
  head.innerHTML =
    '<span class="h-emoji">' + s.emoji + '</span>' +
    '<div>' +
      '<div class="h-title">' + s.zh + ' <span style="font-size:13px;color:var(--muted);font-weight:400;">— ' + s.en + '</span></div>' +
      '<div class="h-meta">' + s.id + ' · ' + s.category + ' / ' + s.scenario + '</div>' +
    '</div>' +
    '<div class="h-tags">' + s.tags.map(t => '<span class="tag">' + t + '</span>').join('') + '</div>';

  const frame = document.getElementById('previewFrame');
  const empty = document.getElementById('emptyState');
  if (s.hasExample) {
    frame.src = s.examplePath;
    frame.style.display = 'block';
    empty.style.display = 'none';
  } else {
    frame.style.display = 'none';
    empty.style.display = 'flex';
    empty.textContent = 'No example.html for this skill.';
  }
}

render();
// Auto-select the first recommended skill on load
const first = SKILLS.filter(s => s.recommended != null).sort((a, b) => a.recommended - b.recommended)[0] || SKILLS[0];
if (first) { activeSkill = first.id; render(); openPreview(first.id); }
</script>
</body>
</html>
`;

const outPath = resolve(REPO, 'index.html');
writeFileSync(outPath, html);
console.log('✓ Wrote ' + outPath);
console.log('  ' + skills.length + ' skills indexed');
console.log('  Open with: open ' + outPath);
