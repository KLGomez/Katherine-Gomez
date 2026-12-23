import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

assert.match(readFileSync('next.config.ts', 'utf8'), /output:\s*['"]export['"]/,
  'The static Amplify app needs Next.js to export HTML and assets');
assert.match(readFileSync('amplify.yml', 'utf8'), /baseDirectory:\s*out\b/,
  'Amplify must publish the export instead of the former Vite dist folder');

const slugs = ['medora', 'codescribe-ai', 'evengo', 'gitsos', 'gogym', 'presupuestapp'];
const home = readFileSync('out/index.html', 'utf8');
assert.match(home, /data-lang="es"/);
assert.match(home, /data-lang="en"/);
for (const slug of slugs) {
  const page = readFileSync(`out/projects/${slug}/index.html`, 'utf8');
  assert.match(page, /<h1[ >]/);
  assert.match(page, /data-lang="en"/);
}
for (const cv of ['CV_Katherine_Gomez.pdf', 'CV_Katherine_Gomez_en.pdf']) {
  const path = `out/cv/${cv}`;
  assert.ok(existsSync(path));
  assert.equal(readFileSync(path).subarray(0, 4).toString(), '%PDF');
}
console.log('Verified static index, ES/EN controls, six cases and both CVs.');
