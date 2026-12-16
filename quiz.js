"use strict";
// localStorage pode falhar no Safari (modo privado): nunca deixar isso derrubar o quiz
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

/* Quiz GP 08 — As formigas & Lygia Fagundes Telles
   Cada pergunta: c = categoria, q = enunciado, o = opções (a[0] é a correta), e = explicação. */
const BANK = [
  // ---------- O CONTO ----------
  { c: "book", q: "Em que livro foi publicado o conto “As formigas”?", o: ["Seminário dos Ratos", "Antes do Baile Verde", "As Meninas", "Ciranda de Pedra"], e: "“As formigas” integra Seminário dos Ratos, de 1977." },
  { c: "book", q: "Em que ano foi publicado Seminário dos Ratos?", o: ["1977", "1954", "1963", "1989"], e: "O livro de contos saiu em 1977." },
  { c: "book", q: "Como é narrado “As formigas”?", o: ["Em 1ª pessoa, por uma das estudantes", "Em 3ª pessoa, por um narrador onisciente", "Por cartas trocadas entre as personagens", "Pela dona da casa"], e: "A narradora conta o que viu e sentiu, e o leitor sabe só o que ela sabe." },
  { c: "book", q: "Qual é o espaço principal da história?", o: ["Um quarto alugado num velho sobrado", "Uma fazenda no interior", "Uma sala de aula", "Um hospital"], e: "O espaço fechado e antigo prepara o medo antes de qualquer fato estranho." },
  { c: "book", q: "Quem são as personagens centrais do conto?", o: ["Duas jovens estudantes que alugam o quarto", "Uma família inteira de imigrantes", "Dois irmãos detetives", "Um casal de professores"], e: "A narradora e a prima dividem o quarto, o medo e o mistério." },
  { c: "book", q: "Que efeito literário domina o conto?", o: ["O fantástico invade o cotidiano", "A comédia de costumes", "O romance histórico", "A poesia pastoral"], e: "O estranho nasce de situações comuns e vai crescendo devagar." },
  { c: "book", q: "De onde vem o medo no conto?", o: ["Do acúmulo de pequenos sinais", "De uma grande batalha", "De um monstro gigante", "De uma catástrofe natural"], e: "As formigas agem em grupo e em silêncio: o medo vem do detalhe repetido." },
  { c: "book", q: "Segundo a leitura proposta pelo grupo, o que as formigas podem simbolizar? (interpretação)", o: ["O que persiste sob a superfície: memória, morte, o não resolvido", "A riqueza e o progresso", "A alegria da juventude", "A vida no campo"], e: "É uma leitura possível, não a única. O conto deixa espaço para o leitor interpretar." },
  { c: "book", q: "Qual traço de linguagem marca o conto?", o: ["Sugestão em vez de explicação, com detalhes do cotidiano", "Versos rimados e métrica fixa", "Linguagem regional do sertão", "Excesso de diálogos humorísticos"], e: "Lygia sugere mais do que diz, e é isso que mantém a tensão." },
  { c: "book", q: "O que a prima da narradora estuda?", o: ["Medicina", "Direito", "Letras", "Arquitetura"], e: "A prima estuda Medicina. A narradora estuda Direito, e é por isso que a dona da pensão confunde as duas." },
  { c: "book", q: "O que as estudantes encontram no quarto, dentro de um caixotinho?", o: ["Ossos de um anão", "Cartas antigas", "Joias esquecidas", "Livros de anatomia"], e: "O caixotinho foi esquecido pelo inquilino anterior, que também estudava Medicina." },
  { c: "book", q: "Como se movem as formigas no conto?", o: ["Em trilha, sempre de ida e sem volta", "Soltas, espalhadas pelo quarto", "Só de dia, perto da janela", "Saindo do caixote em direção à porta"], e: "A narradora estranha que não há trilha de volta, só de ida." },
  { c: "book", q: "O que as formigas parecem fazer com os ossos?", o: ["Montar o esqueleto, ossinho por ossinho", "Levá-los embora, um a um", "Destruí-los", "Escondê-los debaixo do assoalho"], e: "Os ossos vão mudando de posição até o esqueleto quase inteiro, num processo inverso ao de uma decomposição." },
  { c: "book", q: "Como as estudantes reagem no final?", o: ["Arrumam as malas e saem de madrugada", "Chamam a polícia", "Enfrentam a dona da pensão", "Ficam e jogam os ossos fora"], e: "Elas fogem antes que o anão fique pronto, deixando a porta aberta." },

  // ---------- A AUTORA ----------
  { c: "author", q: "Quando e onde nasceu Lygia Fagundes Telles?", o: ["19 de abril de 1918, em São Paulo", "19 de abril de 1923, no Rio de Janeiro", "3 de abril de 1918, em Recife", "1º de maio de 1930, em Belo Horizonte"], e: "Nasceu em São Paulo, em 19 de abril de 1918." },
  { c: "author", q: "Com que idade e em que ano morreu Lygia?", o: ["103 anos, em 2022", "90 anos, em 2008", "85 anos, em 2003", "99 anos, em 2018"], e: "Morreu em 3 de abril de 2022, em São Paulo, aos 103 anos." },
  { c: "author", q: "Qual curso superior Lygia fez?", o: ["Direito", "Medicina", "Engenharia", "Arquitetura"], e: "Formou-se em Direito, mas a literatura foi o centro da sua vida." },
  { c: "author", q: "Que instituição reúne grandes nomes da literatura e contou Lygia entre seus membros?", o: ["Academia Brasileira de Letras", "Academia Mineira de Medicina", "Instituto Nacional de Música", "Conselho Federal de Educação"], e: "Lygia ocupou uma cadeira na Academia Brasileira de Letras." },
  { c: "author", q: "Qual importante prêmio literário de língua portuguesa Lygia recebeu em 2005?", o: ["Prêmio Camões", "Prêmio Nobel", "Prêmio Pulitzer", "Prêmio Oscar"], e: "O Prêmio Camões, o maior da língua portuguesa, é de 2005." },
  { c: "author", q: "Qual destes livros é de Lygia Fagundes Telles?", o: ["As Meninas", "Vidas Secas", "Grande Sertão: Veredas", "Morte e Vida Severina"], e: "As Meninas (1973) é um dos seus romances mais famosos. Os outros são de Graciliano Ramos, Guimarães Rosa e João Cabral." },
  { c: "author", q: "Qual destes é um romance de Lygia?", o: ["Verão no Aquário", "A Hora da Estrela", "O Auto da Compadecida", "Tecendo a Manhã"], e: "Verão no Aquário é de 1963. Os demais pertencem a Clarice, Suassuna e João Cabral." },
  { c: "author", q: "Qual traço marca a escrita de Lygia?", o: ["Foco psicológico e o fantástico no cotidiano", "Regionalismo com dialeto sertanejo", "Poesia concreta experimental", "Humor popular de cordel"], e: "Ela olha para o interior das personagens e deixa o estranho entrar pela fresta." },
  { c: "author", q: "Com qual período literário brasileiro a obra de Lygia dialoga?", o: ["Modernismo pós-1945", "Romantismo", "Barroco", "Realismo do século XIX"], e: "Ela dialoga com o período pós-1945, mas tem projeto estético próprio." },
  { c: "author", q: "Qual conto de Lygia foi premiado num concurso internacional de escritoras, na França?", o: ["Antes do Baile Verde", "As formigas", "Tigrela", "A Sauna"], e: "O conto que dá título a Antes do Baile Verde (1970) foi premiado na França." },
  { c: "author", q: "Com quem Lygia escreveu o roteiro de cinema Capitu?", o: ["Paulo Emílio Sales Gomes", "Mário de Andrade", "Oswald de Andrade", "Carlos Drummond de Andrade"], e: "Paulo Emílio Sales Gomes, crítico de cinema, foi seu segundo marido e fundador da Cinemateca Brasileira." },
  { c: "author", q: "Em que obra de Machado de Assis se baseia o roteiro de Capitu?", o: ["Dom Casmurro", "Memórias Póstumas de Brás Cubas", "Quincas Borba", "A Moreninha"], e: "Capitu é uma adaptação de Dom Casmurro. A Moreninha é de Joaquim Manuel de Macedo." },
];

const $ = s => document.querySelector(s);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const TIME = 20;
const CAT = { book: "O conto", author: "A autora" };
let Q = [], i = 0, score = 0, streak = 0, bestStreak = 0, t = 0, timer = null, mode = "all", wrong = [], locked = false;

function show(id) { ["start", "play", "end"].forEach(s => $("#" + s).classList.toggle("hidden", s !== id)); }
function key(m) { return "gp08-best-" + m; }
function renderBest() {
  const b = ["all", "book", "author"].map(m => [m, store.get(key(m))]).filter(x => x[1]);
  $("#best").textContent = b.length ? "Seu melhor: " + b.map(([m, v]) => ({ all: "Completo", book: "O conto", author: "A autora" }[m]) + " " + v).join(" • ") : "";
}

function start(m) {
  mode = m; score = 0; streak = 0; bestStreak = 0; i = 0; wrong = [];
  let pool = m === "all" ? BANK : BANK.filter(q => q.c === m);
  if (m === "all") {
    const b = shuffle(BANK.filter(q => q.c === "book")).slice(0, 5), a = shuffle(BANK.filter(q => q.c === "author")).slice(0, 5);
    Q = shuffle([...b, ...a]);
  } else Q = shuffle(pool);
  Q = Q.map(q => { const right = q.o[0]; return { ...q, opts: shuffle(q.o), right }; });
  show("play"); ask();
}

function ask() {
  clearInterval(timer); locked = false;
  const q = Q[i];
  $("#count").textContent = `${i + 1}/${Q.length}`;
  $("#cat").textContent = CAT[q.c];
  $("#bar").style.width = (i / Q.length * 100) + "%";
  $("#question").textContent = q.q;
  $("#exp").textContent = ""; $("#next").classList.add("hidden");
  $("#streak").textContent = streak >= 2 ? `🔥 ${streak} acertos seguidos` : "";
  const box = $("#opts"); box.innerHTML = "";
  q.opts.forEach(o => {
    const b = document.createElement("button"); b.className = "opt"; b.textContent = o;
    b.onclick = () => answer(b, o); box.appendChild(b);
  });
  t = TIME; tick(); timer = setInterval(tick, 1000);
}
function tick() {
  const el = $("#timer"); el.textContent = t; el.classList.toggle("low", t <= 5);
  if (t-- <= 0) { clearInterval(timer); answer(null, null); }
}

function answer(btn, val) {
  if (locked) return; locked = true; clearInterval(timer);
  const q = Q[i], ok = val === q.right;
  document.querySelectorAll(".opt").forEach(b => { b.disabled = true; if (b.textContent === q.right) b.classList.add("ok"); });
  if (ok) { score++; streak++; bestStreak = Math.max(bestStreak, streak); }
  else { streak = 0; if (btn) btn.classList.add("no"); wrong.push({ q: q.q, right: q.right, given: val }); }
  $("#exp").textContent = (val === null ? "⏱ Tempo esgotado. " : ok ? "✔ Correto! " : "✘ Não foi dessa vez. ") + q.e;
  const n = $("#next"); n.textContent = i === Q.length - 1 ? "Ver resultado" : "Próxima ›"; n.classList.remove("hidden");
}
$("#next").onclick = () => { i++; i < Q.length ? ask() : finish(); };

function finish() {
  show("end");
  const pct = score / Q.length;
  const [rank, msg] = pct === 1 ? ["Leitor(a) de ouro 🏆", "Você enxergou cada formiga no chão. Parabéns!"]
    : pct >= .8 ? ["Leitor(a) atento(a) 🐜", "Muito bem! Pouca coisa escapou do seu olhar."]
    : pct >= .5 ? ["Quase lá 📖", "Releia o conto e volte para decifrar o resto do mistério."]
    : ["As formigas te pegaram 😅", "Leia “As formigas” com calma e tente de novo."];
  $("#rank").textContent = rank; $("#rankMsg").textContent = msg + (bestStreak >= 3 ? ` Maior sequência: ${bestStreak} 🔥` : "");
  $("#pts").textContent = score; $("#tot").textContent = Q.length;
  const prev = parseInt(store.get(key(mode))) || 0;
  if (score > prev) store.set(key(mode), `${score}/${Q.length}`);
  const r = $("#review"); r.innerHTML = "";
  if (!wrong.length) r.innerHTML = '<div class="good">Nenhum erro! 🎉</div>';
  wrong.forEach(w => { const d = document.createElement("div"); d.className = "bad"; d.innerHTML = `<b>${w.q}</b><br>Resposta certa: ${w.right}`; r.appendChild(d); });
}
$("#again").onclick = () => start(mode);
$("#home").onclick = () => { renderBest(); show("start"); };
document.querySelectorAll(".mode").forEach(b => b.onclick = () => start(b.dataset.mode));
renderBest();

/* formigas de fundo */
(function () {
  const cv = $("#ants"), ctx = cv.getContext("2d");
  const fit = () => { cv.width = innerWidth; cv.height = innerHeight; }; addEventListener("resize", fit); fit();
  const A = Array.from({ length: 12 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, a: Math.random() * 6.28, s: .4 + Math.random() * .6 }));
  (function loop() {
    ctx.clearRect(0, 0, cv.width, cv.height); ctx.font = "16px serif"; ctx.textAlign = "center";
    A.forEach(a => {
      a.a += (Math.random() - .5) * .15; a.x += Math.cos(a.a) * a.s; a.y += Math.sin(a.a) * a.s;
      if (a.x < -20) a.x = cv.width + 10; if (a.x > cv.width + 20) a.x = -10;
      if (a.y < -20) a.y = cv.height + 10; if (a.y > cv.height + 20) a.y = -10;
      ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.a + Math.PI / 2); ctx.fillText("🐜", 0, 0); ctx.restore();
    });
    requestAnimationFrame(loop);
  })();
})();
