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
    assert.match(section, /Challan Disposed Off/);
    assert.match(section, /<details/);
    assert.doesNotMatch(section, /reasonable prices/);
});
