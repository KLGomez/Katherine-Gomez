import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const home = readFileSync('out/index.html', 'utf8');
const homeVisible = home.split('<script')[0] + home.replace(/<script[\s\S]*?<\/script>/g, '');
const links = [...homeVisible.matchAll(/href="\/projects\/([a-z-]+)\/?"/g)].map((x) => x[1]);
assert.deepEqual([...new Set(links)].slice(0, 3), ['codescribe-ai', 'evengo', 'gitsos']);
assert.match(home, /Construyo agentes de IA y aplicaciones que automatizan procesos reales/);
assert.match(home, /https:\/\/main\.dlvfp8cjtgcej\.amplifyapp\.com\/images\/og-cover\.png/);
for (const slug of ['codescribe-ai','evengo','gitsos','medora','gogym']) {
  const page = readFileSync(`out/projects/${slug}/index.html`, 'utf8');
  assert.match(page, /data-case-overview/);
  assert.match(page, /Mi aporte/);
  assert.doesNotMatch(page, /https:\/\/github\.com\/KLGomez\/(?:Medora-back|CORA-AI-service|GoGYM-back|GoGYM-front)/);
}
for (const file of ['CV_Katherine_Gomez.pdf','CV_Katherine_Gomez_en.pdf']) {
  assert.equal(readFileSync(`out/cv/${file}`).subarray(0,4).toString(), '%PDF');
}
console.log('Portfolio content: featured order, social image, case summaries, public links and both CVs.');
