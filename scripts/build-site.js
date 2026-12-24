#!/usr/bin/env node
'use strict';

/*
 * build-site.js — build the tutorial site that CI deploys to GitHub Pages.
 *
 * Copies the page, screenshot and sitemap from docs/ into dist/site/, and
 * replaces the ADSENSE comment in the page with the tag set in docs/site.json.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const docs = path.join(root, 'docs');

function adsenseTag({ enabled, client }) {
  if (typeof enabled !== 'boolean') {
    throw new TypeError('docs/site.json: adsense.enabled must be true or false.');
  }
  if (!enabled) return '';
  if (!/^ca-pub-\d{16}$/.test(client)) {
    throw new TypeError('docs/site.json: adsense.client must be ca-pub- followed by 16 digits.');
  }
  return `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`;
}

function buildSite(out) {
  const { adsense } = JSON.parse(fs.readFileSync(path.join(docs, 'site.json'), 'utf8'));
  const page = fs.readFileSync(path.join(docs, 'index.html'), 'utf8');

  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(
    path.join(out, 'index.html'),
    page.replace('<!-- ADSENSE -->', adsenseTag(adsense))
  );
  for (const file of ['popup.png', 'sitemap.xml']) {
    fs.copyFileSync(path.join(docs, file), path.join(out, file));
  }
}

if (require.main === module) {
  const out = path.join(root, 'dist', 'site');
  buildSite(out);
  console.log(`Built ${path.relative(root, out)}`);
}

module.exports = { adsenseTag, buildSite };
