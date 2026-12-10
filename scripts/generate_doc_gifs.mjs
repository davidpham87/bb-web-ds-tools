#!/usr/bin/env node
/**
 * Generate and update high-quality animated documentation GIFs in docs/assets/gifs/.
 *
 * Usage:
 *   node scripts/generate_doc_gifs.mjs [options]
 *
 * Options:
 *   --only <a,b,c>          Only regenerate specific GIFs (comma-separated)
 *   --build                 Run production build (shadow-cljs + webpack) before capturing
 *   --url <url>             Use an existing dev server URL instead of starting a static server
 *   --port <port>           Port for built-in static server (default: 8088)
 *   --out-dir <dir>         Output directory (default: docs/assets/gifs)
 *   --contact-sheets <dir>  Also save 6-tile PNG contact sheets for visual QA review
 *   --list                  List available GIF targets and exit
 */

import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(REPO_ROOT, 'docs');
const ASSEMBLE_SCRIPT = path.join(REPO_ROOT, 'scripts', 'assemble_gif.py');

const VIEWPORT = { width: 1280, height: 720 };

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.wasm': 'application/wasm',
  '.edn': 'text/plain; charset=utf-8',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.zip': 'application/zip',
};

function parseArgs(argv) {
  const opts = {
    only: null,
    build: false,
    url: null,
    port: 8088,
    outDir: path.join(DOCS_DIR, 'assets', 'gifs'),
    contactSheets: null,
    list: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--build') opts.build = true;
    else if (arg === '--list') opts.list = true;
    else if (arg === '--only' && argv[i + 1]) {
      opts.only = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    } else if (arg === '--url' && argv[i + 1]) {
      opts.url = argv[++i];
    } else if (arg === '--port' && argv[i + 1]) {
      opts.port = Number(argv[++i]);
    } else if (arg === '--out-dir' && argv[i + 1]) {
      opts.outDir = path.resolve(argv[++i]);
    } else if (arg === '--contact-sheets' && argv[i + 1]) {
      opts.contactSheets = path.resolve(argv[++i]);
    }
  }
  return opts;
}

function startStaticServer(rootDir, port) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(rootDir, urlPath === '/' ? 'index.html' : urlPath);
      if (!filePath.startsWith(rootDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      // IMPORTANT: Use COEP "credentialless" (not "require-corp") so SharedArrayBuffer
      // works for SQLite/WebR/Pyodide while allowing Tailwind CDN, Google Fonts, and WebR.
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'credentialless',
      });
      fs.createReadStream(filePath).pipe(res);
    });
    server.on('error', reject);
    server.listen(port, '127.0.0.1', () => {
      resolve({ server, url: `http://127.0.0.1:${port}` });
    });
  });
}

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

function ensureBuilt(forceBuild) {
  const mainJs = path.join(DOCS_DIR, 'js', 'compiled', 'main.js');
  if (!forceBuild && fs.existsSync(mainJs)) {
    return;
  }
  console.log('Building production bundle (shadow-cljs release app && webpack)...');
  const r1 = spawnSync('npx', ['shadow-cljs', 'release', 'app'], {
    cwd: REPO_ROOT,
    stdio: 'inherit',
  });
  if (r1.status !== 0) throw new Error('shadow-cljs release app failed');
  const r2 = spawnSync('npx', ['webpack', '--config-name', 'app'], {
    cwd: REPO_ROOT,
    stdio: 'inherit',
  });
  if (r2.status !== 0) throw new Error('webpack build failed');
}

// ---------------------------------------------------------------------------
// Virtual Animated Cursor & UI Helpers
// ---------------------------------------------------------------------------

async function installCursor(page) {
  await page.evaluate(() => {
    if (document.getElementById('__demo_cursor__')) return;
    const dot = document.createElement('div');
    dot.id = '__demo_cursor__';
    Object.assign(dot.style, {
      position: 'fixed',
      left: '640px',
      top: '360px',
      width: '14px',
      height: '14px',
      marginLeft: '-7px',
      marginTop: '-7px',
      borderRadius: '50%',
      background: '#f0dfaf',
      border: '2px solid #1e1e1e',
      boxShadow: '0 0 0 2px rgba(240,223,175,0.35), 0 2px 6px rgba(0,0,0,0.6)',
      pointerEvents: 'none',
      zIndex: '2147483647',
      opacity: '0',
      transition: 'transform 120ms ease-out',
    });
    document.body.appendChild(dot);
    window.__demoCursorPos = { x: 640, y: 360 };
  });
}

async function setCursor(page, x, y, { visible = true, pressed = false } = {}) {
  await installCursor(page);
  await page.evaluate(
    ({ x, y, visible, pressed }) => {
      const dot = document.getElementById('__demo_cursor__');
      if (!dot) return;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.opacity = visible ? '1' : '0';
      dot.style.transform = pressed ? 'scale(1.45)' : 'scale(1)';
      dot.style.boxShadow = pressed
        ? '0 0 0 7px rgba(240,223,175,0.45), 0 2px 8px rgba(0,0,0,0.7)'
        : '0 0 0 2px rgba(240,223,175,0.35), 0 2px 6px rgba(0,0,0,0.6)';
      window.__demoCursorPos = { x, y };
    },
    { x, y, visible, pressed }
  );
}

async function hideCursor(page) {
  await page.evaluate(() => {
    const dot = document.getElementById('__demo_cursor__');
    if (dot) dot.style.opacity = '0';
  });
}

async function moveCursorSmooth(page, rec, targetX, targetY, { steps = 3, stepDur = 110 } = {}) {
  await installCursor(page);
  const start = await page.evaluate(() => window.__demoCursorPos || { x: 640, y: 360 });
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const cx = Math.round(start.x + (targetX - start.x) * ease);
    const cy = Math.round(start.y + (targetY - start.y) * ease);
    await setCursor(page, cx, cy, { visible: true, pressed: false });
    await page.mouse.move(cx, cy);
    if (rec) await rec.snap(page, stepDur);
  }
}

async function moveAndClick(page, rec, locator, opts = {}) {
  const {
    steps = 3,
    stepDur = 110,
    clickDur = 220,
    waitAfter = 450,
    holdAfter = 700,
    snapAfter = true,
  } = opts;
  await locator.waitFor({ state: 'visible', timeout: 15000 });
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  if (!box) throw new Error('Element has no bounding box');
  const cx = Math.round(box.x + box.width / 2);
  const cy = Math.round(box.y + box.height / 2);

  await moveCursorSmooth(page, rec, cx, cy, { steps, stepDur });
  await setCursor(page, cx, cy, { visible: true, pressed: true });
  await locator.click();
  if (rec) await rec.snap(page, clickDur);
  await setCursor(page, cx, cy, { visible: true, pressed: false });
  if (waitAfter > 0) await page.waitForTimeout(waitAfter);
  if (rec && snapAfter) await rec.snap(page, holdAfter);
}

async function pasteIntoFocusedMonaco(page, editorLocator, text) {
  const linesArea = editorLocator.locator('.view-lines').first();
  await linesArea.click({ position: { x: 20, y: 20 } });
  await page.evaluate((value) => navigator.clipboard.writeText(value), text);
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Control+v');
}

async function setMonacoTextAnimated(page, rec, editorLocator, text, { linesPerStep = 2, stepDur = 180 } = {}) {
  const linesArea = editorLocator.locator('.view-lines').first();
  await linesArea.waitFor({ state: 'visible', timeout: 15000 });
  const box = await linesArea.boundingBox();
  if (box) {
    const cx = Math.round(box.x + Math.min(180, box.width / 3));
    const cy = Math.round(box.y + Math.min(60, box.height / 3));
    await moveCursorSmooth(page, rec, cx, cy, { steps: 2, stepDur: 110 });
  }
  await linesArea.click({ position: { x: 20, y: 20 } });
  await page.waitForTimeout(100);
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Backspace');
  await page.waitForTimeout(100);
  if (rec) await rec.snap(page, 200);

  // Paste progressive line prefixes via clipboard (Control+V) so Monaco 0.58 EditContext
  // inserts exact syntax with zero auto-closing bracket or auto-indent corruption.
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i += linesPerStep) {
    const end = Math.min(lines.length, i + linesPerStep);
    const prefix = lines.slice(0, end).join('\n');
    await pasteIntoFocusedMonaco(page, editorLocator, prefix);
    await page.waitForTimeout(90);
    if (rec) await rec.snap(page, stepDur);
  }
}

async function waitForAppReady(page) {
  await page.waitForSelector('#app', { timeout: 30000 });
  await page.waitForFunction(
    () => {
      const el = document.getElementById('app');
      return el && el.innerText.trim().length > 10 && Boolean(window.tailwind);
    },
    { timeout: 30000 }
  );
  await page.waitForTimeout(700);
}

async function verifyPageHealth(page, failedRequests) {
  const health = await page.evaluate(() => {
    const svgs = Array.from(document.querySelectorAll('svg'));
    const maxSvgW = svgs.reduce((m, s) => Math.max(m, s.getBoundingClientRect().width), 0);
    return {
      hasTailwind: Boolean(window.tailwind),
      hasVegaEmbed: typeof window.vegaEmbed === 'function',
      crossOriginIsolated: Boolean(self.crossOriginIsolated),
      bodyBg: getComputedStyle(document.body).backgroundColor,
      maxSvgW,
    };
  });
  if (!health.hasTailwind) {
    throw new Error(`Tailwind CSS did not load! Health: ${JSON.stringify(health)} Failed: ${JSON.stringify(failedRequests)}`);
  }
  if (!health.hasVegaEmbed) {
    throw new Error(`vegaEmbed did not load! Health: ${JSON.stringify(health)}`);
  }
  if (health.maxSvgW > 500) {
    throw new Error(`Detected oversized unstyled SVG (${health.maxSvgW}px) — CSS likely broken!`);
  }
  return health;
}

async function gotoRoute(page, baseUrl, hashRoute) {
  await page.goto(`${baseUrl}/${hashRoute}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await waitForAppReady(page);
}

class FrameRecorder {
  constructor(name, tmpRoot, minFrames = 6) {
    this.name = name;
    this.dir = path.join(tmpRoot, name);
    this.minFrames = minFrames;
    fs.mkdirSync(this.dir, { recursive: true });
    this.entries = [];
  }

  async snap(page, duration = 600) {
    const idx = String(this.entries.length + 1).padStart(3, '0');
    const framePath = path.join(this.dir, `frame_${idx}.png`);
    await page.screenshot({ path: framePath });
    this.entries.push({ path: framePath, duration });
  }

  assemble(outDir, contactSheetsDir) {
    const manifestPath = path.join(this.dir, 'manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(this.entries, null, 2));
    const outputGif = path.join(outDir, `${this.name}.gif`);
    const args = [
      ASSEMBLE_SCRIPT,
      manifestPath,
      outputGif,
      '--min-frames',
      String(this.minFrames),
    ];
    if (contactSheetsDir) {
      args.push('--contact-sheet', path.join(contactSheetsDir, `${this.name}_sheet.png`));
    }
    execFileSync('python3', args, {
      cwd: REPO_ROOT,
      stdio: 'inherit',
    });
  }
}

// Helper to check Portal iframe text content
async function waitForPortalText(page, regex, timeout = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    for (const frame of page.frames()) {
      if (frame === page.mainFrame()) continue;
      try {
        const text = await frame.evaluate(() => document.body?.innerText || '');
        if (regex.test(text)) return true;
      } catch {
        // Cross-origin or reloading frame
      }
    }
    await page.waitForTimeout(300);
  }
  return false;
}

async function waitForPortalImage(page, timeout = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    for (const frame of page.frames()) {
      if (frame === page.mainFrame()) continue;
      try {
        const hasImg = await frame.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll('img'));
          return imgs.some((img) => img.complete && img.naturalWidth > 50);
        });
        if (hasImg) return true;
      } catch {
        // ignore
      }
    }
    await page.waitForTimeout(400);
  }
  return false;
}

// ---------------------------------------------------------------------------
// High-Quality Feature Showcase Scenarios
// ---------------------------------------------------------------------------

const SCENARIOS = {
  async overview(page, baseUrl, rec) {
    await gotoRoute(page, baseUrl, '#/');
    await page.waitForTimeout(800);
    await rec.snap(page, 1400);

    // Smooth scroll down through landing sections
    const scrollContainer = page.locator('#app div.overflow-y-scroll').first();
    const scrollHeight = await scrollContainer.evaluate((el) => el.scrollHeight);
    const clientHeight = await scrollContainer.evaluate((el) => el.clientHeight);
    const maxScroll = Math.max(0, scrollHeight - clientHeight);

    // Scroll to Zero I/O Friction feature section
    for (const frac of [0.16, 0.30, 0.34]) {
      await scrollContainer.evaluate((el, y) => { el.style.scrollBehavior = 'auto'; el.scrollTop = y; }, Math.round(maxScroll * frac));
      await page.waitForTimeout(220);
      await rec.snap(page, frac === 0.34 ? 1100 : 180);
    }

    // Scroll to "Explore the Views" product tour section
    const tourHeading = page.getByText('Explore the Views').first();
    if (await tourHeading.isVisible().catch(() => false)) {
      await tourHeading.scrollIntoViewIfNeeded();
    } else {
      await scrollContainer.evaluate((el, y) => { el.scrollTop = y; }, Math.round(maxScroll * 0.82));
    }
    await page.waitForTimeout(500);
    await rec.snap(page, 900);

    // Click through product tour cards
    for (const cardLabel of ['Vega Lite Visualization', 'HoneySQL Editor', 'Malli Schema']) {
      const card = page.getByText(cardLabel, { exact: false }).first();
      if (await card.isVisible().catch(() => false)) {
        await moveAndClick(page, rec, card, { steps: 3, stepDur: 100, waitAfter: 450, holdAfter: 850 });
      }
    }

    // Open top-left navigation menu to show all tools
    const menuBtn = page.locator('button[title="Menu"]').first();
    if (await menuBtn.isVisible().catch(() => false)) {
      await moveAndClick(page, rec, menuBtn, { steps: 3, stepDur: 100, waitAfter: 400, holdAfter: 1800 });
    }
  },

  async malli(page, baseUrl, rec) {
    await gotoRoute(page, baseUrl, '#/malli/inference');
    await page.waitForTimeout(800);
    await rec.snap(page, 900);

    // Show the unified VFS File Explorer briefly, then collapse it so Portal has spacious width
    const toggleBtn = page.locator('button[title*="Toggle File Explorer"]').first();
    if (await toggleBtn.isVisible().catch(() => false)) {
      const expanded = await toggleBtn.getAttribute('aria-expanded');
      if (expanded === 'true') {
        await moveAndClick(page, rec, toggleBtn, { waitAfter: 350, holdAfter: 500 });
      }
    }

    // Type rich EDN sample data in Inference editor
    const sampleEdn = [
      '[{:user/id 1 :user/name "Alice" :user/role :admin :user/active? true}',
      ' {:user/id 2 :user/name "Bob" :user/role :editor :user/active? true}',
      ' {:user/id 3 :user/name "Carol" :user/role :viewer :user/active? false}]',
    ].join('\n');
    const firstEditor = page.locator('.monaco-editor').first();
    await setMonacoTextAnimated(page, rec, firstEditor, sampleEdn, { linesPerStep: 1, stepDur: 220 });

    // Click Infer Schema
    const inferBtn = page.getByRole('button', { name: 'Infer Schema' }).first();
    await moveAndClick(page, rec, inferBtn, { waitAfter: 500, snapAfter: false });
    await waitForPortalText(page, /:user\/id|:map/, 8000);
    await page.waitForTimeout(300);
    await rec.snap(page, 1300);

    // Switch to Generation tab and Generate
    const genTab = page.getByRole('button', { name: 'Generation' }).first();
    await moveAndClick(page, rec, genTab, { waitAfter: 600, holdAfter: 600 });
    const genBtn = page.getByRole('button', { name: 'Generate', exact: true }).first();
    await moveAndClick(page, rec, genBtn, { waitAfter: 700, holdAfter: 1200 });

    // Switch to Validation tab, enter matching valid EDN, and Validate
    const valTab = page.getByRole('button', { name: 'Validation' }).first();
    await moveAndClick(page, rec, valTab, { waitAfter: 600, holdAfter: 500 });
    const valDataEditor = page.locator('.monaco-editor').nth(1);
    if (await valDataEditor.isVisible().catch(() => false)) {
      await setMonacoTextAnimated(
        page,
        rec,
        valDataEditor,
        '{:name "Alice"\n :age 30\n :tags #{:clojure :datascience}}',
        { linesPerStep: 2, stepDur: 180 }
      );
    }
    const valBtn = page.getByRole('button', { name: 'Validate', exact: true }).first();
    await moveAndClick(page, rec, valBtn, { waitAfter: 700, holdAfter: 1300 });

    // Switch to JSON Schema tab and Transform
    const jsonTab = page.getByRole('button', { name: 'JSON Schema' }).first();
    await moveAndClick(page, rec, jsonTab, { waitAfter: 600, holdAfter: 600 });
    const transformBtn = page.getByRole('button', { name: /Transform to JSON Schema/i }).first();
    await moveAndClick(page, rec, transformBtn, { waitAfter: 700, holdAfter: 1800 });
  },

  async honeysql(page, baseUrl, rec) {
    // First create a "users" dataset so DuckDB-WASM query returns real rows!
    await gotoRoute(page, baseUrl, '#/datasets');
    await page.waitForTimeout(500);

    const newDsBtn = page.getByRole('button', { name: '+ New Dataset' }).first();
    if (await newDsBtn.isVisible().catch(() => false)) {
      await newDsBtn.click();
      await page.waitForTimeout(300);
    }
    const nameInput = page.locator('input[value="New Dataset"]').first();
    if (await nameInput.isVisible().catch(() => false)) {
      await nameInput.fill('users');
    }
    const dsEditor = page.locator('.monaco-editor').first();
    await pasteIntoFocusedMonaco(
      page,
      dsEditor,
      [
        'id,username,email,active,created_at',
        '1,alice,alice@example.com,true,2023-06-15',
        '2,bob,bob@example.com,false,2023-08-01',
        '3,carol,carol@example.com,true,2024-01-12',
        '4,dave,dave@example.com,true,2022-05-10',
        '5,eve,eve@example.com,true,2024-03-22',
      ].join('\n')
    );
    await page.waitForTimeout(250);
    const createBtn = page.getByRole('button', { name: 'Create', exact: true }).first();
    await createBtn.click();
    await page.waitForTimeout(600);

    // Now navigate to HoneySQL and record!
    await gotoRoute(page, baseUrl, '#/honeysql');
    await page.waitForTimeout(700);
    await rec.snap(page, 1200);

    // Click Convert
    const convertBtn = page.getByRole('button', { name: 'Convert', exact: true }).first();
    await moveAndClick(page, rec, convertBtn, { waitAfter: 500, snapAfter: false });
    await waitForPortalText(page, /SELECT id, username, email/, 8000);
    await page.waitForTimeout(300);
    await rec.snap(page, 1300);

    // Click Run on DuckDB-WASM and wait for real result rows
    const duckBtn = page.getByRole('button', { name: /Run on DuckDB-WASM/i }).first();
    await moveAndClick(page, rec, duckBtn, { waitAfter: 400, snapAfter: false });
    await page.getByText('alice@example.com').first().waitFor({ state: 'visible', timeout: 30000 });
    await page.waitForTimeout(350);
    await rec.snap(page, 2200);
  },

  async 'vega-lite'(page, baseUrl, rec) {
    await gotoRoute(page, baseUrl, '#/vega-lite');
    await page.waitForTimeout(700);
    await rec.snap(page, 900);

    // Click CSV example button
    const csvBtn = page.getByRole('button', { name: 'CSV', exact: true }).first();
    await moveAndClick(page, rec, csvBtn, { waitAfter: 500, holdAfter: 900 });

    // Switch to Config tab
    const configTab = page.getByText('Config', { exact: true }).first();
    await moveAndClick(page, rec, configTab, { waitAfter: 500, holdAfter: 500 });

    // Paste a colorful bar chart Vega-Lite spec cleanly
    const barSpec = [
      '{',
      '  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",',
      '  "width": "container",',
      '  "height": 280,',
      '  "mark": {"type": "bar", "cornerRadiusTopLeft": 4, "cornerRadiusTopRight": 4},',
      '  "encoding": {',
      '    "x": {"field": "date", "type": "ordinal", "axis": {"labelAngle": -30}},',
      '    "y": {"field": "score", "type": "quantitative"},',
      '    "color": {"field": "category", "type": "nominal"}',
      '  }',
      '}',
    ].join('\n');
    const editor = page.locator('.monaco-editor').first();
    await setMonacoTextAnimated(page, rec, editor, barSpec, { linesPerStep: 3, stepDur: 180 });
    await page.waitForTimeout(900);
    await rec.snap(page, 1400);

    // Toggle EDN mode to demonstrate bidirectional JSON <-> EDN spec editing
    const ednRadio = page.locator('label', { hasText: 'EDN' }).first();
    await moveAndClick(page, rec, ednRadio, { waitAfter: 600, holdAfter: 1200 });

    // Toggle back to JSON and change to an area chart with points
    const jsonRadio = page.locator('label', { hasText: 'JSON' }).first();
    await moveAndClick(page, rec, jsonRadio, { waitAfter: 400, holdAfter: 400 });

    const areaSpec = [
      '{',
      '  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",',
      '  "width": "container",',
      '  "height": 280,',
      '  "mark": {"type": "area", "line": true, "point": true},',
      '  "encoding": {',
      '    "x": {"field": "date", "type": "ordinal", "axis": {"labelAngle": -30}},',
      '    "y": {"field": "score", "type": "quantitative"}',
      '  }',
      '}',
    ].join('\n');
    await setMonacoTextAnimated(page, rec, editor, areaSpec, { linesPerStep: 3, stepDur: 180 });
    await page.waitForTimeout(900);
    await rec.snap(page, 1800);
  },

  async gemma(page, baseUrl, rec) {
    await gotoRoute(page, baseUrl, '#/gemma');
    await page.waitForTimeout(700);
    await rec.snap(page, 1200);

    // Enable Zero-Download Demo Mode
    const demoBtn = page.getByRole('button', { name: /Enable Demo Mode/i }).first();
    await moveAndClick(page, rec, demoBtn, { waitAfter: 700, holdAfter: 1000 });

    // Click quick prompt pill: Analyze data in Clojure & plot dashboard
    const pillBtn = page.getByRole('button', { name: /Analyze data in Clojure & plot dashboard/i }).first();
    await moveAndClick(page, rec, pillBtn, { waitAfter: 450, holdAfter: 600 });

    // Click Send and wait for Dashboard Plot to render
    const sendBtn = page.getByRole('button', { name: 'Send', exact: true }).first();
    await moveAndClick(page, rec, sendBtn, { waitAfter: 500, snapAfter: false });
    await page.getByRole('heading', { name: 'Revenue by Region' }).first().waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(1000);
    await rec.snap(page, 1600);

    // Switch to Generated Code tab
    const codeTab = page.getByText(/Generated Code/i).first();
    await moveAndClick(page, rec, codeTab, { waitAfter: 600, holdAfter: 1500 });

    // Switch back to Dashboard Plots tab
    const plotsTab = page.getByText(/Dashboard Plots/i).first();
    await moveAndClick(page, rec, plotsTab, { waitAfter: 700, holdAfter: 1800 });
  },

  async 'clojure-repl'(page, baseUrl, rec) {
    await gotoRoute(page, baseUrl, '#/code/clojure-repl');
    await page.waitForTimeout(1000);
    await rec.snap(page, 900);

    // Type Clojure expression returning a Portal Table
    const cljCode = [
      '(with-meta',
      '  (->> (range 1 7)',
      '       (map (fn [n]',
      '              {:n n',
      '               :square (* n n)',
      '               :cube (* n n n)',
      '               :even? (even? n)}))',
      '       vec)',
      '  {:portal.viewer/default :portal.viewer/table})',
    ].join('\n');
    const editor = page.locator('.monaco-editor').first();
    await setMonacoTextAnimated(page, rec, editor, cljCode, { linesPerStep: 2, stepDur: 180 });

    // Click Eval and wait for table output in Portal
    const evalBtn = page.getByRole('button', { name: 'Eval', exact: true }).first();
    await moveAndClick(page, rec, evalBtn, { waitAfter: 400, snapAfter: false });
    await waitForPortalText(page, /216/, 15000);
    await page.waitForTimeout(400);
    await rec.snap(page, 1800);

    // Show unified VFS explorer: open /scripts/explore.clj in a file tab!
    const toggleBtn = page.locator('button[title*="Toggle File Explorer"]').first();
    if (await toggleBtn.isVisible().catch(() => false)) {
      const expanded = await toggleBtn.getAttribute('aria-expanded');
      if (expanded === 'false') {
        await moveAndClick(page, rec, toggleBtn, { waitAfter: 400, holdAfter: 600 });
      }
      const cljFile = page.getByText('explore.clj', { exact: false }).first();
      if (await cljFile.isVisible().catch(() => false)) {
        await moveAndClick(page, rec, cljFile, { waitAfter: 500, holdAfter: 900 });
        const vfsEval = page.getByRole('button', { name: 'Eval', exact: true }).first();
        if (await vfsEval.isVisible().catch(() => false)) {
          await moveAndClick(page, rec, vfsEval, { waitAfter: 800, holdAfter: 1600 });
        }
      }
    }
  },

  async pyodide(page, baseUrl, rec) {
    await gotoRoute(page, baseUrl, '#/code/pyodide');
    await page.getByText('Python Code').first().waitFor({ state: 'visible', timeout: 15000 });

    // Collapse the VFS explorer so Python code & Portal table have spacious width
    const toggleBtn = page.locator('button[title*="Toggle File Explorer"]').first();
    if (await toggleBtn.isVisible().catch(() => false)) {
      const expanded = await toggleBtn.getAttribute('aria-expanded');
      if (expanded === 'true') {
        await toggleBtn.click();
        await page.waitForTimeout(250);
      }
    }

    // Wait for Pyodide auto-setup (micropip install numpy/pandas/... + altair chart)
    // to finish before recording, so numpy & pandas are ready with zero errors.
    await waitForPortalText(page, /<!DOCTYPE html>/i, 120000);
    await page.waitForTimeout(600);
    await rec.snap(page, 1200);

    const pyCode = [
      'import numpy as np',
      'import pandas as pd',
      '',
      'df = pd.DataFrame({',
      '    "region": ["North", "South", "East", "West"],',
      '    "revenue": [15100, 11200, 13400, 13900],',
      '    "units": [53, 38, 44, 47]',
      '})',
      'print(df.describe().round(1))',
      '{"total_revenue": int(df["revenue"].sum()),',
      ' "mean_revenue": float(np.mean(df["revenue"]))}',
    ].join('\n');

    const editor = page.locator('.monaco-editor').first();
    await setMonacoTextAnimated(page, rec, editor, pyCode, { linesPerStep: 2, stepDur: 180 });

    const runBtn = page.getByRole('button', { name: 'Run', exact: true }).first();
    await moveAndClick(page, rec, runBtn, { waitAfter: 500, snapAfter: false });

    const ok = await waitForPortalText(page, /total_revenue|53600/, 30000);
    if (!ok) throw new Error('Pyodide execution did not produce expected result in Portal');
    await page.waitForTimeout(500);
    await rec.snap(page, 2400);
  },

  async webr(page, baseUrl, rec) {
    // Route tab ID for WebR is :r-repl (#/code/r-repl)
    await gotoRoute(page, baseUrl, '#/code/r-repl');
    await page.getByText('R Code').first().waitFor({ state: 'visible', timeout: 15000 });

    // Collapse the VFS explorer so R code & Portal scatter plot have spacious width
    const toggleBtn = page.locator('button[title*="Toggle File Explorer"]').first();
    if (await toggleBtn.isVisible().catch(() => false)) {
      const expanded = await toggleBtn.getAttribute('aria-expanded');
      if (expanded === 'true') {
        await toggleBtn.click();
        await page.waitForTimeout(250);
      }
    }

    // Wait for "Loading WebR..." indicator to finish
    await page.waitForFunction(
      () => !document.body.innerText.includes('Loading WebR'),
      { timeout: 90000 }
    );
    await page.waitForTimeout(1000);
    await rec.snap(page, 1200);

    const rCode = [
      'cat("Mean MPG:", round(mean(mtcars$mpg), 2), "| Cor:", round(cor(mtcars$wt, mtcars$mpg), 3), "\\n")',
      'plot(mtcars$wt, mtcars$mpg,',
      '     pch = 19, col = "#8cd0d3",',
      '     main = "MPG vs Weight (mtcars)",',
      '     xlab = "Weight (1000 lbs)", ylab = "Miles per Gallon")',
    ].join('\n');

    const editor = page.locator('.monaco-editor').first();
    await setMonacoTextAnimated(page, rec, editor, rCode, { linesPerStep: 1, stepDur: 200 });

    const evalBtn = page.getByRole('button', { name: 'Eval', exact: true }).first();
    await moveAndClick(page, rec, evalBtn, { waitAfter: 500, snapAfter: false });

    // Wait for both stdout text AND rendered R scatter plot image in Portal
    const hasText = await waitForPortalText(page, /Mean MPG:\s*20\.09/, 60000);
    const hasImg = await waitForPortalImage(page, 30000);
    if (!hasText && !hasImg) {
      throw new Error('WebR execution did not produce expected stdout or plot image in Portal');
    }
    await page.waitForTimeout(800);
    await rec.snap(page, 2400);
  },

  async datasets(page, baseUrl, rec) {
    await gotoRoute(page, baseUrl, '#/datasets');
    await page.waitForTimeout(800);
    await rec.snap(page, 1000);

    // Click Load Local Example
    const loadExBtn = page.getByRole('button', { name: /Load Local Example/i }).first();
    if (await loadExBtn.isVisible().catch(() => false)) {
      await moveAndClick(page, rec, loadExBtn, { waitAfter: 500, holdAfter: 900 });
    }

    // Click Create
    const createBtn = page.getByRole('button', { name: 'Create', exact: true }).first();
    await moveAndClick(page, rec, createBtn, { waitAfter: 600, holdAfter: 1200 });

    // Switch to SQL (WASM) tab
    const sqlTab = page.getByRole('button', { name: 'SQL (WASM)' }).first();
    await moveAndClick(page, rec, sqlTab, { waitAfter: 500, holdAfter: 800 });

    // Click SUMMARIZE (WASM) and wait for DuckDB summary table
    const sumBtn = page.getByRole('button', { name: /SUMMARIZE \(WASM\)/i }).first();
    await moveAndClick(page, rec, sumBtn, { waitAfter: 500, snapAfter: false });
    await page.getByText('APPROX_UNIQUE').first().waitFor({ state: 'visible', timeout: 30000 });
    await page.waitForTimeout(400);
    await rec.snap(page, 1600);

    // Switch to Export tab and select JSON
    const exportTab = page.getByRole('button', { name: 'Export', exact: true }).first();
    await moveAndClick(page, rec, exportTab, { waitAfter: 500, holdAfter: 700 });
    const jsonBtn = page.getByRole('button', { name: 'JSON', exact: true }).first();
    await moveAndClick(page, rec, jsonBtn, { waitAfter: 500, holdAfter: 1800 });
  },

  async workspaces(page, baseUrl, rec) {
    await gotoRoute(page, baseUrl, '#/workspaces');
    await page.waitForTimeout(800);
    await rec.snap(page, 1100);

    // Open multiple files in VS Code-style VFS tabs
    for (const fname of ['sales.csv', 'top_regions.edn', 'explore.clj']) {
      const item = page.getByText(fname, { exact: false }).first();
      if (await item.isVisible().catch(() => false)) {
        await moveAndClick(page, rec, item, { waitAfter: 500, holdAfter: 900 });
      }
    }

    // Toggle hideable File Explorer off and back on
    const toggleBtn = page.locator('button[title*="Toggle File Explorer"]').first();
    if (await toggleBtn.isVisible().catch(() => false)) {
      await moveAndClick(page, rec, toggleBtn, { waitAfter: 450, holdAfter: 900 });
      await moveAndClick(page, rec, toggleBtn, { waitAfter: 450, holdAfter: 800 });
    }

    // Switch to Scratchpad workspace to show isolated file tree
    const scratchpadBtn = page.getByRole('button', { name: /Scratchpad/i }).first();
    if (await scratchpadBtn.isVisible().catch(() => false)) {
      await moveAndClick(page, rec, scratchpadBtn, { waitAfter: 600, holdAfter: 1000 });
      const pyFile = page.getByText('model.py', { exact: false }).first();
      if (await pyFile.isVisible().catch(() => false)) {
        await moveAndClick(page, rec, pyFile, { waitAfter: 500, holdAfter: 1000 });
      }
    }

    // Switch back to Analysis workspace, open sales.csv tab, and click "→ Datasets" bridge
    const analysisBtn = page.getByRole('button', { name: /Analysis/i }).first();
    if (await analysisBtn.isVisible().catch(() => false)) {
      await moveAndClick(page, rec, analysisBtn, { waitAfter: 500, holdAfter: 600 });
    }
    const salesTab = page.getByRole('tab', { name: /sales\.csv/i }).first();
    if (await salesTab.isVisible().catch(() => false)) {
      await moveAndClick(page, rec, salesTab, { waitAfter: 500, holdAfter: 700 });
    } else {
      const salesItem = page.getByText('sales.csv', { exact: false }).first();
      if (await salesItem.isVisible().catch(() => false)) {
        await moveAndClick(page, rec, salesItem, { waitAfter: 500, holdAfter: 700 });
      }
    }
    const toDatasetsBtn = page.getByRole('button', { name: /→ Datasets/i }).first();
    if (await toDatasetsBtn.isVisible().catch(() => false)) {
      await moveAndClick(page, rec, toDatasetsBtn, { waitAfter: 800, holdAfter: 1800 });
    }
  },
};

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const allNames = Object.keys(SCENARIOS);

  if (opts.list) {
    console.log('Available GIF targets:\n  ' + allNames.join('\n  '));
    return;
  }

  const targets = opts.only ? opts.only : allNames;
  for (const name of targets) {
    if (!SCENARIOS[name]) {
      throw new Error(`Unknown GIF target "${name}". Valid: ${allNames.join(', ')}`);
    }
  }

  ensureBuilt(opts.build);

  let serverHandle = null;
  let baseUrl = opts.url;
  if (!baseUrl) {
    serverHandle = await startStaticServer(DOCS_DIR, opts.port);
    baseUrl = serverHandle.url;
    console.log(`Serving docs/ at ${baseUrl} (COOP: same-origin, COEP: credentialless)`);
  }

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'bb-web-ds-gifs-'));
  const executablePath = findChromeExecutable();
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    let healthVerified = false;
    for (const name of targets) {
      console.log(`\nCapturing ${name}.gif...`);
      // Use a fresh context per scenario so Portal history & datasets start clean.
      const context = await browser.newContext({
        viewport: VIEWPORT,
        deviceScaleFactor: 1,
        permissions: ['clipboard-read', 'clipboard-write'],
      });
      const page = await context.newPage();
      const failedRequests = [];
      page.on('requestfailed', (req) => {
        failedRequests.push(`${req.url()} (${req.failure()?.errorText})`);
      });

      try {
        if (!healthVerified) {
          await gotoRoute(page, baseUrl, '#/');
          const health = await verifyPageHealth(page, failedRequests);
          console.log('Page health verified:', JSON.stringify(health));
          healthVerified = true;
        }
        const rec = new FrameRecorder(name, tmpRoot, 6);
        await SCENARIOS[name](page, baseUrl, rec);
        await hideCursor(page);
        rec.assemble(opts.outDir, opts.contactSheets);
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
    if (serverHandle) serverHandle.server.close();
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }

  console.log('\nAll requested GIFs generated and verified successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
