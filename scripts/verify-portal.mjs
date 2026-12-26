#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CATALOG_PATH = path.join(ROOT, 'catalog.json');
const HTML_PATH = path.join(ROOT, 'index.html');

const ABS_LOCAL_PATH_REGEX = /(\/Users\/[a-z0-9._-]+|file:\/\/)/i;
const LEGACY_SLOP_REGEX = /(kirana|cdn\.tailwindcss\.com|🌱|🎁|📋|🔍|prompt sakti|suruhbot)/i;
const TRANSLATED_JARGON_REGEX =
  /(siap produksi|sistem produksi|tanpa koding|tidak bisa koding|pratinjau|antarmuka|sistem perangkat lunak)/i;

function fail(msg) {
  console.error(`[verify-portal] FAIL: ${msg}`);
  process.exit(1);
}

const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
if (catalog.length !== 29) {
  fail(`Expected 29 modules in catalog.json, found ${catalog.length}`);
}

for (let i = 0; i < catalog.length; i++) {
  if (catalog[i].num !== i + 1) {
    fail(`Catalog out of order at index ${i}: expected #${i + 1}, got #${catalog[i].num}`);
  }
  const srcPath = path.join(ROOT, catalog[i].folder, catalog[i].sourceFile);
  if (!fs.existsSync(srcPath)) {
    fail(`Missing source file for #${catalog[i].num}: ${srcPath}`);
  }
}

const html = fs.readFileSync(HTML_PATH, 'utf8');
const dataMatch = html.match(/<script id="modulesData" type="application\/json">([\s\S]*?)<\/script>/);
if (!dataMatch) {
  fail('Missing embedded modulesData JSON in index.html');
}
const embedded = JSON.parse(dataMatch[1]);
if (Object.keys(embedded).length !== 29) {
  fail(`Expected 29 embedded payloads in index.html, found ${Object.keys(embedded).length}`);
}

for (const item of catalog) {
  const id = `mod-${String(item.num).padStart(2, '0')}`;
  const mod = embedded[id];
  if (!mod || !mod.content || mod.content.length < 40) {
    fail(`Embedded content missing or truncated for ${id}`);
  }
  if (mod.content.endsWith('disk') || mod.content.endsWith('anal') || mod.content.endsWith('Nyalak')) {
    fail(`Truncated legacy snippet detected in ${id}`);
  }
}

// Check all target="_blank" links have rel="noopener noreferrer"
const anchors = html.match(/<a\b[^>]*>/g) ?? [];
for (const tag of anchors) {
  if (tag.includes('target="_blank"')) {
    if (!tag.includes('noopener') || !tag.includes('noreferrer')) {
      fail(`Anchor missing rel="noopener noreferrer": ${tag}`);
    }
  }
}

// Scan markdown, prompt, catalog, scripts, and HTML files for hygiene
const scanFiles = [HTML_PATH, CATALOG_PATH, path.join(ROOT, 'README.md')];
for (const item of catalog) {
  const dir = path.join(ROOT, item.folder);
  for (const name of fs.readdirSync(dir)) {
    if (name.endsWith('.md') || name.endsWith('.txt') || name.endsWith('.sh')) {
      scanFiles.push(path.join(dir, name));
    }
  }
}

for (const file of scanFiles) {
  const rel = path.relative(ROOT, file);
  const text = fs.readFileSync(file, 'utf8');
  const absPath = text.match(ABS_LOCAL_PATH_REGEX);
  if (absPath) {
    fail(`Local host path leak in ${rel}: matched "${absPath[0]}"`);
  }
  const slop = text.match(LEGACY_SLOP_REGEX);
  if (slop) {
    fail(`Legacy slop / persona remnant in ${rel}: matched "${slop[0]}"`);
  }
  const jargon = text.match(TRANSLATED_JARGON_REGEX);
  if (jargon) {
    fail(`Translated tech jargon in ${rel}: matched "${jargon[0]}"`);
  }
}

console.log('[verify-portal] PASS: 29 modules ordered #01-#29, zero truncation, zero legacy slop, hygiene clean.');
