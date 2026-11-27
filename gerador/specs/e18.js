module.exports = {
  enc: "18", tipo: "Prova", unidade: "IV", arquivo: "Aula18_Prova_N2_IA_FAM_2027",
  titulo: "Prova N2 (30% da média)",
  objetivo: "Avaliar individualmente a compreensão dos conteúdos das aulas 1 a 12.",
  fontes: [
    "Plano de Ensino da disciplina Inteligência Artificial, FAM, 1º semestre de 2027.",
    "Regimento da FAM: normas de avaliação e de segunda chamada.",
  ],
  plano: {
    objetivos: [
      "Avaliar individualmente a compreensão dos conteúdos das aulas 1 a 12.",
      "Verificar a aplicação dos conceitos a situações práticas: análise de prompts, identificação de riscos, interpretação de resultados de IA e conceitos da ementa.",
    ],
    conteudo: [
      "Conteúdos das aulas 1 a 12: LLMs, engenharia de prompt, agentes, busca, otimização, segurança, representação do conhecimento, lógica, sistemas especialistas, planejamento, redes bayesianas, lógica fuzzy, aprendizado de máquina e IA responsável.",
    ],
    metodologia: [
      "Avaliação escrita individual, com questões objetivas e discursivas que privilegiam situações práticas.",
      "Aplicação impressa ou no Google Classroom (formulário com questionário), sem uso de IA ou consulta, salvo orientação contrária do professor.",
      "Leitura das instruções e esclarecimento de dúvidas sobre os enunciados no início da prova.",
    ],
    aps: [
      "Não se aplica: encontro dedicado à prova N2.",
    ],
    referencias: [0, 1],
  },
  slides: [
    { t: "cover", sec: "Prova", title: "Prova N2", sub: "30% da média final  |  aulas 1 a 12  |  individual", tag: "Boa prova! Leia com atenção e confie no que você praticou", n: "Projetar este slide enquanto os alunos se acomodam." },
    { t: "rows", title: "Instruções da prova", items: [["FaUser", "n", "Individual", "sem conversas e sem troca de materiais"], ["FaBan", "r", "Sem IA e sem consulta", "celulares guardados e desligados; abas de IA fechadas"], ["FaClock", "t", "Tempo", "toda a duração do encontro; o professor avisa 15 minutos antes do fim"], ["FaPen", "v", "Respostas discursivas", "objetivas e completas: justifique com os conceitos da disciplina"], ["FaCheckSquare", "g", "Conferência", "revise e confira se respondeu a todas as questões antes de entregar"]], side: { head: "Dúvidas", icon: "FaHandPaper", color: "a", items: ["Levante a mão: o professor vai até você", "Dúvidas só sobre a interpretação do enunciado", "Não são esclarecidas dúvidas de conteúdo"] }, n: "Ler as instruções em voz alta antes de distribuir a prova ou liberar o formulário." },
    { t: "table", title: "Estrutura da prova", head: ["Parte", "Tipo", "O que avalia", "Valor"], rows: [["I", "Objetivas (múltipla escolha)", "conceitos e escolha de técnicas em situações práticas", "5,0"], ["II", "Discursivas curtas", "análise de prompts, riscos, interpretação de resultados de IA", "3,0"], ["III", "Estudo de caso", "aplicação integrada dos conceitos a um problema", "2,0"], [{ text: "Total", options: { bold: true } }, "", "", { text: "10,0", options: { bold: true } }]], colW: [1.2, 3.6, 5.8, 1.5], rowH: 0.8, fs: 18, color: "n", note: "Distribuição de referência: o professor pode ajustar a quantidade de questões de cada parte", n: "Ajustar a tabela conforme a prova efetivamente elaborada." },
    { t: "mindmap", title: "O que pode cair na N2", center: "Aulas 1 a 12", branches: [["LLMs e prompts", "n", "Aulas 1 a 3"], ["Agentes", "t", "Aula 3"], ["Busca", "t", "Aula 4"], ["Otimização", "v", "Aula 5"], ["Segurança", "r", "Aula 6"], ["Conhecimento e lógica", "v", "Aulas 7 e 8"], ["Especialistas e planejamento", "a", "Aulas 9 e 10"], ["Bayes, fuzzy, ML e ética", "g", "Aulas 11 e 12"]], note: "Mapa para consulta antes do início da prova; será retirado da tela durante a aplicação" },
    { t: "flow", title: "Dicas para as questões discursivas", steps: [["FaSearch", "n", "Leia duas vezes", "sublinhe o que a questão pede: explicar, comparar, identificar"], ["FaListOl", "t", "Organize", "responda em tópicos ou em frases curtas"], ["FaBook", "v", "Use os termos", "PEAS, heurística, viés, injeção de prompt, falso positivo..."], ["FaLightbulb", "a", "Dê exemplo", "um exemplo correto vale mais que uma definição decorada"], ["FaCheckDouble", "g", "Revise", "a resposta atende ao que foi pedido?"]], n: "Apresentar antes de distribuir a prova." },
    { t: "close", title: "Depois da prova", items: [["FaClipboardCheck", "t", "O gabarito comentado será publicado no Classroom após a correção"], ["FaCalendarAlt", "v", "Encontro 19: revisão para a Avaliação de Recuperação (AR)"], ["FaInfoCircle", "a", "A N3 segue o calendário da FAM e pode ocorrer em qualquer dia da semana"]], foot: "Obrigado pela dedicação no semestre!" },
  ],
};
