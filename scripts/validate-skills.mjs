#!/usr/bin/env node
/**
 * Validate every skill folder under skills/.
 *
 * Checks:
 *   1. SKILL.md exists and has a valid YAML frontmatter block
 *   2. Required frontmatter keys (name, zh_name, en_name, emoji, description, category, scenario, tags) are present
 *   3. `name` frontmatter matches the folder name
 *   4. example.html exists
 *   5. For simulator-* skills: math.js, test.js, simulator-config.js all present
 *   6. For style-* skills: tokens.json present and parses as JSON
 *   7. simulator test.js exits 0 (math passes)
 *
 * Exit code: 0 if all skills pass, 1 if any fail.
 *
 * Run from repo root:  node scripts/validate-skills.mjs
 */

import { readdirSync, existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '..');
const SKILLS_DIR = resolve(REPO_ROOT, 'skills');

const REQUIRED_KEYS = ['name', 'zh_name', 'en_name', 'emoji', 'description', 'category', 'scenario', 'tags'];

// Tiny frontmatter parser — same shape as html-anything's loader.ts. Handles
// strings (with or without quotes), integers, and one-line array literals.
function parseFrontmatter(raw) {
  const m = /^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/m.exec(raw);
  if (!m) return null;
  const block = m[1];
  const fm = {};
  for (const line of block.split(/\r?\n/)) {
    const mm = /^([a-zA-Z_][a-zA-Z0-9_]*)\s*:\s*(.*)$/.exec(line);
    if (!mm) continue;
    let key = mm[1];
    let val = mm[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1).replace(/\\"/g, '"');
    }
    const asNum = Number(val);
    if (val === '' && key !== 'tags') continue;
    if (/^\[(.*)\]$/.test(val)) {
      const inner = /^\[(.*)\]$/.exec(val)[1];
      fm[key] = inner.split(',').map(s => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    } else if (Number.isFinite(asNum) && val !== '' && /^-?\d+(\.\d+)?$/.test(val)) {
      fm[key] = asNum;
    } else {
      fm[key] = val;
    }
  }
  return fm;
}

const results = [];

function ok(skill, msg)   { results.push({ skill, level: 'ok',   msg }); }
function warn(skill, msg) { results.push({ skill, level: 'warn', msg }); }
function fail(skill, msg) { results.push({ skill, level: 'fail', msg }); }

function validateOne(id) {
  const dir = join(SKILLS_DIR, id);
  if (!statSync(dir).isDirectory()) return;

  const skillPath = join(dir, 'SKILL.md');
  if (!existsSync(skillPath)) return fail(id, 'no SKILL.md');

  const raw = readFileSync(skillPath, 'utf8');
  const fm = parseFrontmatter(raw);
  if (!fm) return fail(id, 'SKILL.md has no valid frontmatter');

  for (const k of REQUIRED_KEYS) {
    if (fm[k] == null || (Array.isArray(fm[k]) && fm[k].length === 0) || fm[k] === '') {
      return fail(id, 'frontmatter missing/empty: ' + k);
    }
  }
  if (fm.name !== id) return fail(id, `name="${fm.name}" doesn't match folder="${id}"`);

  if (!existsSync(join(dir, 'example.html'))) return fail(id, 'no example.html');

  if (id.startsWith('simulator-')) {
    for (const f of ['math.js', 'test.js', 'simulator-config.js']) {
      if (!existsSync(join(dir, f))) return fail(id, 'no ' + f);
    }
    // Run the test
    const result = spawnSync('node', [join(dir, 'test.js')], { encoding: 'utf8' });
    if (result.status !== 0) {
      return fail(id, 'test.js failed (exit ' + result.status + ')\n' + (result.stdout + result.stderr).split('\n').slice(-6).join('\n   '));
    }
    ok(id, 'simulator · frontmatter ok · test.js green');
  } else if (id.startsWith('style-')) {
    const tokens = join(dir, 'tokens.json');
    if (!existsSync(tokens)) return fail(id, 'no tokens.json');
    try { JSON.parse(readFileSync(tokens, 'utf8')); }
    catch (e) { return fail(id, 'tokens.json not valid JSON: ' + e.message); }
    ok(id, 'style · frontmatter ok · tokens.json valid');
  } else {
    warn(id, 'unknown skill category (not simulator-* or style-*)');
  }
}

// Main
const dirs = readdirSync(SKILLS_DIR).filter(n => !n.startsWith('.'));
console.log('Validating ' + dirs.length + ' skill folders under skills/\n');
for (const d of dirs.sort()) validateOne(d);

const fails = results.filter(r => r.level === 'fail');
const warns = results.filter(r => r.level === 'warn');
const oks   = results.filter(r => r.level === 'ok');

for (const r of results) {
  const icon = r.level === 'ok' ? '✓' : (r.level === 'warn' ? '⚠️' : '✗');
  console.log(icon + ' ' + r.skill.padEnd(34) + ' ' + r.msg);
}

console.log('\nResult: ' + oks.length + ' ok · ' + warns.length + ' warn · ' + fails.length + ' fail');
process.exit(fails.length ? 1 : 0);
