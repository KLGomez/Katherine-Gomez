import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Keep the test independent of any specific secret or example value.
const rules = [
  /\b(?:pass(?:word)?|admin)[_-]?\d{3,}\b/i,
  /\b(?:[A-Z][A-Z0-9]+_)+(?:SECRET|PASSWORD|SERVICE_KEY|API_KEY)\b/,
  /\bX-(?:Internal-(?:Service-)?(?:Key|Secret)|Doctor-Id)\b/i,
  /\b(?:[A-Za-z0-9]+_)+session["'\s\x60]*={2,3}\s*["']admin["']/i,
];
const source = [
  'src/data/portfolio.data.ts',
  'src/data/i18n.ts',
  'PORTFOLIO_MASTER_CONTENT.md',
  'TA_PORTFOLIO_AUDIT.md',
];
const staticText = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const name = join(dir, entry.name);
  return entry.isDirectory() ? staticText(name) : /\.(?:html|js|txt)$/.test(name) ? [name] : [];
});
const bundle = process.argv.includes('--source-only') ? [] : staticText('out');
if (!process.argv.includes('--source-only')) {
  assert.ok(existsSync('out/index.html') && bundle.length > 5, 'Run the static build before checking its output');
}
const hits = [...source, ...bundle].filter((file) => {
  const content = readFileSync(file, 'utf8');
  return rules.some((rule) => rule.test(content));
});
assert.ok(!hits.length, `Internal credential examples in public copy: ${hits.join(', ')}`);
console.log('No known credential examples or internal authentication identifiers in checked public files.');
