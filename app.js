"use strict";
/* =========================================================
   Perfil fictício — Lygia Fagundes Telles | GP 08
   Obra: "As formigas" (conto, in "Seminário dos Ratos", 1977)
   ATENÇÃO: conferir trechos, datas e interpretações no livro
   (edição consultada) antes de apresentar. Falas e comentários
   são FICCIONAIS.
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

/* ---------- DADOS ---------- */
// TROQUE o trecho abaixo pelo trecho real do conto, com a edição e a página.
const EDICAO = "TELLES, Lygia Fagundes. Seminário dos Ratos. [preencher: editora, ano, página]";

const POSTS = [
  { id: 1, theme: "paper", title: "Quem foi <em>Lygia?</em>", icon: "✒️", type: "single",
    caption: "Lygia Fagundes Telles nasceu em São Paulo e se tornou uma das maiores vozes da prosa brasileira. Seus contos e romances olham para a intimidade, a memória e as relações humanas — e, às vezes, deixam o fantástico entrar pela fresta. Pós-1945, mas com um projeto estético só dela.",
    art: "Quem foi Lygia?", emoji: "👩‍🦳" },
  { id: 2, theme: "green", title: "As <em>Formigas</em>", sub: "Conto publicado em Seminário dos Ratos, 1977", icon: "🐜", type: "single",
    caption: "“As formigas” faz parte de Seminário dos Ratos (1977), livro em que o cotidiano é rachado por situações estranhas. Aqui, o estranho chega devagar, pelo chão do quarto.",
    art: "As Formigas", emoji: "🐜" },
  { id: 3, theme: "dark", title: "Duas estudantes, <em>um mistério</em>", icon: "🏚️", type: "single",
    caption: "Duas jovens estudantes alugam um quarto num velho sobrado. O espaço — apertado, antigo, cheio de silêncios — já diz muito: a casa é uma personagem. Repare como o ambiente prepara o medo antes de qualquer coisa acontecer.",
    art: "O quarto no sobrado", emoji: "🏚️" },
  { id: 4, theme: "paper", title: "O olhar da <em>narradora</em>", icon: "🖋️", type: "single",
    caption: "A história é contada em primeira pessoa. Ela narra o que viu e sentiu — e é por esse filtro que o leitor decide se acredita ou não. Narradora que sabe tanto quanto a gente: é isso que aumenta o suspense.",
    art: "Narração em 1ª pessoa", emoji: "🖋️" },
  { id: 5, theme: "dark", title: "Quando o fantástico <em>invade o real</em>", icon: "🎬", type: "reel",
    caption: "Reel: encenação com falas FICCIONAIS inspiradas no clima do conto. Trechos reais devem ser citados do livro, com a edição." },
  { id: 6, theme: "paper", title: "O que as formigas <em>simbolizam?</em>", icon: "🎠", type: "carousel",
    caption: "Carrossel: arraste e veja como detalhes pequenos viram sentido. (Interpretações — não verdades únicas.)",
    slides: [
      { h: "Pequenas, mas muitas", t: "As formigas agem em grupo e em silêncio. O medo no conto não vem de um grande susto, e sim do acúmulo de pequenos sinais." },
      { h: "O trecho", t: "Cole aqui um <mark>trecho curto e fiel</mark> do conto.", src: EDICAO },
      { h: "Linguagem", t: "Frases simples, descrições do cotidiano e um clima que vai ficando tenso: o estranho nasce do concreto." },
      { h: "Leitura possível", t: "As formigas podem sugerir o que persiste e trabalha sob a superfície: a morte, a memória, o que não se resolve. E você, o que vê?" }
    ] },
  { id: 7, theme: "paper", title: "Uma vida em <em>capítulos</em>", icon: "⏳", type: "carousel",
    caption: "Linha do tempo: de São Paulo ao século XXI. Lygia viveu 103 anos e atravessou quase todo o século XX escrevendo. Passe os slides e veja onde “As formigas” entra nessa história.",
    slides: [
      { h: "1918", t: "Lygia Fagundes Telles nasce em São Paulo, em 19 de abril." },
      { h: "Formação", t: "Estuda Direito, mas é a literatura que vira o centro da sua vida. Estreia cedo, ainda jovem, com livros de contos." },
      { h: "1977", t: "Publica <mark>Seminário dos Ratos</mark>, livro de contos que inclui “As formigas”: o fantástico rachando o cotidiano." },
      { h: "Reconhecimento", t: "Ocupa uma cadeira na Academia Brasileira de Letras e recebe o Prêmio Camões (2005). <small>(Grupo: conferir datas e prêmios na pesquisa.)</small>" },
      { h: "2022", t: "Morre em São Paulo, em 3 de abril, aos 103 anos — deixando uma obra que continua sendo lida e relida." }
    ] },
  { id: 8, theme: "green", title: "Quem habita o <em>sobrado?</em>", icon: "🕯️", type: "carousel",
    caption: "Personagens, espaço, conflito e linguagem em 4 slides. O conto é pequeno, mas cada elemento carrega peso. Releia com esse olhar.",
    slides: [
      { h: "A narradora", t: "Jovem estudante que conta tudo em 1ª pessoa. Ela é nossa única janela para o quarto — e isso limita (e aguça) o que sabemos." },
      { h: "A prima e a dona da casa", t: "A companhia da outra jovem divide o medo; a dona do sobrado aparece como figura de autoridade e mistério. <small>(Confirmar detalhes e nomes no texto.)</small>" },
      { h: "Espaço e conflito", t: "Um quarto barato num sobrado velho: o espaço apertado prepara o medo. O conflito é entre a razão das estudantes e aquilo que o quarto parece esconder." },
      { h: "Linguagem", t: "Frases curtas, detalhes do cotidiano, sugestão em vez de explicação. Exemplo: <mark>cole um trecho fiel</mark>", src: EDICAO }
    ] },
  { id: 9, theme: "dark", title: "Código do <em>mistério</em>", icon: "💻", type: "digital",
    caption: "Missão #ModernismoDigital (Informática): este perfil inteiro foi programado pelo GP 08 com HTML, CSS e JavaScript. O quiz do link na bio testa sua leitura de “As formigas” e de Lygia." }
];

const HIGHLIGHTS = [
  { name: "Vida", emoji: "⌨️", stories: [
      { h: "Vida", t: "Nascida em São Paulo, Lygia cresceu entre cidades do interior paulista e a capital. Formou-se em Direito e se consolidou como escritora." },
      { h: "Reconhecimento", t: "Membro da Academia Brasileira de Letras e vencedora de importantes prêmios literários. (Conferir lista e datas na pesquisa do grupo.)" }] },
  { name: "Obras", emoji: "📚", stories: [
      { h: "Romances", t: "Ciranda de Pedra • Verão no Aquário • As Meninas" },
      { h: "Contos", t: "Antes do Baile Verde • Seminário dos Ratos (1977), onde está “As formigas” • Venha ver o pôr do sol" }] },
  { name: "Estilo", emoji: "🪶", stories: [
      { h: "Psicológico", t: "O foco está no que as personagens sentem e escondem." },
      { h: "Fantástico", t: "O estranho entra no cotidiano sem aviso — e fica." },
      { h: "Linguagem", t: "Precisa, sugestiva, cheia de detalhes que pesam mais do que parecem." }] },
  { name: "Quiz", emoji: "🐜", stories: "quiz" }
];

const STORIES_QUIZ = [
  { type: "poll", h: "ENQUETE", q: "Você dormiria nesse quarto?", opts: ["Sim, sem medo 😎", "Só de luz acesa 💡", "Nem pensar 🏃"], fake: [18, 41, 41] },
  { type: "ask", h: "CAIXA DE PERGUNTAS", q: "O que você acha que as formigas representam?" },
  { type: "read", h: "LEITURA DRAMATIZADA", lines: ["Era um quarto simples, num sobrado antigo…", "As duas estudantes não sabiam ainda…", "…o que se movia, bem baixinho, pelo chão."], note: "(Fala FICCIONAL do grupo. Substitua por trecho fiel do livro.)" }
];

const QUIZ = [
  { q: "Em que livro foi publicado o conto “As formigas”?", o: ["Antes do Baile Verde", "Seminário dos Ratos", "As Meninas"], a: 1, e: "“As formigas” integra Seminário dos Ratos (1977)." },
  { q: "Quem narra o conto?", o: ["Narrador onisciente, em 3ª pessoa", "Uma das estudantes, em 1ª pessoa", "A dona da pensão"], a: 1, e: "A narração é em 1ª pessoa, por uma das jovens. Confira no texto." },
  { q: "Qual é o espaço principal da história?", o: ["Um quarto num velho sobrado", "Uma fazenda no sertão", "Uma universidade moderna"], a: 0, e: "O ambiente fechado e antigo reforça o clima de tensão." },
  { q: "Que elemento do gênero fantástico aparece no conto?", o: ["Viagem no tempo", "O estranho que invade o cotidiano", "Uma criatura mitológica"], a: 1, e: "Lygia faz o estranho nascer de situações comuns." },
  { q: "Qual traço de estilo marca a escrita de Lygia?", o: ["Foco psicológico e sugestão", "Regionalismo com dialeto", "Poesia concreta"], a: 0, e: "Ela trabalha o psicológico e o não-dito." }
];

const REEL = [
  "🎬 Cena 1 — noite. Duas estudantes entram no quarto.",
  "“Esse quarto é barato… e a casa é velha.”",
  "“Você ouviu isso?”",
  "🐜 … passinhos, bem baixinhos, no chão.",
  "O que parecia comum já não é.",
  "#AsFormigas • Lygia Fagundes Telles"
];

const COMMENTS = [
  { u: "estudante_leitora", t: "A narradora sabe tanto quanto a gente — isso aumenta o suspense!" },
  { u: "leitor_curioso", t: "As formigas transformam um quarto comum em algo assustador." }
];

/* ---------- AVATAR (use avatar.jpg na pasta para trocar) ---------- */
(function avatar() {
  const a = $("#avatar"), img = new Image();
  img.src = "avatar.jpg"; img.alt = "Ilustração representando Lygia Fagundes Telles";
  img.onload = () => { a.textContent = ""; a.appendChild(img); };
  a.textContent = "👩‍🦳"; a.title = "Ilustração representando a autora (substitua por avatar.jpg)";
})();

/* ---------- PERFIL ---------- */
let following = false;
$("#followBtn").onclick = e => {
  following = !following;
  e.target.textContent = following ? "Seguindo ✓" : "Seguir";
  e.target.classList.toggle("following", following);
  $("#nFollowers").textContent = following ? 843 : 842;
};
$("#bell").onclick = e => { e.target.textContent = e.target.textContent === "🔔" ? "🔕" : "🔔"; };
$("#msgBtn").onclick = () => openModal(`<h3 class="m-title">Mensagem</h3><p class="m-caption">Lygia (perfil fictício) respondeu:<br><br><i>“Leia o conto até o fim e depois me conte o que viu no chão do quarto.”</i><br><br><small>Fala ficcional criada pelo GP 08.</small></p>`);

/* ---------- GRADE ---------- */
function renderGrid() {
  const g = $("#grid");
  POSTS.forEach(p => {
    const c = el("button", `cell t-${p.theme}`);
    c.innerHTML = `<h3>${p.title}</h3>${p.sub ? `<small>${p.sub}</small>` : ""}
      ${p.type === "reel" ? '<span class="badge">🎞️</span>' : p.type === "carousel" ? '<span class="badge">❐</span>' : ""}
      <span class="deco">${p.icon}</span>`;
    c.onclick = () => openPost(p);
    g.appendChild(c);
  });
  const r = $("#reels");
  POSTS.filter(p => p.type === "reel").forEach(p => {
    const c = el("button", `cell t-${p.theme}`, `<h3>${p.title}</h3><span class="badge">🎞️</span>`);
    c.onclick = () => openPost(p);
    r.appendChild(c);
  });
  $("#nPosts").textContent = 9;
}

document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === t));
  ["grid", "reels", "tagged"].forEach(id => $("#" + id).classList.toggle("hidden", id !== t.dataset.tab));
});

/* ---------- MODAL ---------- */
const overlay = $("#overlay");
let reelTimer = null;
function openModal(html) { $("#modalBody").innerHTML = html; overlay.classList.remove("hidden"); document.body.style.overflow = "hidden"; }
function closeModal() { overlay.classList.add("hidden"); $("#modalBody").innerHTML = ""; clearInterval(reelTimer); document.body.style.overflow = ""; }
$("#closeModal").onclick = closeModal;
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); closeStory(); } });

function likeRow() {
  return `<div class="m-actions"><button class="like" aria-label="Curtir">♡</button><span>💬</span><span>➤</span></div>`;
}
function bindLike(root) {
  const b = $(".like", root);
  if (b) b.onclick = () => { b.classList.toggle("on"); b.textContent = b.classList.contains("on") ? "♥" : "♡"; };
}

function openPost(p) {
  if (p.type === "reel") return openReel(p);
  if (p.type === "carousel") return openCarousel(p);
  if (p.type === "digital") return openDigital(p);
  openModal(`<h3 class="m-title">${p.art}</h3><div class="m-meta">lygia.fagundes.telles_gp08</div>
    <div class="m-art t-${p.theme}"><div class="big">${p.emoji}</div>${p.title}</div>${likeRow()}
    <p class="m-caption"><b>lygia.gp08</b> ${p.caption}</p>`);
  bindLike($("#modalBody"));
}

function openCarousel(p) {
  let i = 0;
  const slides = p.slides.map(s => `<div class="slide"><div class="m-art t-paper" style="margin:0"><b style="color:#8c1d2b">${s.h}</b><br><br>${s.t}${s.src ? `<div class="source" style="color:#5a3a2a">${s.src}</div>` : ""}</div></div>`).join("");
  openModal(`<h3 class="m-title">${p.title.replace(/<[^>]+>/g, "")}</h3><div class="m-meta">Carrossel • ${p.slides.length} slides</div>
    <div class="carousel"><div class="slides" id="slides">${slides}</div>
    <button class="car-nav prev">‹</button><button class="car-nav next">›</button></div>
    <div class="dots" id="dots">${p.slides.map(() => "<i></i>").join("")}</div>${likeRow()}<p class="m-caption"><b>lygia.gp08</b> ${p.caption}</p>`);
  const root = $("#modalBody"), sl = $("#slides", root), dots = [...$("#dots", root).children];
  const go = n => {
    i = (n + p.slides.length) % p.slides.length;
    [...sl.children].forEach(s => s.style.transform = `translateX(-${i * 100}%)`);
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
  };
  $(".prev", root).onclick = () => go(i - 1);
  $(".next", root).onclick = () => go(i + 1);
  let x0 = null;
  sl.addEventListener("pointerdown", e => x0 = e.clientX);
  sl.addEventListener("pointerup", e => { if (x0 != null && Math.abs(e.clientX - x0) > 40) go(i + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  go(0); bindLike(root);
}

function openDigital(p) {
  openModal(`<h3 class="m-title">Código do mistério</h3><div class="m-meta">#ModernismoDigital • Informática 3º ano</div>
    <pre class="code"><span style="color:#8a7a66">// o medo, em JavaScript</span>
<span style="color:#e07a7a">const</span> quarto = { espaco: <span style="color:#b5d99c">"sobrado velho"</span>, formigas: 0 };
<span style="color:#e07a7a">function</span> anoitecer() {
  quarto.formigas += <span style="color:#d9b88f">1</span>;
  <span style="color:#e07a7a">return</span> quarto.formigas &gt; <span style="color:#d9b88f">10</span>
    ? <span style="color:#b5d99c">"algo não está certo…"</span>
    : <span style="color:#b5d99c">"só mais uma noite"</span>;
}</pre>
    <p class="m-caption" style="margin:10px 0">As formigas deste site andam por um <code>&lt;canvas&gt;</code>, fogem do mouse e crescem em número como o medo do conto: pequenas ações somadas, a mesma ideia do texto.</p>
    <a class="next-btn" style="display:inline-block;text-decoration:none;color:#fff" href="quiz.html">🐜 Abrir o quiz</a>
    ${likeRow()}<p class="m-caption"><b>lygia.gp08</b> ${p.caption}</p>`);
  bindLike($("#modalBody"));
}

function openReel(p) {
  openModal(`<h3 class="m-title">Reel</h3><div class="m-meta">0:45 • encenação ficcional</div>
    <div class="reel t-dark"><div class="prog" id="prog"></div><div class="line" id="rline">Toque em ▶</div><div class="tag">Falas inventadas pelo grupo — ficção</div></div>
    <div style="text-align:center"><button class="btn primary" id="play" style="padding:9px 24px;flex:none">▶ Reproduzir</button></div>${likeRow()}
    <p class="m-caption"><b>lygia.gp08</b> ${p.caption}</p>`);
  const root = $("#modalBody");
  bindLike(root);
  $("#play", root).onclick = () => {
    clearInterval(reelTimer);
    let n = 0; const line = $("#rline", root), prog = $("#prog", root);
    const show = () => {
      line.style.opacity = 0;
      setTimeout(() => { line.textContent = REEL[n]; line.style.opacity = 1; prog.style.width = ((n + 1) / REEL.length * 100) + "%"; n++; }, 250);
      if (n >= REEL.length) clearInterval(reelTimer);
    };
    show(); reelTimer = setInterval(show, 2600);
  };
}

/* ---------- QUIZ ---------- */
function openQuiz() {
  let i = 0, score = 0;
  const render = () => {
    if (i >= QUIZ.length) {
      const msg = score >= 4 ? "Leitor(a) atento(a)! 🐜" : score >= 2 ? "Quase lá — releia o conto." : "As formigas te pegaram… leia o conto! 😅";
      openModal(`<h3 class="m-title">Resultado</h3><p style="font-size:2.4rem;margin:14px 0">${score} / ${QUIZ.length}</p><p class="m-caption">${msg}</p><br><button class="next-btn" id="again">Jogar de novo</button>`);
      $("#again").onclick = openQuiz; return;
    }
    const q = QUIZ[i];
    openModal(`<h3 class="m-title">Quiz • Desvende o mistério</h3><div class="m-meta">Pergunta ${i + 1} de ${QUIZ.length}</div>
      <div class="q-bar"><div style="width:${i / QUIZ.length * 100}%"></div></div>
      <p class="m-caption" style="margin-bottom:8px"><b>${q.q}</b></p>
      ${q.o.map((o, k) => `<button class="q-opt" data-k="${k}">${o}</button>`).join("")}
      <p class="q-exp" id="qexp"></p><button class="next-btn hidden" id="qnext">${i === QUIZ.length - 1 ? "Ver resultado" : "Próxima ›"}</button>`);
    document.querySelectorAll(".q-opt").forEach(b => b.onclick = () => {
      const k = +b.dataset.k;
      document.querySelectorAll(".q-opt").forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("ok"); });
      if (k === q.a) score++; else b.classList.add("no");
      $("#qexp").textContent = q.e; $("#qnext").classList.remove("hidden");
    });
    $("#qnext").onclick = () => { i++; render(); };
  };
  render();
}
$("#quizBanner").onclick = openQuiz;

/* ---------- STORIES ---------- */
const storyOv = $("#storyOverlay");
let sList = [], sIdx = 0, sTimer = null;
function openStories(name, list) {
  sList = list; sIdx = 0;
  $("#storyTitle").textContent = name;
  $("#bars").innerHTML = list.map(() => "<div><i></i></div>").join("");
  storyOv.classList.remove("hidden"); document.body.style.overflow = "hidden";
  showStory();
}
function closeStory() { clearTimeout(sTimer); storyOv.classList.add("hidden"); document.body.style.overflow = ""; }
function showStory() {
  clearTimeout(sTimer);
  const s = sList[sIdx], body = $("#storyBody");
  [...$("#bars").children].forEach((b, k) => { b.classList.toggle("done", k < sIdx); const f = $("i", b); f.style.transition = "none"; f.style.width = k < sIdx ? "100%" : "0"; });
  const interactive = s.type === "poll" || s.type === "ask";
  const dur = interactive ? 0 : (s.type === "read" ? 9000 : 6000);
  body.innerHTML = "";
  if (s.type === "poll") {
    body.append(el("h3", "", s.h), el("p", "", s.q));
    s.opts.forEach((o, k) => {
      const b = el("button", "poll-bar", `<i style="width:0"></i><span><b>${o}</b><b class="pc"></b></span>`);
      b.onclick = () => { body.querySelectorAll(".poll-bar").forEach((x, j) => { const v = s.fake[j] + (j === k ? 1 : 0); $("i", x).style.width = v + "%"; $(".pc", x).textContent = v + "%"; x.disabled = true; }); sTimer = setTimeout(nextStory, 2500); };
      body.append(b);
    });
  } else if (s.type === "ask") {
    const inp = el("input"); inp.placeholder = "Escreva sua resposta…";
    const b = el("button", "btn", "Enviar");
    b.onclick = () => { body.innerHTML = `<h3>Enviado! 🐜</h3><p>Resposta ficcional do perfil:<br><i>“Talvez as formigas sejam aquilo que não vemos, mas que trabalha sem parar.”</i></p>`; sTimer = setTimeout(nextStory, 3500); };
    body.append(el("h3", "", s.h), el("p", "", s.q), inp, b);
  } else if (s.type === "read") {
    body.append(el("h3", "", s.h));
    const p = el("p"); body.append(p, el("small", "", s.note));
    let n = 0; (function tick() { if (!storyOv.classList.contains("hidden") && sList[sIdx] === s && n < s.lines.length) { p.innerHTML += (n ? "<br><br>" : "") + s.lines[n++]; setTimeout(tick, 2600); } })();
  } else {
    body.append(el("h3", "", s.h), el("p", "", s.t));
  }
  if (dur) {
    requestAnimationFrame(() => { const f = $("i", $("#bars").children[sIdx]); f.style.transition = `width ${dur}ms linear`; f.style.width = "100%"; });
    sTimer = setTimeout(nextStory, dur);
  }
}
function nextStory() { if (sIdx < sList.length - 1) { sIdx++; showStory(); } else { const h = sList; closeStory(); } }
function prevStory() { if (sIdx > 0) sIdx--; showStory(); }
$("#tapNext").onclick = nextStory; $("#tapPrev").onclick = prevStory; $("#closeStory").onclick = closeStory;
storyOv.addEventListener("click", e => { if (e.target === storyOv) closeStory(); });

function renderHighlights() {
  const h = $("#highlights");
  HIGHLIGHTS.forEach(x => {
    const b = el("button", "hl", `<div class="ring"><div>${x.emoji}</div></div>${x.name}`);
    b.onclick = () => openStories(x.name, x.stories === "quiz" ? STORIES_QUIZ : x.stories.map(s => ({ type: "text", ...s })));
    h.appendChild(b);
  });
}

/* ---------- COMENTÁRIOS ---------- */
function renderComments() {
  const c = $("#comments");
  COMMENTS.forEach(m => {
    const d = el("div", "comment", `<div class="pic">${m.u[0].toUpperCase()}</div><div><small>@${m.u} • ficcional</small>${m.t}</div><button class="heart">♡</button>`);
    const h = $(".heart", d);
    h.onclick = () => { h.classList.toggle("on"); h.textContent = h.classList.contains("on") ? "♥" : "♡"; };
    c.appendChild(d);
  });
}

/* ---------- FORMIGAS NO FUNDO ---------- */
(function ants() {
  const cv = $("#ants"), ctx = cv.getContext("2d");
  const fit = () => { cv.width = innerWidth; cv.height = innerHeight; };
  addEventListener("resize", fit); fit();
  const N = 14, A = Array.from({ length: N }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, a: Math.random() * 6.28, s: .4 + Math.random() * .6 }));
  let mx = -999, my = -999;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
  (function loop(t) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.font = "16px serif"; ctx.textAlign = "center";
    A.forEach(a => {
      const d = Math.hypot(a.x - mx, a.y - my);
      if (d < 90) a.a = Math.atan2(a.y - my, a.x - mx); else a.a += (Math.random() - .5) * .15;
      a.x += Math.cos(a.a) * a.s * (d < 90 ? 4 : 1); a.y += Math.sin(a.a) * a.s * (d < 90 ? 4 : 1);
      if (a.x < -20) a.x = cv.width + 10; if (a.x > cv.width + 20) a.x = -10;
      if (a.y < -20) a.y = cv.height + 10; if (a.y > cv.height + 20) a.y = -10;
      ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.a + Math.PI / 2); ctx.fillText("🐜", 0, 0); ctx.restore();
    });
    requestAnimationFrame(loop);
  })();
})();

renderGrid(); renderHighlights(); renderComments();
