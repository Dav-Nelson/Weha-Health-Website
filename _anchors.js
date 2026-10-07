/* Temp validation script — checks in-page anchors resolve to real ids */
const fs = require('fs');

const pages = ['index.html', 'privacy.html', 'terms.html'];

for (const page of pages) {
    const html = fs.readFileSync(page, 'utf8');
    const ids = new Set();
    for (const m of html.matchAll(/\sid="([^"]+)"/g)) ids.add(m[1]);

    const missing = [];
    for (const m of html.matchAll(/href="#([^"]+)"/g)) {
        if (!ids.has(m[1])) missing.push(m[1]);
    }

    // local file links (e.g. privacy.html) must exist on disk
    const badFiles = [];
    for (const m of html.matchAll(/href="((?!https?:|mailto:|#|tel:)[^"]+)"/g)) {
        const target = m[1].split('#')[0];
        if (target && !fs.existsSync(target)) badFiles.push(m[1]);
    }

    console.log(
        page,
        '| ids:', ids.size,
        '| broken anchors:', missing.length ? [...new Set(missing)].join(', ') : 'NONE',
        '| missing files:', badFiles.length ? [...new Set(badFiles)].join(', ') : 'NONE'
    );
}