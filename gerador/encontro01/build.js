const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require("/root/.claude/skills/synced/ab211425-aae4-4090-9617-b0af9e84c573_2f9c8581-8e15-4526-8f47-5e3eb719f2a1/pptx/scripts/apply_theme.js");

const THEME = {
  name: "IA FAM 2027",
  headFontFace: "Calibri",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1B1B2F", lt1: "FFFFFF", dk2: "14213D", lt2: "EEF3F8",
    accent1: "0E7C86", accent2: "F29F05", accent3: "7B2CBF", accent4: "E63946",
    accent5: "2A9D8F", accent6: "8D99AE", hlink: "0E7C86", folHlink: "7B2CBF",
  },
};
const HEX = { navy: "14213D", teal: "0E7C86", amber: "F29F05", violet: "7B2CBF", red: "E63946", green: "2A9D8F", gray: "8D99AE", light: "EEF3F8", text: "1B1B2F" };

async function iconRot(name, color, deg) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(fa[name], { color: "#" + color, size: "256" }));
  const buf = await sharp(Buffer.from(svg)).rotate(deg, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}
async function icon(name, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(fa[name], { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
  pres.author = "Prof.º Esp. Hernane Bini";
  pres.title = "Inteligência Artificial: Encontro 01, apresentação do professor e da disciplina";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  // ---------- layouts ----------
  pres.defineSlideMaster({
    title: "CAPA_ESCURA",
    background: { color: C.text2 },
    objects: [],
  });
  pres.defineSlideMaster({
    title: "CONTEUDO",
    background: { color: C.background1 },
    objects: [
      { text: { text: "Inteligência Artificial  |  Prof.º Esp. Hernane Bini  |  FAM 2027", options: { x: 0.6, y: 6.95, w: 9, h: 0.4, fontSize: 14, color: C.accent6, isTextBox: true } } },
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.3, w: 12.1, h: 0.95, fontSize: 34, bold: true, color: C.text2, valign: "middle" }, text: "" } },
    ],
    slideNumber: { x: 12.2, y: 6.95, w: 0.6, h: 0.4, fontSize: 14, color: C.accent6, align: "right" },
  });
  pres.defineSlideMaster({
    title: "DIVISOR",
    background: { color: C.accent1 },
    objects: [],
    slideNumber: { x: 12.2, y: 6.95, w: 0.6, h: 0.4, fontSize: 14, color: C.background1, align: "right" },
  });

  const footerNote = (s, text, y = 6.45) => s.addText(text, { x: 0.6, y, w: 12.1, h: 0.45, fontSize: 14, italic: true, color: C.accent6, isTextBox: true, objectName: "fonte" });
  const card = (s, x, y, w, h, fill, opts = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { color: fill }, shadow: { type: "outer", color: "000000", opacity: 0.12, blur: 6, offset: 2, angle: 90 }, ...opts });
  const circleIcon = async (s, x, y, d, bg, iconName, iconColor = HEX.navy === bg ? "FFFFFF" : "FFFFFF") => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: bg }, line: { color: bg } });
    const p = d * 0.22;
    s.addImage({ data: await icon(iconName, iconColor), x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p });
  };
  const content = (title, section) => { const s = pres.addSlide({ masterName: "CONTEUDO", sectionTitle: section }); s.addText(title, { placeholder: "title" }); return s; };

  // ============ SEÇÃO: ABERTURA ============
  pres.addSection({ title: "Abertura" });
  // 1 CAPA
  {
    const s = pres.addSlide({ masterName: "CAPA_ESCURA", sectionTitle: "Abertura" });
    // rede neural desenhada (motivo visual)
    const nodes = [[9.2, 1.3], [9.2, 2.7], [9.2, 4.1], [9.2, 5.5], [10.8, 2.0], [10.8, 3.4], [10.8, 4.8], [12.2, 2.7], [12.2, 4.1]];
    const links = [[0, 4], [0, 5], [1, 4], [1, 5], [1, 6], [2, 4], [2, 5], [2, 6], [3, 5], [3, 6], [4, 7], [4, 8], [5, 7], [5, 8], [6, 7], [6, 8]];
    links.forEach(([a, b]) => { const [x1, y1] = nodes[a], [x2, y2] = nodes[b]; s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2) + 0.25, y: Math.min(y1, y2) + 0.25, w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) || 0.001, flipV: y2 < y1, line: { color: HEX.teal, width: 1.5, transparency: 30 } }); });
    nodes.forEach(([x, y], i) => s.addShape(pres.shapes.OVAL, { x, y, w: 0.5, h: 0.5, fill: { color: i > 6 ? HEX.amber : HEX.teal }, line: { color: "FFFFFF", width: 1.5 } }));
    s.addText("FAM: Faculdade de Americana  |  1º semestre de 2027", { x: 0.7, y: 0.6, w: 8, h: 0.5, fontSize: 18, color: C.accent2, bold: true, isTextBox: true });
    s.addText("Inteligência Artificial", { x: 0.7, y: 1.6, w: 8.3, h: 1.3, fontSize: 54, bold: true, color: C.background1, isTextBox: true });
    s.addText("Encontro 01: apresentação do professor e da disciplina", { x: 0.7, y: 2.9, w: 8, h: 1.0, fontSize: 26, color: "CADCFC", isTextBox: true });
    s.addText([
      { text: "Prof.º Esp. Hernane Bini", options: { bold: true, breakLine: true } },
      { text: "Cursos de Ciência da Computação, Sistemas de Informação e Engenharias" },
    ], { x: 0.7, y: 4.6, w: 8, h: 1.1, fontSize: 18, color: C.background1, isTextBox: true });
    s.addText("Usar a IA com consciência, segurança e responsabilidade", { x: 0.7, y: 6.2, w: 8, h: 0.5, fontSize: 16, italic: true, color: C.accent2, isTextBox: true });
    s.addNotes("Boas-vindas. Apresentar-se rapidamente e explicar o que será feito hoje: no primeiro momento, quem é o professor e como funciona a disciplina; no segundo, o laboratório de preparação do ambiente.");
  }

  // 2 QUEM SOU EU
  {
    const s = content("Quem é o seu professor", "Abertura");
    s.addImage({ path: "img/professor.jpg", x: 0.6, y: 1.45, w: 4.0, h: 4.15, rounding: false, objectName: "foto-professor" });
    s.addText("Foto: arquivo pessoal do professor", { x: 0.6, y: 5.65, w: 4.0, h: 0.4, fontSize: 14, color: C.accent6, italic: true, isTextBox: true });
    s.addText("Hernane Bini", { x: 5.0, y: 1.4, w: 7.7, h: 0.7, fontSize: 30, bold: true, color: C.accent1, isTextBox: true });
    const roles = [
      ["FaChalkboardTeacher", HEX.teal, "Docente de Ensino Superior na FAM desde 2025", "Inteligência Artificial, Segurança da Informação, Governança de TI, Sistemas Distribuídos e outras"],
      ["FaHardHat", HEX.amber, "Técnico de Segurança do Trabalho no SESMT", "Prefeitura Municipal de Santa Bárbara d'Oeste"],
      ["FaShieldAlt", HEX.violet, "Experiência em segurança da informação e governança", "Consultoria em auditoria, cibersegurança e continuidade de negócios"],
      ["FaRobot", HEX.green, "Pesquisa aplicada em IA responsável", "Governança de Shadow AI em instituições de ensino"],
    ];
    for (let i = 0; i < roles.length; i++) {
      const y = 2.25 + i * 1.08;
      await circleIcon(s, 5.0, y, 0.8, roles[i][1], roles[i][0]);
      s.addText([{ text: roles[i][2], options: { bold: true, fontSize: 19, color: HEX.navy, breakLine: true } }, { text: roles[i][3], options: { fontSize: 16, color: "4A5568" } }], { x: 6.0, y: y - 0.08, w: 6.7, h: 0.98, valign: "middle", isTextBox: true, margin: 0 });
    }
    footerNote(s, "Currículo Lattes: http://lattes.cnpq.br/9206041395788543", 6.5);
    s.addNotes("Apresentação pessoal: trajetória entre engenharia, segurança do trabalho, segurança da informação e docência. Destacar que a disciplina une tecnologia e responsabilidade, que é o eixo da trajetória.");
  }

  // 3 GRADUAÇÕES (linha do tempo)
  {
    const s = content("Formação: cursos técnicos e graduações", "Abertura");
    const items = [
      ["2003 a 2004", "Técnico em Segurança do Trabalho", "ETEC Americana (Centro Paula Souza)", HEX.amber],
      ["2013 a 2018", "Engenharia de Produção", "Faculdade Anhanguera de Santa Bárbara", HEX.teal],
      ["2018 a 2021", "Segurança da Informação", "Fatec Americana", HEX.violet],
      ["2024 a 2026", "Bacharelado em Tecnologia da Informação, ênfase em Internet das Coisas", "UNIVESP", HEX.green],
      ["Em andamento", "Engenharia de Computação", "UNIVESP", HEX.gray],
    ];
    s.addShape(pres.shapes.LINE, { x: 0.9, y: 3.2, w: 11.6, h: 0, line: { color: HEX.gray, width: 3 } });
    items.forEach((it, i) => {
      const x = 0.6 + i * 2.45;
      s.addShape(pres.shapes.OVAL, { x: x + 0.95, y: 2.95, w: 0.5, h: 0.5, fill: { color: it[3] }, line: { color: "FFFFFF", width: 2 } });
      s.addText(it[0], { x, y: 2.2, w: 2.4, h: 0.6, fontSize: 18, bold: true, color: it[3], align: "center", isTextBox: true });
      card(s, x + 0.05, 3.75, 2.3, 2.55, HEX.light);
      s.addText([{ text: it[1], options: { bold: true, fontSize: 17, color: HEX.navy, breakLine: true } }, { text: it[2], options: { fontSize: 15, color: "4A5568" } }], { x: x + 0.15, y: 3.85, w: 2.1, h: 2.35, valign: "top", isTextBox: true, margin: 0.05 });
    });
    s.addText("Uma trajetória que une engenharia, segurança e tecnologia", { x: 0.6, y: 1.35, w: 12.1, h: 0.6, fontSize: 20, italic: true, color: C.accent1, isTextBox: true });
    footerNote(s, "Fonte: Currículo Lattes e diplomas do professor (atualizado em 2026)", 6.45);
    s.addNotes("Contar a lógica da trajetória: do técnico em segurança do trabalho à computação. Mostrar aos alunos que formação contínua é parte da carreira em tecnologia.");
  }

  // 4 ESPECIALIZAÇÕES
  {
    const s = content("Formação: especializações (pós-graduação lato sensu)", "Abertura");
    const esp = [
      ["FaLightbulb", HEX.amber, "Empreendedorismo e Inovação Tecnológica nas Engenharias", "UNESP, 2021 a 2023, 360 h"],
      ["FaSitemap", HEX.teal, "Gestão e Governança de Tecnologia da Informação", "UNOPAR, 2023 a 2024, 360 h"],
      ["FaHardHat", HEX.red, "Engenharia de Segurança do Trabalho", "UNOPAR, 2023 a 2024, 360 h"],
      ["FaBolt", HEX.gray, "Engenharia Elétrica: Eletrotécnica", "UNOPAR, 2025 a 2026, 360 h"],
      ["FaBrain", HEX.violet, "Inteligência Artificial e Data Science", "UNOPAR, 2025 a 2026, 520 h"],
      ["FaRobot", HEX.green, "Projetos em Inteligência Artificial", "UNIFAP, 2026, 360 h: governança de Shadow AI"],
    ];
    for (let i = 0; i < esp.length; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 0.6 + col * 4.1, y = 1.5 + row * 2.45;
      card(s, x, y, 3.9, 2.2, HEX.light);
      await circleIcon(s, x + 0.25, y + 0.3, 0.85, esp[i][1], esp[i][0]);
      s.addText(esp[i][2], { x: x + 1.25, y: y + 0.15, w: 2.55, h: 1.25, fontSize: 17, bold: true, color: HEX.navy, valign: "middle", isTextBox: true, margin: 0 });
      s.addText(esp[i][3], { x: x + 0.25, y: y + 1.4, w: 3.5, h: 0.7, fontSize: 15, color: "4A5568", valign: "middle", isTextBox: true, margin: 0 });
    }
    footerNote(s, "Formação complementar em IA: Google AI in Education (Google, 30 h) e Inteligência Artificial Google Cloud (FAT, 50 h)", 6.42);
    s.addNotes("As especializações mostram os três pilares da disciplina: tecnologia (TI e IA), gestão e governança, e segurança. A especialização em Projetos em IA (UNIFAP) trata justamente de uso responsável e governança de IA, tema central do semestre.");
  }

  // ============ SEÇÃO: POR QUE IA ============
  pres.addSection({ title: "Por que estudar IA" });
  // 5 IA NO BRASIL
  {
    const s = content("A IA generativa já faz parte da vida dos brasileiros", "Por que estudar IA");
    card(s, 0.6, 1.45, 3.4, 4.8, HEX.navy);
    s.addText("50 milhões", { x: 0.75, y: 1.75, w: 3.1, h: 1.0, fontSize: 44, bold: true, color: HEX.amber, align: "center", isTextBox: true });
    s.addText("de brasileiros usam IA generativa", { x: 0.75, y: 2.7, w: 3.1, h: 0.9, fontSize: 18, color: "FFFFFF", align: "center", isTextBox: true });
    s.addText("32%", { x: 0.75, y: 3.7, w: 3.1, h: 0.9, fontSize: 44, bold: true, color: "7FD8DE", align: "center", isTextBox: true });
    s.addText("dos usuários de internet com 10 anos ou mais", { x: 0.75, y: 4.6, w: 3.1, h: 0.9, fontSize: 18, color: "FFFFFF", align: "center", isTextBox: true });
    const axisOpts = { catAxisLabelColor: "4A5568", valAxisLabelColor: "4A5568", catAxisLabelFontSize: 16, valAxisLabelFontSize: 14, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontSize: 16, dataLabelFontFace: "+mn-lt", dataLabelColor: "1B1B2F", titleFontFace: "+mj-lt", titleColor: HEX.navy, titleFontSize: 18, valGridLine: { color: "DDE3EA", size: 0.75 }, catGridLine: { style: "none" }, showLegend: false, valAxisMaxVal: 100, valAxisLabelFormatCode: "0\"%\"", dataLabelFormatCode: "0\"%\"" };
    s.addChart(pres.charts.BAR, [{ name: "Usam IA generativa", labels: ["Classe A", "Classes D e E", "Ensino superior", "Ensino fundamental"], values: [69, 16, 59, 17] }], { x: 4.3, y: 1.4, w: 4.3, h: 4.9, barDir: "bar", chartColors: [HEX.teal, HEX.red, HEX.teal, HEX.red], showValue: true, dataLabelPosition: "outEnd", showTitle: true, title: "Quem usa: desigualdade no acesso", ...axisOpts, objectName: "grafico-desigualdade" });
    s.addChart(pres.charts.BAR, [{ name: "Finalidade", labels: ["Fins pessoais", "Estudos e pesquisa", "Trabalho"], values: [84, 53, 50] }], { x: 8.75, y: 1.4, w: 4.0, h: 4.9, barDir: "col", chartColors: [HEX.violet], showValue: true, dataLabelPosition: "outEnd", showTitle: true, title: "Para que usam (entre usuários)", ...axisOpts, objectName: "grafico-finalidade" });
    footerNote(s, "Fonte dos dados: Cetic.br/NIC.br, pesquisa TIC Domicílios 2025 (divulgada em 9 dez. 2025). Gráficos elaborados pelo professor.", 6.38);
    s.addNotes("Perguntar à turma: quem aqui já usou IA generativa esta semana? Para quê? Comentar que mais da metade dos usuários com ensino superior já usa IA e que o uso é desigual: saber usar bem é uma vantagem profissional e também uma responsabilidade.");
  }

  // 6 IA NAS ORGANIZAÇÕES
  {
    const s = content("No mercado de trabalho, a adoção da IA disparou", "Por que estudar IA");
    s.addChart(pres.charts.BAR, [
      { name: "2023", labels: ["Usam IA em ao menos uma área", "Usam IA generativa"], values: [55, 33] },
      { name: "2024", labels: ["Usam IA em ao menos uma área", "Usam IA generativa"], values: [78, 71] },
    ], { x: 0.6, y: 1.4, w: 7.4, h: 4.9, barDir: "col", barGrouping: "clustered", chartColors: [HEX.gray, HEX.teal], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 18, dataLabelFontFace: "+mn-lt", dataLabelFormatCode: "0\"%\"", showLegend: true, legendPos: "b", legendFontSize: 16, legendFontFace: "+mn-lt", catAxisLabelFontSize: 16, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontSize: 14, valAxisLabelFontFace: "+mn-lt", catAxisLabelColor: "4A5568", valAxisLabelColor: "4A5568", valAxisMaxVal: 100, valAxisLabelFormatCode: "0\"%\"", valGridLine: { color: "DDE3EA", size: 0.75 }, catGridLine: { style: "none" }, showTitle: true, title: "Organizações que usam IA (pesquisa global)", titleFontSize: 18, titleColor: HEX.navy, titleFontFace: "+mj-lt", objectName: "grafico-organizacoes" });
    const pts = [
      ["FaArrowUp", HEX.teal, "De 33% para 71%", "o uso de IA generativa nas empresas mais que dobrou em um ano"],
      ["FaUserTie", HEX.amber, "Profissional valorizado", "é quem sabe usar a IA e responder pelo resultado"],
      ["FaExclamationTriangle", HEX.red, "Adoção não é valor", "muitas empresas ainda não sabem usar bem: há espaço para quem domina"],
    ];
    for (let i = 0; i < pts.length; i++) {
      const y = 1.55 + i * 1.6;
      await circleIcon(s, 8.35, y, 0.85, pts[i][1], pts[i][0]);
      s.addText([{ text: pts[i][2], options: { bold: true, fontSize: 19, color: HEX.navy, breakLine: true } }, { text: pts[i][3], options: { fontSize: 16, color: "4A5568" } }], { x: 9.35, y: y - 0.1, w: 3.4, h: 1.4, valign: "top", isTextBox: true, margin: 0 });
    }
    footerNote(s, "Fonte dos dados: Stanford HAI, AI Index Report 2025 (dados de 2023 e 2024). Gráfico elaborado pelo professor.", 6.38);
    s.addNotes("Mostrar que a IA saiu do laboratório e entrou nas empresas. Ponte para a disciplina: o objetivo não é virar programador de IA, e sim saber usar as ferramentas com qualidade, segurança e responsabilidade.");
  }

  // ============ SEÇÃO: A DISCIPLINA ============
  pres.addSection({ title: "A disciplina" });
  // 7 EMENTA
  {
    const s = content("Ementa: o que vamos estudar", "A disciplina");
    const topics = [
      ["Conceitos básicos de IA", HEX.navy], ["Evolução da IA", HEX.navy], ["Agentes inteligentes", HEX.navy],
      ["Problemas de busca", HEX.teal], ["Busca cega", HEX.teal], ["Busca heurística", HEX.teal], ["Busca local", HEX.teal], ["Algoritmos genéticos", HEX.teal],
      ["Representação do conhecimento", HEX.violet], ["Lógica proposicional e de 1ª ordem", HEX.violet], ["Prolog", HEX.violet], ["Planejamento", HEX.violet],
      ["Redes bayesianas", HEX.amber], ["Lógica fuzzy", HEX.amber], ["Aprendizado de máquina", HEX.amber],
    ];
    topics.forEach((t, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 0.6 + col * 4.1, y = 1.45 + row * 0.98;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.9, h: 0.8, rectRadius: 0.4, fill: { color: t[1] }, line: { color: t[1] } });
      s.addText(t[0], { x: x + 0.15, y, w: 3.6, h: 0.8, fontSize: 18, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    });
    footerNote(s, "Cores: fundamentos (azul), busca e otimização (verde), conhecimento e lógica (roxo), incerteza e aprendizado (laranja)", 6.4);
    s.addNotes("Ler a ementa oficial e explicar que todos esses temas serão vistos de forma prática, com simuladores e ferramentas de IA, sem exigir programação.");
  }

  // 8 OBJETIVOS
  {
    const s = content("Objetivos da disciplina", "A disciplina");
    card(s, 0.6, 1.45, 12.1, 1.35, HEX.navy);
    s.addText([{ text: "Objetivo geral: ", options: { bold: true, color: HEX.amber } }, { text: "compreender os fundamentos da IA e usar as ferramentas de forma correta, consciente, segura e responsável, verificando os resultados." }], { x: 0.85, y: 1.5, w: 11.6, h: 1.25, fontSize: 19, color: "FFFFFF", valign: "middle", isTextBox: true });
    const obj = [
      ["FaComments", HEX.teal, "Escrever prompts claros e eficientes"],
      ["FaSearch", HEX.violet, "Verificar respostas e identificar alucinações"],
      ["FaLock", HEX.red, "Proteger dados e reconhecer riscos (LGPD)"],
      ["FaProjectDiagram", HEX.amber, "Entender busca, lógica, incerteza e aprendizado"],
      ["FaMagic", HEX.green, "Criar soluções com IA sem programar"],
      ["FaBalanceScale", HEX.navy, "Assumir a responsabilidade pelos resultados"],
    ];
    for (let i = 0; i < obj.length; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 0.6 + col * 4.1, y = 3.1 + row * 1.6;
      card(s, x, y, 3.9, 1.4, HEX.light);
      await circleIcon(s, x + 0.2, y + 0.3, 0.8, obj[i][1], obj[i][0]);
      s.addText(obj[i][2], { x: x + 1.15, y: y + 0.1, w: 2.65, h: 1.2, fontSize: 18, bold: true, color: HEX.navy, valign: "middle", isTextBox: true, margin: 0 });
    }
    s.addNotes("Destacar que o objetivo não é decorar teoria, e sim saber usar as ferramentas com qualidade e senso crítico.");
  }

  // 9 COMPETÊNCIAS
  {
    const s = content("Competências que você vai desenvolver", "A disciplina");
    const comp = [
      ["FaBookOpen", HEX.teal, "Letramento em IA", "Entender como a IA funciona, seus limites e aplicações"],
      ["FaKeyboard", HEX.violet, "Engenharia de prompt", "Comunicar-se com a IA de forma clara e estruturada"],
      ["FaCheckDouble", HEX.amber, "Pensamento crítico", "Duvidar com método e validar antes de usar"],
      ["FaUserShield", HEX.red, "Segurança e privacidade", "Proteger dados pessoais e corporativos"],
      ["FaHandshake", HEX.green, "Ética e responsabilidade", "Transparência, autoria e respeito às pessoas"],
      ["FaPuzzlePiece", HEX.navy, "Resolução de problemas", "Escolher a ferramenta certa para cada situação"],
    ];
    for (let i = 0; i < comp.length; i++) {
      const col = i % 2, row = Math.floor(i / 2);
      const x = 0.6 + col * 6.1, y = 1.45 + row * 1.68;
      await circleIcon(s, x, y + 0.15, 1.0, comp[i][1], comp[i][0]);
      s.addText([{ text: comp[i][2], options: { bold: true, fontSize: 21, color: HEX.navy, breakLine: true } }, { text: comp[i][3], options: { fontSize: 17, color: "4A5568" } }], { x: x + 1.25, y: y + 0.05, w: 4.7, h: 1.3, valign: "middle", isTextBox: true, margin: 0 });
    }
    s.addNotes("Essas competências valem para qualquer área: desenvolvimento, infraestrutura, gestão ou engenharia.");
  }

  // 10 ABORDAGEM: CICLO
  {
    const s = content("Nossa abordagem: prática e sem programação", "A disciplina");
    const cx = 4.05, cy = 4.05;
    const steps = [
      ["1. Você descreve", "o que precisa, em português (prompt)", HEX.teal, 0],
      ["2. A IA produz", "texto, regras, simulador ou código", HEX.violet, 1],
      ["3. Você testa", "executa, compara e confere as fontes", HEX.amber, 2],
      ["4. Você valida", "corrige, assume e declara o uso", HEX.green, 3],
    ];
    const pos = [[cx - 1.15, 1.5], [cx + 1.3, cy - 0.72], [cx - 1.15, cy + 1.08], [cx - 3.6, cy - 0.72]];
    s.addShape(pres.shapes.OVAL, { x: cx - 1.05, y: cy - 1.05, w: 2.1, h: 2.1, fill: { color: HEX.navy }, line: { color: HEX.navy } });
    s.addText("Ser humano no controle", { x: cx - 1.0, y: cy - 0.7, w: 2.0, h: 1.4, fontSize: 17, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true });
    steps.forEach((st, i) => {
      const [x, y] = pos[i];
      card(s, x, y, 2.3, 1.45, st[2]);
      s.addText([{ text: st[0], options: { bold: true, fontSize: 18, breakLine: true } }, { text: st[1], options: { fontSize: 15 } }], { x: x + 0.08, y: y + 0.03, w: 2.14, h: 1.39, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0.02 });
    });
    // setas
    const arrows = [[cx + 1.35, 2.25, 45], [cx + 1.35, cy + 1.0, 135], [cx - 1.85, cy + 1.0, 225], [cx - 1.85, 2.25, 315]];
    for (const [x, y, rot] of arrows) s.addImage({ data: await iconRot("FaArrowRight", HEX.gray, rot), x, y, w: 0.5, h: 0.5 });
    card(s, 7.95, 1.45, 4.75, 4.85, HEX.light);
    s.addText([
      { text: "Na prática, isso significa:", options: { bold: true, fontSize: 20, color: HEX.navy, breakLine: true } },
      { text: "Nenhum aluno precisará programar do zero", options: { bullet: true, breakLine: true } },
      { text: "Simuladores visuais e ferramentas gratuitas no navegador", options: { bullet: true, breakLine: true } },
      { text: "Quando houver código, a própria IA gera a partir do que você descreve", options: { bullet: true, breakLine: true } },
      { text: "O foco é engenharia de prompt, verificação e uso responsável", options: { bullet: true } },
    ], { x: 8.15, y: 1.6, w: 4.4, h: 4.55, fontSize: 18, color: HEX.text, valign: "top", paraSpaceAfter: 8, isTextBox: true });
    s.addNotes("Explicar o ciclo: a IA produz, o humano testa e valida. Esse ciclo vai se repetir em todas as aulas. A responsabilidade pelo resultado nunca é da ferramenta.");
  }

  // 11 ESTRUTURA DO ENCONTRO
  {
    const s = content("Como funciona cada encontro", "A disciplina");
    s.addText("Cada encontro tem 4 aulas de 45 minutos (3 horas)", { x: 0.6, y: 1.35, w: 12.1, h: 0.6, fontSize: 22, color: C.accent1, bold: true, isTextBox: true });
    const blocks = [["Aula 1", "Conteúdo", HEX.navy], ["Aula 2", "Conteúdo e dúvidas", HEX.navy], ["Aula 3", "Laboratório", HEX.teal], ["Aula 4", "Laboratório e registro", HEX.teal]];
    blocks.forEach((b, i) => {
      const x = 0.6 + i * 3.05;
      card(s, x, 2.15, 2.9, 1.5, b[2]);
      s.addText([{ text: b[0], options: { bold: true, fontSize: 22, breakLine: true } }, { text: "45 min: " + b[1], options: { fontSize: 17 } }], { x, y: 2.15, w: 2.9, h: 1.5, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true });
    });
    const m = [
      ["FaChalkboardTeacher", HEX.navy, "Momento 1: apresentação (90 min)", "cerca de 60 min de conteúdo com exemplos e demonstrações ao vivo, e 30 min para dúvidas e fixação"],
      ["FaLaptopCode", HEX.teal, "Momento 2: laboratório (90 min)", "cerca de 60 min de prática guiada com roteiro, e 30 min para dúvidas, socialização e registro no diário de bordo"],
    ];
    for (let i = 0; i < m.length; i++) {
      const x = 0.6 + i * 6.1;
      await circleIcon(s, x, 4.15, 0.95, m[i][1], m[i][0]);
      s.addText([{ text: m[i][2], options: { bold: true, fontSize: 19, color: HEX.navy, breakLine: true } }, { text: m[i][3], options: { fontSize: 17, color: "4A5568" } }], { x: x + 1.15, y: 3.95, w: 4.8, h: 2.2, valign: "top", isTextBox: true, margin: 0 });
    }
    card(s, 0.6, 5.55, 12.1, 0.95, HEX.light);
    s.addImage({ data: await icon("FaQuestionCircle", HEX.amber), x: 0.85, y: 5.75, w: 0.55, h: 0.55 });
    s.addText("O tempo de dúvidas faz parte do planejamento: pergunte sempre, em qualquer momento da aula.", { x: 1.6, y: 5.55, w: 10.9, h: 0.95, fontSize: 18, color: HEX.navy, bold: true, valign: "middle", isTextBox: true, margin: 0 });
    s.addNotes("Combinar com a turma o ritmo: primeiro entender, depois fazer. O tempo de dúvidas é parte do planejamento.");
  }

  // 12 UNIDADES
  {
    const s = content("O semestre em 4 unidades e 12 aulas de conteúdo", "A disciplina");
    const u = [
      ["I", "Fundamentos e engenharia de prompt", "Aulas 1 a 3", HEX.navy, "Conceitos, evolução da IA, modelos de linguagem, prompts e agentes"],
      ["II", "Busca, otimização e segurança", "Aulas 4 a 6", HEX.teal, "Busca cega e heurística, busca local, algoritmos genéticos e segurança"],
      ["III", "Conhecimento, lógica e planejamento", "Aulas 7 a 10", HEX.violet, "IA com fontes, lógica, Prolog, sistemas especialistas e planejamento"],
      ["IV", "Incerteza, aprendizado e responsabilidade", "Aulas 11 e 12", HEX.amber, "Redes bayesianas, lógica fuzzy, aprendizado de máquina, viés e ética"],
    ];
    u.forEach((it, i) => {
      const x = 0.6 + i * 3.05;
      s.addShape(pres.shapes.CHEVRON, { x, y: 1.5, w: 3.0, h: 1.1, fill: { color: it[3] }, line: { color: it[3] } });
      s.addText("Unidade " + it[0], { x: x + 0.35, y: 1.5, w: 2.3, h: 1.1, fontSize: 20, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true });
      card(s, x, 2.9, 2.9, 2.75, HEX.light);
      s.addText([{ text: it[1], options: { bold: true, fontSize: 18, color: it[3] === HEX.amber ? "B36B00" : it[3], breakLine: true } }, { text: it[2], options: { fontSize: 16, bold: true, color: HEX.navy, breakLine: true } }, { text: it[4], options: { fontSize: 16, color: "4A5568" } }], { x: x + 0.15, y: 3.0, w: 2.6, h: 3.2, valign: "top", paraSpaceAfter: 6, isTextBox: true, margin: 0.03 });
    });
    s.addText("Eixo transversal em todas as unidades: engenharia de prompt e uso consciente da IA", { x: 0.6, y: 5.85, w: 12.1, h: 0.55, fontSize: 18, italic: true, bold: true, color: C.accent1, align: "center", isTextBox: true });
    s.addNotes("A engenharia de prompt e o uso consciente atravessam todas as unidades.");
  }

  // 13 CRONOGRAMA (20 encontros)
  {
    const s = content("Os 20 encontros do semestre", "A disciplina");
    const enc = ["Apres.", "Aula 1", "Aula 2", "Aula 3", "Aula 4", "Aula 5", "Atividade 1", "Aula 6", "Aula 7", "Aula 8", "Aula 9", "Atividade 2", "Aula 10", "Aula 11", "Aula 12", "Atividade 3", "Revisão", "N2", "Revisão", "AR"];
    const color = (t) => t.startsWith("Ativ") ? HEX.amber : (t === "N2" || t === "AR") ? HEX.red : t === "Revisão" ? HEX.gray : t === "Apres." ? HEX.violet : HEX.teal;
    enc.forEach((t, i) => {
      const col = i % 10, row = Math.floor(i / 10);
      const x = 0.6 + col * 1.22, y = 1.55 + row * 2.0;
      card(s, x, y, 1.12, 1.7, color(t));
      s.addText([{ text: String(i + 1).padStart(2, "0"), options: { fontSize: 24, bold: true, breakLine: true } }, { text: t, options: { fontSize: 15, bold: true } }], { x, y, w: 1.12, h: 1.7, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0.02 });
    });
    const leg = [["Apresentação", HEX.violet], ["Aula de conteúdo", HEX.teal], ["Atividade avaliativa", HEX.amber], ["Revisão", HEX.gray], ["Prova N2 e Recuperação (AR)", HEX.red]];
    leg.forEach((l, i) => {
      const x = 0.6 + i * 2.45;
      s.addShape(pres.shapes.OVAL, { x, y: 5.75, w: 0.3, h: 0.3, fill: { color: l[1] }, line: { color: l[1] } });
      s.addText(l[0], { x: x + 0.38, y: 5.62, w: 2.05, h: 0.55, fontSize: 15, color: HEX.text, valign: "middle", isTextBox: true, margin: 0 });
    });
    footerNote(s, "A N3 segue o calendário da FAM e pode ocorrer em qualquer dia da semana, inclusive em dia de aula", 6.3);
    s.addNotes("Mostrar onde estão as atividades avaliativas (encontros 7, 12 e 16), a N2 (encontro 18) e a recuperação (encontro 20). As datas exatas seguem o calendário acadêmico.");
  }

  // 14 FERRAMENTAS
  {
    const s = content("Ferramentas: todas gratuitas e no navegador", "A disciplina");
    const tools = [
      ["FaComments", HEX.teal, "ChatGPT, Gemini e Claude", "prompts, tutoria e análise crítica"],
      ["FaGraduationCap", HEX.navy, "Google Classroom", "roteiros, avisos e todas as entregas"],
      ["FaBook", HEX.violet, "NotebookLM", "IA que responde com fontes"],
      ["FaRoute", HEX.amber, "PathFinding.js e Genetic Cars", "simuladores de busca e evolução"],
      ["FaShieldAlt", HEX.red, "Gandalf (Lakera)", "desafio de segurança em IA"],
      ["FaCode", HEX.green, "SWISH e Planning.Domains", "Prolog e planejamento on-line"],
      ["FaImage", HEX.teal, "Teachable Machine", "aprendizado de máquina sem código"],
      ["FaPencilRuler", HEX.gray, "diagrams.net e Google Docs", "mapas, diagramas e diário de bordo"],
    ];
    for (let i = 0; i < tools.length; i++) {
      const col = i % 4, row = Math.floor(i / 4);
      const x = 0.6 + col * 3.07, y = 1.45 + row * 2.3;
      card(s, x, y, 2.9, 2.1, HEX.light);
      await circleIcon(s, x + 1.05, y + 0.15, 0.8, tools[i][1], tools[i][0]);
      s.addText([{ text: tools[i][2], options: { bold: true, fontSize: 17, color: HEX.navy, breakLine: true } }, { text: tools[i][3], options: { fontSize: 15, color: "4A5568" } }], { x: x + 0.1, y: y + 1.0, w: 2.7, h: 1.05, align: "center", valign: "top", isTextBox: true, margin: 0 });
    }
    card(s, 0.6, 6.15, 12.1, 0.6, HEX.navy, { shadow: undefined });
    s.addText("Nada para instalar: basta navegador, internet e contas gratuitas. As versões gratuitas têm limite diário de uso.", { x: 0.75, y: 6.15, w: 11.8, h: 0.6, fontSize: 16, color: "FFFFFF", valign: "middle", isTextBox: true });
    s.addNotes("Reforçar que não é preciso comprar nem instalar nada. Comentar os limites de uso das versões gratuitas e que os laboratórios foram planejados considerando isso.");
  }

  // ============ SEÇÃO: AVALIAÇÃO ============
  pres.addSection({ title: "Avaliação" });
  // 15 AVALIAÇÃO
  {
    const s = content("Como você será avaliado", "Avaliação");
    s.addChart(pres.charts.DOUGHNUT, [{ name: "Peso na média", labels: ["N1: Atividades 1, 2 e 3", "N2: prova", "N3: avaliação institucional"], values: [50, 30, 20] }], { x: 0.5, y: 1.35, w: 5.4, h: 5.0, holeSize: 55, chartColors: [HEX.teal, HEX.violet, HEX.amber], showPercent: true, showValue: false, dataLabelColor: "FFFFFF", dataLabelFontSize: 20, dataLabelFontFace: "+mn-lt", dataLabelFontBold: true, showLegend: true, legendPos: "b", legendFontSize: 16, legendFontFace: "+mn-lt", showTitle: false, objectName: "grafico-pesos" });
    const acts = [
      ["Atividade 1", "3,0 pontos", "Encontro 7, presencial: somente quem está em sala", HEX.teal],
      ["Atividade 2", "3,0 pontos", "Encontro 12, presencial: somente quem está em sala", HEX.teal],
      ["Atividade 3", "4,0 pontos", "Encontro 16, trabalho final: todos os alunos", HEX.amber],
    ];
    s.addText("N1 (50% da média) = soma das atividades", { x: 6.2, y: 1.4, w: 6.5, h: 0.55, fontSize: 20, bold: true, color: HEX.navy, isTextBox: true });
    acts.forEach((a, i) => {
      const y = 2.1 + i * 1.3;
      card(s, 6.2, y, 6.5, 1.15, HEX.light);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.35, y: y + 0.17, w: 1.75, h: 0.8, rectRadius: 0.1, fill: { color: a[3] }, line: { color: a[3] } });
      s.addText(a[1], { x: 6.35, y: y + 0.17, w: 1.75, h: 0.8, fontSize: 18, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
      s.addText([{ text: a[0], options: { bold: true, fontSize: 18, color: HEX.navy, breakLine: true } }, { text: a[2], options: { fontSize: 15, color: "4A5568" } }], { x: 8.3, y: y + 0.05, w: 4.3, h: 1.05, valign: "middle", isTextBox: true, margin: 0 });
    });
    s.addText("N2: prova individual no encontro 18, sobre as 12 aulas.  N3: segue o calendário da FAM.  AR: recuperação no encontro 20.", { x: 6.2, y: 6.0, w: 6.5, h: 0.8, fontSize: 15, color: HEX.text, isTextBox: true });
    s.addNotes("Explicar com calma a regra das Atividades 1 e 2: só pontua quem estiver presente, pois são abertas no Classroom apenas durante a aula. A Atividade 3 é obrigatória para todos.");
  }

  // 16 MÉDIA
  {
    const s = content("Cálculo da média: um exemplo", "Avaliação");
    card(s, 0.6, 1.45, 12.1, 1.3, HEX.navy);
    s.addText([{ text: "Média = ", options: { color: HEX.amber } }, { text: "(A1 + A2 + A3) x 0,5  +  N2 x 0,3  +  N3 x 0,2" }], { x: 0.8, y: 1.45, w: 11.7, h: 1.3, fontSize: 30, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true });
    s.addText("Exemplo: a aluna Ana", { x: 0.6, y: 3.0, w: 6, h: 0.55, fontSize: 21, bold: true, color: C.accent1, isTextBox: true });
    const rows = [
      [{ text: "Avaliação", options: { bold: true, color: "FFFFFF", fill: { color: HEX.teal } } }, { text: "Nota", options: { bold: true, color: "FFFFFF", fill: { color: HEX.teal } } }, { text: "Peso", options: { bold: true, color: "FFFFFF", fill: { color: HEX.teal } } }, { text: "Pontos na média", options: { bold: true, color: "FFFFFF", fill: { color: HEX.teal } } }],
      ["A1 + A2 + A3 (2,5 + 2,0 + 3,5)", "8,0", "0,5", "4,0"],
      ["N2", "7,0", "0,3", "2,1"],
      ["N3", "6,0", "0,2", "1,2"],
      [{ text: "Média final", options: { bold: true } }, "", "", { text: "7,3", options: { bold: true, color: HEX.teal } }],
    ];
    s.addTable(rows, { x: 0.6, y: 3.6, w: 7.6, colW: [3.6, 1.2, 1.2, 1.6], fontSize: 17, color: HEX.text, border: { type: "solid", pt: 0.75, color: "C9D3DD" }, fill: { color: "FFFFFF" }, rowH: 0.52, valign: "middle" });
    card(s, 8.6, 3.0, 4.1, 3.3, HEX.light);
    s.addImage({ data: await icon("FaExclamationCircle", HEX.amber), x: 8.85, y: 3.2, w: 0.6, h: 0.6 });
    s.addText([
      { text: "Atenção", options: { bold: true, fontSize: 20, color: HEX.navy, breakLine: true } },
      { text: "Faltar às Atividades 1 ou 2 significa perder até 3 pontos da N1, que equivalem a 1,5 ponto na média final.", options: { fontSize: 17, color: HEX.text } },
    ], { x: 9.55, y: 3.15, w: 3.0, h: 3.0, valign: "top", isTextBox: true, margin: 0 });
    footerNote(s, "A Avaliação de Recuperação (AR) segue as regras do regimento da FAM", 6.4);
    s.addNotes("Fazer a conta junto com a turma no quadro. Exemplo fictício.");
  }

  // ============ SEÇÃO: REGRAS ============
  pres.addSection({ title: "Regras e organização" });
  // 17 POLÍTICA DE IA
  {
    const s = content("Política de uso de IA na disciplina", "Regras e organização");
    s.addText("Aqui a IA não é proibida: ela é ensinada. Mas com regras.", { x: 0.6, y: 1.3, w: 12.1, h: 0.55, fontSize: 20, italic: true, color: C.accent1, isTextBox: true });
    const rules = [
      ["FaCheckCircle", HEX.green, "Pode", "Usar a IA como tutora, revisora e ferramenta de trabalho"],
      ["FaUserCheck", HEX.teal, "Explique", "Você deve saber explicar tudo o que entregar"],
      ["FaFileSignature", HEX.violet, "Declare", "Informe ferramenta, finalidade e principais prompts"],
      ["FaSearchPlus", HEX.amber, "Verifique", "Confira respostas, fontes e cálculos antes de usar"],
      ["FaUserSecret", HEX.red, "Proteja", "Nunca insira dados pessoais ou confidenciais (LGPD)"],
      ["FaBan", HEX.navy, "Nas provas", "N2, N3 e AR sem IA, salvo orientação do professor"],
    ];
    for (let i = 0; i < rules.length; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 0.6 + col * 4.1, y = 2.05 + row * 2.2;
      card(s, x, y, 3.9, 2.0, HEX.light);
      await circleIcon(s, x + 0.2, y + 0.25, 0.85, rules[i][1], rules[i][0]);
      s.addText(rules[i][2], { x: x + 1.2, y: y + 0.25, w: 2.6, h: 0.85, fontSize: 22, bold: true, color: HEX.navy, valign: "middle", isTextBox: true, margin: 0 });
      s.addText(rules[i][3], { x: x + 0.2, y: y + 1.1, w: 3.55, h: 0.85, fontSize: 16, color: "4A5568", valign: "top", isTextBox: true, margin: 0 });
    }
    s.addNotes("Combinar as regras com a turma. Explicar que declarar o uso de IA é sinal de profissionalismo, não de fraqueza.");
  }

  // 18 CLASSROOM + DIÁRIO + ABNT (fluxo)
  {
    const s = content("Organização: Classroom, diário de bordo e padrão ABNT", "Regras e organização");
    const flow = [
      ["FaGraduationCap", HEX.navy, "Google Classroom", "Roteiros, materiais, modelos e avisos. Todas as entregas são feitas aqui."],
      ["FaBookMedical", HEX.teal, "Diário de bordo", "Documento no Google Docs com prompts, respostas, erros da IA e aprendizados."],
      ["FaFileAlt", HEX.violet, "Relatórios em ABNT", "A4, margens 3 e 2 cm, fonte 12, espaçamento 1,5, citações e referências."],
      ["FaPaperPlane", HEX.amber, "Entrega", "Com declaração de uso de IA e verificação dos resultados."],
    ];
    for (let i = 0; i < flow.length; i++) {
      const x = 0.6 + i * 3.1;
      card(s, x, 1.55, 2.8, 4.4, HEX.light);
      await circleIcon(s, x + 0.85, 1.8, 1.1, flow[i][1], flow[i][0]);
      s.addText(flow[i][2], { x: x + 0.1, y: 3.05, w: 2.6, h: 0.8, fontSize: 19, bold: true, color: HEX.navy, align: "center", valign: "middle", isTextBox: true, margin: 0 });
      s.addText(flow[i][3], { x: x + 0.15, y: 3.9, w: 2.5, h: 1.95, fontSize: 16, color: "4A5568", align: "center", valign: "top", isTextBox: true, margin: 0 });
      if (i < 3) s.addImage({ data: await icon("FaChevronRight", HEX.gray), x: x + 2.83, y: 3.5, w: 0.25, h: 0.4 });
    }
    footerNote(s, "Normas: ABNT NBR 14724:2024 (trabalhos acadêmicos), NBR 10520 (citações) e NBR 6023 (referências)", 6.25);
    s.addNotes("O diário de bordo é criado hoje no laboratório. O modelo de relatório ABNT será publicado no Classroom.");
  }

  // 19 BIBLIOGRAFIA
  {
    const s = content("Bibliografia básica", "Regras e organização");
    const books = [
      ["COZMAN; PLONSKI; NERI (org.)", "Inteligência artificial: avanços e tendências", "IEA/USP, 2021", "Gratuito on-line", HEX.green],
      ["PIMENTEL; CARVALHO", "IA generativa e educação: práticas e teorizações", "SBC, 2025", "Gratuito on-line", HEX.green],
      ["POOLE; MACKWORTH", "Artificial intelligence: foundations of computational agents", "Cambridge University Press, 2023", "Gratuito on-line (inglês)", HEX.green],
      ["RUSSELL; NORVIG", "Inteligência artificial: uma abordagem moderna", "GEN LTC, 2022", "Biblioteca", HEX.navy],
      ["LUGER", "Inteligência artificial", "Pearson, 2013", "Biblioteca", HEX.navy],
    ];
    for (let i = 0; i < books.length; i++) {
      const y = 1.45 + i * 1.0;
      card(s, 0.6, y, 12.1, 0.88, HEX.light);
      s.addImage({ data: await icon("FaBook", books[i][4]), x: 0.8, y: y + 0.17, w: 0.55, h: 0.55 });
      s.addText([{ text: books[i][0] + ". ", options: { color: "4A5568" } }, { text: books[i][1], options: { bold: true, color: HEX.navy } }, { text: ". " + books[i][2], options: { color: "4A5568" } }], { x: 1.55, y, w: 8.4, h: 0.88, fontSize: 16, valign: "middle", isTextBox: true, margin: 0 });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.1, y: y + 0.17, w: 2.45, h: 0.55, rectRadius: 0.27, fill: { color: books[i][4] }, line: { color: books[i][4] } });
      s.addText(books[i][3], { x: 10.1, y: y + 0.17, w: 2.45, h: 0.55, fontSize: 14, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    }
    footerNote(s, "Os links dos livros gratuitos e a bibliografia complementar estão no plano de ensino, publicado no Classroom", 6.45);
    s.addNotes("Mostrar que três dos cinco livros básicos são gratuitos e estão na internet. Os demais estão na biblioteca.");
  }

  // 20 MAPA MENTAL
  {
    const s = content("Mapa mental da disciplina", "Regras e organização");
    const cx = 6.67, cy = 3.85;
    const branches = [
      ["Fundamentos e prompt", HEX.navy, -4.2, -1.8],
      ["Busca e otimização", HEX.teal, 0, -2.05],
      ["Segurança e LGPD", HEX.red, 4.2, -1.8],
      ["Conhecimento e lógica", HEX.violet, -4.6, 0.05],
      ["Prolog e planejamento", HEX.violet, 4.6, 0.05],
      ["Incerteza: Bayes e fuzzy", HEX.amber, -4.2, 1.8],
      ["Aprendizado de máquina", HEX.green, 0, 2.05],
      ["Ética e responsabilidade", HEX.gray, 4.2, 1.8],
    ];
    branches.forEach(([t, c, dx, dy]) => {
      const x1 = cx, y1 = cy, x2 = cx + dx, y2 = cy + dy;
      s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(dx) || 0.001, h: Math.abs(dy) || 0.001, flipV: (dx > 0) !== (dy > 0) && dx !== 0 && dy !== 0 ? true : false, line: { color: c, width: 3 } });
    });
    s.addShape(pres.shapes.OVAL, { x: cx - 1.55, y: cy - 0.75, w: 3.1, h: 1.5, fill: { color: HEX.navy }, line: { color: HEX.amber, width: 3 } });
    s.addText("Inteligência Artificial", { x: cx - 1.5, y: cy - 0.7, w: 3.0, h: 1.4, fontSize: 21, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true });
    branches.forEach(([t, c, dx, dy]) => {
      const w = 3.0, h = 0.85;
      card(s, cx + dx - w / 2, cy + dy - h / 2, w, h, c);
      s.addText(t, { x: cx + dx - w / 2, y: cy + dy - h / 2, w, h, fontSize: 17, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0.03 });
    });
    s.addText("Eixo transversal: engenharia de prompt e uso consciente em todas as aulas", { x: 0.6, y: 6.4, w: 12.1, h: 0.5, fontSize: 16, italic: true, color: C.accent1, align: "center", isTextBox: true });
    s.addNotes("Usar o mapa como resumo visual da disciplina. Pedir que os alunos fotografem ou copiem para o diário de bordo.");
  }

  // ============ SEÇÃO: LABORATÓRIO ============
  pres.addSection({ title: "Laboratório" });
  // L1 DIVISOR
  {
    const s = pres.addSlide({ masterName: "DIVISOR", sectionTitle: "Laboratório" });
    s.addImage({ path: "img/laboratorio.jpg", x: 7.0, y: 0.9, w: 5.6, h: 4.2, objectName: "foto-laboratorio" });
    s.addText("Foto: Michael Surran, \"Students working on class assignment in computer lab\", licença CC BY-SA 2.0, via Wikimedia Commons", { x: 7.0, y: 5.15, w: 5.6, h: 0.9, fontSize: 14, italic: true, color: "E6F4F5", isTextBox: true });
    s.addText("Momento 2", { x: 0.7, y: 1.4, w: 6, h: 0.6, fontSize: 22, bold: true, color: HEX.amber, isTextBox: true });
    s.addText("Laboratório: preparando o ambiente do semestre", { x: 0.7, y: 2.0, w: 6.0, h: 2.0, fontSize: 38, bold: true, color: "FFFFFF", isTextBox: true });
    s.addText("2 aulas de 45 minutos  |  sem nota", { x: 0.7, y: 4.2, w: 6, h: 0.6, fontSize: 20, color: "E6F4F5", isTextBox: true });
    s.addNotes("Transição para o laboratório. Pedir que todos liguem os computadores e abram o navegador.");
  }

  // L2 ROTEIRO
  {
    const s = content("Roteiro do laboratório de hoje", "Laboratório");
    const st = [
      ["1", "Entrar na turma do Google Classroom", "10 min", HEX.navy],
      ["2", "Criar ou verificar as contas gratuitas", "15 min", HEX.teal],
      ["3", "Tour pelas ferramentas do semestre", "15 min", HEX.violet],
      ["4", "Criar o diário de bordo e o 1º registro", "20 min", HEX.amber],
      ["5", "Apresentação da turma e encerramento", "25 min", HEX.green],
    ];
    st.forEach((a, i) => {
      const y = 1.45 + i * 0.98;
      s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.8, h: 0.8, fill: { color: a[3] }, line: { color: a[3] } });
      s.addText(a[0], { x: 0.6, y, w: 0.8, h: 0.8, fontSize: 24, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
      card(s, 1.6, y, 9.0, 0.8, HEX.light);
      s.addText(a[1], { x: 1.8, y, w: 8.7, h: 0.8, fontSize: 20, bold: true, color: HEX.navy, valign: "middle", isTextBox: true, margin: 0 });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.8, y: y + 0.1, w: 1.9, h: 0.6, rectRadius: 0.3, fill: { color: a[3] }, line: { color: a[3] } });
      s.addText(a[2], { x: 10.8, y: y + 0.1, w: 1.9, h: 0.6, fontSize: 18, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    });
    footerNote(s, "Total de 90 minutos: 85 de atividades e 5 reservados para dúvidas", 6.45);
  }

  // L3 CLASSROOM
  {
    const s = content("Passo 1: entrar no Google Classroom", "Laboratório");
    const st = ["Acesse classroom.google.com com sua conta Google", "Clique em \"+\" e depois em \"Participar da turma\"", "Digite o código da turma informado pelo professor", "Confira se aparece a turma \"Inteligência Artificial 2027\"", "Ative as notificações para não perder avisos e prazos"];
    st.forEach((t, i) => {
      const y = 1.5 + i * 0.95;
      s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.7, h: 0.7, fill: { color: HEX.navy }, line: { color: HEX.navy } });
      s.addText(String(i + 1), { x: 0.6, y, w: 0.7, h: 0.7, fontSize: 20, bold: true, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
      s.addText(t, { x: 1.5, y, w: 6.6, h: 0.7, fontSize: 19, color: HEX.text, valign: "middle", isTextBox: true, margin: 0 });
    });
    card(s, 8.5, 1.5, 4.2, 4.6, HEX.navy);
    s.addText("Código da turma", { x: 8.7, y: 1.8, w: 3.8, h: 0.6, fontSize: 20, color: "CADCFC", align: "center", isTextBox: true });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.9, y: 2.6, w: 3.4, h: 1.3, rectRadius: 0.15, fill: { color: "FFFFFF" }, line: { color: HEX.amber, width: 3, dashType: "dash" } });
    s.addText("_ _ _ _ _ _ _", { x: 8.9, y: 2.6, w: 3.4, h: 1.3, fontSize: 32, bold: true, color: HEX.navy, align: "center", valign: "middle", isTextBox: true });
    s.addText("O professor escreve o código no quadro", { x: 8.7, y: 4.2, w: 3.8, h: 1.2, fontSize: 17, color: "FFFFFF", align: "center", isTextBox: true });
  }

  // L4 CONTAS
  {
    const s = content("Passo 2: contas gratuitas, com cuidado", "Laboratório");
    const acc = [["ChatGPT", "chatgpt.com", HEX.teal], ["Gemini", "gemini.google.com", HEX.violet], ["Claude", "claude.ai", HEX.amber]];
    acc.forEach((a, i) => {
      const x = 0.6 + i * 2.55;
      card(s, x, 1.5, 2.35, 1.7, a[2]);
      s.addText([{ text: a[0], options: { bold: true, fontSize: 22, breakLine: true } }, { text: a[1], options: { fontSize: 15 } }], { x, y: 1.5, w: 2.35, h: 1.7, color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0.02 });
    });
    s.addText("Use a conta Google para entrar e evite criar senhas repetidas", { x: 0.6, y: 3.4, w: 7.4, h: 0.6, fontSize: 18, italic: true, color: C.accent1, isTextBox: true });
    card(s, 8.5, 1.5, 4.2, 4.75, HEX.light);
    s.addImage({ data: await icon("FaUserShield", HEX.red), x: 8.75, y: 1.7, w: 0.65, h: 0.65 });
    s.addText("Antes de usar", { x: 9.55, y: 1.7, w: 3.0, h: 0.65, fontSize: 21, bold: true, color: HEX.navy, valign: "middle", isTextBox: true, margin: 0 });
    s.addText([
      { text: "Leia os termos de uso e a idade mínima", options: { bullet: true, breakLine: true } },
      { text: "Veja o que é feito com seus dados", options: { bullet: true, breakLine: true } },
      { text: "Desative o uso das conversas para treinamento, se possível", options: { bullet: true, breakLine: true } },
      { text: "Nunca cole dados pessoais de terceiros", options: { bullet: true } },
    ], { x: 8.7, y: 2.5, w: 3.85, h: 3.6, fontSize: 17, color: HEX.text, valign: "top", paraSpaceAfter: 8, isTextBox: true });
    const tips = [["FaClock", "Versões gratuitas têm limite diário de uso"], ["FaSyncAlt", "Use mais de uma ferramenta para comparar respostas"]];
    for (let i = 0; i < tips.length; i++) {
      const y = 4.25 + i * 1.0;
      await circleIcon(s, 0.6, y, 0.75, HEX.navy, tips[i][0]);
      s.addText(tips[i][1], { x: 1.55, y, w: 6.5, h: 0.75, fontSize: 18, color: HEX.text, valign: "middle", isTextBox: true, margin: 0 });
    }
  }

  // L5 DIÁRIO DE BORDO
  {
    const s = content("Passo 3 e 4: tour pelas ferramentas e diário de bordo", "Laboratório");
    s.addText("Crie no Google Docs o documento \"Diário de bordo de IA: seu nome\" e use esta estrutura em todas as aulas:", { x: 0.6, y: 1.35, w: 12.1, h: 0.8, fontSize: 18, color: HEX.text, isTextBox: true });
    const head = ["Data e aula", "Ferramenta", "Prompt usado", "O que a IA respondeu", "Erros ou alucinações", "O que aprendi"].map(t => ({ text: t, options: { bold: true, color: "FFFFFF", fill: { color: HEX.navy } } }));
    const ex = ["Encontro 01", "ChatGPT e Gemini", "\"Explique o que é IA para um aluno do 1º semestre\"", "Definições parecidas, exemplos diferentes", "Uma citou um livro que não existe", "Sempre conferir as fontes"];
    s.addTable([head, ex, ["", "", "", "", "", ""]], { x: 0.6, y: 2.3, w: 12.1, colW: [1.7, 1.8, 2.5, 2.2, 2.1, 1.8], fontSize: 16, color: HEX.text, border: { type: "solid", pt: 0.75, color: "C9D3DD" }, fill: { color: "FFFFFF" }, rowH: [0.6, 1.2, 0.6], valign: "middle" });
    card(s, 0.6, 5.0, 12.1, 1.25, HEX.light);
    s.addImage({ data: await icon("FaPen", HEX.amber), x: 0.85, y: 5.3, w: 0.6, h: 0.6 });
    s.addText([{ text: "Primeiro registro: ", options: { bold: true, color: HEX.navy } }, { text: "como você usa IA hoje, para quê e com quais cuidados. Entregue o diário como tarefa no Classroom." }], { x: 1.65, y: 5.05, w: 10.9, h: 1.15, fontSize: 18, color: HEX.text, valign: "middle", isTextBox: true, margin: 0 });
    footerNote(s, "Tour: o professor demonstra rapidamente NotebookLM, PathFinding.js, Gandalf e Teachable Machine", 6.4);
  }

  // L6 DINÂMICA
  {
    const s = content("Dinâmica: quem é a turma", "Laboratório");
    const qs = [["FaUser", HEX.teal, "Quem é você?", "Nome, curso e onde trabalha ou quer trabalhar"], ["FaRobot", HEX.violet, "Como você usa IA hoje?", "Para estudar, trabalhar, criar ou não usa"], ["FaQuestionCircle", HEX.amber, "Uma dúvida ou medo sobre IA", "Empregos, privacidade, erros, plágio..."], ["FaStar", HEX.green, "O que espera aprender?", "Uma habilidade que quer sair sabendo"]];
    for (let i = 0; i < qs.length; i++) {
      const col = i % 2, row = Math.floor(i / 2);
      const x = 0.6 + col * 6.1, y = 1.5 + row * 2.3;
      card(s, x, y, 5.9, 2.05, HEX.light);
      await circleIcon(s, x + 0.25, y + 0.5, 1.0, qs[i][1], qs[i][0]);
      s.addText([{ text: qs[i][2], options: { bold: true, fontSize: 21, color: HEX.navy, breakLine: true } }, { text: qs[i][3], options: { fontSize: 17, color: "4A5568" } }], { x: x + 1.5, y: y + 0.15, w: 4.25, h: 1.75, valign: "middle", isTextBox: true, margin: 0 });
    }
    footerNote(s, "O professor anota no quadro as dúvidas e medos mais comuns: eles serão retomados ao longo do semestre", 6.3);
  }

  // L7 ENCERRAMENTO
  {
    const s = pres.addSlide({ masterName: "CAPA_ESCURA", sectionTitle: "Laboratório" });
    s.addText("Para a próxima aula", { x: 0.7, y: 0.7, w: 11.9, h: 0.9, fontSize: 38, bold: true, color: "FFFFFF", isTextBox: true });
    const nx = [
      ["FaCheck", HEX.teal, "Confirme que entrou no Classroom e entregou o diário de bordo"],
      ["FaBrain", HEX.violet, "Aula 1: conceitos de IA, evolução e como funcionam os modelos de linguagem"],
      ["FaSearch", HEX.amber, "Desafio: peça a uma IA 3 livros sobre IA e confira se eles existem"],
    ];
    for (let i = 0; i < nx.length; i++) {
      const y = 1.9 + i * 1.35;
      await circleIcon(s, 0.7, y, 0.95, nx[i][1], nx[i][0]);
      s.addText(nx[i][2], { x: 1.95, y, w: 10.6, h: 0.95, fontSize: 22, color: "FFFFFF", valign: "middle", isTextBox: true, margin: 0 });
    }
    s.addText("Dúvidas? Fale comigo pelo Google Classroom.", { x: 0.7, y: 6.1, w: 11.9, h: 0.6, fontSize: 20, italic: true, color: HEX.amber, isTextBox: true });
  }

  // CRÉDITOS
  {
    const s = content("Créditos das imagens e fontes dos dados", "Laboratório");
    s.addText([
      { text: "Imagens", options: { bold: true, fontSize: 20, color: HEX.navy, breakLine: true } },
      { text: "Foto do professor: arquivo pessoal de Hernane Bini.", options: { bullet: true, breakLine: true } },
      { text: "Foto do laboratório: Michael Surran, \"Students working on class assignment in computer lab\", licença CC BY-SA 2.0, Wikimedia Commons.", options: { bullet: true, breakLine: true } },
      { text: "Ícones: Font Awesome (biblioteca react-icons), licença CC BY 4.0. Esquemas, gráficos e mapa mental elaborados pelo professor.", options: { bullet: true, breakLine: true } },
      { text: "Fontes dos dados", options: { bold: true, fontSize: 20, color: HEX.navy, breakLine: true } },
      { text: "CETIC.BR. Pesquisa TIC Domicílios 2025. São Paulo: NIC.br/CGI.br, 2025.", options: { bullet: true, breakLine: true } },
      { text: "STANFORD HAI. Artificial Intelligence Index Report 2025. Stanford: Stanford University, 2025.", options: { bullet: true, breakLine: true } },
      { text: "Plano de Ensino da disciplina Inteligência Artificial, FAM, 1º semestre de 2027.", options: { bullet: true } },
    ], { x: 0.6, y: 1.4, w: 12.1, h: 5.3, fontSize: 17, color: HEX.text, valign: "top", paraSpaceAfter: 8, isTextBox: true });
  }

  await pres.writeFile({ fileName: "Aula01_Apresentacao_IA_FAM_2027.pptx" });
  await applyTheme("Aula01_Apresentacao_IA_FAM_2027.pptx", THEME);
  console.log("ok");
})();
