'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { adsense } = require('../docs/site.json');
const { adsenseTag, buildSite } = require('../scripts/build-site');

describe('tutorial site', () => {
  test('adds the AdSense tag only when it is enabled with a valid client ID', () => {
    const client = 'ca-pub-1234567890123456';
    expect(adsenseTag({ enabled: true, client })).toContain(`adsbygoogle.js?client=${client}"`);
    expect(adsenseTag({ enabled: false, client })).toBe('');
    expect(() => adsenseTag({ enabled: 'false', client })).toThrow('adsense.enabled');
    expect(() => adsenseTag({ enabled: true, client: 'pub-123' })).toThrow('adsense.client');
  });

  test('publishes the page with the configured ads and a sitemap of its canonical URL', () => {
    const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tutorial-site-'));
    try {
      buildSite(out);
      const page = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
      const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
      const [, canonical] = page.match(/<link rel="canonical" href="([^"]+)"/);

      expect(page.includes('adsbygoogle.js')).toBe(adsense.enabled);
      expect(sitemap).toContain(`<loc>${canonical}</loc>`);
    } finally {
      fs.rmSync(out, { recursive: true, force: true });
    }
  });
});
