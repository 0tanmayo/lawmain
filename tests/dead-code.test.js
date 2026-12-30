const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('all local JavaScript files are referenced by an HTML page', () => {
    const root = path.join(__dirname, '..');
    const htmlFiles = fs.readdirSync(root)
        .filter(file => file.endsWith('.html'));
    const referencedScripts = new Set();

    htmlFiles.forEach(file => {
        const source = fs.readFileSync(path.join(root, file), 'utf8');
        [...source.matchAll(/<script[^>]+src="(js\/[^"]+\.js)"/g)]
            .forEach(match => referencedScripts.add(match[1]));
    });

    const localScripts = fs.readdirSync(path.join(root, 'js'))
        .filter(file => file.endsWith('.js'))
        .map(file => `js/${file}`);
    const unreferencedScripts = localScripts.filter(file => !referencedScripts.has(file));

    assert.deepEqual(unreferencedScripts, []);
});
