const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

test('security headers, SEO files and 404 exist', () => {
  const vercel = JSON.parse(read('vercel.json'));
  const keys = vercel.headers.flatMap((h) => h.headers.map((x) => x.key));
  for (const k of ['X-Content-Type-Options', 'Referrer-Policy', 'X-Frame-Options', 'Permissions-Policy', 'Content-Security-Policy', 'Cache-Control']) {
    assert.ok(keys.includes(k), `missing header ${k}`);
  }
  assert.match(read('robots.txt'), /Sitemap:/);
  assert.match(read('sitemap.xml'), /lawmain-kappa\.vercel\.app/);
  assert.match(read('404.html'), /Page Not Found/);
});

test('every page has canonical, OG, terms, privacy disclosure, analytics', () => {
  for (const page of ['index.html', 'practice-areas.html', 'philosophy.html', 'engagement.html', 'contact.html']) {
    const html = read(page);
    assert.match(html, /rel="canonical"/, page);
    assert.match(html, /property="og:title"/, page);
    assert.match(html, /id="termsModal"/, page);
    assert.match(html, /does not store your form details/, page);
    assert.match(html, /_vercel\/insights\/script\.js/, page);
  }
  assert.match(read('index.html'), /application\/ld\+json/);
  assert.doesNotMatch(read('js/app.js'), /innerHTML = `<span[^`]*\$\{/);
});
