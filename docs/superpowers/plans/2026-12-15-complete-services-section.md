# Complete Services Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the complete 25-service portfolio from the supplied image to the existing Practice Area Explorer page without adding a new runtime dependency.

**Architecture:** Keep the portfolio static in `practice-areas.html`, immediately after the existing interactive practice dashboard. Reuse the page's existing Tailwind utility classes and shared glassmorphism styles; use a Node built-in test to pin the exact service names, order, responsive grid, and copy.

**Tech Stack:** Static HTML, Tailwind CSS CDN, shared `css/styles.css`, Node.js built-in `node:test`.

**Spec:** Supplied attached image `Pasted Image.png`; project-wide constraints in `NML_Website_Requirements_and_Future_Roadmap.md`.

## Global Constraints

- Preserve the existing static multi-page architecture and shared Tailwind CDN setup.
- Keep the objective factual tone; do not add superlatives or guarantees.
- Do not display public fees or add e-commerce checkout.
- Preserve BCI Rule 36 compliance and existing confidentiality language.
- Use the exact 25 service names and order from the supplied image.
- Keep the section responsive: one column on narrow screens and two columns from the `sm` breakpoint.
- The workspace currently has no Git repository, so the commit step is a no-op and must be recorded as skipped.

## Review Focus

- Exact 25-item coverage and order: `tests/services-section.test.js` asserts the complete ordered array.
- Ampersands and punctuation: the test asserts exact `&amp;`, `(GST Return)`, `(LOE)`, `(BSA)`, and `(Business Related)` strings.
- Duplicate or missing services: the ordered-array assertion fails on either condition.
- Narrow-screen readability: the test pins `grid-cols-1 sm:grid-cols-2` on the service list.
- Intro and closing copy: the test pins the supplied Charter/Advocate intro and the factual closing line.

---

### Task 1: Add the complete services portfolio

**Files:**
- Modify: `practice-areas.html` (insert a new static section after the existing `practice-areas` section and before `</main>`)
- Test: `tests/services-section.test.js`

**Interfaces:**
- Consumes: existing `practice-areas.html` page shell, shared Tailwind utility classes, and `css/styles.css`.
- Produces: a static `section#complete-services` containing exactly 25 `li[data-service-name]` entries; no JavaScript API is added.

- [x] **Step 1: Write the failing test**

Create `tests/services-section.test.js` with this exact test:

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('complete services section contains the requested 25-item portfolio', () => {
    const pagePath = path.join(__dirname, '..', 'practice-areas.html');
    const source = fs.readFileSync(pagePath, 'utf8');
    const sectionMatch = source.match(/<section id="complete-services"[\s\S]*?<\/section>/);

    assert.ok(sectionMatch, 'complete-services section is missing');
    const section = sectionMatch[0];
    const names = [...section.matchAll(/data-service-name="([^"]+)"/g)]
        .map(match => match[1]);

    assert.deepEqual(names, [
        'Bookkeeping and Accounting.',
        'Goods and Services Tax Return Filing (GST Return).',
        'Income Tax Return filing (ITR).',
        'Statutory Audits.',
        'Income Tax Audits.',
        'GST Audits.',
        'TDS Return Filing.',
        'Income Tax Assessment and GST Assessment.',
        'Appeal before Appellate authority (GST) and GST Appellate Tribunal.',
        'Company Incorporation and LLP formation.',
        'Assistance in winding up / striking off the name from Registrar of companies (ROC).',
        'Preparation and filing of various forms with the Registrar of companies.',
        'Appeal before commissioner of Income Tax (Appeals) and Income Tax Appellate Tribunal.',
        'Certification.',
        'Tax Planning.',
        'All type of contracts, agreements &amp; compliances.',
        'Other ancillary works, legal &amp; paralegal services.',
        'Business support services agreement (BSA).',
        'Letter of Engagement (LOE).',
        'Leave &amp; License Agreements.',
        'All Type of Legal Cases in Courts.',
        'All Type of Legal Cases in Tribunals.',
        'Market Research Reports (Business Related).',
        'Food Licenses and Registrations.',
        'Drugs &amp; Cosmetics Licenses and Registrations.'
    ]);
    assert.match(section, /grid-cols-1 sm:grid-cols-2/);
    assert.match(section, /We are Chartered Accountants &amp; Advocates having experience in serving clients from various industries, such as Pharmaceuticals, Retail &amp; Wholesale Trading, IT, Hospitals, Schools etc\. We provide full range services but not limited to:/);
    assert.match(section, /We provide our services at reasonable prices\./);
});
```

- [x] **Step 2: Run the test to verify it fails**

Run: `node --test tests/services-section.test.js`

Expected: FAIL with `complete-services section is missing`.

- [x] **Step 3: Implement `section#complete-services` in `practice-areas.html`**

Insert the section immediately after the existing `section#practice-areas` closes and before the existing `</main>`.

Use:

- `id="complete-services"`
- Heading: `Complete Services`
- Intro: `We are Chartered Accountants & Advocates having experience in serving clients from various industries, such as Pharmaceuticals, Retail & Wholesale Trading, IT, Hospitals, Schools etc. We provide full range services but not limited to:`
- A responsive `grid grid-cols-1 sm:grid-cols-2` list
- One `li data-service-name="..."` per exact test value
- Closing: `We provide our services at reasonable prices.`
- Existing `legal-glass-elevated`, `border-brass`, `text-parchment`, `text-brass`, and `font-serif` utility patterns

Do not add JavaScript behavior or a new stylesheet; the list is static.

- [x] **Step 4: Run the test to verify it passes**

Run: `node --test tests/services-section.test.js`

Expected: PASS with 1 test passed.

- [x] **Step 5: Record repository status** — Git commit skipped because the workspace is not a Git repository.

Run: `git add tests/services-section.test.js practice-areas.html ; git commit -m "feat: add complete services section"`

Expected: SKIPPED because the current workspace is not a Git repository. Record that limitation in the completion summary instead of fabricating a commit.

## Self-Review

- Spec coverage: The 25-item image list is pinned in the test and rendered in the section. Existing project constraints are preserved by using static HTML and shared styles.
- Step scan: The test step defines the exact assertions, the implementation step defines the exact section contract and copy, and verification defines the command and pass result.
- Type consistency: The test's `data-service-name` values match the exact list rendered by the HTML section; no JavaScript interfaces are introduced.
- Review Focus: The five focus lines are each pinned by assertions in Task 1.
- Proportion: This plan contains one task because the change is one static section with one test cycle.