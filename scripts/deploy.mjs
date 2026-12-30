#!/usr/bin/env node
// Publishes the portfolio catalogue to GitHub Pages.
//
//   node scripts/deploy.mjs [--skip-build] [--skip-verify] [--skip-push] [--shots]
//
// What it does:
//   1. Builds the hub (npm run build) and all ten sibling project sites.
//   2. Assembles .deploy/site: hub at the root, each project under /<slug>/,
//      drops source maps, writes .nojekyll and enforces GitHub file limits.
//   3. Verifies the assembled site locally with hardware Edge (verify-site.mjs):
//      every page boots, every request stays inside its subpath, no errors.
//   4. Publishes the assembled folder as a single orphan commit on the
//      gh-pages branch of komtufity/komtufity.github.io (force-pushed), creating
//      the repository if needed and enabling GitHub Pages for that branch.
//
// Options: --skip-build reuse existing dist/ folders; --skip-verify skip the
// local browser pass; --skip-push assemble + verify only; --shots keep captures.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const hubDir = path.resolve(here, '..');
const workspaceDir = path.dirname(hubDir);
const stageDir = path.join(hubDir, '.deploy', 'site');
const args = new Set(process.argv.slice(2));
const skipBuild = args.has('--skip-build');
const skipVerify = args.has('--skip-verify');
const skipPush = args.has('--skip-push');
const withShots = args.has('--shots');

const OWNER = 'komtufity';
const REPO = 'komtufity.github.io';
const REMOTE = `https://github.com/${OWNER}/${REPO}.git`;
const SITE_URL = `https://${OWNER}.github.io/`;
const LIMIT_FILE = 100 * 1024 * 1024;
const LIMIT_SITE = 1024 * 1024 * 1024;

const PROJECTS = [
  { dir: 'Astrarium', slug: 'astrarium' },
  { dir: 'Vesper', slug: 'vesper' },
  { dir: 'Website1', slug: 'atelier-lune' },
  { dir: 'Meridian', slug: 'meridian' },
  { dir: 'LanternQuarter', slug: 'lantern-quarter' },
  { dir: 'VelaHouse', slug: 'vela-house' },
  { dir: 'Tidefall', slug: 'tidefall' },
  { dir: 'Solara', slug: 'solara' },
  { dir: 'GlyphRoom', slug: 'glyph-room' },
  { dir: 'TreeSimulation', slug: 'rain-tree-meadow' },
];

function log(msg = '') {
  console.log(`[deploy] ${msg}`);
}
function run(command, commandArgs, options = {}) {
  const { cwd = hubDir, capture = false, timeout = 0, shell = false } = options;
  const res = spawnSync(command, commandArgs, {
    cwd,
    stdio: capture ? ['ignore', 'pipe', 'pipe'] : 'inherit',
    encoding: 'utf8',
    timeout,
    shell,
    windowsHide: true,
  });
  if (res.error) throw res.error;
  return res;
}
function npmRun(cwd) {
  // npm is a .cmd shim on Windows, so it needs the shell; everything else runs directly.
  return runOrThrow('npm', ['run', 'build'], { cwd, shell: true });
}
function runOrThrow(command, commandArgs, options = {}) {
  const res = run(command, commandArgs, options);
  if (res.status !== 0) {
    const tail = options.capture ? `\n${(res.stderr || '').trim().slice(-900)}\n${(res.stdout || '').trim().slice(-600)}` : '';
    throw new Error(`${command} ${commandArgs.join(' ')} exited with ${res.status}${tail}`);
  }
  return res;
}
function dirSize(dir) {
  let bytes = 0;
  let files = 0;
  let largest = { bytes: 0, file: '' };
  const walk = (d) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, entry.name);
      if (entry.isDirectory()) walk(p);
      else if (entry.isFile()) {
        const size = fs.statSync(p).size;
        bytes += size;
        files += 1;
        if (size > largest.bytes) largest = { bytes: size, file: p };
      }
    }
  };
  walk(dir);
  return { bytes, files, largest };
}
const mb = (bytes) => `${(bytes / 1048576).toFixed(1)} MB`;

// ---------------------------------------------------------------- 1. Build
if (skipBuild) {
  log('Skipping builds (--skip-build); reusing existing dist/ folders.');
  if (!fs.existsSync(path.join(hubDir, 'dist', 'index.html'))) {
    throw new Error('Hub dist/ is missing. Run without --skip-build.');
  }
} else {
  log('Building the hub…');
  npmRun(hubDir);
  for (const { dir, slug } of PROJECTS) {
    const cwd = path.join(workspaceDir, dir);
    if (!fs.existsSync(path.join(cwd, 'package.json'))) throw new Error(`Missing project ${dir} at ${cwd}`);
    log(`Building ${dir} -> /${slug}/ …`);
    npmRun(cwd);
  }
}

// -------------------------------------------------------------- 2. Assemble
log('Assembling .deploy/site …');
fs.rmSync(stageDir, { recursive: true, force: true });
fs.mkdirSync(stageDir, { recursive: true });
fs.cpSync(path.join(hubDir, 'dist'), stageDir, { recursive: true });
fs.rmSync(path.join(stageDir, '.git'), { recursive: true, force: true });
fs.writeFileSync(path.join(stageDir, '.nojekyll'), '');

const summary = [];
const hubStats = dirSize(stageDir);
summary.push({ slug: '(hub)', files: hubStats.files, bytes: hubStats.bytes });
for (const { dir, slug } of PROJECTS) {
  const dist = path.join(workspaceDir, dir, 'dist');
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    throw new Error(`Project ${dir} has no built dist/index.html. Build it first.`);
  }
  const target = path.join(stageDir, slug);
  fs.cpSync(dist, target, { recursive: true });
  const stats = dirSize(target);
  summary.push({ slug, files: stats.files, bytes: stats.bytes });
}

// Drop source maps and any stray .git folders; enforce GitHub limits.
let mapsRemoved = 0;
let totalBytes = 0;
let totalFiles = 0;
let largest = { bytes: 0, file: '' };
const walk = (d) => {
  for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '.git') fs.rmSync(p, { recursive: true, force: true });
      else walk(p);
    } else if (entry.isFile()) {
      if (p.endsWith('.map')) {
        fs.rmSync(p);
        mapsRemoved += 1;
        continue;
      }
      const size = fs.statSync(p).size;
      totalBytes += size;
      totalFiles += 1;
      if (size > largest.bytes) largest = { bytes: size, file: p };
      if (size >= LIMIT_FILE) {
        throw new Error(`File exceeds GitHub's 100 MB limit: ${path.relative(stageDir, p)} (${mb(size)})`);
      }
    }
  }
};
walk(stageDir);
if (totalBytes > LIMIT_SITE) throw new Error(`Site exceeds the 1 GB GitHub Pages limit (${mb(totalBytes)}).`);

for (const row of summary) {
  log(`  ${row.slug.padEnd(18)} ${String(row.files).padStart(4)} files  ${mb(row.bytes).padStart(9)}`);
}
log(`Assembled ${totalFiles} files, ${mb(totalBytes)}; removed ${mapsRemoved} source maps; largest file ${mb(largest.bytes)} (${path.relative(stageDir, largest.file)}).`);

// ---------------------------------------------------------------- 3. Verify
if (skipVerify) {
  log('Skipping local assembled-site verification (--skip-verify).');
} else {
  log('Verifying the assembled site locally with hardware Edge …');
  const verifyArgs = [path.join(here, 'verify-site.mjs'), '--root', stageDir];
  if (withShots) verifyArgs.push('--shots');
  const res = run(process.execPath, verifyArgs, { cwd: hubDir });
  if (res.status !== 0) throw new Error('Assembled-site verification failed; nothing was published.');
}

if (skipPush) {
  log('Skipping publish (--skip-push). The assembled site is in .deploy/site.');
  process.exit(0);
}

// --------------------------------------------------------------- 4. Publish
function gh(ghArgs, options = {}) {
  return runOrThrow('gh', ghArgs, { cwd: hubDir, capture: true, timeout: 120000, ...options });
}
function repoExists() {
  const res = run('gh', ['repo', 'view', `${OWNER}/${REPO}`, '--json', 'name'], { cwd: hubDir, capture: true, timeout: 60000 });
  return res.status === 0;
}

if (!repoExists()) {
  log(`Creating public repository ${OWNER}/${REPO} …`);
  gh(['repo', 'create', `${OWNER}/${REPO}`, '--public', '--description', 'Portfolio catalogue of Sri Kusumo Fathoni Rais: ten interactive websites filed in a painted cabinet.']);
} else {
  log(`Repository ${OWNER}/${REPO} already exists.`);
}

// Single orphan commit on gh-pages, force-pushed.
const stamp = new Date().toISOString();
const commitMsg = `Deploy portfolio catalogue ${stamp}`;
const git = (gitArgs, options = {}) => runOrThrow('git', ['-c', 'user.name=Komtufity', '-c', 'user.email=megachingun@gmail.com', ...gitArgs], { cwd: stageDir, capture: true, timeout: 30 * 60000, ...options });
log('Committing the assembled site as an orphan gh-pages commit …');
git(['init', '-b', 'gh-pages']);
git(['config', 'core.autocrlf', 'false']);
git(['config', 'core.quotepath', 'false']);
fs.writeFileSync(path.join(stageDir, '.gitattributes'), '* -text\n');
git(['add', '-A', '-f']);
git(['commit', '-q', '-m', commitMsg, '--no-verify']);
log('Pushing gh-pages (force) — this uploads ~' + Math.round(totalBytes / 1048576) + ' MB …');
try {
  git(['push', '--force', REMOTE, 'gh-pages:gh-pages']);
} catch (err) {
  log('First push failed; configuring gh as git credential helper and retrying once …');
  run('gh', ['auth', 'setup-git'], { cwd: hubDir, capture: true });
  git(['push', '--force', REMOTE, 'gh-pages:gh-pages']);
}
log('Pushed.');

// Enable / confirm GitHub Pages on gh-pages. The request bodies are sent as
// JSON files so bracket-style nested fields never depend on shell quoting.
const pagesBodyFile = path.join(hubDir, '.deploy', 'pages.json');
fs.mkdirSync(path.dirname(pagesBodyFile), { recursive: true });
fs.writeFileSync(pagesBodyFile, JSON.stringify({ source: { branch: 'gh-pages', path: '/' } }));
const pagesInfo = run('gh', ['api', `repos/${OWNER}/${REPO}/pages`], { cwd: hubDir, capture: true });
if (pagesInfo.status !== 0) {
  log('Enabling GitHub Pages on gh-pages …');
  gh(['api', '--method', 'POST', `repos/${OWNER}/${REPO}/pages`, '--input', pagesBodyFile]);
} else {
  let source = null;
  try {
    source = JSON.parse(pagesInfo.stdout).source;
  } catch {
    source = null;
  }
  if (!source || source.branch !== 'gh-pages' || source.path !== '/') {
    log('Updating GitHub Pages source to gh-pages …');
    gh(['api', '--method', 'PUT', `repos/${OWNER}/${REPO}/pages`, '--input', pagesBodyFile]);
  } else {
    log('GitHub Pages already points at gh-pages.');
  }
}

// Wait for the Pages build and a live response.
log(`Waiting for GitHub Pages to build (${SITE_URL}) …`);
const started = Date.now();
let live = false;
while (Date.now() - started < 9 * 60 * 1000) {
  await new Promise((r) => setTimeout(r, 8000));
  const build = run('gh', ['api', `repos/${OWNER}/${REPO}/pages/builds/latest`], { cwd: hubDir, capture: true });
  let status = 'unknown';
  let error = '';
  if (build.status === 0) {
    try {
      const b = JSON.parse(build.stdout);
      status = b.status || 'unknown';
      error = b.error?.message || '';
    } catch {
      // ignore
    }
  }
  let httpStatus = 0;
  try {
    const res = await fetch(SITE_URL, { redirect: 'manual', headers: { 'cache-control': 'no-cache' } });
    httpStatus = res.status;
  } catch {
    // not resolvable yet
  }
  log(`  pages build: ${status}${error ? ` (${error})` : ''}; ${SITE_URL} -> ${httpStatus || 'no response'}`);
  if (httpStatus === 200 && status !== 'building' && status !== 'queued') {
    live = true;
    break;
  }
  if (status === 'errored') throw new Error(`GitHub Pages build failed: ${error || 'unknown error'}`);
}
if (!live) throw new Error('Timed out waiting for GitHub Pages to publish.');
log(`Published: ${SITE_URL}`);
log('Next: verify live with  HUB_URL=' + SITE_URL + ' npm run verify  and  node scripts/verify-site.mjs --url ' + SITE_URL);
