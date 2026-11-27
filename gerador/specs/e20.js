module.exports = {
  enc: "20", tipo: "Prova", unidade: "IV", arquivo: "Aula20_Avaliacao_de_Recuperacao_IA_FAM_2027",
  titulo: "Avaliação de Recuperação (AR)",
  objetivo: "Oferecer nova oportunidade de avaliação aos alunos que não atingiram a média, conforme o regimento da FAM.",
  fontes: [
    "Plano de Ensino da disciplina Inteligência Artificial, FAM, 1º semestre de 2027.",
    "Regimento da FAM: normas de avaliação e de recuperação.",
  ],
  plano: {
    objetivos: [
      "Oferecer nova oportunidade de avaliação aos alunos que não atingiram a média, conforme o regimento da FAM.",
      "Avaliar individualmente os conteúdos do semestre.",
      "Encerrar a disciplina com a retomada dos aprendizados e a avaliação do semestre pelos alunos.",
    ],
    conteudo: [
      "Conteúdos do semestre (aulas 1 a 12) em avaliação individual.",
      "Encerramento da disciplina.",
    ],
    metodologia: [
      "Avaliação escrita individual, impressa ou no Google Classroom (formulário com questionário), sem uso de IA ou consulta.",
      "Leitura das instruções e esclarecimento de dúvidas sobre os enunciados no início da avaliação.",
      "Encerramento da disciplina com mensagem final e convite à avaliação do semestre.",
    ],
    aps: ["Não se aplica: encontro dedicado à Avaliação de Recuperação e ao encerramento da disciplina."],
    referencias: [0, 1],
  },
  slides: [
    { t: "cover", sec: "Avaliação", title: "Avaliação de Recuperação (AR)", sub: "Conteúdos do semestre  |  individual  |  conforme o regimento da FAM", tag: "Uma nova oportunidade: leia com calma e use o que você estudou" },
    { t: "rows", title: "Instruções da avaliação", items: [["FaUser", "n", "Individual", "sem conversas e sem troca de materiais"], ["FaBan", "r", "Sem IA e sem consulta", "celulares guardados e desligados; abas de IA fechadas"], ["FaClock", "t", "Tempo", "toda a duração do encontro; aviso 15 minutos antes do fim"], ["FaPen", "v", "Respostas", "justifique as discursivas com os conceitos e com exemplos"], ["FaCheckSquare", "g", "Conferência", "revise todas as respostas antes de entregar"]], side: { head: "Regras da AR", icon: "FaGavel", color: "a", items: ["Critérios de aprovação conforme o regimento da FAM", "Dúvidas apenas sobre a interpretação dos enunciados", "Resultado publicado no sistema acadêmico"] } },
    { t: "table", title: "Estrutura da avaliação", head: ["Parte", "Tipo", "O que avalia", "Valor"], rows: [["I", "Objetivas", "conceitos e escolha de técnicas em situações práticas", "5,0"], ["II", "Discursivas curtas", "análise de prompts, riscos e interpretação de resultados", "3,0"], ["III", "Estudo de caso", "aplicação integrada dos conceitos", "2,0"], [{ text: "Total", options: { bold: true } }, "", "", { text: "10,0", options: { bold: true } }]], colW: [1.2, 3.4, 6.0, 1.5], rowH: 0.8, fs: 18, color: "n", note: "Distribuição de referência: o professor pode ajustar a quantidade de questões de cada parte" },
    { t: "mindmap", title: "Mapa mental: o semestre em uma tela", center: "Inteligência Artificial", branches: [["Fundamentos e LLMs", "n", "verificar sempre"], ["Prompts", "t", "6 elementos"], ["Busca e otimização", "t", "A*, genéticos"], ["Segurança e LGPD", "r", "semáforo dos dados"], ["Conhecimento e lógica", "v", "RAG, inferência"], ["Planejamento", "a", "pré-condições"], ["Incerteza", "a", "Bayes e fuzzy"], ["Aprendizado e ética", "g", "viés, regulação"]], note: "Mapa para consulta antes do início; será retirado da tela durante a aplicação" },
    { t: "big", sec: "Encerramento", kicker: "Encerramento da disciplina", icon: "FaGraduationCap", text: "Usar a IA com consciência, segurança e responsabilidade.", sub: "Vocês terminam o semestre sabendo escrever bons prompts, verificar resultados, proteger dados e responder pelo que entregam. Obrigado pelo semestre!" },
    { t: "close", title: "Até breve", items: [["FaClipboardCheck", "t", "O resultado da AR será publicado no sistema acadêmico da FAM"], ["FaCommentDots", "v", "Responda à avaliação da disciplina: suas sugestões melhoram o próximo semestre"], ["FaBookOpen", "a", "Continue usando o diário de bordo e a sua Biblioteca de prompts"]], foot: "Contato: Google Classroom da turma  |  Prof.º Esp. Hernane Bini" },
  ],
};
