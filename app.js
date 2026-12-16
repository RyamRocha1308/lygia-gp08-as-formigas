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
  img.onload = () => { a.textContent = ""; a.appendChild(img); const n = img.cloneNode(); $("#navAvatar").textContent = ""; $("#navAvatar").appendChild(n); };
  $("#navAvatar").textContent = "👩‍🦳";
  a.textContent = "👩‍🦳";
})();

/* ---------- FOTO DE PERFIL AMPLIADA ---------- */
$("#avatar").onclick = () => {
  openModal(`<div class="av-view"><div class="av-big">${$("#avatar").innerHTML}</div>
    <div class="av-name"><b>lygia.fagundes.telles_gp08</b><small>Lygia Fagundes Telles | GP 08</small></div>
    <div class="ig-bar av-bar"><button class="like" aria-label="Curtir">${IC.heart}</button><button aria-label="Enviar mensagem">${IC.comment}</button><button aria-label="Enviar">${IC.send}</button></div></div>`, "ig avatar-modal");
  const l = $(".av-bar .like"); l.onclick = () => l.classList.toggle("on");
};

/* ---------- PERFIL ---------- */
let following = false;
$("#followBtn").onclick = e => {
  following = !following;
  e.target.textContent = following ? "Seguindo" : "Seguir";
  e.target.classList.toggle("following", following);
  $("#nFollowers").textContent = following ? 843 : 842;
};
$("#bell").onclick = e => e.currentTarget.classList.toggle("on");
$("#msgBtn").onclick = () => openModal(`<h3 class="m-title">Mensagem</h3><p class="m-caption">Lygia (perfil fictício) respondeu:<br><br><i>“Leia o conto até o fim e depois me conte o que viu no chão do quarto.”</i><br><br><small>Fala ficcional criada pelo GP 08.</small></p>`);

/* ---------- CAPAS (arte em SVG; para usar foto, salve img/post-N.jpg) ---------- */
const ant = (x, y, s = 1, r = 0, c = "#2a1a12") => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${c}" stroke="${c}" stroke-width="1.6" stroke-linecap="round">
  <ellipse cx="0" cy="-16" rx="5" ry="6"/><ellipse cx="0" cy="-4" rx="4" ry="6"/><ellipse cx="0" cy="12" rx="7" ry="10"/>
  <path fill="none" d="M-3-20-9-30M3-20 9-30M-4-6-16-12M4-6 16-12M-4-2-18 4M4-2 18 4M-4 2-16 18M4 2 16 18"/></g>`;
const leaf = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C30-14 60 12 44 58C14 58-8 30 0 0Z" fill="#8c1d2b" opacity=".85"/><path d="M4 6C22 22 32 38 40 54" stroke="#4a0d15" stroke-width="2" fill="none"/></g>`;
const torn = (c = "#e9d3ae") => `<path d="M0 330l22-8 20 10 24-12 26 9 22-10 28 11 24-9 26 8 24-11 26 10 22-8 26 9 24-10 26 8 22-9 24 10 20-7V400H0Z" fill="${c}"/>`;
const DECOR = {
  1: () => `${leaf(10, 250, 1.1, -20)}${leaf(330, 20, .9, 150)}
    <g transform="translate(250 150)"><path d="M-70 250C-70 170-40 130 0 130S70 170 70 250Z" fill="#1d1613"/><ellipse cx="0" cy="60" rx="46" ry="56" fill="#d8b890"/>
    <path d="M-58 55C-66-10-20-38 20-30 62-24 70 30 56 62 52 20 20 0-10 10-40 18-48 40-58 55Z" fill="#3b2a22"/><circle cx="-18" cy="56" r="3.5" fill="#2a1a12"/><circle cx="18" cy="56" r="3.5" fill="#2a1a12"/><path d="M-12 84q12 8 24 0" stroke="#7a3a2a" stroke-width="3" fill="none"/>
    <path d="M-46 130c-30 20-30 60 10 70" stroke="#d8b890" stroke-width="16" fill="none" stroke-linecap="round"/></g>${ant(60, 372, .7, 70)}`,
  2: () => `${leaf(0, 0, 1, 10)}${torn()}${ant(110, 368, 1, 80)}${ant(290, 372, .8, 100)}${ant(220, 355, .6, 60)}`,
  3: () => `<g><path d="M40 330V190l160-70 160 70v140Z" fill="#2c211b" stroke="#4a382c" stroke-width="3"/><path d="M40 190l160-70 160 70" fill="#1c1410"/>
    ${[[80, 215], [150, 215], [240, 215], [310, 215], [80, 275], [150, 275], [240, 275], [310, 275]].map(([x, y], k) => `<rect x="${x}" y="${y}" width="32" height="42" fill="${k % 3 === 1 ? "#f2b45a" : "#15100d"}" ${k % 3 === 1 ? 'style="filter:drop-shadow(0 0 8px #f2b45a)"' : ""}/>`).join("")}
    <rect x="178" y="270" width="44" height="60" fill="#120d0a"/></g>${torn("#e9d3ae")}${ant(120, 372, .8, 80)}${ant(300, 370, .7, 95)}`,
  4: () => `${leaf(300, 0, 1, 20)}<g transform="translate(70 330) rotate(-35)"><path d="M0 0l180-0 40-12-40-12H0z" fill="#1b1410"/><path d="M220-12l50 0-24-14z" fill="#d9b88f" transform="translate(-10 0)"/><rect x="40" y="-24" width="90" height="24" fill="#8c1d2b"/></g>
    <path d="M20 360q60-24 120 0t120 0 120 0" stroke="#7a5a3e" stroke-width="2" fill="none" opacity=".6"/>`,
  5: () => `<rect x="150" y="60" width="100" height="150" fill="#0d0b0a" stroke="#4a382c" stroke-width="4"/><path d="M200 60v150M150 135h100" stroke="#4a382c" stroke-width="3"/><path d="M0 400L120 260h160L400 400Z" fill="#1a1411" opacity=".8"/>${ant(200, 320, 1.6, 20, "#e9d3ae")}`,
  6: () => `${leaf(0, 0, 1, 10)}${torn()}<ellipse cx="200" cy="355" rx="120" ry="36" fill="none" stroke="#8c1d2b" stroke-width="3"/>${ant(210, 348, 1.2, 70)}`,
  7: () => `<path d="M30 330h340" stroke="#4a2018" stroke-width="3"/>${[60, 140, 220, 300, 360].map(x => `<circle cx="${x}" cy="330" r="8" fill="#8c1d2b"/>`).join("")}${leaf(0, 0, 1, 10)}${ant(330, 270, .8, 20)}`,
  8: () => `<g opacity=".9"><rect x="150" y="200" width="100" height="130" fill="#12180f"/><ellipse cx="200" cy="200" rx="50" ry="14" fill="#1b2a1f"/><circle cx="235" cy="270" r="5" fill="#d9b88f"/></g><rect x="290" y="230" width="22" height="90" fill="#e9d3ae"/><path d="M301 214q-9 14 0 22 9-8 0-22Z" fill="#f2b45a" style="filter:drop-shadow(0 0 10px #f2b45a)"/>${leaf(10, 260, 1, -30)}${ant(70, 350, .8, 80)}`,
  9: () => `<text x="30" y="320" font-family="Consolas,monospace" font-size="80" fill="#e07a7a">&lt;/&gt;</text><text x="250" y="320" font-family="Consolas,monospace" font-size="60" fill="#d9b88f">{ }</text>${ant(300, 150, .9, 160, "#e9d3ae")}${ant(80, 140, .7, 30, "#e9d3ae")}`
};
function cover(p, num) {
  const ctx = p.type === "carousel" && num ? `<span class="cv-count">1/${p.slides.length + 1}</span>` : "";
  return `<div class="cv t-${p.theme}${p.id === 1 ? " left" : ""}"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">${DECOR[p.id]()}</svg>
    <div class="cv-t">${p.title}${p.sub ? `<small>${p.sub}</small>` : ""}</div>
    <img src="img/post-${p.id}.jpg" alt="" onerror="this.remove()">${ctx}</div>`;
}

/* ---------- GRADE ---------- */
function renderGrid() {
  const g = $("#grid");
  POSTS.forEach(p => {
    const c = el("button", "cell", cover(p));
    if (p.type === "reel") c.insertAdjacentHTML("beforeend", '<span class="badge"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8.5h18M9 3l3 5.5M15 3l3 5.5"/><path d="m10.5 12.5 4 2.5-4 2.5z" fill="#fff"/></svg></span>');
    if (p.type === "carousel") c.insertAdjacentHTML("beforeend", '<span class="badge"><svg viewBox="0 0 24 24" fill="#fff"><rect x="8" y="2" width="14" height="14" rx="3"/><path d="M4 7v11a3 3 0 0 0 3 3h11" fill="none" stroke="#fff" stroke-width="2"/></svg></span>');
    c.onclick = () => openPost(p);
    g.appendChild(c);
  });
  const r = $("#reels");
  POSTS.filter(p => p.type === "reel").forEach(p => { const c = el("button", "cell", cover(p)); c.onclick = () => openPost(p); r.appendChild(c); });
  $("#nPosts").textContent = POSTS.length;
}

document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === t));
  ["grid", "reels", "tagged"].forEach(id => $("#" + id).classList.toggle("hidden", id !== t.dataset.tab));
});

/* ---------- MODAL ---------- */
const overlay = $("#overlay");
let reelTimer = null;
function openModal(html, cls = "") { $("#modal").className = "modal " + cls; $("#modalBody").innerHTML = html; overlay.classList.remove("hidden"); document.body.style.overflow = "hidden"; }
function closeModal() { overlay.classList.add("hidden"); $("#modalBody").innerHTML = ""; clearInterval(reelTimer); document.body.style.overflow = ""; }
$("#closeModal").onclick = closeModal;
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); closeStory(); } });

/* ---------- VISOR DE POST (layout do Instagram) ---------- */
const IC = {
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.652-.295-.218-1.24-1.093-3.74-3.37C5.1 14.5 2.5 12.5 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938Z"/></svg>',
  comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M22 3 9.218 10.083"/><path d="M11.698 20.334 22 3.001H2l7.218 7.082Z"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 21 12 13.44 4 21V3h16Z"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="1.8"/><circle cx="6" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/></svg>'
};
const LIKES = [128, 97, 143, 86, 215, 174, 119, 102, 156];
const WHEN = ["HÁ 6 DIAS", "HÁ 5 DIAS", "HÁ 5 DIAS", "HÁ 4 DIAS", "HÁ 3 DIAS", "HÁ 3 DIAS", "HÁ 2 DIAS", "HÁ 2 DIAS", "HÁ 1 DIA"];
function shell(p, media, extra = "") {
  const n = LIKES[p.id - 1];
  return `<div class="ig-head"><div class="ig-av" data-av></div><div><b>lygia.fagundes.telles_gp08</b><small>${p.type === "reel" ? "Áudio original" : "São Paulo"}</small></div><span class="ig-more">${IC.more}</span></div>
  <div class="ig-media">${media}<div class="heart-pop hidden">♥</div></div>
  <div class="ig-bar"><button class="like" aria-label="Curtir">${IC.heart}</button><button class="cm" aria-label="Comentar">${IC.comment}</button><button aria-label="Enviar">${IC.send}</button><button class="sv" aria-label="Salvar">${IC.save}</button></div>
  ${extra}<div class="ig-likes"><b><span class="ln">${n}</span> curtidas</b></div>
  <p class="ig-cap"><b>lygia.fagundes.telles_gp08</b> ${p.caption}</p>
  <button class="ig-vc">Ver todos os 2 comentários</button><div class="ig-cm hidden">${COMMENTS.map(c => `<p><b>${c.u}</b> ${c.t}</p>`).join("")}</div>
  <div class="ig-when">${WHEN[p.id - 1]}</div>`;
}
function wire(p) {
  const root = $("#modalBody"), like = $(".like", root), ln = $(".ln", root), base = LIKES[p.id - 1];
  const set = on => { like.classList.toggle("on", on); ln.textContent = base + (on ? 1 : 0); };
  like.onclick = () => set(!like.classList.contains("on"));
  const m = $(".ig-media", root), pop = $(".heart-pop", root);
  m.addEventListener("dblclick", () => { set(true); pop.classList.remove("hidden"); pop.style.animation = "none"; void pop.offsetWidth; pop.style.animation = ""; setTimeout(() => pop.classList.add("hidden"), 800); });
  $(".sv", root).onclick = e => e.currentTarget.classList.toggle("on");
  $(".cm", root).onclick = $(".ig-vc", root).onclick = () => { $(".ig-cm", root).classList.toggle("hidden"); };
  const av = $("[data-av]", root); av.innerHTML = $("#avatar").innerHTML;
}
function openPost(p) {
  if (p.type === "reel") return openReel(p);
  if (p.type === "carousel") return openCarousel(p);
  if (p.type === "digital") return openDigital(p);
  openModal(shell(p, cover(p)), "ig"); wire(p);
}
function openCarousel(p) {
  let i = 0;
  const all = [cover(p, true), ...p.slides.map(s => `<div class="cv t-paper slide-card"><div class="sc"><b>${s.h}</b><br><br>${s.t}${s.src ? `<div class="source">${s.src}</div>` : ""}</div></div>`)];
  const media = `<div class="carousel"><div class="slides" id="slides">${all.map(s => `<div class="slide">${s}</div>`).join("")}</div>
    <button class="car-nav prev hidden">‹</button><button class="car-nav next">›</button><span class="cv-count" id="cnt">1/${all.length}</span></div>`;
  const dots = `<div class="dots" id="dots">${all.map(() => "<i></i>").join("")}</div>`;
  openModal(shell(p, media, dots), "ig"); wire(p);
  const root = $("#modalBody"), sl = $("#slides", root), ds = [...$("#dots", root).children];
  const go = n => {
    i = Math.max(0, Math.min(all.length - 1, n));
    [...sl.children].forEach(s => s.style.transform = `translateX(-${i * 100}%)`);
    ds.forEach((d, k) => d.classList.toggle("on", k === i));
    $("#cnt", root).textContent = `${i + 1}/${all.length}`;
    $(".prev", root).classList.toggle("hidden", i === 0); $(".next", root).classList.toggle("hidden", i === all.length - 1);
  };
  $(".prev", root).onclick = () => go(i - 1); $(".next", root).onclick = () => go(i + 1);
  let x0 = null;
  sl.addEventListener("pointerdown", e => x0 = e.clientX);
  sl.addEventListener("pointerup", e => { if (x0 != null && Math.abs(e.clientX - x0) > 40) go(i + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  go(0);
}
function openDigital(p) {
  const media = `<div class="cv t-dark code-card"><pre class="code"><span style="color:#8a7a66">// o medo, em JavaScript</span>
<span style="color:#e07a7a">const</span> quarto = { espaco: <span style="color:#b5d99c">"sobrado velho"</span>, formigas: 0 };
<span style="color:#e07a7a">function</span> anoitecer() {
  quarto.formigas += <span style="color:#d9b88f">1</span>;
  <span style="color:#e07a7a">return</span> quarto.formigas &gt; <span style="color:#d9b88f">10</span>
    ? <span style="color:#b5d99c">"algo não está certo…"</span>
    : <span style="color:#b5d99c">"só mais uma noite"</span>;
}</pre></div>`;
  openModal(shell(p, media, `<a class="ig-link" href="https://ryamrocha1308.github.io/lygia-gp08-as-formigas/quiz.html">🐜 Abrir o quiz</a>`), "ig"); wire(p);
}
function openReel(p) {
  const media = `<div class="reel t-dark"><div class="prog" id="prog"></div><div class="line" id="rline">Toque em ▶</div><button class="play" id="play">▶</button><div class="tag">Falas inventadas pelo grupo — ficção</div></div>`;
  openModal(shell(p, media), "ig"); wire(p);
  const root = $("#modalBody");
  $("#play", root).onclick = e => {
    e.currentTarget.classList.add("hidden"); clearInterval(reelTimer);
    let n = 0; const line = $("#rline", root), prog = $("#prog", root);
    const show = () => { line.style.opacity = 0; setTimeout(() => { line.textContent = REEL[n]; line.style.opacity = 1; prog.style.width = ((n + 1) / REEL.length * 100) + "%"; n++; }, 250); if (n >= REEL.length) { clearInterval(reelTimer); $("#play", root).classList.remove("hidden"); } };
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

/* ---------- STORIES ---------- */
const storyOv = $("#storyOverlay");
let sList = [], sIdx = 0, sTimer = null;
function openStories(name, list, bg) {
  sList = list; sIdx = 0;
  $("#story").style.background = bg || "";
  $("#storyAv").innerHTML = $("#avatar").innerHTML;
  $("#storyTitle").textContent = "lygia.fagundes.telles_gp08 • " + name;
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
function nextStory() {
  if (sIdx < sList.length - 1) { sIdx++; showStory(); }
  else if (hlIdx < HIGHLIGHTS.length - 1) openHighlight(hlIdx + 1);
  else closeStory();
}
function prevStory() {
  if (sIdx > 0) { sIdx--; showStory(); }
  else if (hlIdx > 0) openHighlight(hlIdx - 1);
  else showStory();
}
let hlIdx = 0;
function openHighlight(i) {
  const x = HIGHLIGHTS[i]; hlIdx = i;
  openStories(x.name, x.stories === "quiz" ? STORIES_QUIZ : x.stories.map(s => ({ type: "text", ...s })), HL_STYLE[x.name].bg);
}
$("#tapNext").onclick = nextStory; $("#tapPrev").onclick = prevStory; $("#closeStory").onclick = closeStory;
storyOv.addEventListener("click", e => { if (e.target === storyOv) closeStory(); });

const HL_STYLE = {
  Vida:   { bg: "linear-gradient(145deg,#e9cfa5,#b58a5a)", art: `<g fill="#2a1a12"><circle cx="32" cy="25" r="9" fill="#e9cfa5" stroke="#2a1a12" stroke-width="2.4"/><path d="M22 24c-2-9 5-14 11-13 7 1 10 8 8 15-1-6-5-9-9-9s-8 3-10 7Z"/><path d="M12 56c0-12 8-18 20-18s20 6 20 18Z"/></g>` },
  Obras:  { bg: "linear-gradient(145deg,#2f4a38,#16221a)", art: `<g stroke="#f1e4cf" stroke-width="2.2" stroke-linejoin="round"><rect x="12" y="38" width="40" height="9" rx="2" fill="#8c1d2b"/><rect x="16" y="28" width="34" height="9" rx="2" fill="#d9b88f"/><rect x="11" y="18" width="38" height="9" rx="2" fill="#e07a7a" transform="rotate(-4 30 22)"/><path d="M18 42.5h28M22 32.5h22" stroke="#2a1a12" stroke-width="1.6" fill="none"/></g>` },
  Estilo: { bg: "linear-gradient(145deg,#4a2a22,#150e0b)", art: `<g stroke-linecap="round" stroke-linejoin="round"><path d="M50 10C36 10 24 22 22 40c10-2 24-10 28-30Z" fill="#d9b88f" stroke="#f1e4cf" stroke-width="2"/><path d="M48 12 20 46" stroke="#8c1d2b" stroke-width="2.4" fill="none"/><path d="M20 46l-3 6" stroke="#f1e4cf" stroke-width="2.4" fill="none"/><path d="M16 56h28" stroke="#f1e4cf" stroke-width="2.4" fill="none"/></g>` },
  Quiz:   { bg: "linear-gradient(145deg,#a3283a,#4a0d15)", art: `<g fill="#f1e4cf" stroke="#f1e4cf" stroke-width="2" stroke-linecap="round"><ellipse cx="32" cy="22" rx="4" ry="5"/><ellipse cx="32" cy="31" rx="3.4" ry="5"/><ellipse cx="32" cy="44" rx="6" ry="8"/><path fill="none" d="M30 17 25 10M34 17 39 10M29 29 18 25M35 29 46 25M29 33 17 38M35 33 47 38M30 49 22 56M34 49 42 56"/></g>` }
};
function renderHighlights() {
  const h = $("#highlights");
  HIGHLIGHTS.forEach((x, i) => {
    const st = HL_STYLE[x.name];
    const b = el("button", "hl", `<div class="ring"><div class="hl-cv" style="background:${st.bg}"><svg viewBox="0 0 64 64">${st.art}</svg><img src="img/destaque-${x.name.toLowerCase()}.jpg" alt="" onerror="this.remove()"></div></div><span>${x.name}</span>`);
    b.onclick = () => openHighlight(i);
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

renderGrid(); renderHighlights();
