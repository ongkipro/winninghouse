#!/usr/bin/env node
/**
 * Automated SEO & Image Invariant Gate (`scripts/seo-audit.mjs`)
 * Verifies:
 * 1. Title length: 55–70 chars, no `|` or `—` separator, unique across pages
 * 2. Meta description length: 120–155 chars, ends with `.`, unique across pages
 * 3. Author & Publisher meta tags present
 * 4. Canonical link present
 * 5. Content `<img>` sources are `.webp` and have `alt` length 10–125 chars
 * 6. At most 1 WhatsApp (`wa.me`) link per page
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('❌ dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

const decodeHtml = (str) =>
  str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

const htmlFiles = walk(DIST_DIR);
const titles = new Map();
const descs = new Map();
const errors = [];

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file);
  const html = fs.readFileSync(file, 'utf-8');

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch) {
    errors.push(`${rel}: missing <title>`);
  } else {
    const title = decodeHtml(titleMatch[1].trim());
    if (title.length < 55 || title.length > 70) {
      errors.push(`${rel}: title length ${title.length} outside 55-70 ("${title}")`);
    }
    if (title.includes('|') || title.includes('—')) {
      errors.push(`${rel}: title contains forbidden separator | or — ("${title}")`);
    }
    if (titles.has(title)) {
      errors.push(`${rel}: duplicate title with ${titles.get(title)}`);
    }
    titles.set(title, rel);
  }

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i);
  if (!descMatch) {
    errors.push(`${rel}: missing meta description`);
  } else {
    const desc = decodeHtml(descMatch[1].trim());
    if (desc.length < 120 || desc.length > 155) {
      errors.push(`${rel}: meta description length ${desc.length} outside 120-155 ("${desc}")`);
    }
    if (!desc.endsWith('.')) {
      errors.push(`${rel}: meta description does not end with a full stop`);
    }
    if (descs.has(desc)) {
      errors.push(`${rel}: duplicate meta description with ${descs.get(desc)}`);
    }
    descs.set(desc, rel);
  }

  if (!/<meta\s+name=["']author["']/i.test(html)) {
    errors.push(`${rel}: missing <meta name="author">`);
  }
  if (!/<meta\s+name=["']publisher["']/i.test(html)) {
    errors.push(`${rel}: missing <meta name="publisher">`);
  }
  if (!/<link\s+rel=["']canonical["']/i.test(html)) {
    errors.push(`${rel}: missing <link rel="canonical">`);
  }

  // Check content <img> tags
  const imgRegex = /<img\b[^>]*>/gi;
  const imgs = html.match(imgRegex) || [];
  for (const imgTag of imgs) {
    const srcM = imgTag.match(/src=["']([^"']+)["']/i);
    const altM = imgTag.match(/alt=["']([^"']*)["']/i);
    const src = srcM ? srcM[1] : '';
    const alt = altM ? decodeHtml(altM[1].trim()) : '';

    if (!src.endsWith('.webp')) {
      errors.push(`${rel}: <img> src "${src}" is not .webp`);
    }
    if (alt.length < 10 || alt.length > 125) {
      errors.push(`${rel}: <img> alt length ${alt.length} outside 10-125 ("${alt}")`);
    }
  }

  // Check WhatsApp CTA count (Owner Invariant: at most 1 per page)
  const waLinks = html.match(/href=["']https:\/\/wa\.me\/[^"']+["']/gi) || [];
  if (waLinks.length > 1) {
    errors.push(`${rel}: found ${waLinks.length} wa.me links (max 1 allowed per page)`);
  }
}

console.log(`SEO & IMAGE INVARIANT AUDIT (${htmlFiles.length} pages checked)`);
if (errors.length > 0) {
  for (const err of errors) {
    console.error(`  ❌ ${err}`);
  }
  process.exit(1);
}

for (const [title, rel] of titles.entries()) {
  console.log(`  ✅ ${rel} -> Title (${title.length} chars): "${title}"`);
}
console.log('✅ All SEO, Image WebP/ALT, and Single-WhatsApp-CTA gates PASSED.');
