import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const prefix='/becema-maket/';
const html=fs.readFileSync('docs/index.html','utf8');
for(const [,url] of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) {
  assert(url.startsWith(prefix),`Asset outside repository: ${url}`);
  assert(fs.existsSync(path.join('docs',url.slice(prefix.length))),`Missing asset: ${url}`);
}
for(const file of fs.readdirSync('public/images')) {
  assert(fs.existsSync(path.join('docs/images',file)),`Missing product image: ${file}`);
}
fs.writeFileSync('docs/.nojekyll','');
console.log('GitHub Pages build ready: docs/index.html, assets, images and .nojekyll.');
