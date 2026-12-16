import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const detail = readFileSync('src/components/projects/ProjectDetailContent.tsx', 'utf8');
assert.match(detail, /<CodeScribeArchitecture\b/, 'The approved pilot must be used in the CodeScribe case.');
if (process.argv.includes('--source-only')) process.exit(0);

const staticHtml = (p) => readFileSync(p, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
const home = staticHtml('out/index.html');
const code = staticHtml('out/projects/codescribe-ai/index.html');
assert.equal((home.match(/data-architecture-card="codescribe-ai"/g) ?? []).length, 1);
assert.equal((code.match(/data-architecture-tour="codescribe-ai"/g) ?? []).length, 1);
assert.match(code, /Ver recorrido/);
assert.match(code, /Síntesis directa/);
assert.match(code, /Análisis en paralelo/);
assert.match(code, /data-mobile-lanes/);
assert.match(code, /data-tour-step="0"/, 'Nothing highlights automatically on entry.');
for (const slug of ['evengo', 'gitsos', 'medora', 'gogym']) {
  assert.doesNotMatch(staticHtml(`out/projects/${slug}/index.html`), /data-architecture-tour/);
}
console.log('The CodeScribe-only pilot is statically available with mobile lanes and an opt-in tour.');
