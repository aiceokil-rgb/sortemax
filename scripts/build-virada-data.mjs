// Especial Mega da Virada (app, painel p-vir): tabela das Viradas a partir de data/detalhes.json (Caixa) [KIL 1204]
// node scripts/build-virada-data.mjs  → reescreve o bloco /*VIRADA:START*/ … /*VIRADA:END*/ em index.html
// Virada = sorteio de 31/12 a partir de 2008, ou de 01/01 (edição do ano anterior, ex.: 2955 = 01/01/2026 → Virada 2025).
// Depois de cada Virada nova: rodar este script, subir o cache do sw.js e publicar.
import { readFile, writeFile } from 'node:fs/promises';

const det = JSON.parse(await readFile('data/detalhes.json', 'utf8'));
const draws = JSON.parse(await readFile('data/megasena.json', 'utf8')).draws; // 추첨 순서(o)가 아직 없는 회차는 번호만 여기서
const rows = [];
for (const [c, v] of Object.entries(det)) {
  const [dd, mm, yy] = v.d.split('/').map(Number);
  let y = null;
  if (dd === 31 && mm === 12 && yy >= 2008) y = yy;
  else if (dd === 1 && mm === 1 && yy >= 2009) y = yy - 1;
  const z = Array.isArray(v.o) && v.o.length === 6 ? v.o : draws[c];
  if (y === null || !Array.isArray(z) || z.length !== 6) continue;
  const sena = v.r && v.r[0] ? v.r[0] : [0, 0];
  rows.push({ c: Number(c), y, d: v.d, n: z.slice().sort((a, b) => a - b), w: sena[0], p: sena[1] });
}
rows.sort((a, b) => a.c - b.c);
const block = '/*VIRADA:START*/var VIRADA=' + JSON.stringify(rows) + ';/*VIRADA:END*/';
const html = await readFile('index.html', 'utf8');
const re = /\/\*VIRADA:START\*\/[\s\S]*?\/\*VIRADA:END\*\//;
if (!re.test(html)) throw new Error('bloco VIRADA não encontrado em index.html');
await writeFile('index.html', html.replace(re, block));
console.log('virada-data: ' + rows.length + ' Viradas (' + rows[0].y + '–' + rows[rows.length - 1].y + ')');
