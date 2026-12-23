import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const explorer = readFileSync('src/components/projects/ProjectsExplorer.tsx', 'utf8');
assert.match(explorer, /data-project-showcase/, 'The home page needs a single, equal-weight showcase.');
assert.match(explorer, /<ProjectFlowPreview /, 'Use one preview component and keep deep-dive diagrams independent.');
const css = readFileSync('src/components/projects/ProjectShowcase.module.css', 'utf8');
assert.doesNotMatch(css, /#[\da-f]{3,8}\b|font-family:(?!\s*var\(--font-(?:body|display)\))/i, 'Use the existing palette and font tokens.');
if (process.argv.includes('--source-only')) process.exit(0);
const home = readFileSync('out/index.html', 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
assert.equal((home.match(/data-project-showcase/g) ?? []).length, 1);
for (const slug of ['codescribe-ai', 'evengo', 'gitsos', 'medora', 'gogym', 'presupuestapp']) {
  assert.equal((home.match(new RegExp(`data-architecture-card="${slug}"`, 'g')) ?? []).length, 1);
  assert.ok(home.includes(`href="/projects/${slug}/"`), `Missing case link: ${slug}`);
}
assert.equal((home.match(/data-home-flow-layout="parallel"/g) ?? []).length, 2);
assert.equal((home.match(/data-home-flow-layout="fallback"/g) ?? []).length, 1);
assert.equal((home.match(/data-home-flow-layout="branch"/g) ?? []).length, 3);
console.log('Six equal-weight previews use shared site tokens and link to the original case studies.');
