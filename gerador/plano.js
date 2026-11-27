// Gera o plano de aula no modelo FAM a partir do spec do encontro
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const REFS = [
  "RUSSELL, S.; NORVIG, P. Inteligência artificial: uma abordagem moderna. 4. ed. Rio de Janeiro: GEN LTC, 2022.",
  "COZMAN, F. G.; PLONSKI, G. A.; NERI, H. (org.). Inteligência artificial: avanços e tendências. São Paulo: Instituto de Estudos Avançados, 2021. E-book..",
  "POOLE, D. L.; MACKWORTH, A. K. Artificial intelligence: foundations of computational agents. 3. ed. Cambridge: Cambridge University Press, 2023..",
  "PIMENTEL, M.; CARVALHO, F. IA generativa e educação: práticas e teorizações. Porto Alegre: Sociedade Brasileira de Computação, 2025. E-book.",
  "LUGER, G. F. Inteligência artificial. 6. ed. São Paulo: Pearson Education do Brasil, 2013.",
  "SAMPAIO, R. C.; SABBATINI, M.; LIMONGI, R. Diretrizes para o uso ético e responsável da inteligência artificial generativa: um guia prático para pesquisadores. São Paulo: Intercom, 2024. E-book.",
  "FACELI, K. et al. Inteligência artificial: uma abordagem de aprendizado de máquina. 2. ed. Rio de Janeiro: LTC, 2021.",
  "COPPIN, B. Inteligência artificial. Rio de Janeiro: LTC, 2010.",
  "UNESCO. Recomendação sobre a ética da inteligência artificial. Paris: UNESCO, 2022.",
  "GABRIEL FILHO, O. Inteligência artificial e aprendizagem de máquina. São Paulo: Blucher, 2023. E-book.",
  "SILVA, F. M.; LENZ, M. L.; FREITAS, P. H. C. Inteligência artificial. Porto Alegre: SAGAH, 2018. E-book.",
  "BIANCHESSI, C. (org.). Inteligência artificial em debate: entre riscos e potencialidades. Curitiba: Bagai, 2025. E-book.",
  "SILVA, R. A.; MACHADO, M. F. R. C. Do algoritmo à sala de aula: guia prático sobre inteligência artificial. Curitiba: Instituto Federal do Paraná, 2026. E-book.",
  "GEREMIAS, B. M. Uso ético da IA na sala de aula: guia orientador para professores e alunos. Viçosa: UFV, 2026.",
];

function plano(spec, outDir) {
  const p = spec.plano;
  const prova = spec.tipo === "Prova";
  const metodologia = p.metodologia || [
    `Aula expositiva dialogada (aulas 1 e 2, 90 minutos), com apoio da apresentação de slides do Encontro ${spec.enc}, incluindo gráficos com dados reais, esquemas e mapa mental.`,
    "Demonstrações ao vivo nas ferramentas de IA e perguntas dirigidas à turma, com tempo reservado para dúvidas.",
    `Laboratório guiado (aulas 3 e 4, 90 minutos), com roteiro passo a passo projetado, trabalho individual ou em grupo e acompanhamento do professor.`,
    "Verificação crítica dos resultados produzidos pela IA e registro no diário de bordo, com declaração de uso de IA.",
  ];
  const refs = [...(p.referencias || [0, 1]).map((i) => (typeof i === "number" ? REFS[i] : i)), `Material de aula (slides): Encontro ${spec.enc}: ${spec.titulo}. Prof. Esp. Hernane Bini.`];
  const data = {
    aula: String(parseInt(spec.enc, 10)), data: "Conforme calendário FAM 2027",
    tema: spec.titulo, tipo: prova ? "Avaliação" : "Teórica / Prática", docente: "Prof. Esp. Hernane Bini",
    objetivos: p.objetivos, conteudo: p.conteudo, metodologia, aps: p.aps, referencias: refs, situacao: "Ativo",
  };
  const nome = `Plano_de_Aula_${spec.enc}_${spec.arquivo.replace(/^Aula\d+_/, "").replace(/_IA_FAM_2027$/, "")}`;
  const json = path.join(outDir, nome + ".json");
  fs.writeFileSync(json, JSON.stringify(data, null, 2));
  execFileSync("python3", [path.join(__dirname, "gerar_plano_aula.py"), path.join(__dirname, "modelo.docx"), json, path.join(outDir, nome + ".docx")]);
  return nome + ".docx";
}
module.exports = { plano, REFS };
if (require.main === module) for (const id of process.argv.slice(2)) console.log(plano(require(path.join(__dirname, "specs", id + ".js")), path.join(__dirname, "out")));
