const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const pages = ['index.html', 'practice-areas.html', 'philosophy.html', 'engagement.html', 'contact.html'];

test('every page has skip link, main landmark id and dark FOUC guard', () => {
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /class="skip-link"/, page);
    assert.match(html, /<main id="main-content"/, page);
    assert.match(html, /color-scheme:dark/, page);
    assert.equal((html.match(/<h1/g) || []).length, 1, `${page} must have one h1`);
  }
});

test('css has focus-visible, tap targets, iOS input size, reduced motion', () => {
  const css = read('css/styles.css');
  assert.match(css, /:focus-visible/);
  assert.match(css, /min-height: 2\.5rem/);
  assert.match(css, /font-size: 16px !important/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /scroll-padding-top/);
});

test('dead triage/readiness code removed, menu/modal a11y present', () => {
  const js = read('js/app.js');
  assert.doesNotMatch(js, /triageData|calculateReadiness|runTriage/);
  assert.match(js, /closeMobileMenu/);
  assert.match(js, /aria-pressed/);
  assert.match(js, /formPhoneError/);
});
