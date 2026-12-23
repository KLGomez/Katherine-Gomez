import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const home = readFileSync('out/index.html', 'utf8');
const homeVisible = home.split('<script')[0] + home.replace(/<script[\s\S]*?<\/script>/g, '');
const links = [...homeVisible.matchAll(/href="\/projects\/([a-z-]+)\/?"/g)].map((x) => x[1]);
assert.deepEqual([...new Set(links)].slice(0, 3), ['codescribe-ai', 'evengo', 'gitsos']);
assert.match(home, /Construyo agentes de IA y aplicaciones que automatizan procesos reales/);
assert.match(home, /https:\/\/main\.dlvfp8cjtgcej\.amplifyapp\.com\/images\/og-cover\.png/);
for (const slug of ['codescribe-ai','evengo','gitsos','medora','gogym', 'presupuestapp']) {
  const page = readFileSync(`out/projects/${slug}/index.html`, 'utf8');
  assert.match(page, /data-case-overview/);
  assert.match(page, /Mi aporte/);
  if (slug === 'presupuestapp') {
    const visible = page.replace(/<script[\s\S]*?<\/script>/g, '');
    assert.match(visible, /Finanzas colaborativas/);
    assert.doesNotMatch(visible, /68 pruebas|PGlite/);
    assert.match(visible, /Delta Sync/);
    assert.ok(visible.includes('https://planner-presupuestapp.vercel.app/'));
    assert.doesNotMatch(visible, /El próximo paso es sincronizar cada movimiento/);
  }
  assert.doesNotMatch(page, /https:\/\/github\.com\/KLGomez\/(?:Medora-back|CORA-AI-service|GoGYM-back|GoGYM-front)/);
}
for (const file of ['CV_Katherine_Gomez.pdf','CV_Katherine_Gomez_en.pdf']) {
  assert.equal(readFileSync(`out/cv/${file}`).subarray(0,4).toString(), '%PDF');
}
console.log('Portfolio content: featured order, social image, case summaries, public links and both CVs.');

const seenFlows = [...homeVisible.matchAll(/data-project-flow="([^"]+)"/g)].map((match) => match[1]);
assert.deepEqual(seenFlows, ['codescribe-ai','evengo','gitsos','medora','gogym', 'presupuestapp'],
  'Exactly one flow diagram is required on each project card');
for (const slug of seenFlows) {
  const detail = readFileSync(`out/projects/${slug}/index.html`, 'utf8')
    .replace(/<script[\s\S]*?<\/script>/g, '');
  assert.deepEqual([...detail.matchAll(/data-project-flow="([^"]+)"/g)].map((match) => match[1]), [slug],
    'The same project flow must appear exactly once on the case page');
  assert.doesNotMatch(detail, /<img\b/, 'Cases must use flow diagrams, not screenshots');
}
assert.doesNotMatch(homeVisible, /\/(?:gitsos\.jpg|evengo\.jpg|gogym\.jpg|codescribe-demo\.webp)/);
console.log('Uniform flow diagrams on six cards and six case pages; no project screenshots.');
