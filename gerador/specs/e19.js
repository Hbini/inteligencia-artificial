module.exports = {
  enc: "19", tipo: "Revisão", unidade: "IV", arquivo: "Aula19_Revisao_para_a_AR_IA_FAM_2027",
  titulo: "Revisão para a Avaliação de Recuperação",
  objetivo: "Retomar os conteúdos do semestre com os alunos que não atingiram a média e esclarecer dúvidas.",
  fontes: [
    "RUSSELL, S.; NORVIG, P. Inteligência artificial: uma abordagem moderna. 4. ed. Rio de Janeiro: GEN LTC, 2022.",
    "Slides e materiais dos Encontros 02 a 17 da disciplina Inteligência Artificial, FAM, 2027.",
    "GOOGLE. NotebookLM. Disponível em: notebooklm.google.com.",
    "GIGERENZER, G. et al. Helping doctors and patients make sense of health statistics. Psychological Science in the Public Interest, 2007.",
  ],
  plano: {
    objetivos: [
      "Retomar os pontos de maior dificuldade identificados na N2, na N3 e nas atividades.",
      "Resolver questões comentadas sobre os conteúdos do semestre.",
      "Orientar o estudo autônomo com o NotebookLM a partir do material da disciplina, com apoio de monitores.",
    ],
    conteudo: [
      "Pontos de maior dificuldade do semestre: alucinação e verificação, A* e heurísticas, máximos locais, falácias e quantificadores, Bayes e falsos positivos, viés e regulação.",
      "Resolução comentada de questões.",
      "Estratégia de estudo para a AR.",
    ],
    metodologia: [
      "Revisão dialogada (aulas 1 e 2) com foco nos erros mais frequentes, com apoio dos slides do Encontro 19 e mapa mental do semestre.",
      "Resolução comentada de questões no formato da AR.",
      "Plantão de dúvidas e estudo guiado (aulas 3 e 4), com alunos aprovados atuando como monitores.",
    ],
    aps: [
      "Plantão de dúvidas e estudo guiado com o NotebookLM a partir do material da disciplina.",
      "Alunos já aprovados podem atuar como monitores dos colegas.",
      "Sem entrega.",
    ],
    referencias: [0, 1, 2],
  },
  slides: [
    { t: "cover", sec: "Abertura", title: "Revisão para a Avaliação de Recuperação", sub: "Retomando os pontos de maior dificuldade do semestre", n: "Acolher os alunos: a recuperação é uma nova oportunidade. Clima de estudo, sem constrangimento." },
    { t: "agenda", title: "Roteiro do encontro de hoje", obj: "Retomar os conteúdos de maior dificuldade e organizar o estudo para a Avaliação de Recuperação.", items: ["Como será a AR", "Os 6 pontos de maior dificuldade", "Questões comentadas", "Mapa mental do semestre", "Plantão de dúvidas com monitores", "Estudo guiado no NotebookLM"], split: 4 },
    { t: "rows", sec: "A AR", title: "Como será a Avaliação de Recuperação", items: [["FaCalendarAlt", "n", "Quando", "no Encontro 20, individual"], ["FaBook", "t", "Conteúdo", "todo o semestre, com ênfase nas aulas 1 a 12"], ["FaListOl", "v", "Formato", "questões objetivas e discursivas, como na N2"], ["FaGavel", "a", "Regras", "conforme o regimento da FAM; sem IA e sem consulta"]], side: { head: "Estratégia de estudo", icon: "FaRoute", color: "g", items: ["Comece pelos seus erros na N2", "Refaça as questões comentadas", "Use os mapas mentais das aulas", "Explique o conteúdo em voz alta para um colega", "Estude em blocos de 25 minutos"] } },
    { t: "grid", sec: "Pontos de dificuldade", title: "Os 6 pontos de maior dificuldade", items: [["FaComments", "n", "Alucinação", "o LLM gera o provável, não o verdadeiro: sempre verificar fontes"], ["FaStar", "t", "A* e heurística", "f = g + h; heurística admissível nunca superestima"], ["FaMountain", "v", "Máximo local", "a subida de encosta para em um pico que não é o maior"], ["FaBalanceScale", "a", "Falácias e quantificadores", "afirmar o consequente; ∀ com →, ∃ com ∧"], ["FaDice", "r", "Falsos positivos", "doença rara: a maioria dos positivos pode ser falsa"], ["FaUsers", "g", "Viés", "dados desbalanceados ou históricos geram decisões injustas"]], note: "Lista de referência: o professor ajusta conforme os resultados da N2 e das atividades", n: "Antes da aula, atualizar estes cartões com as questões de maior erro na N2." },
    { t: "chart", title: "Revendo o ponto mais difícil: falsos positivos", chart: { type: "col", title: "1.000 pessoas, doença em 1%, teste com 90% de detecção e 9% de falso positivo", labels: ["Doentes com teste positivo", "Saudáveis com teste positivo"], series: [{ name: "Pessoas", values: [9, 89] }], colors: ["r", "c"], pct: false, fmt: "0", max: 100 }, points: [["FaCalculator", "v", "9 em 98", "só cerca de 9% dos positivos estão realmente doentes"], ["FaLightbulb", "a", "Truque", "pense em 1.000 pessoas e conte os casos"], ["FaExclamationCircle", "r", "Erro comum", "responder 90% confundindo a detecção do teste com a chance de estar doente"]], note: "Fonte: problema de Gigerenzer et al. (2007). Gráfico elaborado pelo professor.", n: "Refazer a conta com a turma no quadro." },
    { t: "quiz", sec: "Questões comentadas", title: "Questão comentada 1", q: "Um aluno pediu a um chatbot 5 referências bibliográficas e copiou todas no TCC. Duas não existiam. Qual conceito explica o problema e qual era a atitude correta?", options: ["Viés; trocar de chatbot", "Alucinação; verificar cada referência no Google Acadêmico ou na biblioteca antes de usar", "Sobreajuste; pedir mais referências", "Injeção de prompt; apagar a conversa"], answer: 1, explain: "O LLM gera texto plausível, inclusive referências inventadas. Verificar é responsabilidade de quem usa." },
    { t: "quiz", title: "Questão comentada 2", q: "Em um algoritmo genético para montar escalas de trabalho, a população ficou toda igual e parou de melhorar. Qual ajuste é o mais adequado?", options: ["Reduzir a mutação a zero", "Aumentar um pouco a taxa de mutação ou o tamanho da população para recuperar diversidade", "Trocar por busca em largura", "Remover a função de aptidão"], answer: 1, explain: "Sem diversidade, a evolução estaciona. Mutação e população maiores reintroduzem variedade." },
    { t: "quiz", title: "Questão comentada 3", q: "Uma empresa quer usar uma IA que decide sozinha quem recebe crédito. Pela lógica das regulações estudadas (AI Act e PL 2.338), o que se espera?", options: ["Nenhuma exigência, pois é só um software", "É uso de alto risco: exige avaliação de impacto, qualidade dos dados, transparência e supervisão humana", "É proibido em qualquer situação", "Basta informar a taxa de acerto"], answer: 1, explain: "Decisões sobre crédito afetam direitos das pessoas: são classificadas como alto risco." },
    { t: "mindmap", title: "Mapa mental do semestre", center: "Inteligência Artificial", branches: [["Fundamentos e LLMs", "n", "verificar sempre"], ["Prompts", "t", "6 elementos"], ["Busca e otimização", "t", "A*, genéticos"], ["Segurança e LGPD", "r", "semáforo dos dados"], ["Conhecimento e lógica", "v", "RAG, inferência"], ["Planejamento", "a", "pré-condições"], ["Incerteza", "a", "Bayes e fuzzy"], ["Aprendizado e ética", "g", "viés, regulação"]] },
    { t: "labdiv", title: "Plantão de dúvidas e estudo guiado", sub: "2 aulas de 45 minutos  |  monitores e NotebookLM" },
    { t: "steps", title: "Estudo guiado no NotebookLM", steps: ["Abra o caderno com os slides da disciplina (pacote disponível no Classroom)", "Peça: \"Explique [tema em que errei] com um exemplo simples, citando as fontes\"", "Peça: \"Crie 5 questões sobre [tema], uma de cada vez, e corrija minhas respostas\"", "Abra as citações para conferir as explicações", "Anote em uma folha os 3 conceitos que você mais precisa fixar"], side: { head: "Monitoria", icon: "FaHandsHelping", color: "g", items: ["Alunos aprovados podem atuar como monitores", "Cada monitor acompanha de 2 a 3 colegas", "O professor circula atendendo as dúvidas mais difíceis", "Explicar para outra pessoa também consolida o conhecimento"] } },
    { t: "close", title: "Para a Avaliação de Recuperação", items: [["FaPencilAlt", "t", "Próximo encontro: Avaliação de Recuperação (AR), individual"], ["FaBook", "v", "Revise os mapas mentais e as questões comentadas da N2 e de hoje"], ["FaBed", "a", "Durma bem: memória e raciocínio dependem do descanso"]] },
  ],
};
