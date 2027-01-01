// Mega da Virada: calculadora de bolão + probabilidade por quantidade de números (6 a 20) — páginas estáticas para busca [1128 홍보 첫 주]
// node scripts/build-virada.mjs  → bolao/index.html, probabilidade/index.html, probabilidade/{6..20}-numeros/index.html
// Regras: sem promessa de prêmio (só "chance"), 18+, sem vínculo com a Caixa. Preço = C(n,6) × aposta simples.
import { writeFile, mkdir } from 'node:fs/promises';

const SITE = 'https://sortemax.duriup.com.br';
const PRICE = 6;               // R$ 6,00 aposta simples (Caixa, desde jul/2025) — o mesmo PRICE do app
const TOTAL = 50063860;        // C(60,6)
const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const odds = (n) => ({ price: C(n, 6) * PRICE, sena: TOTAL / C(n, 6), quina: TOTAL / (C(n, 5) * C(60 - n, 1)), quadra: TOTAL / (C(n, 4) * C(60 - n, 2)) });
const fmt = (x) => Math.round(x).toLocaleString('pt-BR');
const brl = (x) => 'R$ ' + x.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const N = Array.from({ length: 15 }, (_, i) => i + 6);

const CSS = `.calc{display:grid;gap:12px;min-width:0}.calc>*,.row2>*{min-width:0}.brand{white-space:nowrap}.calc label{display:flex;flex-direction:column;gap:4px;font-size:14px;color:var(--t2);font-weight:600}
.calc input,.calc select{width:100%;min-width:0;font:inherit;font-size:17px;padding:11px 12px;min-height:48px;border-radius:12px;border:1px solid #9fb3a8;background:var(--card);color:var(--t1)}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.out{display:grid;gap:8px;margin-top:4px}
.out div{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:var(--bg)}.out span{flex:1}.out b{font-size:18px;text-align:right;max-width:60%}
.out .big{background:#e2f7ec}.out .big b{color:var(--g2);font-size:22px}@media (prefers-color-scheme:dark){.out .big{background:#0f2d1d}.out .big b{color:#3fd68a}}
.wa{display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;border-radius:14px;background:#25d366;color:#04140b!important;font-weight:800;text-decoration:none;margin-top:6px}
.note{font-size:13px;color:var(--t3)}table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:9px 6px;border-bottom:1px solid var(--line);text-align:right}
th:first-child,td:first-child{text-align:left}th{color:var(--t2);font-size:13px}td a{display:inline-block;min-height:32px;line-height:32px}
.btns{display:flex;flex-wrap:wrap;gap:10px}.btns a{display:inline-flex;align-items:center;min-height:46px;padding:0 16px;border-radius:999px;font-weight:700;text-decoration:none}
.btns .b1{background:var(--g);color:#fff}.btns .b2{border:1px solid var(--line);color:var(--t1)}
details{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:10px 0}summary{font-weight:700;cursor:pointer;min-height:28px}`;

function shell({ path, title, desc, h1, crumb, body, faq, src }) {
  const url = SITE + path;
  const ld = faq ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })}</script>` : '';
  return `<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${SITE}/baixar/img/og.jpg?v=2">
<meta name="theme-color" content="#00a85a"><link rel="icon" href="/icons/icon-192.png">
<link rel="stylesheet" href="/resultado/r.css"><style>${CSS}</style>
<script src="/paginas-i18n.js?v=1"></script><script src="/kit/duriup-kit.js?v=1750"></script><script>DuriupKit.stats({app:'sortemax'});</script>
${ld}
</head><body>
<header class="top"><a class="brand" href="/bolao/"><img src="/icons/icon-192.png" alt="" width="34" height="34"><b>SorteMax</b> Virada</a><a class="open" href="/?utm_source=${src}&utm_medium=topo">Abrir o app</a></header>
<main><nav class="crumb"><a href="/">Início</a> › ${crumb}</nav><h1>${h1}</h1>
${body}
</main>
<section class="cta card" style="max-width:728px"><h2>Monte os jogos do bolão no SorteMax</h2>
<p>Gere os jogos, faça fechamentos e confira os resultados — grátis, sem cadastro e sem login.</p>
<p class="btns"><a class="b1" href="/?utm_source=${src}&utm_medium=cta">Usar o SorteMax grátis</a><a class="b2" href="/resultado/">Resultados da Mega-Sena</a></p></section>
<footer><p>Cálculo matemático com o preço oficial de ${brl(PRICE)} por aposta simples. Não é promessa de prêmio: cada sorteio é independente e o resultado é sorte. Confira regras, preços e prêmios em <a href="https://loterias.caixa.gov.br" rel="nofollow noopener">loterias.caixa.gov.br</a>.</p>
<p>O SorteMax é uma ferramenta gratuita da Duriup e não tem vínculo com a Caixa Econômica Federal. 18+ · Jogue com responsabilidade.</p>
<p><a href="/bolao/">Calculadora de bolão</a> · <a href="/probabilidade/">Probabilidade por número de dezenas</a> · <a href="/resultado/">Resultados</a> · <a href="/privacidade/">Privacidade</a></p></footer>
</body></html>
`;
}

// ── Bolão ──
const opts = N.slice(0, 10).map(n => `<option value="${n}"${n === 6 ? ' selected' : ''}>${n} números — ${brl(odds(n).price)} por jogo</option>`).join('');
const bolaoBody = `<p>Some o dinheiro do grupo, escolha quantos números cada jogo terá e veja quantos jogos dá para fazer, a chance do grupo e quanto cada cota recebe se o bolão ganhar.</p>
<section class="card"><div class="calc">
<div class="row2"><label>Pessoas (cotas)<input id="p" type="number" inputmode="numeric" min="1" max="1000" value="10"></label>
<label>Valor por pessoa (R$)<input id="v" type="number" inputmode="decimal" min="1" step="1" value="50"></label></div>
<label>Números em cada jogo<select id="n">${opts}</select></label>
<label>Prêmio estimado da Mega da Virada (R$, opcional)<input id="pr" type="text" inputmode="numeric" placeholder="ex.: 600.000.000"></label>
<div class="out" aria-live="polite">
<div><span>Dinheiro do bolão</span><b id="oT">—</b></div>
<div><span>Jogos que dá para fazer</span><b id="oJ">—</b></div>
<div><span>Sobra</span><b id="oS">—</b></div>
<div class="big"><span>Chance do grupo de acertar a Sena</span><b id="oC">—</b></div>
<div><span>Chance de Quina / Quadra (aprox.)</span><b id="oQ">—</b></div>
<div class="big"><span>Cada cota recebe, se o bolão ganhar sozinho</span><b id="oP">—</b></div>
</div>
<a class="wa" id="wa" href="#" target="_blank" rel="noopener">Enviar o cálculo pelo WhatsApp</a>
<p class="note">Chance aproximada, contando jogos sem combinações repetidas. O prêmio é dividido entre todos os ganhadores do concurso e pode ter impostos e tarifas — o valor acima é só a divisão por cota.</p>
</div></section>
<h2>Como funciona o cálculo</h2>
<p>Uma aposta simples de 6 números custa ${brl(PRICE)}. Um jogo com mais números custa o preço de todas as combinações de 6 que cabem nele: 7 números = 7 apostas (${brl(odds(7).price)}), 8 números = 28 apostas (${brl(odds(8).price)}). O total do bolão dividido pelo preço do jogo dá o número de jogos; a chance do grupo é a soma das chances de cada jogo.</p>
<p>Exemplo: 10 pessoas com R$ 50 = R$ 500. Com jogos de 6 números são 83 jogos (sobra R$ 2,00). A chance da Sena fica em cerca de 1 em ${fmt(TOTAL / 83)}. Se o prêmio for R$ 600 milhões e só o bolão acertar, cada cota recebe R$ 60 milhões.</p>
<p>Veja a tabela completa de <a href="/probabilidade/">probabilidade por quantidade de números</a>.</p>
<h2>Perguntas frequentes</h2>
<details><summary>É melhor fazer muitos jogos de 6 ou poucos jogos com mais números?</summary><p>Com o mesmo dinheiro, a chance da Sena é a mesma: um jogo de 7 números custa 7 apostas e vale 7 combinações. O que muda é a organização e as chances de Quina e Quadra.</p></details>
<details><summary>Quando é o sorteio da Mega da Virada?</summary><p>Na edição de 2026, a Caixa marcou as apostas até as 22h de 31 de dezembro e o sorteio para 1º de janeiro, às 11h (horário de Brasília). O prêmio não acumula: se ninguém acertar os 6 números, ele vai para quem acertar 5. Confira data e horário no site da Caixa.</p></details>
<details><summary>Esta calculadora aumenta a chance de ganhar?</summary><p>Não. Ela só mostra a conta: quantos jogos o dinheiro compra e qual é a chance matemática. Nenhum método garante prêmio.</p></details>`;
const faqB = [
  ['É melhor fazer muitos jogos de 6 ou poucos jogos com mais números?', 'Com o mesmo dinheiro, a chance da Sena é a mesma: um jogo de 7 números custa 7 apostas e vale 7 combinações. O que muda é a organização e as chances de Quina e Quadra.'],
  ['Quando é o sorteio da Mega da Virada?', 'Na edição de 2026, a Caixa marcou as apostas até as 22h de 31 de dezembro e o sorteio para 1º de janeiro, às 11h (horário de Brasília). O prêmio não acumula: se ninguém acertar os 6 números, ele vai para quem acertar 5. Confira data e horário no site da Caixa.'],
  ['Esta calculadora aumenta a chance de ganhar?', 'Não. Ela só mostra a conta: quantos jogos o dinheiro compra e qual é a chance matemática. Nenhum método garante prêmio.'],
];
const bolaoJs = `<script>
(function(){var B=window.SMI&&SMI.B,T=${TOTAL},P=${PRICE};function C(n,k){var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r);}
function $(i){return document.getElementById(i);}function brl(x){return 'R$ '+x.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
function f(x){return Math.round(x).toLocaleString('pt-BR');}
function num(s){s=String(s||'').replace(/[^0-9,.]/g,'');if(/,\\d{1,2}$/.test(s))s=s.replace(/\\./g,'').replace(',','.');else s=s.replace(/[.,]/g,'');return parseFloat(s)||0;}
function go(){var p=Math.min(1000,Math.max(1,Math.floor(+$('p').value||1))),v=Math.max(0,+$('v').value||0),n=+$('n').value,pr=num($('pr').value);
 var tot=p*v,price=C(n,6)*P,j=Math.floor(tot/price+1e-9),sobra=tot-j*price;
 $('oT').textContent=brl(tot);var jt=B?B.jogos(j,n):j+' jogo'+(j===1?'':'s')+' de '+n+' números',em=B?B.em:function(x){return '1 em '+x;};$('oJ').textContent=jt;$('oS').textContent=brl(sobra);
 var cs=j*C(n,6),cq=j*C(n,5)*(60-n),cd=j*C(n,4)*C(60-n,2);
 $('oC').textContent=j?em(f(T/cs)):'—';$('oQ').textContent=j?em(f(T/cq))+' / '+em(f(T/cd)):'—';
 var por=pr>0?pr/p:0;$('oP').textContent=por?brl(por):B?B.falta:'informe o prêmio';
 var q='p='+p+'&v='+v+'&n='+n+(pr>0?'&pr='+Math.round(pr):'')+'&dkl='+(window.SMI?SMI.lang:'pt')+'&src=wa';
 var msg=(B?B.msg({p:p,v:brl(v),tot:brl(tot),jogos:jt,c:j?f(T/cs):'',por:por?brl(por):''}):'🍀 Bolão da Mega da Virada\\n'+p+' pessoas × '+brl(v)+' = '+brl(tot)+'\\n'+j+' jogos de '+n+' números'+(j?' — chance da Sena: 1 em '+f(T/cs):'')+(por?'\\nSe o bolão ganhar sozinho, cada cota recebe '+brl(por):'')+'\\n(cálculo matemático, não é promessa de prêmio)\\n\\nVeja este cálculo e faça o seu: ')+'${SITE}/bolao/?'+q;
 $('wa').href='https://wa.me/?text='+encodeURIComponent(msg);}
// 받은 링크의 계산 값(사람 수·금액·번호 개수·당첨금)을 그대로 채움 [KIL 0101]
(function(){var s=new URLSearchParams(location.search),g=function(k,lo,hi){var x=parseFloat(s.get(k));return isFinite(x)&&x>=lo&&x<=hi?x:null;};
 var p=g('p',1,1000),v=g('v',0,1000000),n=g('n',6,15),r=g('pr',1,1e11);if(p!==null)$('p').value=Math.floor(p);if(v!==null)$('v').value=v;if(n!==null)$('n').value=String(Math.floor(n));if(r!==null)$('pr').value=Math.round(r).toLocaleString('pt-BR');})();
['p','v','n','pr'].forEach(function(i){$(i).addEventListener('input',go);});go();
$('wa').addEventListener('click',function(){try{gtag('event','bolao_whatsapp',{n:$('n').value});}catch(e){}});})();
</script>`;

// ── Probabilidade ──
const row = (n) => { const o = odds(n); return `<tr><td><a href="/probabilidade/${n}-numeros/">${n} números</a></td><td>${brl(o.price)}</td><td>1 em ${fmt(o.sena)}</td><td>1 em ${fmt(o.quina)}</td><td>1 em ${fmt(o.quadra)}</td></tr>`; };
const table = `<div class="card" style="overflow-x:auto"><table><thead><tr><th>Jogo</th><th>Preço</th><th>Sena</th><th>Quina</th><th>Quadra</th></tr></thead><tbody>${N.map(row).join('')}</tbody></table></div>`;
const probBody = `<p>Quanto mais números no jogo, maior a chance — e maior o preço, na mesma proporção. Tabela com as chances de acertar Sena, Quina e Quadra marcando de 6 a 20 números, com o preço de ${brl(PRICE)} por aposta simples.</p>
${table}
<p class="note">Chance de uma aposta. A Mega-Sena tem ${fmt(TOTAL)} combinações de 6 números entre 60.</p>
<h2>Como a chance é calculada</h2>
<p>Com 6 números você tem 1 combinação entre ${fmt(TOTAL)}. Com 7 números o jogo contém 7 combinações de 6, então a chance da Sena é 7 vezes maior (1 em ${fmt(odds(7).sena)}) e o preço também é 7 vezes maior (${brl(odds(7).price)}). Por isso, com o mesmo dinheiro, a chance da Sena não muda — o que muda são as faixas menores.</p>
<p>Vai jogar em grupo? Use a <a href="/bolao/">calculadora de bolão da Mega da Virada</a>.</p>`;

function nPage(n) {
  const o = odds(n), o6 = odds(6);
  const body = `<section class="card"><div class="out">
<div><span>Preço do jogo</span><b>${brl(o.price)}</b></div>
<div class="big"><span>Chance da Sena</span><b>1 em ${fmt(o.sena)}</b></div>
<div><span>Chance da Quina</span><b>1 em ${fmt(o.quina)}</b></div>
<div><span>Chance da Quadra</span><b>1 em ${fmt(o.quadra)}</b></div>
<div><span>Combinações de 6 no jogo</span><b>${fmt(C(n, 6))}</b></div></div></section>
<p>Um jogo de ${n} números na Mega-Sena equivale a ${fmt(C(n, 6))} apostas simples${n > 6 ? ` e custa ${brl(o.price)}` : ''}. A chance de acertar os 6 números é de 1 em ${fmt(o.sena)}${n > 6 ? ` — ${fmt(C(n, 6))} vezes a chance de um jogo de 6 (1 em ${fmt(o6.sena)}), pelo mesmo número de vezes o preço` : ''}.</p>
<p>A Quina (5 acertos) sai 1 vez em ${fmt(o.quina)} e a Quadra (4 acertos), 1 vez em ${fmt(o.quadra)}. São chances de um único jogo; cada sorteio é independente.</p>
<p class="btns">${n > 6 ? `<a class="b2" href="/probabilidade/${n - 1}-numeros/">← ${n - 1} números</a>` : ''}${n < 20 ? `<a class="b2" href="/probabilidade/${n + 1}-numeros/">${n + 1} números →</a>` : ''}<a class="b2" href="/probabilidade/">Tabela completa</a><a class="b1" href="/bolao/">Calculadora de bolão</a></p>`;
  return shell({ path: `/probabilidade/${n}-numeros/`, title: `Probabilidade da Mega-Sena com ${n} números: chance e preço`, desc: `Jogando ${n} números na Mega-Sena: preço ${brl(o.price)}, chance da Sena 1 em ${fmt(o.sena)}, Quina 1 em ${fmt(o.quina)} e Quadra 1 em ${fmt(o.quadra)}.`, h1: `Mega-Sena com ${n} números: probabilidade e preço`, crumb: `<a href="/probabilidade/">Probabilidade</a> › ${n} números`, body, src: 'probabilidade' });
}

await mkdir('bolao', { recursive: true });
await writeFile('bolao/index.html', shell({ path: '/bolao/', title: 'Calculadora de bolão da Mega da Virada — quanto cada cota recebe', desc: 'Calcule o bolão da Mega da Virada: quantos jogos o grupo faz, a chance de acertar e quanto cada cota recebe. Grátis, com preço oficial e envio pelo WhatsApp.', h1: 'Calculadora de bolão da Mega da Virada', crumb: 'Bolão', body: bolaoBody + bolaoJs, faq: faqB, src: 'bolao' }));
await mkdir('probabilidade', { recursive: true });
await writeFile('probabilidade/index.html', shell({ path: '/probabilidade/', title: 'Probabilidade da Mega-Sena de 6 a 20 números: tabela com preço', desc: 'Tabela de probabilidade da Mega-Sena por quantidade de números (6 a 20): chance de Sena, Quina e Quadra e preço de cada jogo.', h1: 'Probabilidade da Mega-Sena por quantidade de números', crumb: 'Probabilidade', body: probBody, src: 'probabilidade' }));
for (const n of N) { await mkdir(`probabilidade/${n}-numeros`, { recursive: true }); await writeFile(`probabilidade/${n}-numeros/index.html`, nPage(n)); }
console.log('virada: bolao + probabilidade + ' + N.length + ' páginas');
