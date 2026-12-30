// Checks every href/src in dist/*.html.
// Internal links must resolve to a built file (and #fragments to an id).
// External links are fetched unless --offline is passed.
// Usage: node scripts/check-links.mjs [--offline] [--base https://mrkayhyun.github.io]
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const args = process.argv.slice(2);
const offline = args.includes('--offline');
const baseIdx = args.indexOf('--base');
const remoteBase = baseIdx >= 0 ? args[baseIdx + 1].replace(/\/$/, '') : null;
const DIST = new URL('../dist/', import.meta.url).pathname;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const exists = (p) => stat(p).then((s) => s, () => null);

async function resolveInternal(pathname) {
  const clean = decodeURIComponent(pathname);
  const p = join(DIST, clean);
  const s = await exists(p);
  if (s?.isFile()) return p;
  if (s?.isDirectory()) return (await exists(join(p, 'index.html'))) ? join(p, 'index.html') : null;
  return null;
}

const ids = new Map();
async function idsOf(file) {
  if (!ids.has(file)) {
    const html = await readFile(file, 'utf8');
    ids.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return ids.get(file);
}

const files = await walk(DIST);
const external = new Map();
const internal = new Set();
const errors = [];

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const page = '/' + relative(DIST, file).replace(/index\.html$/, '');
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) refs.push(...m[1].split(',').map((s) => s.trim().split(/\s+/)[0]));
  for (const m of html.matchAll(/<meta[^>]+content="(https?:\/\/[^"]+\.(?:png|jpg|webp))"/g)) refs.push(m[1]);
  for (const ref of refs) {
    if (ref.startsWith('mailto:') || ref.startsWith('data:')) continue;
    const url = new URL(ref, 'https://mrkayhyun.github.io' + page);
    if (url.origin === 'https://mrkayhyun.github.io') {
      const target = await resolveInternal(url.pathname);
      if (!target) { errors.push(`${page}: missing ${url.pathname}`); continue; }
      if (url.hash && target.endsWith('.html')) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (!(await idsOf(target)).has(id)) errors.push(`${page}: missing #${id} in ${url.pathname}`);
      }
      internal.add(url.pathname);
    } else {
      const key = url.href.replace(/#.*$/, '');
      if (!external.has(key)) external.set(key, page);
    }
  }
}

async function fetchOk(u) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(u, { method, redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 link-check' }, signal: AbortSignal.timeout(20000) });
      if (r.ok) return r.status;
      if (method === 'GET') return r.status;
    } catch (e) {
      if (method === 'GET') return String(e.cause?.code ?? e.message);
    }
  }
}

if (!offline) {
  for (const [u, page] of external) {
    const status = await fetchOk(u);
    // LinkedIn answers bots with 999; treat it as reachable.
    const ok = status === 200 || (u.includes('linkedin.com') && status === 999);
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${status} ${u}`);
    if (!ok) errors.push(`${page}: external ${u} -> ${status}`);
  }
}

if (remoteBase) {
  for (const p of internal) {
    const status = await fetchOk(remoteBase + p);
    if (status !== 200) errors.push(`remote ${remoteBase + p} -> ${status}`);
  }
  console.log(`checked ${internal.size} paths on ${remoteBase}`);
}

console.log(`${files.length} pages, ${internal.size} internal targets, ${external.size} external links`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('all links ok');
