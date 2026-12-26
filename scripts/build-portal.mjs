#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CATALOG_PATH = path.join(ROOT, 'catalog.json');
const OUTPUT_PATH = path.join(ROOT, 'index.html');
const GITHUB_TREE_BASE = 'https://github.com/yukusuruhai/examples/tree/main';
const TELEGRAM_URL = 'https://t.me/+mYEesFREPu8zOTg9';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeScriptJson(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function padNum(n) {
  return String(n).padStart(2, '0');
}

function extractPayload(raw, mode) {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  if (mode !== 'first-fence') {
    return normalized;
  }
  const match = normalized.match(/```[a-zA-Z0-9_-]*\n([\s\S]*?)```/);
  if (!match) {
    throw new Error('Expected fenced code block in first-fence mode, none found.');
  }
  return match[1].trim();
}

function buildPreviewLines(text, maxLines = 4) {
  const lines = text.split('\n').filter((line) => line.trim() !== '');
  const slice = lines.slice(0, maxLines);
  const suffix = lines.length > maxLines ? '\n...' : '';
  return `${slice.join('\n')}${suffix}`;
}

function loadModules() {
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  return catalog.map((item) => {
    const filePath = path.join(ROOT, item.folder, item.sourceFile);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing source file for module #${item.num}: ${filePath}`);
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const content = extractPayload(raw, item.extractMode);
    if (content.length < 40) {
      throw new Error(`Extracted content too short for module #${item.num}`);
    }
    return {
      ...item,
      id: `mod-${padNum(item.num)}`,
      code: `#${padNum(item.num)}`,
      githubUrl: `${GITHUB_TREE_BASE}/${item.folder}`,
      content,
      preview: buildPreviewLines(content, 4),
    };
  });
}

function renderFlagshipCard(mod) {
  return `
          <article class="flagship-col">
            <div class="flagship-top">
              <div class="flagship-meta">
                <span class="badge-lemon">${escapeHtml(mod.code)}</span>
                <span class="meta-faint">${escapeHtml(mod.flagshipRole || mod.trackLabel)}</span>
              </div>
              <h3 class="flagship-title">${escapeHtml(mod.title)}</h3>
              <p class="flagship-summary">${escapeHtml(mod.summary)}</p>
            </div>
            <div class="flagship-actions">
              <button type="button" class="btn-ink" data-copy-id="${mod.id}">Salin Lengkap</button>
              <button type="button" class="btn-link" data-open-id="${mod.id}">Baca Penuh &rarr;</button>
            </div>
          </article>`;
}

function renderModuleCard(mod) {
  const tracksAttr = mod.tracks.join(' ');
  const searchBlob = `${mod.code} modul ${mod.num} day ${mod.num} ${mod.title} ${mod.summary} ${mod.trackLabel} ${mod.artifactType} ${mod.keywords}`.toLowerCase();
  const numClass = mod.flagship ? 'badge-lemon' : 'badge-mono';
  const copyLabel = mod.sourceFile.endsWith('.ts') || mod.sourceFile.endsWith('.py') || mod.sourceFile.endsWith('.gs') || mod.sourceFile.endsWith('.sh')
    ? 'Salin Code'
    : 'Salin Prompt';

  return `
          <article class="module-card" data-id="${mod.id}" data-tracks="${escapeHtml(tracksAttr)}" data-search="${escapeHtml(searchBlob)}">
            <div class="module-body">
              <div class="module-head">
                <div class="module-id-group">
                  <span class="${numClass}">${escapeHtml(mod.code)}</span>
                  <span class="module-track">${escapeHtml(mod.trackLabel)}</span>
                </div>
                <span class="module-artifact">${escapeHtml(mod.artifactType)}</span>
              </div>
              <h3 class="module-title">${escapeHtml(mod.title)}</h3>
              <p class="module-summary">${escapeHtml(mod.summary)}</p>
              <pre class="module-preview"><code>${escapeHtml(mod.preview)}</code></pre>
            </div>
            <div class="module-foot">
              <div class="module-foot-left">
                <button type="button" class="btn-copy" data-copy-id="${mod.id}">${copyLabel}</button>
                <button type="button" class="btn-read" data-open-id="${mod.id}">Baca Penuh</button>
              </div>
              <a class="module-gh" href="${escapeHtml(mod.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>
            </div>
          </article>`;
}

const CSS = `
:root {
  --paper: #F2F2F2;
  --surface: #FFFFFF;
  --ledger: #E8E8E5;
  --ink: #0F0F10;
  --muted: #45454A;
  --faint: #62626A;
  --grid: #DCDCD8;
  --grid-strong: #BCBCB5;
  --lemon: #FFE100;
  --lemon-hover: #EED200;
  --pop: #FF4D6D;
  --pop-ink: #C91D42;
  --aqua: #4DFFEA;
  --aqua-ink: #0A7A70;
  --aqua-soft: #EAFBFA;
  --aqua-border: #9CEEE4;
}
*, *::before, *::after { box-sizing: border-box; }
html {
  scroll-behavior: smooth;
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  color: var(--ink);
  background: var(--paper);
  -webkit-font-smoothing: antialiased;
}
body { margin: 0; min-height: 100vh; display: flex; flex-direction: column; }
::selection { background: var(--lemon); color: var(--ink); }
a { color: inherit; text-decoration: none; }
button, input { font-family: inherit; }
section[id] { scroll-margin-top: 5.5rem; }
.wrap { max-width: 1240px; margin: 0 auto; padding: 0 20px; width: 100%; }
@media (min-width: 640px) { .wrap { padding: 0 32px; } }
@media (min-width: 1024px) { .wrap { padding: 0 40px; } }

/* Skip link */
.skip-link { position: absolute; left: -9999px; }
.skip-link:focus { position: fixed; left: 12px; top: 12px; z-index: 90; background: var(--lemon); color: var(--ink); padding: 10px 16px; border-radius: 6px; font-weight: 700; font-size: 14px; }

/* Navbar */
.site-header { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,0.96); backdrop-filter: blur(8px); border-bottom: 1px solid var(--grid); }
.nav-row { height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.brand { display: inline-flex; flex-direction: column; gap: 2px; min-height: 44px; justify-content: center; }
.brand-name { font-weight: 700; font-size: 16px; letter-spacing: -0.025em; color: var(--ink); line-height: 1; }
.brand-sub { font-size: 11px; color: var(--faint); line-height: 1; }
.nav-links { display: none; align-items: center; gap: 26px; font-size: 14px; }
@media (min-width: 768px) { .nav-links { display: flex; } }
.nav-links a { min-height: 44px; display: inline-flex; align-items: center; color: var(--muted); font-weight: 500; transition: color .15s; }
.nav-links a:hover { color: var(--ink); }
.nav-links a.active { color: var(--ink); font-weight: 700; border-bottom: 3px solid var(--lemon); margin-bottom: -1px; }
.nav-cta { min-height: 40px; display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 6px; background: var(--ink); color: #fff; font-size: 13px; font-weight: 600; white-space: nowrap; flex-shrink: 0; transition: background .15s, color .15s; }
.nav-cta:hover { background: var(--lemon); color: var(--ink); }

/* Hero */
.hero { background: var(--paper); border-bottom: 1px solid var(--grid); padding: 56px 0 72px; }
@media (min-width: 1024px) { .hero { padding: 84px 0 96px; } }
.hero-grid { display: grid; grid-template-columns: 1fr; gap: 44px; align-items: start; }
@media (min-width: 1024px) { .hero-grid { grid-template-columns: 7fr 5fr; gap: 56px; } }
.kicker-lemon { display: inline-block; background: var(--lemon); color: var(--ink); padding: 4px 10px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.14em; }
.hero h1 { margin: 20px 0 0; font-size: clamp(32px, 4.4vw, 50px); line-height: 1.08; letter-spacing: -0.035em; font-weight: 700; color: var(--ink); }
.hero-deck { margin: 20px 0 0; font-size: 17px; line-height: 1.65; color: var(--muted); max-width: 60ch; }
.hero-actions { margin-top: 28px; display: flex; flex-wrap: wrap; gap: 12px; }
.btn-lemon { min-height: 46px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 22px; border-radius: 6px; background: var(--lemon); color: var(--ink); border: 1px solid rgba(15,15,16,0.16); font-size: 14px; font-weight: 700; cursor: pointer; transition: background .15s; }
.btn-lemon:hover { background: var(--lemon-hover); }
.btn-outline { min-height: 46px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 20px; border-radius: 6px; background: var(--surface); color: var(--ink); border: 1px solid rgba(15,15,16,0.26); font-size: 14px; font-weight: 600; cursor: pointer; transition: background .15s, color .15s; }
.btn-outline:hover { background: var(--ink); color: #fff; }
.hero-links { margin-top: 20px; display: flex; flex-wrap: wrap; gap: 20px; font-size: 14px; color: var(--muted); }
.hero-links a { text-decoration: underline; text-decoration-color: var(--grid-strong); text-underline-offset: 4px; min-height: 36px; display: inline-flex; align-items: center; }
.hero-links a:hover { color: var(--ink); text-decoration-color: var(--ink); }

/* Pop Noir Hero Panel */
.noir-panel { background: var(--ink); color: #fff; border-top: 4px solid var(--lemon); border-radius: 8px; padding: 28px 30px; box-shadow: 0 14px 34px -14px rgba(15,15,16,0.18); }
.noir-kicker { font-size: 11px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--lemon); margin-bottom: 18px; }
.noir-list { margin: 0; padding: 0; list-style: none; }
.noir-list li { padding: 16px 0; border-top: 1px solid rgba(255,255,255,0.14); }
.noir-list li:first-child { border-top: 0; padding-top: 4px; }
.noir-list li:last-child { padding-bottom: 0; }
.noir-item-head { display: flex; align-items: baseline; gap: 12px; font-weight: 600; font-size: 15px; color: #fff; }
.noir-num { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--aqua); }
.noir-item-body { margin: 6px 0 0 28px; font-size: 14px; line-height: 1.6; color: #D4D4D8; }

/* Section Heading */
.sec-head { max-width: 680px; margin-bottom: 40px; }
.kicker-row { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.14em; color: var(--ink); margin-bottom: 12px; }
.kicker-sq { width: 10px; height: 10px; background: var(--lemon); border: 1px solid rgba(15,15,16,0.16); display: inline-block; }
.kicker-sq.aqua { background: var(--aqua); }
.sec-head h2 { margin: 0; font-size: clamp(26px, 3vw, 36px); line-height: 1.12; letter-spacing: -0.03em; font-weight: 700; color: var(--ink); }
.sec-head p { margin: 14px 0 0; font-size: 16px; line-height: 1.65; color: var(--muted); }

/* Flagship 3-col open grid */
.flagship-sec { background: var(--surface); border-bottom: 1px solid var(--grid); padding: 72px 0; }
.flagship-grid { display: grid; grid-template-columns: 1fr; border-top: 1px solid var(--grid); }
@media (min-width: 1024px) { .flagship-grid { grid-template-columns: repeat(3, 1fr); } }
.flagship-col { padding: 32px 0; border-bottom: 1px solid var(--grid); display: flex; flex-direction: column; justify-content: space-between; gap: 24px; }
.flagship-col:last-child { border-bottom: 0; }
@media (min-width: 1024px) {
  .flagship-col { padding: 36px 28px 12px; border-bottom: 0; border-right: 1px solid var(--grid); }
  .flagship-col:first-child { padding-left: 0; border-top: 4px solid var(--lemon); margin-top: -1px; }
  .flagship-col:last-child { padding-right: 0; border-right: 0; }
}
.flagship-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 14px; }
.badge-lemon { font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; background: var(--lemon); color: var(--ink); padding: 2px 8px; }
.badge-mono { font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; background: var(--ledger); color: var(--ink); padding: 2px 8px; }
.meta-faint { font-size: 12px; font-weight: 600; color: var(--faint); }
.flagship-title { margin: 0 0 10px; font-size: 20px; line-height: 1.25; letter-spacing: -0.02em; font-weight: 700; color: var(--ink); }
.flagship-summary { margin: 0; font-size: 15px; line-height: 1.65; color: var(--muted); }
.flagship-actions { display: flex; align-items: center; gap: 16px; padding-top: 16px; border-top: 1px solid var(--grid); }
.btn-ink { min-height: 40px; padding: 8px 16px; border-radius: 6px; border: 0; background: var(--ink); color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; transition: background .15s, color .15s; }
.btn-ink:hover { background: var(--lemon); color: var(--ink); }
.btn-link { min-height: 40px; background: none; border: 0; padding: 0; font-size: 14px; font-weight: 600; color: var(--ink); cursor: pointer; text-decoration: underline; text-decoration-color: var(--lemon); text-decoration-thickness: 2px; text-underline-offset: 4px; }
.btn-link:hover { background: rgba(255,225,0,0.35); }

/* Catalog Controls & Grid */
.catalog-sec { background: var(--paper); padding: 72px 0 88px; flex: 1; }
.controls-bar { display: flex; flex-direction: column; gap: 18px; margin-bottom: 28px; border-bottom: 1px solid var(--grid); padding-bottom: 16px; }
@media (min-width: 900px) { .controls-bar { flex-direction: row; align-items: flex-end; justify-content: space-between; padding-bottom: 0; } }
.tabs { display: flex; flex-wrap: wrap; gap: 24px; }
.tab-btn { min-height: 44px; padding: 0 0 12px; background: none; border: 0; border-bottom: 3px solid transparent; margin-bottom: -1px; font-size: 14px; font-weight: 500; color: var(--muted); cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: color .15s, border-color .15s; }
.tab-btn:hover { color: var(--ink); }
.tab-btn.active { color: var(--ink); font-weight: 700; border-bottom-color: var(--ink); }
.tab-dot { width: 8px; height: 8px; background: var(--lemon); border: 1px solid rgba(15,15,16,0.2); display: none; }
.tab-btn.active .tab-dot { display: inline-block; }
.search-wrap { display: flex; align-items: center; gap: 12px; padding-bottom: 10px; }
.search-input { min-height: 42px; width: 100%; min-width: 260px; padding: 8px 14px; border-radius: 6px; border: 1px solid var(--grid-strong); background: var(--surface); color: var(--ink); font-size: 14px; }
.search-input:focus { outline: 2px solid var(--ink); outline-offset: 1px; border-color: var(--ink); }
.result-count { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--faint); margin-bottom: 20px; }

.modules-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
@media (min-width: 900px) { .modules-grid { grid-template-columns: repeat(2, 1fr); } }
.module-card { background: var(--surface); border: 1px solid var(--grid); border-radius: 8px; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; transition: border-color .15s; }
.module-card:hover { border-color: var(--ink); }
.module-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
.module-id-group { display: flex; align-items: center; gap: 10px; }
.module-track { font-size: 12px; font-weight: 600; color: var(--muted); }
.module-artifact { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--faint); }
.module-title { margin: 0 0 8px; font-size: 18px; line-height: 1.3; letter-spacing: -0.02em; font-weight: 700; color: var(--ink); }
.module-summary { margin: 0 0 16px; font-size: 14px; line-height: 1.65; color: var(--muted); }
.module-preview { margin: 0; padding: 14px 16px; border-radius: 6px; background: var(--paper); border: 1px solid var(--grid); font-family: 'JetBrains Mono', monospace; font-size: 12px; line-height: 1.6; color: var(--ink); white-space: pre-wrap; word-break: break-word; overflow: hidden; }
.module-foot { padding-top: 16px; border-top: 1px solid var(--grid); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.module-foot-left { display: flex; align-items: center; gap: 10px; }
.btn-copy { min-height: 38px; padding: 7px 14px; border-radius: 6px; border: 1px solid var(--ink); background: var(--ink); color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; transition: background .15s, color .15s, border-color .15s; }
.btn-copy:hover { background: var(--lemon); color: var(--ink); }
.btn-copy.copied { background: var(--aqua-soft); color: var(--aqua-ink); border-color: var(--aqua-border); }
.btn-read { min-height: 38px; padding: 7px 12px; border-radius: 6px; border: 1px solid var(--grid-strong); background: var(--surface); color: var(--ink); font-size: 13px; font-weight: 600; cursor: pointer; transition: background .15s; }
.btn-read:hover { background: var(--paper); }
.module-gh { font-size: 13px; font-weight: 600; color: var(--muted); min-height: 38px; display: inline-flex; align-items: center; }
.module-gh:hover { color: var(--ink); text-decoration: underline; }

.empty-state { display: none; text-align: center; padding: 56px 24px; background: var(--surface); border: 1px solid var(--grid); border-radius: 8px; }
.empty-state.visible { display: block; }
.empty-state h3 { margin: 0 0 8px; font-size: 20px; }
.empty-state p { margin: 0 0 20px; font-size: 15px; color: var(--muted); }

/* Pop Noir Executive Closing Band */
.closing-band { background: var(--ink); color: #fff; border-top: 4px solid var(--lemon); padding: 64px 0; }
.closing-row { display: flex; flex-direction: column; gap: 28px; }
@media (min-width: 960px) { .closing-row { flex-direction: row; align-items: center; justify-content: space-between; } }
.closing-band h2 { margin: 0 0 8px; font-size: clamp(24px, 2.8vw, 32px); letter-spacing: -0.025em; color: #fff; }
.closing-band p { margin: 0; font-size: 15px; line-height: 1.65; color: #D4D4D8; max-width: 58ch; }
.closing-actions { display: flex; flex-wrap: wrap; gap: 12px; flex-shrink: 0; }
.btn-noir-ghost { min-height: 46px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 20px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.28); color: #fff; font-size: 14px; font-weight: 500; transition: border-color .15s, color .15s; }
.btn-noir-ghost:hover { border-color: var(--aqua); color: var(--aqua); }

/* Footer */
.site-footer { background: var(--surface); border-top: 1px solid var(--grid); padding: 48px 0 36px; }
.footer-row { display: flex; flex-direction: column; gap: 20px; justify-content: space-between; font-size: 13px; color: var(--faint); }
@media (min-width: 768px) { .footer-row { flex-direction: row; align-items: center; } }
.footer-nav { display: flex; flex-wrap: wrap; gap: 20px; }
.footer-nav a { color: var(--muted); font-weight: 500; }
.footer-nav a:hover { color: var(--ink); }

/* Full Prompt Reader Modal */
.modal-backdrop { position: fixed; inset: 0; z-index: 80; background: rgba(15,15,16,0.72); display: none; align-items: center; justify-content: center; padding: 20px; }
.modal-backdrop.open { display: flex; }
.modal-dialog { background: var(--surface); color: var(--ink); border-top: 4px solid var(--lemon); border-radius: 8px; width: 100%; max-width: 820px; max-height: 88vh; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 60px rgba(15,15,16,0.35); }
.modal-head { padding: 20px 24px; border-bottom: 1px solid var(--grid); display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.modal-head h3 { margin: 8px 0 0; font-size: 20px; line-height: 1.25; letter-spacing: -0.02em; }
.modal-close { min-width: 40px; min-height: 40px; border-radius: 6px; border: 1px solid var(--grid-strong); background: var(--paper); color: var(--ink); font-size: 18px; cursor: pointer; }
.modal-close:hover { background: var(--ink); color: #fff; }
.modal-body { padding: 20px 24px; overflow-y: auto; flex: 1; }
.modal-summary { margin: 0 0 16px; font-size: 15px; line-height: 1.65; color: var(--muted); }
.modal-pre { margin: 0; padding: 18px; border-radius: 6px; background: var(--paper); border: 1px solid var(--grid); font-family: 'JetBrains Mono', monospace; font-size: 13px; line-height: 1.65; color: var(--ink); white-space: pre-wrap; word-break: break-word; }
.modal-foot { padding: 16px 24px; border-top: 1px solid var(--grid); background: var(--paper); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
`;

function renderHtml(modules) {
  const flagships = modules.filter((m) => m.flagship);
  const payloadMap = Object.fromEntries(
    modules.map((m) => [
      m.id,
      {
        code: m.code,
        trackLabel: m.trackLabel,
        artifactType: m.artifactType,
        title: m.title,
        summary: m.summary,
        githubUrl: m.githubUrl,
        sourceFile: m.sourceFile,
        content: m.content,
      },
    ])
  );

  const track1Count = modules.filter((m) => m.tracks.includes('track-1')).length;
  const track2Count = modules.filter((m) => m.tracks.includes('track-2')).length;
  const track3Count = modules.filter((m) => m.tracks.includes('track-3')).length;

  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>YukSuruhAI — Katalog Prompt, Script &amp; MCP Lokal (#01–#29)</title>
  <meta name="description" content="Katalog terbuka 29 modul prompt terstruktur, Google Apps Script, script Python/TypeScript, dan MCP lokal dari YukSuruhAI (shiningnight.biz). Lisensi MIT.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>${CSS}</style>
</head>
<body>
  <a class="skip-link" href="#catalog">Langsung ke katalog modul</a>

  <header class="site-header">
    <div class="wrap nav-row">
      <a class="brand" href="https://shiningnight.biz/">
        <span class="brand-name">YukSuruhAI</span>
        <span class="brand-sub">Katalog Contoh #01–#29 · PT Shining Night Tech</span>
      </a>
      <nav class="nav-links" aria-label="Navigasi Utama">
        <a href="https://shiningnight.biz/">YukSuruhAI</a>
        <a href="https://shiningnight.biz/umkm">UMKM Lab</a>
        <a href="#catalog" class="active" aria-current="page">Contoh #01–#29</a>
        <a href="https://github.com/yukusuruhai/examples" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>
      </nav>
      <a class="nav-cta" href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Telegram Hub &#8599;</a>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <span class="kicker-lemon">Katalog Terbuka · Lisensi MIT (Rp0)</span>
          <h1>Prompt, script, dan MCP lokal siap pakai—tanpa hype.</h1>
          <p class="hero-deck">
            Seluruh 29 modul praktik YukSuruhAI disusun berurutan dengan pemisah input, aturan anti-mengarang, dan pemisahan tegas antara hitungan deterministic dan AI. Baca utuh atau salin 1 klik.
          </p>
          <div class="hero-actions">
            <a class="btn-lemon" href="#flagship">Mulai dari 3 Pilihan Utama &darr;</a>
            <a class="btn-outline" href="#catalog">Jelajahi Semua #01–#29</a>
          </div>
          <div class="hero-links">
            <a href="https://shiningnight.biz/">Program Mentoring YukSuruhAI</a>
            <a href="https://shiningnight.biz/umkm">Unit Implementasi UMKM Lab</a>
            <a href="https://github.com/yukusuruhai/examples" target="_blank" rel="noopener noreferrer">Repositori GitHub &#8599;</a>
          </div>
        </div>

        <aside class="noir-panel" aria-label="Aturan Main Template">
          <div class="noir-kicker">Standar Kualitas Modul</div>
          <ul class="noir-list">
            <li>
              <div class="noir-item-head"><span class="noir-num">01</span><span>Hitungan pasti pakai formula atau code</span></div>
              <p class="noir-item-body">Total kas, pembagian stok, dan rekonsiliasi dijalankan lewat formula Google Sheets atau script—bukan tebakan LLM.</p>
            </li>
            <li>
              <div class="noir-item-head"><span class="noir-num">02</span><span>Untrusted input selalu dipagar</span></div>
              <p class="noir-item-body">Email, chat pelanggan, dan log dibungkus tag <code>&lt;input_data&gt;</code> dengan aturan eksplisit menjawab <code>TIDAK TERSEDIA</code> jika data kosong.</p>
            </li>
            <li>
              <div class="noir-item-head"><span class="noir-num">03</span><span>Salin 100% utuh dari file sumber</span></div>
              <p class="noir-item-body">Setiap tombol Salin menyalin template lengkap yang di-generate langsung dari folder GitHub—tanpa potongan terpotong.</p>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <section id="flagship" class="flagship-sec">
      <div class="wrap">
        <div class="sec-head">
          <div class="kicker-row"><span class="kicker-sq"></span><span>Pilihan Utama per Track</span></div>
          <h2>Tiga titik mulai paling berdampak</h2>
          <p>Baru pertama kali membuka katalog ini? Mulai dari satu modul inti sesuai peranmu sebelum menelusuri seluruh #01–#29.</p>
        </div>
        <div class="flagship-grid">
          ${flagships.map(renderFlagshipCard).join('\n')}
        </div>
      </div>
    </section>

    <section id="catalog" class="catalog-sec">
      <div class="wrap">
        <div class="sec-head">
          <div class="kicker-row"><span class="kicker-sq aqua"></span><span>Katalog Lengkap #01–#29</span></div>
          <h2>Filter berdasarkan track atau cari topik</h2>
          <p>Klik <strong>Salin</strong> untuk langsung menyalin isi penuh ke clipboard, atau <strong>Baca Penuh</strong> untuk memeriksa seluruh prompt dan aturan mainnya di halaman ini.</p>
        </div>

        <div class="controls-bar">
          <div class="tabs" role="tablist" aria-label="Filter Track Modul">
            <button type="button" role="tab" aria-selected="true" class="tab-btn active" data-track="all"><span class="tab-dot"></span>Semua (${modules.length})</button>
            <button type="button" role="tab" aria-selected="false" class="tab-btn" data-track="track-1"><span class="tab-dot"></span>Track 1 · Non-Teknis (${track1Count})</button>
            <button type="button" role="tab" aria-selected="false" class="tab-btn" data-track="track-2"><span class="tab-dot"></span>Track 2 · Bisnis &amp; UMKM (${track2Count})</button>
            <button type="button" role="tab" aria-selected="false" class="tab-btn" data-track="track-3"><span class="tab-dot"></span>Track 3 · Engineer (${track3Count})</button>
          </div>
          <div class="search-wrap">
            <input type="search" id="searchInput" class="search-input" aria-label="Cari modul" placeholder="Cari topik, MCP, Sheets, Zod, #18...">
          </div>
        </div>

        <div id="resultCount" class="result-count">Menampilkan ${modules.length} dari ${modules.length} modul</div>

        <div id="modulesGrid" class="modules-grid">
          ${modules.map(renderModuleCard).join('\n')}
        </div>

        <div id="emptyState" class="empty-state" role="status">
          <h3>Modul tidak ditemukan</h3>
          <p>Coba kata kunci lain seperti <code>mcp</code>, <code>sheets</code>, <code>restock</code>, <code>zod</code>, atau reset filter track.</p>
          <button type="button" id="resetFiltersBtn" class="btn-ink">Reset Pencarian &amp; Filter</button>
        </div>
      </div>
    </section>

    <section class="closing-band">
      <div class="wrap closing-row">
        <div>
          <h2>Butuh pendampingan menerapkan alur ini di kerjaan atau toko?</h2>
          <p>Pilih jalur belajar terstruktur di YukSuruhAI atau jadwalkan pemasangan langsung sistem kasir &amp; nota foto bersama UMKM Lab.</p>
        </div>
        <div class="closing-actions">
          <a class="btn-lemon" href="https://shiningnight.biz/">Lihat Jalur di shiningnight.biz &#8599;</a>
          <a class="btn-noir-ghost" href="${TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Diskusi di Telegram Hub &#8599;</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-row">
      <div>&copy; 2026 PT SHINING NIGHT TECH · YukSuruhAI Examples (MIT License).</div>
      <nav class="footer-nav" aria-label="Navigasi Footer">
        <a href="https://shiningnight.biz/">YukSuruhAI</a>
        <a href="https://shiningnight.biz/umkm">UMKM Lab</a>
        <a href="https://shiningnight.biz/platform">Shopee Connector</a>
        <a href="https://github.com/yukusuruhai/examples" target="_blank" rel="noopener noreferrer">GitHub</a>
      </nav>
    </div>
  </footer>

  <!-- Full Prompt Reader Modal -->
  <div id="readerModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-dialog">
      <div class="modal-head">
        <div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span id="modalCode" class="badge-lemon">#01</span>
            <span id="modalMeta" class="meta-faint"></span>
          </div>
          <h3 id="modalTitle"></h3>
        </div>
        <button type="button" id="modalCloseBtn" class="modal-close" aria-label="Tutup">&times;</button>
      </div>
      <div class="modal-body">
        <p id="modalSummary" class="modal-summary"></p>
        <pre id="modalPre" class="modal-pre"></pre>
      </div>
      <div class="modal-foot">
        <a id="modalGithub" class="module-gh" href="#" target="_blank" rel="noopener noreferrer">Buka folder sumber di GitHub &#8599;</a>
        <button type="button" id="modalCopyBtn" class="btn-copy">Salin Isi Lengkap</button>
      </div>
    </div>
  </div>

  <script id="modulesData" type="application/json">${escapeScriptJson(payloadMap)}</script>
  <script>
    (function () {
      const modules = JSON.parse(document.getElementById('modulesData').textContent);
      const cards = Array.from(document.querySelectorAll('#modulesGrid .module-card'));
      const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
      const searchInput = document.getElementById('searchInput');
      const resultCount = document.getElementById('resultCount');
      const emptyState = document.getElementById('emptyState');
      const resetBtn = document.getElementById('resetFiltersBtn');
      const modal = document.getElementById('readerModal');
      const modalCode = document.getElementById('modalCode');
      const modalMeta = document.getElementById('modalMeta');
      const modalTitle = document.getElementById('modalTitle');
      const modalSummary = document.getElementById('modalSummary');
      const modalPre = document.getElementById('modalPre');
      const modalGithub = document.getElementById('modalGithub');
      const modalCopyBtn = document.getElementById('modalCopyBtn');
      const modalCloseBtn = document.getElementById('modalCloseBtn');

      let activeTrack = 'all';
      let openModId = null;

      function applyFilters() {
        const query = (searchInput.value || '').toLowerCase().trim();
        let visible = 0;
        cards.forEach((card) => {
          const tracks = card.getAttribute('data-tracks') || '';
          const blob = card.getAttribute('data-search') || '';
          const matchTrack = activeTrack === 'all' || tracks.includes(activeTrack);
          const matchQuery = !query || blob.includes(query);
          const show = matchTrack && matchQuery;
          card.style.display = show ? 'flex' : 'none';
          if (show) visible++;
        });
        resultCount.textContent = 'Menampilkan ' + visible + ' dari ' + cards.length + ' modul';
        emptyState.classList.toggle('visible', visible === 0);
      }

      tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTrack = btn.getAttribute('data-track') || 'all';
          tabButtons.forEach((b) => {
            const selected = b === btn;
            b.classList.toggle('active', selected);
            b.setAttribute('aria-selected', selected ? 'true' : 'false');
          });
          applyFilters();
        });
      });

      searchInput.addEventListener('input', applyFilters);
      resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        tabButtons[0].click();
        searchInput.focus();
      });

      async function copyModule(id, btn) {
        const mod = modules[id];
        if (!mod) return;
        try {
          await navigator.clipboard.writeText(mod.content);
          const prev = btn.textContent;
          btn.textContent = 'Tersalin';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = prev;
            btn.classList.remove('copied');
          }, 1800);
        } catch (err) {
          console.error('Clipboard copy failed:', err);
        }
      }

      function openModal(id) {
        const mod = modules[id];
        if (!mod) return;
        openModId = id;
        modalCode.textContent = mod.code;
        modalMeta.textContent = mod.trackLabel + ' · ' + mod.sourceFile;
        modalTitle.textContent = mod.title;
        modalSummary.textContent = mod.summary;
        modalPre.textContent = mod.content;
        modalGithub.href = mod.githubUrl;
        modal.classList.add('open');
        modalCloseBtn.focus();
      }

      function closeModal() {
        modal.classList.remove('open');
        openModId = null;
      }

      document.addEventListener('click', (event) => {
        const copyBtn = event.target.closest('[data-copy-id]');
        if (copyBtn) {
          copyModule(copyBtn.getAttribute('data-copy-id'), copyBtn);
          return;
        }
        const openBtn = event.target.closest('[data-open-id]');
        if (openBtn) {
          openModal(openBtn.getAttribute('data-open-id'));
        }
      });

      modalCopyBtn.addEventListener('click', () => {
        if (openModId) copyModule(openModId, modalCopyBtn);
      });
      modalCloseBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
      });
    })();
  </script>
</body>
</html>
`;
}

const modules = loadModules();
const html = renderHtml(modules);
fs.writeFileSync(OUTPUT_PATH, html, 'utf8');
console.log(`[build-portal] Generated index.html with ${modules.length} modules (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB).`);
