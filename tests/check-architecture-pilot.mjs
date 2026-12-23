import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const detail = readFileSync('src/components/projects/ProjectDetailContent.tsx', 'utf8');
assert.match(detail, /<ProjectArchitecture\b/, 'All additional cases must use their own architecture graphs.');
assert.match(detail, /<CodeScribeArchitecture\b/, 'Keep the reviewed CodeScribe implementation.');
if (process.argv.includes('--source-only')) process.exit(0);

const html = (p) => readFileSync(p, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
const home = html('out/index.html');
const expected = {
  'codescribe-ai': ['Síntesis directa', 'Análisis en paralelo'],
  evengo: ['Gemini', 'Groq', 'Respuesta estática'],
  gitsos: ['Gemini', 'Sin conexión', 'Confirmación humana'],
  medora: ['Recordatorio', 'Solo lectura', 'Revisión profesional'],
  presupuestapp: ['localStorage', 'Supabase', 'Fusión de tres vías', 'Delta Sync', 'Revisar'],
  gogym: ['MongoDB', 'Queda cupo', 'Sin cupo'],
};
for (const [slug, labels] of Object.entries(expected)) {
  const detail = html(`out/projects/${slug}/index.html`);
  assert.equal((home.match(new RegExp(`data-architecture-card="${slug}"`, 'g'))??[]).length, 1);
  assert.equal((detail.match(new RegExp(`data-architecture-tour="${slug}"`, 'g'))??[]).length, 1);
  assert.match(detail, /Ver recorrido/);
  assert.match(detail, /data-mobile-lanes/);
  assert.match(detail, /data-tour-step="0"/, 'No tour should start automatically.');
  for (const label of labels) assert.ok(detail.toLowerCase().includes(label.toLowerCase()), `${slug}: missing ${label}`);
}
console.log('Six distinct architecture tours, opt-in controls and mobile lanes verified in the export.');
