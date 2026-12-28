const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('site/index.html', 'utf8');
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate id');
for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (ref.startsWith('#')) assert(ids.includes(ref.slice(1)), ref);
  else if (!ref.startsWith('https://')) assert(fs.statSync('site/' + ref).size > 0, ref);
}
const images = html.match(/<img [^>]+>/g) || [];
assert.equal(images.length, 3);
for (const img of images) assert.match(img, /alt="[^"]+"/);
for (const key of ['a','b','c']) assert(ids.includes('project-' + key));
console.log('OK: local files, anchors, 3 photos with alt text, 3 projects');
