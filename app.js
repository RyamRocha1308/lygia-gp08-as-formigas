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
const EDICAO = "TELLES, Lygia Fagundes. “As formigas”. In: Seminário dos Ratos, 1977. Trecho conferido em cópias online; confirmar na edição impressa.";

// Se o grupo descobrir o crédito real das fotos (autor, acervo ou site), troque o texto abaixo.
const FOTOS_FONTE = "a capa é do Arquivo Nacional (fundo Correio da Manhã), domínio público, via Wikimedia Commons; as demais foram reunidas pelo GP 08 em pesquisa na internet (autoria não identificada).";

const POSTS = [
  { id: 1, theme: "photo", photo: "imagens/commons/lygia-semdata.jpg", photoAlt: "Retrato em preto e branco de Lygia Fagundes Telles diante de uma estante de livros", title: "Quem foi <em>Lygia?</em>", icon: "✒️", type: "carousel",
    slides: [{ img: "imagens/3.jpg" }, { img: "imagens/1.jpg" }, { img: "imagens/5.jpg" }, { img: "imagens/4.jpg" }, { img: "imagens/6.jpg" }],
    caption: "Lygia Fagundes Telles nasceu em São Paulo e se tornou uma das maiores vozes da prosa brasileira. Seus contos e romances olham para a intimidade, a memória e as relações humanas — e, às vezes, deixam o fantástico entrar pela fresta. Pós-1945, mas com um projeto estético só dela. Arraste para ver as fotos. <small>Fotos " + FOTOS_FONTE + "</small>",
    art: "Quem foi Lygia?", emoji: "👩‍🦳" },
  { id: 2, theme: "photo", photo: "imagens/commons/formiga.jpg", photoAlt: "Foto ilustrativa: uma formiga preta sobre um galho verde", title: "As <em>Formigas</em>", sub: "Conto publicado em Seminário dos Ratos, 1977", icon: "🐜", type: "single",
    caption: "“As formigas” faz parte de Seminário dos Ratos (1977), livro em que o cotidiano é rachado por situações estranhas. Aqui, o estranho chega devagar, pelo chão do quarto. <small>Foto ilustrativa: Carlos Eduardo Joos, Wikimedia Commons, CC BY 2.0.</small>",
    art: "As Formigas", emoji: "🐜" },
  { id: 3, theme: "photo", photo: "imagens/commons/sobrado.jpg", photoAlt: "Foto ilustrativa: fachada de um sobrado antigo, com janelas de madeira vermelhas", title: "Duas estudantes, <em>um mistério</em>", icon: "🏚️", type: "single",
    caption: "Ao anoitecer, duas estudantes sem muito dinheiro chegam a uma pensão num velho sobrado de janelas ovaladas, “iguais a dois olhos tristes”. O quarto fica no sótão, com o teto tão baixo que parte dele só se alcança de gatinhas. O espaço já diz muito: a casa é quase uma personagem, e o ambiente prepara o medo antes de qualquer fato estranho. <small>Foto ilustrativa (sobrado em Cuiabá): paulisson miura, Wikimedia Commons, CC BY 2.0.</small>",
    art: "O quarto no sobrado", emoji: "🏚️" },
  { id: 4, theme: "paper", title: "O olhar da <em>narradora</em>", icon: "🖋️", type: "single",
    caption: "A história é contada em primeira pessoa por uma das estudantes, que cursa Direito. Ela tem medo: abraça o ursinho de pelúcia, diz ter nojo de osso e sonha com o anão. A prima, que estuda Medicina, é a curiosa e racional. Só sabemos o que a narradora vê e sente, e é por esse filtro que o leitor decide se acredita ou não.",
    art: "Narração em 1ª pessoa", emoji: "🖋️" },
  { id: 5, theme: "dark", title: "Quando o fantástico <em>invade o real</em>", icon: "🎬", type: "reel",
    caption: "Reel: encenação com falas inventadas pelo GP 08, inspiradas no clima do conto. Não são trechos do livro." },
  { id: 6, theme: "paper", title: "O que as formigas <em>simbolizam?</em>", icon: "🎠", type: "carousel",
    caption: "Carrossel: arraste e veja como detalhes pequenos viram sentido. (Interpretações — não verdades únicas.)",
    slides: [
      { h: "Pequenas, mas muitas", t: "As formigas agem em grupo e em silêncio. O medo no conto não vem de um grande susto, e sim do acúmulo de pequenos sinais." },
      { h: "Só de ida", t: "Elas entram em trilha por baixo da porta e vão direto ao caixotinho de ossos, sem trilha de volta. De dia somem; à noite, voltam. O que elas fazem ali é o que ninguém consegue explicar." },
      { h: "O trecho", t: "A dona da pensão avisa, logo na chegada: <mark>“O inquilino antes de vocês também estudava medicina, tinha um caixotinho de ossos que esqueceu aqui, estava sempre mexendo neles.”</mark>", src: EDICAO },
      { h: "Leitura possível", t: "As formigas montam um esqueleto, como um filme de morte passado ao contrário. Podem sugerir o que persiste e trabalha sob a superfície: a morte, a memória, o que não se resolve. E você, o que vê?" }
    ] },
  { id: 7, theme: "paper", title: "Uma vida em <em>capítulos</em>", icon: "⏳", type: "carousel",
    caption: "Linha do tempo: de São Paulo ao século XXI. Lygia viveu 103 anos e escreveu por mais de seis décadas. Passe os slides e veja onde “As formigas” entra nessa história. <small>Fontes: ABL e Wikipédia. Imagens: Wikimedia Commons (créditos em cada foto).</small>",
    slides: [
      { h: "1918", t: "Lygia Fagundes Telles nasce em São Paulo, em 19 de abril. Cresce em cidades do interior paulista, onde o pai trabalhava como promotor." },
      { img: "imagens/commons/lygia-1945.jpg", cap: "Lygia em 1945", credit: "Domínio público · Wikimedia Commons", alt: "Retrato em preto e branco de Lygia Fagundes Telles jovem, em 1945" },
      { h: "Formação", t: "Estuda Direito no Largo de São Francisco, em São Paulo. A literatura vira o centro da vida: estreia aos 20 anos, com o livro de contos <mark>Porão e Sobrado</mark> (1938)." },
      { img: "imagens/commons/porao-e-sobrado.jpg", fit: true, cap: "Porão e Sobrado (1938)", credit: "Foto da capa: Gvfranca · CC BY-SA 4.0 · Wikimedia Commons", alt: "Capa do livro Porão e Sobrado, de Lygia Fagundes", },
      { h: "1954", t: "Publica <mark>Ciranda de Pedra</mark>, seu primeiro romance, que a torna conhecida em todo o país." },
      { img: "imagens/commons/lygia-hilst.jpg", cap: "Com a amiga Hilda Hilst, por volta de 1960", credit: "Autor desconhecido · domínio público · Wikimedia Commons", alt: "Fotografia antiga de duas mulheres em traje de festa: Lygia Fagundes Telles e Hilda Hilst" },
      { h: "1973", t: "Publica o romance <mark>As Meninas</mark>, premiado com o Jabuti, o Coelho Neto (ABL) e o prêmio da APCA." },
      { h: "1977", t: "Publica <mark>Seminário dos Ratos</mark>, livro de contos que inclui “As formigas”: o fantástico rachando o cotidiano." },
      { h: "Reconhecimento", t: "Ocupa a Cadeira 16 da Academia Brasileira de Letras (posse em 1987) e recebe o Prêmio Camões, o maior da língua portuguesa, em 2005." },
      { img: "imagens/commons/lygia-minc.jpg", cap: "Lygia em reunião do Conselho da Cinemateca, 2011", credit: "Foto: Augusto Canuto/MinC · CC BY 2.0 · Wikimedia Commons", alt: "Retrato de Lygia Fagundes Telles idosa, sorrindo, em 2011" },
      { h: "2022", t: "Morre em São Paulo, em 3 de abril, aos 103 anos — deixando uma obra que continua sendo lida e relida." }
    ] },
  { id: 8, theme: "green", title: "Quem habita o <em>sobrado?</em>", icon: "🕯️", type: "carousel",
    caption: "Personagens, espaço, conflito e linguagem em 4 slides. O conto é pequeno, mas cada elemento carrega peso. Releia com esse olhar. (Contém spoilers.)",
    slides: [
      { h: "A narradora", t: "Estuda Direito e conta tudo em 1ª pessoa. Tem medo: abraça o ursinho de pelúcia, tem nojo de osso e sonha com o anão. Ela é nossa única janela para o quarto, e isso limita (e aguça) o que sabemos." },
      { h: "A prima e a dona da pensão", t: "A prima estuda Medicina e é racional e curiosa: fascinada pelo esqueleto de anão, decide montá-lo. A dona é uma velha de peruca preta e charutinho, que fala pouco e só se preocupa com o gato." },
      { h: "Espaço e conflito", t: "Um quarto no sótão, de teto em declive, num sobrado velho que cheira a bolor. O conflito é entre a razão da prima e formigas que parecem montar sozinhas o esqueleto. <small>(Spoiler: as duas fogem de madrugada.)</small>" },
      { h: "Linguagem", t: "Comparações do cotidiano que dão vida à casa: <mark>“…velho sobrado de janelas ovaladas, iguais a dois olhos tristes, um deles vazado por uma pedrada.”</mark> A casa ganha olhos e já nos olha de volta.", src: EDICAO }
    ] },
  { id: 9, theme: "dark", title: "Código do <em>mistério</em>", icon: "💻", type: "digital",
    caption: "Missão #ModernismoDigital (Informática): este perfil inteiro foi programado pelo GP 08 com HTML, CSS e JavaScript. O quiz do link na bio testa sua leitura de “As formigas” e de Lygia." }
];

const HIGHLIGHTS = [
  { name: "Vida", stories: [
    { k: "VIDA • 1918", h: "Nascida em São Paulo", t: "Lygia Fagundes Telles nasceu em 19 de abril de 1918, em São Paulo. Cresceu entre a capital e cidades do interior paulista, e esse olhar sobre casas, famílias e silêncios aparece em toda a sua obra.", art: "city" },
    { k: "FORMAÇÃO", h: "Direito no Largo de São Francisco", t: "Estudou Direito, mas a literatura nunca saiu de cena. Foi como escritora, e não como advogada, que ela ficou conhecida no Brasil e no mundo.", art: "law" },
    { k: "ESTREIA", h: "Escrever desde muito jovem", t: "Começou a publicar ainda na juventude, com livros de contos, e seguiu escrevendo por mais de sete décadas. Romances, contos e crônicas.", art: "typewriter" },
    { k: "CONSAGRAÇÃO", h: "Academia Brasileira de Letras", t: "Lygia ocupou uma cadeira na Academia Brasileira de Letras e recebeu prêmios importantes, entre eles os Jabuti.", art: "laurel" },
    { k: "2005", h: "Prêmio Camões", t: "Em 2005 recebeu o Prêmio Camões, o mais importante da língua portuguesa, pelo conjunto da obra.", art: "medal" },
    { k: "2022", h: "103 anos de literatura", t: "Morreu em São Paulo, em 3 de abril de 2022, aos 103 anos. Deixou livros que continuam sendo lidos nas escolas e nas casas.", art: "candle" }
  ] },
  { name: "Obras", stories: [
    { k: "ROMANCES", h: "Três portas de entrada", t: "<b>Ciranda de Pedra</b> (1954), <b>Verão no Aquário</b> (1963) e <b>As Meninas</b> (1973): romances que olham para a intimidade e os conflitos de personagens quase sempre jovens.", art: "novels" },
    { k: "CONTOS", h: "A força do conto", t: "<b>Antes do Baile Verde</b> (1970) e <b>Seminário dos Ratos</b> (1977) reúnem contos em que o cotidiano esconde algo estranho, cruel ou inexplicável.", art: "tales" },
    { k: "ROMANCE • 1973", h: "As Meninas", t: "Três jovens dividem um pensionato em São Paulo, em plena ditadura. É um dos livros mais conhecidos de Lygia e retrata a vida de mulheres de gerações novas.", art: "girls3" },
    { k: "O NOSSO LIVRO • 1977", h: "Seminário dos Ratos", t: "É aqui que mora <b>“As formigas”</b>, conto que o GP 08 apresenta. O livro mistura o realismo do dia a dia com o fantástico.", art: "bookant" },
    { k: "CONEXÃO", h: "Lygia na sala de aula", t: "O Grupo 7 apresenta <b>“Venha ver o pôr do sol”</b>, outro conto da autora. Compare: dois contos, dois medos, o mesmo olhar sobre o que o cotidiano esconde.", art: "sunset" }
  ] },
  { name: "Estilo", stories: [
    { k: "TRAÇO 1", h: "Foco psicológico", t: "Lygia olha para dentro das personagens: medos, desejos, lembranças e o que elas preferem não dizer.", art: "eye" },
    { k: "TRAÇO 2", h: "O fantástico no cotidiano", t: "O estranho entra sem aviso, por uma porta entreaberta, e não pede licença nem explicação. O leitor fica entre acreditar e duvidar.", art: "door" },
    { k: "TRAÇO 3", h: "Sugerir, não explicar", t: "Frases curtas, detalhes pequenos e muitos não ditos. Muitas vezes o que não aparece no texto pesa mais do que o que aparece.", art: "whisper" },
    { k: "TRAÇO 4", h: "Casas, quartos, espaços", t: "Sobrados, pensões e quartos alugados são lugares que guardam histórias. Em Lygia, o espaço é quase uma personagem.", art: "house" },
    { k: "PÓS-1945", h: "Um projeto só dela", t: "A obra dialoga com a literatura brasileira pós-1945, mas segue um caminho próprio: Lygia não escreve como Clarice, nem como Guimarães Rosa, nem como João Cabral.", art: "paths" }
  ] },
  { name: "O conto", stories: [
    { k: "AS FORMIGAS", h: "Duas estudantes, um quarto", t: "A narradora (Direito) e a prima (Medicina) chegam a uma pensão num velho sobrado. O quarto, no sótão, guarda um caixotinho com ossos de anão, esquecido pelo inquilino anterior.", art: "girlshouse" },
    { k: "NARRAÇÃO", h: "Quem conta a história?", t: "Uma das jovens narra em <b>1ª pessoa</b>. Só sabemos o que ela vê e sente, e é por isso que o leitor sente o medo junto com ela.", art: "eye" },
    { k: "ESPAÇO", h: "O sobrado fala", t: "Um sobrado velho, com janelas que lembram dois olhos tristes, e um quarto de sótão com teto baixo criam a tensão antes mesmo de algo acontecer.", art: "house" },
    { k: "AS FORMIGAS", h: "Pequenas, muitas, silenciosas", t: "Entram em trilha por baixo da porta e vão direto aos ossos, sem trilha de volta. O medo vem do acúmulo de pequenos sinais, e não de um grande susto.", art: "trail" },
    { k: "GÊNERO", h: "Quando o fantástico invade o real", t: "Nada é explicado com todas as letras. O estranho entra no cotidiano e fica, e esse é o jeito de Lygia contar.", art: "door" },
    { k: "LEITURA POSSÍVEL", h: "O que elas simbolizam?", t: "Uma interpretação: o que persiste debaixo da superfície, como a memória, a morte e o que não se resolve. É uma leitura, e a sua pode ser outra.", art: "question" }
  ] },
  { name: "Quiz", stories: "quiz" }
];

const STORIES_QUIZ = [
  { type: "poll", k: "ENQUETE", h: "Você dormiria nesse quarto?", art: "house", opts: ["Sim, sem medo 😎", "Só de luz acesa 💡", "Nem pensar 🏃"], fake: [18, 41, 41] },
  { type: "ask", k: "CAIXA DE PERGUNTAS", h: "O que as formigas representam para você?", art: "question" },
  { type: "read", k: "LEITURA DRAMATIZADA", h: "Ouça o clima do conto", art: "trail", lines: ["Era um quarto simples, num sobrado antigo…", "As duas estudantes não sabiam ainda…", "…o que se movia, bem baixinho, pelo chão."], note: "Texto FICCIONAL do grupo, só para criar o clima. Não é trecho do livro." },
  { type: "cta", k: "DESAFIO", h: "Pronto para decifrar o mistério?", t: "São 26 perguntas sobre o conto e sobre a autora. Quanto você acerta?", art: "bookant", link: "quiz.html", label: "Fazer o quiz agora ›" }
];

const QUIZ = [
  { q: "Em que livro foi publicado o conto “As formigas”?", o: ["Antes do Baile Verde", "Seminário dos Ratos", "As Meninas"], a: 1, e: "“As formigas” integra Seminário dos Ratos (1977)." },
  { q: "Quem narra o conto?", o: ["Narrador onisciente, em 3ª pessoa", "Uma das estudantes, em 1ª pessoa", "A dona da pensão"], a: 1, e: "A narração é em 1ª pessoa, por uma das jovens. Confira no texto." },
  { q: "Qual é o espaço principal da história?", o: ["Um quarto num velho sobrado", "Uma fazenda no sertão", "Uma universidade moderna"], a: 0, e: "O ambiente fechado e antigo reforça o clima de tensão." },
  { q: "Que elemento do gênero fantástico aparece no conto?", o: ["Viagem no tempo", "O estranho que invade o cotidiano", "Uma criatura mitológica"], a: 1, e: "Lygia faz o estranho nascer de situações comuns." },
  { q: "Qual traço de estilo marca a escrita de Lygia?", o: ["Foco psicológico e sugestão", "Regionalismo com dialeto", "Poesia concreta"], a: 0, e: "Ela trabalha o psicológico e o não-dito." }
];

const REEL = [
  "🎬 Cena 1 — anoitecer. Duas estudantes diante de um velho sobrado.",
  "“A casa parece estar nos olhando.”",
  "“Quem deixou esse caixote de ossos aqui?”",
  "🐜 … uma trilha fina cruza o chão. Só de ida.",
  "“Os ossos mudaram de lugar.”",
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
  img.onload = () => { a.textContent = ""; a.appendChild(img); const n = img.cloneNode(); $("#navAvatar").textContent = ""; $("#navAvatar").appendChild(n); ["#sideAvatar","#rcAvatar"].forEach(s => { const t = $(s); if (t) { t.textContent = ""; t.appendChild(img.cloneNode()); } }); };
  $("#navAvatar").textContent = "👩‍🦳"; ["#sideAvatar","#rcAvatar"].forEach(s => { const t = $(s); if (t) t.textContent = "👩‍🦳"; });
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
  if (p.photo) return `<div class="cv t-photo"><img class="ph" src="${p.photo}" alt="${p.photoAlt || "Retrato de Lygia Fagundes Telles"}"><div class="cv-t">${p.title}${p.sub ? `<small>${p.sub}</small>` : ""}</div>${ctx}</div>`;
  return `<div class="cv t-${p.theme}${p.id === 1 ? " left" : ""}"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">${DECOR[p.id]()}</svg>
    <div class="cv-t">${p.title}${p.sub ? `<small>${p.sub}</small>` : ""}</div>
    <img src="img/post-${p.id}.jpg" alt="" onerror="this.remove()">${ctx}</div>`;
}

/* ---------- GRADE ---------- */
// Célula da grade: <div> em vez de <button>, porque no Safari/iOS o botão encolhe ao conteúdo e a capa ficava com largura 0.
function cellEl(p) {
  const c = el("div", "cell", cover(p));
  c.setAttribute("role", "button"); c.setAttribute("tabindex", "0"); c.setAttribute("aria-label", "Abrir publicação: " + p.title.replace(/<[^>]+>/g, ""));
  c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); c.click(); } });
  return c;
}
function renderGrid() {
  const g = $("#grid");
  POSTS.forEach(p => {
    const c = cellEl(p);
    if (p.type === "reel") c.insertAdjacentHTML("beforeend", '<span class="badge"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8.5h18M9 3l3 5.5M15 3l3 5.5"/><path d="m10.5 12.5 4 2.5-4 2.5z" fill="#fff"/></svg></span>');
    if (p.type === "carousel") c.insertAdjacentHTML("beforeend", '<span class="badge"><svg viewBox="0 0 24 24" fill="#fff"><rect x="8" y="2" width="14" height="14" rx="3"/><path d="M4 7v11a3 3 0 0 0 3 3h11" fill="none" stroke="#fff" stroke-width="2"/></svg></span>');
    c.onclick = () => openPost(p);
    g.appendChild(c);
  });
  const r = $("#reels");
  POSTS.filter(p => p.type === "reel").forEach(p => { const c = cellEl(p); c.onclick = () => openPost(p); r.appendChild(c); });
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
  const all = [cover(p, true), ...p.slides.map(s => s.img ? `<div class="cv photo-slide${s.fit ? " fit" : ""}"><img class="ph" src="${s.img}" alt="${s.alt || "Retrato de Lygia Fagundes Telles"}">${s.cap ? `<div class="ph-cap"><b>${s.cap}</b>${s.credit ? `<small>${s.credit}</small>` : ""}</div>` : ""}</div>` : `<div class="cv t-paper slide-card"><div class="sc"><b>${s.h}</b><br><br>${s.t}${s.src ? `<div class="source">${s.src}</div>` : ""}</div></div>`)];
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
/* ---------- ILUSTRAÇÕES DOS STORIES (viewBox 300x200) ---------- */
const C = { cream: "#f1e4cf", paper: "#e9cfa5", wine: "#c4384a", gold: "#f2b45a", rose: "#e8838a", dark: "#0b0807" };
const rnd = (n, s) => { let x = s; return () => (x = (x * 9301 + 49297) % 233280) / 233280; };
const lit = (list) => list.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.gold}"/>`).join("");
const faceless = (x, y, s = 1, col = C.paper) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-34" r="14" fill="${col}"/><path d="M-26 20C-26-10-14-18 0-18s26 8 26 38Z" fill="${col}"/></g>`;
const bookCover = (x, y, w, h, bg, title, year, fg = C.cream) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${bg}" stroke="${C.cream}" stroke-width="1.5"/><rect x="${x}" y="${y}" width="6" height="${h}" fill="#0004"/>
  <text x="${x + w / 2 + 2}" y="${y + h * .38}" text-anchor="middle" font-family="Georgia,serif" font-size="9.5" font-weight="700" fill="${fg}">${title.split("|").map((t, i) => `<tspan x="${x + w / 2 + 2}" dy="${i ? 11 : 0}">${t}</tspan>`).join("")}</text>
  <text x="${x + w / 2 + 2}" y="${y + h - 10}" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="${fg}" opacity=".9">${year}</text></g>`;
const ART = {
  city: () => `<circle cx="238" cy="48" r="24" fill="${C.cream}"/><circle cx="248" cy="42" r="22" fill="#2b1810"/>
    <g fill="#16100c" stroke="${C.paper}" stroke-width="1.6"><rect x="20" y="104" width="40" height="86"/><rect x="66" y="72" width="34" height="118"/><rect x="106" y="112" width="44" height="78"/><rect x="156" y="52" width="30" height="138"/><rect x="192" y="96" width="46" height="94"/><rect x="244" y="124" width="36" height="66"/></g>
    ${lit([[28, 116, 8, 10], [44, 136, 8, 10], [74, 86, 8, 10], [86, 110, 8, 10], [114, 126, 8, 10], [132, 146, 8, 10], [164, 70, 8, 10], [164, 100, 8, 10], [200, 112, 8, 10], [218, 134, 8, 10], [252, 138, 8, 10]])}
    <path d="M10 192h280" stroke="${C.paper}" stroke-width="2"/>`,
  law: () => `<path d="M40 78 150 26 260 78Z" fill="${C.paper}" stroke="${C.cream}" stroke-width="2"/><rect x="34" y="78" width="232" height="10" fill="${C.cream}"/>
    ${[56, 100, 144, 188, 232].map(x => `<rect x="${x}" y="92" width="16" height="82" fill="${C.paper}" stroke="${C.cream}" stroke-width="1.5"/>`).join("")}<rect x="28" y="174" width="244" height="14" fill="${C.cream}"/>
    <circle cx="150" cy="60" r="8" fill="${C.wine}"/>`,
  typewriter: () => `<rect x="108" y="28" width="84" height="86" fill="${C.cream}" stroke="${C.paper}" stroke-width="1.5" transform="rotate(-3 150 70)"/>
    ${[44, 56, 68, 80, 92].map(y => `<path d="M118 ${y}h64" stroke="#8a6a50" stroke-width="2" transform="rotate(-3 150 70)"/>`).join("")}
    <rect x="62" y="108" width="176" height="62" rx="12" fill="#1a1411" stroke="${C.paper}" stroke-width="2.5"/><rect x="80" y="100" width="140" height="16" rx="6" fill="#3a2c22" stroke="${C.paper}" stroke-width="1.5"/>
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${84 + i * 17}" cy="136" r="5.5" fill="${C.cream}"/>`).join("")}${Array.from({ length: 8 }, (_, i) => `<circle cx="${92 + i * 17}" cy="154" r="5.5" fill="${C.cream}"/>`).join("")}`,
  laurel: () => {
    const leaves = Array.from({ length: 9 }, (_, i) => 105 + i * 18).map((a, i) => [a, i]);
    const one = (A, i) => { const r = A * Math.PI / 180, x = 150 + 68 * Math.cos(r), y = 108 - 78 * Math.sin(r); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="5.5" fill="${i % 2 ? C.paper : "#8fb88b"}" stroke="#0004" transform="rotate(${(-A - 90 + 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; };
    return leaves.map(([a, i]) => one(a, i)).join("") + leaves.map(([a, i]) => one(180 - a, i)).join("") +
      `<rect x="120" y="76" width="60" height="78" rx="4" fill="${C.wine}" stroke="${C.cream}" stroke-width="2"/><path d="M132 98h36M132 112h36M132 126h24" stroke="${C.cream}" stroke-width="3" stroke-linecap="round"/>`; },
  medal: () => `<path d="M118 14l32 56 32-56Z" fill="${C.wine}"/><path d="M130 14l20 36 20-36" fill="#8c1d2b"/><circle cx="150" cy="118" r="62" fill="${C.gold}" stroke="${C.cream}" stroke-width="4"/><circle cx="150" cy="118" r="50" fill="none" stroke="#7a4f12" stroke-width="2.5"/>
    <text x="150" y="112" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="700" fill="#3a1a0c">CAMÕES</text><text x="150" y="136" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#3a1a0c">2005</text>`,
  candle: () => `<g>${[[40, 30], [260, 40], [90, 14], [220, 20], [30, 90], [270, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${C.cream}"/>`).join("")}</g>
    <circle cx="150" cy="86" r="62" fill="${C.gold}" opacity=".18"/><rect x="136" y="96" width="28" height="84" rx="3" fill="${C.cream}"/><path d="M150 92V80" stroke="#3a2c22" stroke-width="2.5"/>
    <path d="M150 38c-16 18-14 34 0 42 14-8 16-24 0-42Z" fill="${C.gold}"/><path d="M150 54c-6 8-5 15 0 18 5-3 6-10 0-18Z" fill="#fff3c9"/><rect x="108" y="178" width="84" height="8" rx="3" fill="${C.paper}"/>`,
  novels: () => `${bookCover(30, 44, 74, 120, "#2f5d44", "Ciranda|de Pedra", "1954")}${bookCover(113, 34, 74, 130, "#1f4f6b", "Verão|no Aquário", "1963")}${bookCover(196, 44, 74, 120, "#8c1d2b", "As|Meninas", "1973")}`,
  tales: () => `${bookCover(62, 36, 88, 132, "#3a5a2a", "Antes do|Baile Verde", "1970")}${bookCover(160, 36, 88, 132, "#5a2438", "Seminário|dos Ratos", "1977")}`,
  girls3: () => `${faceless(80, 100, 1.5)}${faceless(150, 100, 1.5, C.cream)}${faceless(220, 100, 1.5, C.rose)}<path d="M20 176h260" stroke="${C.paper}" stroke-width="2"/>`,
  bookant: () => `${bookCover(88, 20, 124, 170, "#5a2438", "Seminário|dos Ratos", "1977")}${ant(150, 132, 1.5, 20, C.cream)}`,
  sunset: () => `<circle cx="150" cy="128" r="58" fill="${C.gold}"/><rect x="0" y="128" width="300" height="72" fill="#120d0a"/><path d="M60 128h180" stroke="${C.rose}" stroke-width="3"/>
    <g fill="#120d0a">${faceless(104, 168, .8, "#120d0a")}</g><path d="M30 190h240" stroke="${C.paper}" stroke-width="2"/>${[30, 56, 244, 270].map(x => `<path d="M${x} 190v-28M${x - 8} 174h16" stroke="${C.cream}" stroke-width="3"/>`).join("")}`,
  eye: () => `<path d="M24 100C70 38 230 38 276 100 230 162 70 162 24 100Z" fill="${C.cream}" stroke="${C.paper}" stroke-width="3"/><circle cx="150" cy="100" r="40" fill="${C.wine}"/><circle cx="150" cy="100" r="20" fill="${C.dark}"/><circle cx="162" cy="88" r="8" fill="#fff"/>
    <path d="M40 74 28 54M76 56 68 36M150 44V22M224 56l8-20M260 74l12-20" stroke="${C.cream}" stroke-width="3" stroke-linecap="round"/>`,
  door: () => `<rect x="70" y="14" width="160" height="176" fill="#1a1411" stroke="${C.paper}" stroke-width="3"/><path d="M96 190V30l60 12v140Z" fill="#2c211b" stroke="${C.paper}" stroke-width="2"/>
    <path d="M156 42v140l60-20V54Z" fill="${C.gold}" opacity=".28"/><path d="M156 42v140" stroke="${C.gold}" stroke-width="5"/><circle cx="142" cy="112" r="4.5" fill="${C.cream}"/>${ant(200, 175, .7, 70, C.cream)}`,
  whisper: () => `<g stroke="${C.cream}" stroke-width="2.5" fill="${C.paper}"><path d="M40 40h130a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14H90l-24 20v-20H40a14 14 0 0 1-14-14V54a14 14 0 0 1 14-14Z"/><path d="M130 118h130a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14h-16v16l-22-16h-92a14 14 0 0 1-14-14v-26a14 14 0 0 1 14-14Z" fill="${C.rose}" transform="translate(-6 8)"/></g>
    <g fill="${C.dark}">${[56, 72, 88].map(x => `<circle cx="${x}" cy="71" r="5"/>`).join("")}${[164, 180, 196].map(x => `<circle cx="${x}" cy="153" r="5"/>`).join("")}</g>`,
  house: () => `<path d="M44 176V92l106-52 106 52v84Z" fill="#241a14" stroke="${C.paper}" stroke-width="3"/><path d="M44 92l106-52 106 52" fill="#120d0a" stroke="${C.paper}" stroke-width="3"/>
    ${[[70, 104], [124, 104], [178, 104], [70, 140], [178, 140]].map(([x, y], k) => `<rect x="${x}" y="${y}" width="34" height="26" fill="${k % 2 ? "#15100d" : C.gold}" stroke="${C.cream}" stroke-width="1.5"/>`).join("")}<rect x="130" y="132" width="40" height="44" fill="#0b0807" stroke="${C.cream}" stroke-width="1.5"/>
    <path d="M10 180h280" stroke="${C.paper}" stroke-width="2"/>${ant(36, 189, .5, 90, C.cream)}${ant(262, 189, .5, 80, C.cream)}`,
  paths: () => `<path d="M30 180C60 120 100 110 140 100S230 70 270 20" stroke="${C.rose}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 12"/><path d="M30 180C80 160 150 150 200 120S250 80 270 70" stroke="${C.gold}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 12"/>
    <path d="M30 180c70-10 140-10 240-40" stroke="${C.cream}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="30" cy="180" r="8" fill="${C.cream}"/><circle cx="270" cy="140" r="8" fill="${C.cream}"/>`,
  girlshouse: () => `<g transform="translate(150 0) scale(.62)" opacity=".95">${ART.house()}</g>${faceless(60, 150, 1.05)}${faceless(110, 156, .95, C.cream)}`,
  trail: () => { const r = rnd(1, 7); const pts = Array.from({ length: 9 }, (_, i) => [24 + i * 31, 160 - Math.sin(i * .8) * 50 - i * 6]); return `<path d="${pts.map((p, i) => (i ? "L" : "M") + p[0] + " " + p[1]).join(" ")}" stroke="${C.paper}" stroke-width="2" fill="none" stroke-dasharray="3 7" opacity=".6"/>${pts.map((p, i) => ant(p[0], p[1], .55 + (i % 3) * .08, 70 + i * 8 - 90, i % 2 ? C.cream : C.paper)).join("")}`; },
  question: () => `<text x="150" y="156" text-anchor="middle" font-family="Georgia,serif" font-size="170" font-weight="700" fill="${C.wine}">?</text>${ant(210, 150, 1, 30, C.cream)}${ant(86, 70, .7, -30, C.paper)}`
};

function showStory() {
  clearTimeout(sTimer);
  const s = sList[sIdx], body = $("#storyBody");
  [...$("#bars").children].forEach((b, k) => { b.classList.toggle("done", k < sIdx); const f = $("i", b); f.style.transition = "none"; f.style.width = k < sIdx ? "100%" : "0"; });
  const interactive = s.type === "poll" || s.type === "ask" || s.type === "cta";
  const textLen = (s.t || "").replace(/<[^>]+>/g, "").length;
  const dur = interactive ? 0 : s.type === "read" ? 10000 : Math.min(13000, 5500 + textLen * 45);
  body.innerHTML = "";
  const art = el("div", "s-art", `<svg viewBox="0 0 300 200">${(ART[s.art] || ART.question)()}</svg>`);
  const card = el("div", "s-card" + (interactive || s.type === "read" ? " dark" : ""));
  if (s.k) card.append(el("small", "kick", s.k));
  card.append(el("h3", "", s.h));
  if (s.type === "poll") {
    s.opts.forEach((o, k) => {
      const b = el("button", "poll-bar", `<i style="width:0"></i><span><b>${o}</b><b class="pc"></b></span>`);
      b.onclick = () => { card.querySelectorAll(".poll-bar").forEach((x, j) => { const v = s.fake[j] + (j === k ? 1 : 0); $("i", x).style.width = v + "%"; $(".pc", x).textContent = v + "%"; x.disabled = true; }); sTimer = setTimeout(nextStory, 3000); };
      card.append(b);
    });
  } else if (s.type === "ask") {
    const inp = el("input"); inp.placeholder = "Escreva sua resposta…";
    const b = el("button", "send", "Enviar");
    b.onclick = () => { card.innerHTML = `<small class="kick">RESPOSTA</small><h3>Enviado! 🐜</h3><p>Resposta ficcional do perfil:<br><i>“Talvez as formigas sejam aquilo que não vemos, mas que trabalha sem parar.”</i></p>`; sTimer = setTimeout(nextStory, 4500); };
    card.append(inp, b);
  } else if (s.type === "read") {
    const p = el("p", "readp"); card.append(p, el("small", "note", s.note));
    let n = 0; (function tick() { if (!storyOv.classList.contains("hidden") && sList[sIdx] === s && n < s.lines.length) { p.innerHTML += (n ? "<br><br>" : "") + s.lines[n++]; setTimeout(tick, 2800); } })();
  } else if (s.type === "cta") {
    card.append(el("p", "", s.t));
    const a = el("a", "cta", s.label); a.href = s.link; card.append(a);
  } else {
    card.append(el("p", "", s.t));
  }
  body.append(art, card);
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
const SBG = {
  Vida: "radial-gradient(circle at 50% 18%,#4a2a1c,#120b08 70%)",
  Obras: "radial-gradient(circle at 50% 18%,#244a38,#08110c 70%)",
  Estilo: "radial-gradient(circle at 50% 18%,#4a2030,#10070a 70%)",
  "O conto": "radial-gradient(circle at 50% 18%,#26364f,#07090d 70%)",
  Quiz: "radial-gradient(circle at 50% 18%,#5a1220,#0c0507 70%)"
};
function openHighlight(i) {
  const x = HIGHLIGHTS[i]; hlIdx = i;
  openStories(x.name, x.stories === "quiz" ? STORIES_QUIZ : x.stories.map(s => ({ type: "text", ...s })), SBG[x.name]);
}
$("#tapNext").onclick = nextStory; $("#tapPrev").onclick = prevStory; $("#closeStory").onclick = closeStory;
storyOv.addEventListener("click", e => { if (e.target === storyOv) closeStory(); });

const HL_STYLE = {
  Vida:   { bg: "linear-gradient(145deg,#e9cfa5,#b58a5a)", art: `<g fill="#2a1a12"><circle cx="32" cy="25" r="9" fill="#e9cfa5" stroke="#2a1a12" stroke-width="2.4"/><path d="M22 24c-2-9 5-14 11-13 7 1 10 8 8 15-1-6-5-9-9-9s-8 3-10 7Z"/><path d="M12 56c0-12 8-18 20-18s20 6 20 18Z"/></g>` },
  Obras:  { bg: "linear-gradient(145deg,#2f4a38,#16221a)", art: `<g stroke="#f1e4cf" stroke-width="2.2" stroke-linejoin="round"><rect x="12" y="38" width="40" height="9" rx="2" fill="#8c1d2b"/><rect x="16" y="28" width="34" height="9" rx="2" fill="#d9b88f"/><rect x="11" y="18" width="38" height="9" rx="2" fill="#e07a7a" transform="rotate(-4 30 22)"/><path d="M18 42.5h28M22 32.5h22" stroke="#2a1a12" stroke-width="1.6" fill="none"/></g>` },
  Estilo: { bg: "linear-gradient(145deg,#4a2a22,#150e0b)", art: `<g stroke-linecap="round" stroke-linejoin="round"><path d="M50 10C36 10 24 22 22 40c10-2 24-10 28-30Z" fill="#d9b88f" stroke="#f1e4cf" stroke-width="2"/><path d="M48 12 20 46" stroke="#8c1d2b" stroke-width="2.4" fill="none"/><path d="M20 46l-3 6" stroke="#f1e4cf" stroke-width="2.4" fill="none"/><path d="M16 56h28" stroke="#f1e4cf" stroke-width="2.4" fill="none"/></g>` },
  "O conto": { bg: "linear-gradient(145deg,#26364f,#0d131c)", art: `<g stroke-linejoin="round"><path d="M10 56V30l22-12 22 12v26Z" fill="#e9cfa5" stroke="#2a1a12" stroke-width="2.2"/><rect x="26" y="38" width="12" height="18" fill="#2a1a12"/></g><g fill="#2a1a12" stroke="#2a1a12" stroke-width="2" stroke-linecap="round" transform="translate(50 52) scale(.35)"><ellipse cx="0" cy="-16" rx="5" ry="6"/><ellipse cx="0" cy="-4" rx="4" ry="6"/><ellipse cx="0" cy="12" rx="7" ry="10"/></g>` },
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

/* menu lateral: itens com data-top voltam ao topo */
document.querySelectorAll("[data-top]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }));
