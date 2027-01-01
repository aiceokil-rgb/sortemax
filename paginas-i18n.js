// 결과(/resultado/)·볼량(/bolao/)·확률(/probabilidade/) 페이지를 앱에서 고른 말로 보여 준다 [KIL 0101]
// 페이지 원문은 검색용 포어 그대로 두고, 화면의 글자만 바꾼다. 고르는 차례: 앱에서 고른 말(sm_lang) → 링크의 ?dkl= → 포어.
// 원문을 고치면(build-results.mjs·build-virada.mjs) 여기도 같이 고친다 — 시험 chk_paglang.js 가 남은 포어를 찾는다.
(function () {
  var OK = { pt: 0, es: 1, en: 2, ko: 3, zh: 4 }, l = null, link = '';
  try { l = localStorage.getItem('sm_lang'); } catch (e) { }
  var m = /[?&]dkl=(pt|es|en|ko|zh)\b/.exec(location.search);
  if (!(l in OK)) { l = m ? m[1] : 'pt'; link = m ? l : ''; }
  var I = OK[l] - 1, LOC = ['es', 'en', 'ko', 'zh-CN'];
  // 1.234.567 → 영·한·중은 1,234,567 (돈 R$ 는 브라질 표기 그대로)
  function nf(s) { return I >= 1 ? String(s).replace(/\./g, ',') : String(s); }
  function em(x) { x = nf(x); return ['1 en ' + x, '1 in ' + x, x + '분의 1', x + ' 分之 1'][I]; }
  function p(a) { return a[I]; }

  // 볼량 계산기가 쓰는 글(bolao/index.html)
  var B = {
    em: em, falta: p(['indica el premio', 'enter the prize', '당첨금을 적어 주세요', '请填写奖金']),
    jogos: function (j, n) { return p([j + ' juego' + (j === 1 ? '' : 's') + ' de ' + n + ' números', j + (j === 1 ? ' game of ' : ' games of ') + n + ' numbers', n + '개 번호 ' + j + '게임', j + ' 注,每注 ' + n + ' 个号码']); },
    msg: function (o) {
      return p([
        '🍀 Bolão de la Mega da Virada\n' + o.p + ' personas × ' + o.v + ' = ' + o.tot + '\n' + o.jogos + (o.c ? ' — probabilidad de la Sena: ' + em(o.c) : '') + (o.por ? '\nSi el bolão gana solo, cada cuota recibe ' + o.por : '') + '\n(cálculo matemático, no es promesa de premio)\n\nMira este cálculo y haz el tuyo: ',
        '🍀 Mega da Virada pool\n' + o.p + ' people × ' + o.v + ' = ' + o.tot + '\n' + o.jogos + (o.c ? ' — Sena odds: ' + em(o.c) : '') + (o.por ? '\nIf the pool is the only winner, each share gets ' + o.por : '') + '\n(just math, not a promise of a prize)\n\nSee this calculation and make yours: ',
        '🍀 메가 다 비라다 공동 구매\n' + o.p + '명 × ' + o.v + ' = ' + o.tot + '\n' + o.jogos + (o.c ? ' — Sena 확률: ' + em(o.c) : '') + (o.por ? '\n우리만 당첨되면 한 몫에 ' + o.por : '') + '\n(수학 계산일 뿐 당첨 약속은 아니에요)\n\n이 계산 보기·직접 계산하기: ',
        '🍀 跨年大奖合买\n' + o.p + ' 人 × ' + o.v + ' = ' + o.tot + '\n' + o.jogos + (o.c ? ' — 中 Sena 的机会: ' + em(o.c) : '') + (o.por ? '\n如果只有我们中奖,每份得 ' + o.por : '') + '\n(只是数学计算,不是中奖承诺)\n\n查看这个计算,也算算你的: ']);
    }
  };
  window.SMI = { lang: l, B: I < 0 ? null : B };
  if (I < 0) return;
  document.documentElement.lang = LOC[I];

  var D = {
    // 함께 쓰는 것
    'Abrir o app': ['Abrir la app', 'Open the app', '앱 열기', '打开 App'],
    'Início': ['Inicio', 'Home', '처음', '首页'],
    'Resultados': ['Resultados', 'Results', '결과', '开奖结果'],
    'Privacidade': ['Privacidad', 'Privacy', '개인정보', '隐私'],
    'Usar o SorteMax grátis': ['Usar SorteMax gratis', 'Use SorteMax for free', 'SorteMax 무료로 쓰기', '免费使用 SorteMax'],
    'O SorteMax é uma ferramenta gratuita da Duriup e não tem vínculo com a Caixa Econômica Federal. 18+ · Jogue com responsabilidade.': ['SorteMax es una herramienta gratuita de Duriup y no tiene vínculo con la Caixa Econômica Federal. 18+ · Juega con responsabilidad.', 'SorteMax is a free tool by Duriup and is not affiliated with Caixa Econômica Federal. 18+ · Play responsibly.', 'SorteMax 는 Duriup 의 무료 도구이고 Caixa Econômica Federal 과 관계가 없어요. 18세 이상 · 무리하지 말고 즐기세요.', 'SorteMax 是 Duriup 的免费工具,与 Caixa Econômica Federal 无关。18+ · 请理性购彩。'],
    // 결과
    'Resultados da Mega-Sena': ['Resultados de la Mega-Sena', 'Mega-Sena results', 'Mega-Sena 결과', 'Mega-Sena 开奖结果'],
    'Confira seu jogo e gere novos jogos grátis': ['Verifica tu juego y genera nuevos gratis', 'Check your game and generate new ones for free', '내 번호를 맞춰 보고 새 번호도 무료로 만드세요', '核对号码,免费生成新号码'],
    'No app SorteMax você compara seus números com os resultados, salva seus jogos e gera combinações — sem cadastro e sem login.': ['En la app SorteMax comparas tus números con los resultados, guardas tus juegos y generas combinaciones — sin registro y sin login.', 'In the SorteMax app you compare your numbers with the results, save your games and build combinations — no sign-up, no login.', 'SorteMax 앱에서 내 번호를 결과와 맞춰 보고, 저장하고, 조합을 만들 수 있어요. 가입도 로그인도 없어요.', '在 SorteMax 里可以核对号码、保存号码、做组合 — 无需注册,无需登录。'],
    'Como instalar': ['Cómo instalar', 'How to install', '설치 방법', '怎么安装'],
    'Resultados com base nos dados oficiais da Caixa. Confira sempre em': ['Resultados basados en los datos oficiales de la Caixa. Verifica siempre en', 'Results based on official Caixa data. Always check', 'Caixa 공식 자료를 바탕으로 한 결과예요. 결정하기 전에는 늘', '结果依据 Caixa 官方数据。做任何决定前,请先到'],
    'antes de qualquer decisão.': ['antes de cualquier decisión.', 'before making any decision.', '에서 확인하세요.', '确认。'],
    'Todos os resultados': ['Todos los resultados', 'All results', '전체 결과', '全部结果'],
    'App SorteMax': ['App SorteMax', 'SorteMax app', 'SorteMax 앱', 'SorteMax App'],
    'Todos': ['Todos', 'All', '전체', '全部'],
    'A Caixa ainda está apurando os ganhadores.': ['La Caixa todavía está verificando los ganadores.', 'Caixa is still counting the winners.', 'Caixa 가 아직 당첨자를 집계하고 있어요.', 'Caixa 还在统计中奖人数。'],
    'Acumulou! Ninguém acertou as 6 dezenas.': ['¡Se acumuló! Nadie acertó los 6 números.', 'Rollover! Nobody matched all 6 numbers.', '이월됐어요! 6개를 모두 맞힌 사람이 없어요.', '滚存!没有人中全部 6 个号码。'],
    'Acumulou!': ['¡Se acumuló!', 'Rollover!', '이월됐어요!', '滚存!'],
    'Teve ganhador(es) da Sena!': ['¡Hubo ganador(es) de la Sena!', 'There were Sena winners!', 'Sena 당첨자가 나왔어요!', '有人中了 Sena!'],
    'Ganhadores e prêmios': ['Ganadores y premios', 'Winners and prizes', '당첨자와 당첨금', '中奖人数和奖金'],
    'Faixa': ['Categoría', 'Tier', '등급', '奖级'], 'Ganhadores': ['Ganadores', 'Winners', '당첨자', '中奖人数'],
    'Prêmio por ganhador': ['Premio por ganador', 'Prize per winner', '한 명당 당첨금', '每人奖金'],
    'Sena (6 acertos)': ['Sena (6 aciertos)', 'Sena (6 matches)', 'Sena (6개)', 'Sena (中 6 个)'],
    'Quina (5 acertos)': ['Quina (5 aciertos)', 'Quina (5 matches)', 'Quina (5개)', 'Quina (中 5 个)'],
    'Quadra (4 acertos)': ['Quadra (4 aciertos)', 'Quadra (4 matches)', 'Quadra (4개)', 'Quadra (中 4 个)'],
    'Prêmio estimado:': ['Premio estimado:', 'Estimated prize:', '예상 당첨금:', '预计奖金:'],
    'Estimativa divulgada pela Caixa; pode mudar.': ['Estimación publicada por la Caixa; puede cambiar.', 'Estimate published by Caixa; it may change.', 'Caixa 가 발표한 예상 금액이라 바뀔 수 있어요.', 'Caixa 公布的预计金额,可能会变。'],
    'Análise das dezenas': ['Análisis de los números', 'Number analysis', '번호 살펴보기', '号码分析'],
    'Soma das dezenas:': ['Suma de los números:', 'Sum of the numbers:', '번호 합:', '号码总和:'],
    'Pares e ímpares:': ['Pares e impares:', 'Even and odd:', '짝수와 홀수:', '偶数和奇数:'],
    'Essa mesma combinação já tinha saído antes?': ['¿Esta misma combinación ya había salido antes?', 'Had this same combination come up before?', '같은 조합이 전에 나온 적 있나요?', '这组号码以前开出过吗?'],
    'Sim': ['Sí', 'Yes', '네', '有'], 'Não': ['No', 'No', '아니요', '没有'],
    'Cada sorteio é independente: o histórico não muda a chance de nenhum número sair.': ['Cada sorteo es independiente: el historial no cambia la probabilidad de ningún número.', 'Each draw is independent: history does not change the odds of any number.', '추첨은 매번 따로예요. 지난 기록이 번호가 나올 확률을 바꾸지 않아요.', '每次开奖都是独立的:历史不会改变任何号码开出的机会。'],
    'Ver ganhadores e prêmios →': ['Ver ganadores y premios →', 'See winners and prizes →', '당첨자와 당첨금 보기 →', '查看中奖人数和奖金 →'],
    // 볼량·확률 공통
    'Monte os jogos do bolão no SorteMax': ['Arma los juegos del bolão en SorteMax', 'Build the pool games in SorteMax', '공동 구매할 번호를 SorteMax 에서 만드세요', '在 SorteMax 里准备合买号码'],
    'Gere os jogos, faça fechamentos e confira os resultados — grátis, sem cadastro e sem login.': ['Genera los juegos, haz combinaciones y verifica los resultados — gratis, sin registro y sin login.', 'Generate games, build wheels and check the results — free, no sign-up, no login.', '번호를 만들고, 조합을 짜고, 결과를 맞춰 보세요. 무료이고 가입도 로그인도 없어요.', '生成号码、做组合、核对结果 — 免费,无需注册和登录。'],
    'Cálculo matemático com o preço oficial de R$ 6,00 por aposta simples. Não é promessa de prêmio: cada sorteio é independente e o resultado é sorte. Confira regras, preços e prêmios em': ['Cálculo matemático con el precio oficial de R$ 6,00 por apuesta simple. No es promesa de premio: cada sorteo es independiente y el resultado es suerte. Verifica reglas, precios y premios en', 'Math based on the official price of R$ 6,00 per single bet. Not a promise of a prize: each draw is independent and the result is luck. Check rules, prices and prizes at', '한 게임 공식 가격 R$ 6,00 으로 한 수학 계산이에요. 당첨 약속이 아니에요. 추첨은 매번 따로이고 결과는 운이에요. 규칙·가격·당첨금은 여기서 확인하세요:', '按每注官方价格 R$ 6,00 做的数学计算。不是中奖承诺:每次开奖都是独立的,结果靠运气。规则、价格和奖金请看'],
    'Calculadora de bolão': ['Calculadora de bolão', 'Pool calculator', '공동 구매 계산기', '合买计算器'],
    'Probabilidade por número de dezenas': ['Probabilidad por cantidad de números', 'Odds by how many numbers', '번호 개수별 확률', '按号码个数看机会'],
    'Bolão': ['Bolão', 'Pool', '공동 구매', '合买'], 'Probabilidade': ['Probabilidad', 'Odds', '확률', '中奖机会'],
    // 볼량
    'Calculadora de bolão da Mega da Virada': ['Calculadora de bolão de la Mega da Virada', 'Mega da Virada pool calculator', '메가 다 비라다 공동 구매 계산기', '跨年大奖合买计算器'],
    'Some o dinheiro do grupo, escolha quantos números cada jogo terá e veja quantos jogos dá para fazer, a chance do grupo e quanto cada cota recebe se o bolão ganhar.': ['Suma el dinero del grupo, elige cuántos números tendrá cada juego y mira cuántos juegos alcanzan, la probabilidad del grupo y cuánto recibe cada cuota si el bolão gana.', 'Add up the group’s money, choose how many numbers each game has, and see how many games you can buy, the group’s odds and how much each share gets if the pool wins.', '모은 돈과 한 게임의 번호 개수를 고르면 몇 게임을 살 수 있는지, 모임의 확률, 당첨되면 한 몫이 얼마인지 보여 줘요.', '填上大家的钱,选每注几个号码,就能看到能买几注、中奖机会,以及中奖后每份得多少。'],
    'Pessoas (cotas)': ['Personas (cuotas)', 'People (shares)', '사람 수(몫)', '人数(份数)'],
    'Valor por pessoa (R$)': ['Valor por persona (R$)', 'Amount per person (R$)', '한 사람이 내는 돈(R$)', '每人金额 (R$)'],
    'Números em cada jogo': ['Números en cada juego', 'Numbers in each game', '한 게임의 번호 개수', '每注号码个数'],
    'Prêmio estimado da Mega da Virada (R$, opcional)': ['Premio estimado de la Mega da Virada (R$, opcional)', 'Estimated Mega da Virada prize (R$, optional)', '메가 다 비라다 예상 당첨금(R$, 안 적어도 돼요)', '跨年大奖预计奖金 (R$,可不填)'],
    'Dinheiro do bolão': ['Dinero del bolão', 'Pool money', '모은 돈', '合买总额'],
    'Jogos que dá para fazer': ['Juegos que alcanzan', 'Games you can buy', '살 수 있는 게임', '能买的注数'],
    'Sobra': ['Sobra', 'Left over', '남는 돈', '剩余'],
    'Chance do grupo de acertar a Sena': ['Probabilidad del grupo de acertar la Sena', 'The group’s odds of hitting the Sena', '모임이 Sena 를 맞힐 확률', '全组中 Sena 的机会'],
    'Chance de Quina / Quadra (aprox.)': ['Probabilidad de Quina / Quadra (aprox.)', 'Quina / Quadra odds (approx.)', 'Quina / Quadra 확률(어림)', '中 Quina / Quadra 的机会(约)'],
    'Cada cota recebe, se o bolão ganhar sozinho': ['Cada cuota recibe, si el bolão gana solo', 'Each share gets, if the pool is the only winner', '우리만 당첨되면 한 몫에', '如果只有合买组中奖,每份得'],
    'Enviar o cálculo pelo WhatsApp': ['Enviar el cálculo por WhatsApp', 'Send the calculation on WhatsApp', '계산을 WhatsApp 으로 보내기', '用 WhatsApp 发送计算'],
    'Chance aproximada, contando jogos sem combinações repetidas. O prêmio é dividido entre todos os ganhadores do concurso e pode ter impostos e tarifas — o valor acima é só a divisão por cota.': ['Probabilidad aproximada, contando juegos sin combinaciones repetidas. El premio se divide entre todos los ganadores del sorteo y puede tener impuestos y tarifas — el valor de arriba es solo la división por cuota.', 'Approximate odds, assuming no repeated combinations. The prize is split among all winners of the draw and may have taxes and fees — the amount above is only the split per share.', '겹치는 조합이 없을 때의 어림 확률이에요. 당첨금은 그 회차 당첨자 모두가 나눠 갖고 세금과 수수료가 있을 수 있어요. 위 금액은 몫으로 나누기만 한 값이에요.', '大约的机会,按没有重复组合计算。奖金由该期所有中奖者平分,可能还有税和费用 — 上面的金额只是按份数平分。'],
    'Como funciona o cálculo': ['Cómo funciona el cálculo', 'How the math works', '계산 방법', '怎么计算'],
    'Uma aposta simples de 6 números custa R$ 6,00. Um jogo com mais números custa o preço de todas as combinações de 6 que cabem nele: 7 números = 7 apostas (R$ 42,00), 8 números = 28 apostas (R$ 168,00). O total do bolão dividido pelo preço do jogo dá o número de jogos; a chance do grupo é a soma das chances de cada jogo.': ['Una apuesta simple de 6 números cuesta R$ 6,00. Un juego con más números cuesta el precio de todas las combinaciones de 6 que caben en él: 7 números = 7 apuestas (R$ 42,00), 8 números = 28 apuestas (R$ 168,00). El total del bolão dividido por el precio del juego da el número de juegos; la probabilidad del grupo es la suma de las de cada juego.', 'A single 6-number bet costs R$ 6,00. A game with more numbers costs the price of every 6-number combination inside it: 7 numbers = 7 bets (R$ 42,00), 8 numbers = 28 bets (R$ 168,00). The pool total divided by the game price gives the number of games; the group’s odds are the sum of each game’s odds.', '번호 6개짜리 한 게임은 R$ 6,00 이에요. 번호를 더 고르면 그 안에 들어가는 6개 조합을 모두 산 값이 돼요. 7개 = 7게임(R$ 42,00), 8개 = 28게임(R$ 168,00). 모은 돈을 한 게임 값으로 나누면 게임 수가 나오고, 모임의 확률은 게임마다의 확률을 더한 값이에요.', '6 个号码的单注是 R$ 6,00。选更多号码,价格等于其中所有 6 个号码组合的总价:7 个号码 = 7 注 (R$ 42,00),8 个号码 = 28 注 (R$ 168,00)。总额除以每注价格就是注数;全组的机会是每注机会之和。'],
    'Exemplo: 10 pessoas com R$ 50 = R$ 500. Com jogos de 6 números são 83 jogos (sobra R$ 2,00). A chance da Sena fica em cerca de 1 em 603.179. Se o prêmio for R$ 600 milhões e só o bolão acertar, cada cota recebe R$ 60 milhões.': ['Ejemplo: 10 personas con R$ 50 = R$ 500. Con juegos de 6 números son 83 juegos (sobra R$ 2,00). La probabilidad de la Sena es de cerca de 1 en 603.179. Si el premio es de R$ 600 millones y solo el bolão acierta, cada cuota recibe R$ 60 millones.', 'Example: 10 people with R$ 50 = R$ 500. With 6-number games that is 83 games (R$ 2,00 left over). The Sena odds are about 1 in 603,179. If the prize is R$ 600 million and only the pool wins, each share gets R$ 60 million.', '예: 10명이 R$ 50 씩 = R$ 500. 6개 번호로는 83게임이에요(R$ 2,00 남음). Sena 확률은 약 603,179분의 1. 당첨금이 R$ 6억이고 우리만 맞히면 한 몫에 R$ 6천만이에요.', '例子:10 人每人 R$ 50 = R$ 500。每注 6 个号码可买 83 注(剩 R$ 2,00)。中 Sena 的机会约 603,179 分之 1。如果奖金是 R$ 6 亿,而且只有合买组中奖,每份得 R$ 6000 万。'],
    'Veja a tabela completa de': ['Mira la tabla completa de', 'See the full table of', '전체 표 보기:', '完整表格:'],
    'probabilidade por quantidade de números': ['probabilidad por cantidad de números', 'odds by how many numbers', '번호 개수별 확률', '按号码个数看机会'],
    'Perguntas frequentes': ['Preguntas frecuentes', 'Frequently asked questions', '자주 묻는 질문', '常见问题'],
    'É melhor fazer muitos jogos de 6 ou poucos jogos com mais números?': ['¿Es mejor hacer muchos juegos de 6 o pocos juegos con más números?', 'Is it better to buy many 6-number games or a few games with more numbers?', '6개짜리를 많이 사는 게 나을까요, 번호가 많은 게임을 조금 사는 게 나을까요?', '多买几注 6 个号码的好,还是少买几注号码多的好?'],
    'Com o mesmo dinheiro, a chance da Sena é a mesma: um jogo de 7 números custa 7 apostas e vale 7 combinações. O que muda é a organização e as chances de Quina e Quadra.': ['Con el mismo dinero, la probabilidad de la Sena es la misma: un juego de 7 números cuesta 7 apuestas y vale 7 combinaciones. Lo que cambia es la organización y las probabilidades de Quina y Quadra.', 'For the same money, the Sena odds are the same: a 7-number game costs 7 bets and covers 7 combinations. What changes is the organization and the Quina and Quadra odds.', '같은 돈이면 Sena 확률은 같아요. 7개 번호 게임은 7게임 값이고 7개 조합이에요. 달라지는 것은 정리하기 쉬운 정도와 Quina·Quadra 확률이에요.', '花一样的钱,中 Sena 的机会一样:7 个号码的价格是 7 注,也就是 7 个组合。不同的是整理方便程度,以及中 Quina 和 Quadra 的机会。'],
    'Quando é o sorteio da Mega da Virada?': ['¿Cuándo es el sorteo de la Mega da Virada?', 'When is the Mega da Virada draw?', '메가 다 비라다 추첨은 언제예요?', '跨年大奖什么时候开奖?'],
    'Na edição de 2026, a Caixa marcou as apostas até as 22h de 31 de dezembro e o sorteio para 1º de janeiro, às 11h (horário de Brasília). O prêmio não acumula: se ninguém acertar os 6 números, ele vai para quem acertar 5. Confira data e horário no site da Caixa.': ['En la edición de 2026, la Caixa fijó las apuestas hasta las 22h del 31 de diciembre y el sorteo para el 1 de enero a las 11h (hora de Brasilia). El premio no se acumula: si nadie acierta los 6 números, va para quien acierte 5. Verifica fecha y hora en el sitio de la Caixa.', 'For the 2026 edition, Caixa set bets until 10 pm on December 31 and the draw for January 1 at 11 am (Brasília time). The prize does not roll over: if nobody matches all 6 numbers, it goes to those who match 5. Check the date and time on the Caixa site.', '2026년 편은 Caixa 가 베팅을 12월 31일 22시까지, 추첨을 1월 1일 11시(브라질리아 시간)로 정했어요. 당첨금은 이월되지 않아요. 6개를 맞힌 사람이 없으면 5개를 맞힌 사람에게 가요. 날짜와 시각은 Caixa 사이트에서 확인하세요.', '2026 年这一届,Caixa 规定投注到 12 月 31 日 22 点,1 月 1 日 11 点开奖(巴西利亚时间)。奖金不滚存:没有人中 6 个号码时,奖金归中 5 个的人。日期和时间请看 Caixa 官网。'],
    'Esta calculadora aumenta a chance de ganhar?': ['¿Esta calculadora aumenta la probabilidad de ganar?', 'Does this calculator raise the odds of winning?', '이 계산기를 쓰면 당첨 확률이 올라가나요?', '用这个计算器会提高中奖机会吗?'],
    'Não. Ela só mostra a conta: quantos jogos o dinheiro compra e qual é a chance matemática. Nenhum método garante prêmio.': ['No. Solo muestra la cuenta: cuántos juegos compra el dinero y cuál es la probabilidad matemática. Ningún método asegura un premio.', 'No. It only shows the math: how many games the money buys and what the odds are. No method can promise a prize.', '아니요. 그 돈으로 몇 게임을 살 수 있는지와 수학 확률만 보여 줘요. 당첨을 약속하는 방법은 없어요.', '不会。它只做计算:这些钱能买几注、数学上的机会是多少。没有任何方法能承诺中奖。'],
    // 확률
    'Probabilidade da Mega-Sena por quantidade de números': ['Probabilidad de la Mega-Sena por cantidad de números', 'Mega-Sena odds by how many numbers you pick', '번호 개수별 Mega-Sena 확률', '按号码个数看 Mega-Sena 中奖机会'],
    'Quanto mais números no jogo, maior a chance — e maior o preço, na mesma proporção. Tabela com as chances de acertar Sena, Quina e Quadra marcando de 6 a 20 números, com o preço de R$ 6,00 por aposta simples.': ['Cuantos más números en el juego, mayor la probabilidad — y mayor el precio, en la misma proporción. Tabla con las probabilidades de Sena, Quina y Quadra marcando de 6 a 20 números, con el precio de R$ 6,00 por apuesta simple.', 'More numbers in a game means better odds — and a higher price, in the same proportion. Table with the odds of Sena, Quina and Quadra for 6 to 20 numbers, at R$ 6,00 per single bet.', '번호를 많이 고를수록 확률이 커지고, 값도 똑같은 비율로 커져요. 6~20개를 골랐을 때 Sena·Quina·Quadra 확률과 값이에요(한 게임 R$ 6,00).', '选的号码越多,机会越大,价格也按同样比例变高。下表是选 6 到 20 个号码时中 Sena、Quina、Quadra 的机会和价格(每注 R$ 6,00)。'],
    'Jogo': ['Juego', 'Game', '게임', '选号'], 'Preço': ['Precio', 'Price', '값', '价格'],
    'Chance de uma aposta. A Mega-Sena tem 50.063.860 combinações de 6 números entre 60.': ['Probabilidad de una apuesta. La Mega-Sena tiene 50.063.860 combinaciones de 6 números entre 60.', 'Odds for one bet. Mega-Sena has 50,063,860 combinations of 6 numbers out of 60.', '한 번 살 때의 확률이에요. 60개 중 6개를 고르는 조합은 50,063,860가지예요.', '买一次的机会。60 选 6 共有 50,063,860 种组合。'],
    'Como a chance é calculada': ['Cómo se calcula la probabilidad', 'How the odds are calculated', '확률 계산 방법', '机会怎么算'],
    'Com 6 números você tem 1 combinação entre 50.063.860. Com 7 números o jogo contém 7 combinações de 6, então a chance da Sena é 7 vezes maior (1 em 7.151.980) e o preço também é 7 vezes maior (R$ 42,00). Por isso, com o mesmo dinheiro, a chance da Sena não muda — o que muda são as faixas menores.': ['Con 6 números tienes 1 combinación entre 50.063.860. Con 7 números el juego contiene 7 combinaciones de 6, así que la probabilidad de la Sena es 7 veces mayor (1 en 7.151.980) y el precio también (R$ 42,00). Por eso, con el mismo dinero, la probabilidad de la Sena no cambia — cambian las categorías menores.', 'With 6 numbers you have 1 combination out of 50,063,860. With 7 numbers the game holds 7 combinations of 6, so the Sena odds are 7 times better (1 in 7,151,980) and the price is also 7 times higher (R$ 42,00). So for the same money the Sena odds do not change — only the lower tiers do.', '6개를 고르면 50,063,860가지 중 1가지예요. 7개를 고르면 6개 조합이 7가지라 Sena 확률이 7배(7,151,980분의 1)가 되고 값도 7배(R$ 42,00)예요. 그래서 같은 돈이면 Sena 확률은 같고, 아래 등급만 달라져요.', '选 6 个号码,是 50,063,860 种里的 1 种。选 7 个号码包含 7 个组合,中 Sena 的机会是 7 倍(7,151,980 分之 1),价格也是 7 倍 (R$ 42,00)。所以花一样的钱,中 Sena 的机会不变,变的只是较低的奖级。'],
    'Vai jogar em grupo? Use a': ['¿Vas a jugar en grupo? Usa la', 'Playing as a group? Use the', '여럿이 같이 사나요? 여기서 계산하세요:', '和大家一起买?请用'],
    'calculadora de bolão da Mega da Virada': ['calculadora de bolão de la Mega da Virada', 'Mega da Virada pool calculator', '메가 다 비라다 공동 구매 계산기', '跨年大奖合买计算器'],
    'Preço do jogo': ['Precio del juego', 'Game price', '한 게임 값', '每注价格'],
    'Chance da Sena': ['Probabilidad de la Sena', 'Sena odds', 'Sena 확률', '中 Sena 的机会'],
    'Chance da Quina': ['Probabilidad de la Quina', 'Quina odds', 'Quina 확률', '中 Quina 的机会'],
    'Chance da Quadra': ['Probabilidad de la Quadra', 'Quadra odds', 'Quadra 확률', '中 Quadra 的机会'],
    'Combinações de 6 no jogo': ['Combinaciones de 6 en el juego', '6-number combinations in the game', '게임 안의 6개 조합 수', '包含的 6 个号码组合数'],
    'Tabela completa': ['Tabla completa', 'Full table', '전체 표', '完整表格']
  };
  var DIA = { 'domingo': ['domingo', 'Sunday', '일요일', '星期日'], 'segunda-feira': ['lunes', 'Monday', '월요일', '星期一'], 'terça-feira': ['martes', 'Tuesday', '화요일', '星期二'], 'quarta-feira': ['miércoles', 'Wednesday', '수요일', '星期三'], 'quinta-feira': ['jueves', 'Thursday', '목요일', '星期四'], 'sexta-feira': ['viernes', 'Friday', '금요일', '星期五'], 'sábado': ['sábado', 'Saturday', '토요일', '星期六'] };
  // 숫자가 든 글
  var R = [
    [/^Resultado da Mega-Sena (\d+)$/, function (a) { return p(['Resultado de la Mega-Sena ' + a[1], 'Mega-Sena result ' + a[1], 'Mega-Sena ' + a[1] + '회 결과', 'Mega-Sena 第 ' + a[1] + ' 期结果']); }],
    [/^Concurso (\d+)$/, function (a) { return p(['Sorteo ' + a[1], 'Draw ' + a[1], a[1] + '회', '第 ' + a[1] + ' 期']); }],
    [/^← Concurso (\d+)$/, function (a) { return '← ' + p(['Sorteo ' + a[1], 'Draw ' + a[1], a[1] + '회', '第 ' + a[1] + ' 期']); }],
    [/^Concurso (\d+) →$/, function (a) { return p(['Sorteo ' + a[1], 'Draw ' + a[1], a[1] + '회', '第 ' + a[1] + ' 期']) + ' →'; }],
    [/^Próximo concurso: (\d+)$/, function (a) { return p(['Próximo sorteo: ', 'Next draw: ', '다음 회차: ', '下一期: ']) + a[1]; }],
    [/^Último resultado: concurso (\d+)$/, function (a) { return p(['Último resultado: sorteo ' + a[1], 'Latest result: draw ' + a[1], '최근 결과: ' + a[1] + '회', '最新结果:第 ' + a[1] + ' 期']); }],
    [/^Sorteio de ([^,]+), (\d\d\/\d\d\/\d{4})$/, function (a) { var d = DIA[a[1]]; d = d ? p(d) : a[1]; return p(['Sorteo del ' + d + ', ' + a[2], 'Drawn on ' + d + ', ' + a[2] + ' (day/month)', a[2] + ' (일/월/년) ' + d + ' 추첨', a[2] + '(日/月/年)' + d + ' 开奖']); }],
    [/^Sorteio em (\d\d\/\d\d\/\d{4})\.( Prêmio estimado:)?$/, function (a) { return p(['Sorteo el ' + a[1] + '.', 'Draw on ' + a[1] + ' (day/month).', '추첨 ' + a[1] + ' (일/월/년).', a[1] + '(日/月/年)开奖。']) + (a[2] ? ' ' + p(D['Prêmio estimado:']) : ''); }],
    [/^Ordem do sorteio: (.+)$/, function (a) { return p(['Orden del sorteo: ', 'Order drawn: ', '나온 차례: ', '开出顺序: ']) + a[1]; }],
    [/^(\d+) pares · (\d+) ímpares$/, function (a) { return p([a[1] + ' pares · ' + a[2] + ' impares', a[1] + ' even · ' + a[2] + ' odd', '짝수 ' + a[1] + ' · 홀수 ' + a[2], a[1] + ' 个偶数 · ' + a[2] + ' 个奇数']); }],
    [/^Quantas vezes cada dezena já tinha saído antes deste concurso \(concursos 1 a (\d+)\):$/, function (a) { return p(['Cuántas veces había salido cada número antes de este sorteo (sorteos 1 a ' + a[1] + '):', 'How many times each number had come up before this draw (draws 1 to ' + a[1] + '):', '이 회차 전까지 번호마다 나온 횟수(1~' + a[1] + '회):', '本期之前每个号码开出的次数(第 1 到 ' + a[1] + ' 期):']); }],
    [/^Quantas vezes cada dezena já tinha saído antes deste concurso \(primeiro concurso\):$/, function () { return p(['Cuántas veces había salido cada número antes de este sorteo (primer sorteo):', 'How many times each number had come up before this draw (first draw):', '이 회차 전까지 번호마다 나온 횟수(첫 회차):', '本期之前每个号码开出的次数(第一期):']); }],
    [/^Resultados da Mega-Sena — concursos (\d+) a (\d+)$/, function (a) { return p(['Resultados de la Mega-Sena — sorteos ' + a[1] + ' a ' + a[2], 'Mega-Sena results — draws ' + a[1] + ' to ' + a[2], 'Mega-Sena 결과 — ' + a[1] + '~' + a[2] + '회', 'Mega-Sena 开奖结果 — 第 ' + a[1] + ' 到 ' + a[2] + ' 期']); }],
    [/^Resultados › página (\d+)$/, function (a) { return p(['Resultados › página ', 'Results › page ', '결과 › 쪽 ', '开奖结果 › 页 ']) + a[1]; }],
    [/^(← )?(\d+) números( →)?$/, function (a) { return (a[1] || '') + p([a[2] + ' números', a[2] + ' numbers', '번호 ' + a[2] + '개', a[2] + ' 个号码']) + (a[3] || ''); }],
    [/^(\d+) números — (R\$ [\d.,]+) por jogo$/, function (a) { return p([a[1] + ' números — ' + a[2] + ' por juego', a[1] + ' numbers — ' + a[2] + ' per game', '번호 ' + a[1] + '개 — 한 게임 ' + a[2], a[1] + ' 个号码 — 每注 ' + a[2]]); }],
    [/^\d{1,3}(\.\d{3})+$/, function (a) { return nf(a[0]); }],
    [/^1 em ([\d.]+)$/, function (a) { return em(a[1]); }],
    [/^Mega-Sena com (\d+) números: probabilidade e preço$/, function (a) { return p(['Mega-Sena con ' + a[1] + ' números: probabilidad y precio', 'Mega-Sena with ' + a[1] + ' numbers: odds and price', 'Mega-Sena 번호 ' + a[1] + '개: 확률과 값', 'Mega-Sena 选 ' + a[1] + ' 个号码:机会和价格']); }],
    [/^Um jogo de (\d+) números na Mega-Sena equivale a ([\d.]+) apostas simples(?: e custa (R\$ [\d.,]+))?\. A chance de acertar os 6 números é de 1 em ([\d.]+)(?: — ([\d.]+) vezes a chance de um jogo de 6 \(1 em ([\d.]+)\), pelo mesmo número de vezes o preço)?\.$/, function (a) {
      var n = a[1], x = nf(a[2]), pr = a[3], o = em(a[4]), k = a[5] && nf(a[5]), o6 = a[6] && em(a[6]);
      return p([
        'Un juego de ' + n + ' números en la Mega-Sena equivale a ' + x + ' apuestas simples' + (pr ? ' y cuesta ' + pr : '') + '. La probabilidad de acertar los 6 números es de ' + o + (k ? ' — ' + k + ' veces la de un juego de 6 (' + o6 + '), por el mismo número de veces el precio' : '') + '.',
        'A ' + n + '-number Mega-Sena game equals ' + x + ' single bets' + (pr ? ' and costs ' + pr : '') + '. The odds of matching all 6 numbers are ' + o + (k ? ' — ' + k + ' times those of a 6-number game (' + o6 + '), for the same number of times the price' : '') + '.',
        'Mega-Sena 에서 번호 ' + n + '개를 고르면 6개짜리 ' + x + '게임과 같아요' + (pr ? '. 값은 ' + pr : '') + '. 6개를 모두 맞힐 확률은 ' + o + '이에요' + (k ? '. 6개짜리 한 게임(' + o6 + ')의 ' + k + '배이고, 값도 똑같이 ' + k + '배예요' : '') + '.',
        'Mega-Sena 选 ' + n + ' 个号码等于 ' + x + ' 注单注' + (pr ? ',价格 ' + pr : '') + '。6 个全中的机会是 ' + o + (k ? ',是 6 个号码单注(' + o6 + ')的 ' + k + ' 倍,价格也是 ' + k + ' 倍' : '') + '。']);
    }],
    [/^A Quina \(5 acertos\) sai 1 vez em ([\d.]+) e a Quadra \(4 acertos\), 1 vez em ([\d.]+)\. São chances de um único jogo; cada sorteio é independente\.$/, function (a) {
      var q = em(a[1]), d = em(a[2]);
      return p(['La Quina (5 aciertos) tiene ' + q + ' y la Quadra (4 aciertos), ' + d + '. Son probabilidades de un solo juego; cada sorteo es independiente.', 'Quina (5 matches) is ' + q + ' and Quadra (4 matches) is ' + d + '. These are the odds of a single game; each draw is independent.', 'Quina(5개)는 ' + q + ', Quadra(4개)는 ' + d + '이에요. 한 게임의 확률이고, 추첨은 매번 따로예요.', 'Quina(中 5 个)是 ' + q + ',Quadra(中 4 个)是 ' + d + '。这是单注的机会;每次开奖都是独立的。']);
    }]
  ];
  function tr(s) {
    if (Object.prototype.hasOwnProperty.call(D, s)) return p(D[s]);
    for (var i = 0; i < R.length; i++) { var a = R[i][0].exec(s); if (a) return R[i][1](a); }
    return null;
  }
  function one(s) { // 길잡이 줄의 "›" 처럼 꾸밈이 붙은 글은 떼고 찾음
    var t = s.replace(/\s+/g, ' ').trim(); if (!t) return null;
    var r = tr(t); if (r !== null) return s.replace(/^(\s*)[\s\S]*?(\s*)$/, function (_, a, b) { return a + r + b; });
    var m = /^(› )?([\s\S]*?)( ›)?$/.exec(t); if (!m[1] && !m[3]) return null;
    r = tr(m[2]); return r === null ? null : ' ' + (m[1] || '') + r + (m[3] || '') + ' ';
  }
  function go() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, all = [];
    while ((n = w.nextNode())) if (!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) all.push(n);
    all.forEach(function (x) { var r = one(x.nodeValue); if (r !== null) x.nodeValue = r; });
    var h = document.querySelector('h1'); if (h) document.title = h.textContent + ' — SorteMax';
    var pr = document.getElementById('pr'); if (pr) pr.placeholder = pr.placeholder.replace('ex.:', p(['ej.:', 'e.g.', '예:', '例:']));
    // 링크로 받은 말은 우리 페이지·앱으로 이어 줌(앱에서 고른 말이 있으면 그것을 쓰므로 붙이지 않음)
    if (link) [].forEach.call(document.querySelectorAll('a[href^="/"]'), function (a) { var u = new URL(a.href); u.searchParams.set('dkl', link); a.href = u.pathname + u.search; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
