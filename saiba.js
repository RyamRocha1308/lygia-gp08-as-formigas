"use strict";
/* =========================================================
   Conteúdo extra sobre Lygia Fagundes Telles (colunas laterais
   no computador e aba "Marcações" no celular).
   Fontes consultadas: ABL (biografia da acadêmica), Wikipédia
   (verbetes "Lygia Fagundes Telles" e "Seminário dos Ratos") e
   artigos acadêmicos sobre "As formigas".
   ATENÇÃO: o grupo deve conferir tudo no livro/nas fontes antes
   de apresentar. Onde ABL e Wikipédia divergem, usei a ABL ou
   omiti o ano.
   ========================================================= */
(function () {
  const ABL = "ABL", WIKI = "Wikipédia";

  /* ---------- Curiosidades ---------- */
  const FACTS = [
    { t: "Lygia nasceu em 19 de abril de 1918, na Rua Barão de Tatuí, no bairro de Santa Cecília, em São Paulo. Foi a quarta filha de Durval de Azevedo Fagundes, promotor público, e de Maria do Rosário (Zazita), pianista.", s: `${WIKI}, ${ABL}` },
    { t: "Por causa do trabalho do pai, a família viveu em cidades do interior paulista, como Apiaí, Assis, Itatinga e Sertãozinho. As babás contavam lendas de mula-sem-cabeça e lobisomem, e a menina inventava os próprios contos nas últimas páginas dos cadernos da escola.", s: WIKI },
    { t: "A mãe era uma excelente pianista, mas não seguiu a carreira. Lygia lembrava que, em vez de abrir o álbum de Chopin, ela abria o caderno de receitas.", s: `${WIKI} (entrevista da autora)` },
    { t: "Estreou aos 20 anos, com <i>Porão e Sobrado</i> (1938), publicado com a ajuda do pai. Mais tarde chamou os primeiros livros de “juvenilidades” e passou a considerar <i>Ciranda de Pedra</i> (1954) o marco de sua obra.", s: `${ABL}, ${WIKI}` },
    { t: "Na Faculdade de Direito do Largo de São Francisco, era uma das seis mulheres de uma turma com mais de cem homens. Lá conheceu a poeta Hilda Hilst, que virou sua melhor amiga.", s: WIKI },
    { t: "Além de escritora, foi procuradora do Instituto de Previdência do Estado de São Paulo até se aposentar. Também presidiu a Cinemateca Brasileira, fundada por Paulo Emílio Sales Gomes, seu segundo marido.", s: ABL },
    { t: "Com Paulo Emílio, escreveu o roteiro de <i>Capitu</i>, baseado em <i>Dom Casmurro</i>, de Machado de Assis. O roteiro ganhou o Prêmio Candango de melhor roteiro cinematográfico.", s: ABL },
    { t: "O conto “Antes do Baile Verde” venceu um concurso internacional de escritoras na França. Segundo a Wikipédia, disputaram 360 manuscritos de 21 países.", s: `${ABL}, ${WIKI}` },
    { t: "Em 1997, Lygia gravou a leitura de dois contos, “A estrutura da bolha de sabão” e “As formigas”, para o projeto “O escritor por ele mesmo”, do Instituto Moreira Salles.", s: WIKI },
    { t: "<i>Ciranda de Pedra</i> virou novela da Globo duas vezes (1981 e 2008), e <i>As Meninas</i> virou filme em 1996, dirigido por Emiliano Ribeiro.", s: WIKI },
    { t: "Partes de <i>Ciranda de Pedra</i> foram escritas na Fazenda Santo Antônio, em Araras (SP). Nos anos 1920, a fazenda reuniu modernistas como Mário e Oswald de Andrade, Tarsila do Amaral, Anita Malfatti e Villa-Lobos.", s: WIKI },
    { t: "Em 1976, integrou a comissão de escritores que levou a Brasília o “Manifesto dos Mil”, declaração contra a censura durante a ditadura militar.", s: ABL },
    { t: "Foi eleita para a Cadeira 16 da Academia Brasileira de Letras em 24 de outubro de 1985, na vaga de Pedro Calmon, e tomou posse em 12 de maio de 1987.", s: ABL },
    { t: "Recebeu o Prêmio Camões, o mais importante da língua portuguesa, em 2005. Em 2016, foi indicada ao Nobel de Literatura pela União Brasileira de Escritores.", s: WIKI },
    { t: "Morreu em 3 de abril de 2022, aos 103 anos. O velório foi aberto ao público na Academia Paulista de Letras, no Largo do Arouche, e o governo de São Paulo decretou luto oficial de três dias.", s: WIKI }
  ];

  /* ---------- Palavras dela ---------- */
  const QUOTES = [
    { t: "O escritor pode ser louco, mas não enlouquece o leitor, ao contrário, pode até desviá-lo da loucura. O escritor pode ser corrompido, mas não corrompe. Pode ser solitário e triste e ainda assim vai alimentar o sonho daquele que está na solidão.", s: `Entrevista citada pela ${ABL}` },
    { t: "A pouca idade não justifica o nascimento de textos prematuros, que deveriam continuar no limbo.", s: `Sobre seus primeiros livros · ${ABL}` },
    { t: "Se os jovens me aceitam, eu não vou me perder; quer dizer, eu posso me perder na morte, mas a palavra escrita fica.", s: `Sobre <i>Invenção e Memória</i> · ${WIKI}` },
    { t: "A solução era assumir a luta, sair da condição de mulher-goiabada.", s: `Sobre os preconceitos que enfrentou na faculdade · ${WIKI}` },
    { t: "É o livro mais livre e louco que já escrevi.", s: `Sobre <i>As Horas Nuas</i> · ${WIKI}` },
    { t: "Admirava em Machado de Assis a ambiguidade, o texto enxuto, a análise social e a ironia fina.", s: `${WIKI} (entrevista da autora, em paráfrase)`, para: true }
  ];

  /* ---------- O que dizem sobre ela ---------- */
  const CRITICS = [
    { who: "Antonio Candido", t: "Sempre teve o alto mérito de obter, no romance e no conto, a limpidez adequada a uma visão que penetra e revela, sem recurso a qualquer truque ou traço carregado." },
    { who: "Silviano Santiago", t: "Uma definição curta e sucinta dos contos de Lygia dirá que a característica mais saliente deles é a dificuldade que têm os seres humanos de estabelecer laços." },
    { who: "Caio Fernando Abreu", t: "É basicamente uma contadora de histórias, no melhor e mais vasto significado da expressão." },
    { who: "Otto Maria Carpeaux", t: "Lygia tem realmente algo da delicadeza atmosférica de uma Katherine Mansfield." },
    { who: "José Saramago", t: "Releio-os uma vez mais, palavra a palavra, sílaba a sílaba, saboreando ao de leve a pungente amargura daquele mel." },
    { who: "João Ubaldo Ribeiro", t: "É a grande dama da literatura brasileira." },
    { who: "José Castello", t: "É uma escritora que se dedica aos temas universais: a loucura, o amor, a paixão, o medo, a morte." },
    { who: "Hélio Pólvora", t: "Sobre <i>Seminário dos Ratos</i>: uma reunião de contos “fantásticos ou quase”.", para: true }
  ];

  /* ---------- Janelas de conteúdo ---------- */
  const li = arr => "<ul>" + arr.map(x => `<li>${x}</li>`).join("") + "</ul>";
  const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
  const src = t => `<p class="info-src">Fontes: ${t}</p>`;

  const WINDOWS = {
    timeline: {
      title: "Linha do tempo",
      sub: "Da infância no interior de São Paulo ao Prêmio Camões",
      html: `<ol class="tl">
        <li><b>1918</b>Nasce em São Paulo, em 19 de abril.</li>
        <li><b>1931–1936</b>Aos 13 anos, muda-se com a mãe para o Rio de Janeiro. Em 1936 os pais se separam e as duas voltam a São Paulo.</li>
        <li><b>1938</b>Publica <i>Porão e Sobrado</i>, seu primeiro livro de contos.</li>
        <li><b>1944</b>Publica <i>Praia Viva</i>.</li>
        <li><b>1949</b><i>O Cacto Vermelho</i> recebe o Prêmio Afonso Arinos, da ABL.</li>
        <li><b>1954</b>Publica <i>Ciranda de Pedra</i>, seu primeiro romance, que a torna conhecida em todo o país.</li>
        <li><b>1958</b><i>Histórias do Desencontro</i> ganha o prêmio do Instituto Nacional do Livro.</li>
        <li><b>1963</b>Publica o romance <i>Verão no Aquário</i> (Prêmio Jabuti) e casa-se com o crítico de cinema Paulo Emílio Sales Gomes.</li>
        <li><b>1967</b>Escreve com Paulo Emílio o roteiro de <i>Capitu</i>, a partir de <i>Dom Casmurro</i>.</li>
        <li><b>1970</b><i>Antes do Baile Verde</i>: o conto-título é premiado na França.</li>
        <li><b>1973</b>Publica <i>As Meninas</i>, que ganha o Jabuti, o Coelho Neto (ABL) e o prêmio da APCA.</li>
        <li><b>1976</b>Integra a comissão de escritores que leva a Brasília o “Manifesto dos Mil”, contra a censura.</li>
        <li><b>1977</b>Publica <i>Seminário dos Ratos</i>, que inclui “As formigas” e recebe o prêmio do PEN Clube do Brasil. Paulo Emílio morre e ela assume a Cinemateca Brasileira.</li>
        <li><b>1980</b><i>A Disciplina do Amor</i> ganha o Jabuti e o prêmio da APCA.</li>
        <li><b>1985–1987</b>É eleita (1985) e toma posse (1987) na Cadeira 16 da Academia Brasileira de Letras.</li>
        <li><b>1989</b>Publica <i>As Horas Nuas</i>, Prêmio Pedro Nava de Livro do Ano.</li>
        <li><b>1995</b><i>A Noite Escura e Mais Eu</i> recebe o Jabuti e prêmios da Biblioteca Nacional e da APLUB.</li>
        <li><b>2000</b>Publica <i>Invenção e Memória</i> (Jabuti, APCA e Golfinho de Ouro).</li>
        <li><b>2005</b>Recebe o Prêmio Camões, pelo conjunto da obra.</li>
        <li><b>2007</b>Publica <i>Conspiração de Nuvens</i>, premiado pela APCA.</li>
        <li><b>2022</b>Morre em São Paulo, em 3 de abril, aos 103 anos.</li>
      </ol>` + src(`${ABL}, ${WIKI}. Quando as duas divergem em datas, conferir no livro ou na própria ABL.`)
    },
    obras: {
      title: "Obras",
      sub: "Os livros mais citados, por gênero",
      html: `<h4>Romances</h4>` + li([
        "<i>Ciranda de Pedra</i> (1954)", "<i>Verão no Aquário</i> (1963)", "<i>As Meninas</i> (1973)", "<i>As Horas Nuas</i> (1989)"]) +
        `<h4>Contos</h4>` + li([
        "<i>Porão e Sobrado</i> (1938)", "<i>Praia Viva</i> (1944)", "<i>O Cacto Vermelho</i> (1949)", "<i>Histórias do Desencontro</i> (1958)",
        "<i>Histórias Escolhidas</i> (1964)", "<i>O Jardim Selvagem</i> (1965)", "<i>Antes do Baile Verde</i> (1970)",
        "<b><i>Seminário dos Ratos</i> (1977)</b>, com “As formigas”", "<i>Filhos Pródigos</i> (1978), depois republicado como <i>A Estrutura da Bolha de Sabão</i> (1991)",
        "<i>A Disciplina do Amor</i> (1980)", "<i>Mistérios</i> (1981)", "<i>A Noite Escura e Mais Eu</i> (1995)"]) +
        `<h4>Textos curtos, memória e ficção</h4>` + li([
        "<i>Invenção e Memória</i> (2000)", "<i>Durante Aquele Estranho Chá</i> (2002), que a autora chamava de “perdidos e achados”", "<i>Conspiração de Nuvens</i> (2007)"]) +
        `<h4>Cinema</h4>` + li(["Roteiro de <i>Capitu</i>, com Paulo Emílio Sales Gomes, a partir de <i>Dom Casmurro</i>"]) +
        src(`${ABL} (bibliografia e biografia), ${WIKI}. Para a lista completa e oficial, veja a aba Bibliografia no site da ABL.`)
    },
    premios: {
      title: "Prêmios",
      sub: "Uma carreira muito premiada",
      html: li([
        "<b>1949</b> · Prêmio Afonso Arinos (ABL), por <i>O Cacto Vermelho</i>",
        "<b>1958</b> · Prêmio do Instituto Nacional do Livro, por <i>Histórias do Desencontro</i>",
        "Prêmio Jabuti, por <i>Verão no Aquário</i>",
        "Grande Prêmio Internacional Feminino para contos estrangeiros, na França, por <i>Antes do Baile Verde</i>",
        "Prêmio Candango de melhor roteiro, por <i>Capitu</i> (com Paulo Emílio Sales Gomes)",
        "Prêmios Jabuti, Coelho Neto (ABL) e APCA, por <i>As Meninas</i>",
        "<b>1977</b> · PEN Clube do Brasil, por <i>Seminário dos Ratos</i>",
        "Prêmios Jabuti e APCA, por <i>A Disciplina do Amor</i> (1980)",
        "Prêmio Pedro Nava de Livro do Ano, por <i>As Horas Nuas</i> (1989)",
        "Jabuti, Arthur Azevedo (Biblioteca Nacional) e APLUB, por <i>A Noite Escura e Mais Eu</i> (1995)",
        "<b>1998</b> · Ordem das Artes e das Letras, do governo francês",
        "Jabuti, APCA e Golfinho de Ouro, por <i>Invenção e Memória</i>",
        "<b>2005</b> · Prêmio Camões, pelo conjunto da obra",
        "<b>2007</b> · Prêmio APCA, por <i>Conspiração de Nuvens</i>"]) +
        src(`${ABL} (lista de prêmios literários). Os anos de alguns prêmios variam entre as fontes: conferir antes de citar.`)
    },
    seminario: {
      title: "Seminário dos Ratos",
      sub: "O livro de contos de 1977 que traz “As formigas”",
      html: `<p>Reúne contos em que o cotidiano é rachado por situações estranhas. Segundo o verbete da Wikipédia, o livro nasceu da obstinação da autora em escrever ignorando os limites entre realidade e fantasia. O crítico Hélio Pólvora o descreveu como uma reunião de contos “fantásticos ou quase”. Em 1977, o livro recebeu o prêmio do PEN Clube do Brasil.</p>
        <h4>Os contos da edição original (14)</h4>
        <ol class="plain"><li><b>As Formigas</b></li><li>Senhor Diretor</li><li>Tigrela</li><li>Herbarium</li><li>A Sauna</li><li>Pomba Enamorada ou Uma História de Amor</li><li>WM</li><li>Lua Crescente em Amsterdã</li><li>O X do Problema</li><li>A Mão no Ombro</li><li>A Presença</li><li>Noturno Amarelo</li><li>A Consulta</li><li>Seminário dos Ratos</li></ol>
        <p class="note">“O X do Problema” foi retirado das edições mais recentes, que têm 13 contos. Confira na edição que o grupo usou.</p>
        <h4>“As formigas” em artigos acadêmicos</h4>` + li([
        "Duas jovens estudantes alugam um quarto num velho sobrado. O inquilino anterior, estudante de medicina, deixou ali uma caixa com os ossos de um anão, e as formigas passam a reagrupar o esqueleto.",
        `Vera Maria Tietzmann Silva analisa o conto pela teoria do fantástico de Todorov, destacando a atmosfera de hesitação. ${link("https://seer.ufrgs.br/organon/article/view/30067", "Artigo na Organon (UFRGS)")}`,
        `Antônia Marly Moura da Silva e Monica Valéria Marinho estudam o espaço como elemento que cria a atmosfera fantástica. ${link("https://periodicos.apps.uern.br/index.php/RCOL/article/download/127/89/250", "Artigo na RCOL (UERN)")}`,
        `Joaz Silva de Melo lê o conto como discussão sobre a insuficiência da visão científica (positivismo) para explicar o mundo. ${link("https://www.e-publicacoes.uerj.br/abusoes/article/view/71127", "Artigo em Abusões (UERJ)")}`]) +
        src(`${WIKI} (verbete <i>Seminário dos Ratos</i>) e os artigos acima, que o grupo deve ler antes de citar. O enredo é resumido a partir dos resumos desses artigos.`)
    },
    estilo: {
      title: "Estilo e características",
      sub: "O que torna a escrita de Lygia reconhecível",
      html: `<h4>O fantástico dentro do cotidiano</h4><p>Lygia mistura o sobrenatural ao espaço urbano e moderno. A Wikipédia cita como exemplos os contos “A caçada”, “Venha ver o pôr do sol” e “As formigas”. O estranho não chega com um grande susto, e sim aos poucos, e o leitor hesita entre explicar tudo pela razão ou aceitar o inexplicável.</p>
        <h4>Ambiguidade e ironia</h4><p>Dois traços marcantes. Ela dizia admirar essas qualidades em Machado de Assis, ao lado do texto enxuto e da análise social.</p>
        <h4>Linguagem</h4>` + li([
        "Frases claras e concisas, com diálogos que constroem as personagens e dão ritmo à narrativa.",
        "Discurso indireto livre, monólogo interior e fluxo de consciência, que aproximam o leitor da mente das personagens.",
        "Sinestesia: a cor verde aparece muito em seus contos, ligada à passagem da vida à morte e, às vezes, à esperança, à inveja ou ao dinheiro.",
        "Variações de fala: cada personagem fala conforme sua classe social e a situação."]) +
        `<h4>Temas</h4>` + li([
        "Morte, medo, amor, loucura e memória.",
        "Mulheres como protagonistas, com intensa vida interior (Virgínia, Raíza, Lorena, Lia e Ana Clara).",
        "Solidão e a dificuldade de criar laços (leitura de Silviano Santiago).",
        "Denúncia indireta dos problemas sociais e da ditadura, que ela preferia fazer de modo ambíguo, mas reto no objetivo."]) +
        `<h4>Método</h4><p>Lygia reescrevia seus textos e reorganizava os contos dentro das coletâneas.</p>` +
        src(`${WIKI}, ${ABL}. As interpretações são de críticos e podem ser discutidas no seminário.`)
    },
    modernismo: {
      title: "Lygia e o Modernismo",
      sub: "A ponte com a missão #ModernismoDigital",
      html: li([
        "<b>Geração de 1945.</b> A Wikipédia a situa na geração modernista de 1945, ao lado de Guimarães Rosa, Clarice Lispector, Rubem Braga e Dalton Trevisan. Dessa fase vêm o fluxo de consciência e a epifania, recursos que aparecem em seus textos.",
        "<b>Convívio com os modernistas.</b> No meio literário paulista, ainda jovem, conheceu Mário de Andrade e Oswald de Andrade, entre outros nomes da cena.",
        "<b>A fazenda dos modernistas.</b> Escreveu partes de <i>Ciranda de Pedra</i> na Fazenda Santo Antônio, em Araras, onde nos anos 1920 se reuniam Mário e Oswald de Andrade, Tarsila do Amaral, Anita Malfatti e Villa-Lobos.",
        "<b>Diálogo com Clarice Lispector.</b> As duas exploraram o universo feminino de modo moderno, rompendo com o moralismo que deixava a mulher à margem do homem.",
        "<b>Machado de Assis.</b> Foi sua influência declarada, e ela adaptou <i>Dom Casmurro</i> para o cinema no roteiro de <i>Capitu</i>.",
        "<b>Literatura engajada.</b> Em 1976, integrou a comissão que levou o “Manifesto dos Mil” a Brasília, contra a censura."]) +
        `<p class="note">Para o seminário: o perfil de Instagram é uma linguagem do século XXI, mas o gesto é modernista, porque rompe com a forma tradicional de apresentar um autor. Este parágrafo é interpretação do grupo, não das fontes.</p>` +
        src(`${WIKI}, ${ABL}.`)
    },
    telas: {
      title: "Da página à tela",
      sub: "Adaptações e obras sobre Lygia",
      html: li([
        "<i>Capitu</i> (cinema): roteiro dela e de Paulo Emílio Sales Gomes a partir de <i>Dom Casmurro</i>, dirigido por Paulo César Saraceni.",
        "<i>Ciranda de Pedra</i>: adaptado como novela pela Rede Globo em 1981 e em 2008.",
        "<i>O jardim selvagem</i>: virou um Caso Especial da Rede Globo, em 1978.",
        "<i>As Meninas</i>: filme de Emiliano Ribeiro, de 1996.",
        "<i>Narrarte</i>: documentário sobre a vida e a obra dela, feito pelo filho, Goffredo da Silva Telles Neto, em 1990.",
        "“Era uma vez Valdete”: episódio da série <i>Retrato de Mulher</i> (Globo, 1993), adaptação feita pela própria autora do conto “O moço do saxofone”.",
        "Leitura gravada de “As formigas” e “A estrutura da bolha de sabão”, para o projeto “O escritor por ele mesmo”, do IMS (1997)."]) +
        src(`${WIKI}, ${ABL}.`)
    }
  };

  /* ---------- Cartões ---------- */
  const SVG = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 21.5V4.5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
    rat: '<path d="M4 20c0-6 4-12 10-12 3 0 6 2 6 5 0 3-2 5-5 5H4Z"/><circle cx="16" cy="12" r=".6" fill="currentColor"/><path d="M20 13h2"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    film: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 3v18M17 3v18M3 9h4M3 15h4M17 9h4M17 15h4"/>'
  };
  const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SVG[k]}</svg>`;
  const EXPLORE = [
    ["timeline", "clock", "Linha do tempo", "De 1918 a 2022"],
    ["obras", "book", "Obras", "Romances, contos e memória"],
    ["premios", "award", "Prêmios", "Do Afonso Arinos ao Camões"],
    ["seminario", "rat", "Seminário dos Ratos", "Os 14 contos e “As formigas”"],
    ["estilo", "pen", "Estilo e características", "Fantástico, ironia, linguagem"],
    ["modernismo", "spark", "Lygia e o Modernismo", "A ponte com o trabalho"],
    ["telas", "film", "Da página à tela", "Adaptações e documentário"]
  ];

  const LINKS = [
    ["Wikipédia", "Vida e obra", "https://pt.wikipedia.org/wiki/Lygia_Fagundes_Telles"],
    ["ABL", "Biografia da acadêmica", "https://www.academia.org.br/academicos/lygia-fagundes-telles/biografia"],
    ["IMS", "Acervo da autora", "https://ims.com.br/titular-colecao/lygia-fagundes-telles/"],
    ["Toda Matéria", "Resumo e traços da autora", "https://www.todamateria.com.br/lygia-fagundes-telles/"],
    ["InfoEscola", "Autora e obras", "https://www.infoescola.com/escritores/lygia-fagundes-telles/"],
    ["Wikipédia", "Verbete do livro", "https://pt.wikipedia.org/wiki/Semin%C3%A1rio_dos_Ratos"]
  ];

  const CREDITS = [
    ["Retrato da capa (post 1)", "Arquivo Nacional, Correio da Manhã · domínio público", "https://commons.wikimedia.org/wiki/File:Lygia_Fagundes_Telles,_sem_data.tif"],
    ["Formiga (post 2)", "Carlos Eduardo Joos · CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Black_garden_ant_(51503768140).jpg"],
    ["Sobrado (post 3)", "paulisson miura · CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Sobrado_do_Beco_Alto_(Cuiab%C3%A1_-_MT)_(8451470449).jpg"],
    ["Lygia em 1945 (post 7)", "Domínio público", "https://commons.wikimedia.org/wiki/File:Lygia_Fagundes_Telles_em_1945.jpg"],
    ["Capa de Porão e Sobrado (post 7)", "Gvfranca · CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Capa_de_Por%C3%A3o_e_Sobrado,_de_Lygia_Fagundes_Telles.jpg"],
    ["Com Hilda Hilst (post 7)", "Autor desconhecido · domínio público", "https://commons.wikimedia.org/wiki/File:Lygia_Fagundes_Telles_with_Hilda_Hilst.jpg"],
    ["Lygia em 2011 (post 7)", "Augusto Canuto/MinC · CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Lygia_F_Telles_-_Ana_de_Hollanda_-_MinC_(7)_(cropped).jpg"]
  ];

  let fi = 0, qi = 0, ci = 0;
  const cycle = (box, arr, i, fn) => { box.classList.remove("swap"); void box.offsetWidth; box.innerHTML = fn(arr[i]); box.classList.add("swap"); };

  function buildCards() {
    const wrap = document.createElement("div");
    wrap.className = "rc-wrap";
    wrap.innerHTML = `
      <section class="rc rc-fact"><h3>Você sabia?</h3><div class="rc-body" data-k="fact"></div>
        <button class="rc-next" data-n="fact">Outra curiosidade ›</button></section>
      <section class="rc"><h3>Explorar</h3>
        ${EXPLORE.map(([k, ic, t, s]) => `<button class="rc-row" data-open="${k}"><span class="rc-av ico">${ico(ic)}</span><span class="rc-tx"><b>${t}</b><small>${s}</small></span><span class="rc-go">Ver</span></button>`).join("")}
      </section>
      <section class="rc rc-quote"><h3>Palavras dela</h3><div class="rc-body" data-k="quote"></div>
        <button class="rc-next" data-n="quote">Outra frase ›</button></section>
      <section class="rc rc-quote"><h3>O que dizem sobre ela</h3><div class="rc-body" data-k="critic"></div>
        <button class="rc-next" data-n="critic">Outra opinião ›</button></section>
      <section class="rc"><h3>Para ler mais</h3>
        ${LINKS.map(([t, s, u]) => `<a class="rc-row" href="${u}" target="_blank" rel="noopener noreferrer"><span class="rc-tx"><b>${t}</b><small>${s}</small></span><span class="rc-go">Abrir</span></a>`).join("")}
      </section>
      <section class="rc"><h3>Créditos das imagens</h3>
        ${CREDITS.map(([t, s, u]) => `<a class="rc-row" href="${u}" target="_blank" rel="noopener noreferrer"><span class="rc-tx"><b>${t}</b><small>${s}</small></span><span class="rc-go">Ver</span></a>`).join("")}
      </section>
      <section class="rc"><h3>Sobre o trabalho</h3>
        <div class="rc-row static"><span class="rc-tx"><b>Grupo 8 (GP 08)</b><small>Informática · 3ª série</small></span></div>
        <div class="rc-row static"><span class="rc-tx"><b>#ModernismoDigital</b><small>Missão de Língua Portuguesa</small></span></div>
        <div class="rc-row static"><span class="rc-tx"><b>“As formigas”</b><small>Seminário dos Ratos, 1977</small></span></div>
        <div class="rc-row static"><span class="rc-tx"><b>Edição consultada</b><small>Trecho conferido em cópias online; confirmar no livro</small></span></div>
      </section>
      <p class="rc-foot">Conteúdo reunido da ABL e da Wikipédia, para o grupo conferir antes de apresentar. Perfil fictício • GP 08.</p>`;

    const fact = wrap.querySelector('[data-k="fact"]'), quote = wrap.querySelector('[data-k="quote"]'), critic = wrap.querySelector('[data-k="critic"]');
    const showF = () => cycle(fact, FACTS, fi, f => `<p>${f.t}</p><small>Fonte: ${f.s}</small>`);
    const showQ = () => cycle(quote, QUOTES, qi, q => `<blockquote>${q.para ? q.t : "“" + q.t + "”"}</blockquote><small>${q.s}</small>`);
    const showC = () => cycle(critic, CRITICS, ci, c => `<blockquote>${c.para ? c.t : "“" + c.t + "”"}</blockquote><small>${c.who} · citado na ${WIKI}</small>`);
    fi = Math.floor(Math.random() * FACTS.length); qi = Math.floor(Math.random() * QUOTES.length); ci = Math.floor(Math.random() * CRITICS.length);
    showF(); showQ(); showC();
    wrap.querySelectorAll("[data-n]").forEach(b => b.onclick = () => {
      const n = b.dataset.n;
      if (n === "fact") { fi = (fi + 1) % FACTS.length; showF(); }
      if (n === "quote") { qi = (qi + 1) % QUOTES.length; showQ(); }
      if (n === "critic") { ci = (ci + 1) % CRITICS.length; showC(); }
    });
    wrap.querySelectorAll("[data-open]").forEach(b => b.onclick = () => {
      const w = WINDOWS[b.dataset.open];
      openModal(`<div class="info"><h3>${w.title}</h3><div class="info-sub">${w.sub}</div>${w.html}</div>`, "ig infomodal");
    });
    return wrap;
  }

  const side = document.getElementById("sideCards");
  if (side) side.appendChild(buildCards());
  const tagged = document.getElementById("tagged");
  if (tagged) { tagged.classList.remove("empty"); tagged.classList.add("tagged-cards"); tagged.innerHTML = ""; tagged.appendChild(buildCards()); }
})();
