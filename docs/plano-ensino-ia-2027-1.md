# Plano de Ensino: Inteligência Artificial (FAM, 1º semestre de 2027)

Professor: Prof.º Esp. Hernane Bini. Plano aprovado pelo coordenador em 17/11/2026.

## Regras gerais da disciplina
- 20 encontros: 1 de apresentação, 12 aulas de conteúdo e 7 de avaliação e revisão.
- Cada encontro: 4 aulas de 45 min (2 de apresentação do conteúdo, com cerca de 60 min de conteúdo e 30 de dúvidas; 2 de laboratório, com cerca de 60 min de prática e 30 de dúvidas e registro).
- Zero programação: quando houver código, a IA gera a partir de instruções em português; o aluno testa e valida.
- Somente ferramentas gratuitas, no navegador, sem instalação. Laboratório SEM câmeras e SEM material impresso.
- Google Classroom para atividades e entregas; relatórios no padrão ABNT (NBR 14724:2024, 10520, 6023), com declaração de uso de IA.
- Média = (A1 + A2 + A3) x 0,5 + N2 x 0,3 + N3 x 0,2. A1 (3 pts, encontro 7, só presentes), A2 (3 pts, encontro 12, só presentes), A3 (4 pts, encontro 16, todos). N2 no encontro 18 (aulas 1 a 12). N3 em qualquer dia (calendário FAM). AR no encontro 20.
- Eixo transversal: engenharia de prompt, uso consciente, segurança, responsabilidade humana pelos resultados.

## Bibliografia
Básica: COZMAN; PLONSKI; NERI (org.). Inteligência artificial: avanços e tendências. IEA/USP, 2021 (gratuito). PIMENTEL; CARVALHO. IA generativa e educação: práticas e teorizações. SBC, 2025 (gratuito). POOLE; MACKWORTH. Artificial intelligence: foundations of computational agents. 3. ed. Cambridge University Press, 2023 (gratuito em artint.info). RUSSELL; NORVIG. Inteligência artificial: uma abordagem moderna. 4. ed. GEN LTC, 2022. LUGER. Inteligência artificial. 6. ed. Pearson, 2013.
Complementar: BIANCHESSI (org.), IA em debate (Bagai, 2025); COPPIN, Inteligência artificial (LTC, 2010); FACELI et al., IA: uma abordagem de aprendizado de máquina (LTC, 2021); GABRIEL FILHO, IA e aprendizagem de máquina (Blucher, 2023); GEREMIAS, Uso ético da IA na sala de aula (UFV, 2026); MELO (org.), IA em sala de aula (2025); SAMPAIO; SABBATINI; LIMONGI, Diretrizes para o uso ético e responsável da IA generativa (Intercom, 2024); SILVA; LENZ; FREITAS, Inteligência artificial (SAGAH, 2018); SILVA; MACHADO, Do algoritmo à sala de aula (IFPR, 2026); UNESCO, Recomendação sobre a ética da IA (2022).

## Encontros

### Encontro 01 (Apresentação): Apresentação do professor e da disciplina
- Objetivo: Apresentar o professor, a disciplina e sua forma de trabalho, conhecer a turma e preparar o ambiente que será usado durante o semestre.
- Momento 1 (conteúdo): Apresentação do professor: formação, trajetória profissional e experiência com IA. Apresentação da disciplina: ementa, objetivos, abordagem prática sem programação, estrutura dos encontros (apresentação e laboratório), cronograma, atividades avaliativas (Atividades 1, 2 e 3), provas N2, N3 e AR, cálculo da média e política de uso de IA na disciplina. Apresentação dos alunos e levantamento de expectativas: o que já sabem sobre IA e o que esperam aprender.
- Momento 2 (laboratório): Tour pelas ferramentas gratuitas que serão usadas no semestre (assistentes de IA, NotebookLM e simuladores). Entrada dos alunos na turma do Google Classroom, onde serão publicados os roteiros, materiais e atividades e feitas todas as entregas. Criação ou verificação das contas gratuitas necessárias (Google, ChatGPT e Claude). Criação do "Diário de bordo de IA" no Google Docs, entregue como tarefa no Google Classroom, com o primeiro registro: como o aluno usa IA hoje, para quê e com quais cuidados.
- Uso consciente: Primeira conversa sobre o compromisso da turma: usar a IA como apoio ao aprendizado, com transparência e responsabilidade.
- Ferramentas: Projetor, Google Classroom, Google Docs, assistentes de IA.
- Entrega: Entrada na turma do Google Classroom e diário de bordo criado (sem nota).

### Encontro 02 (Aula 1): Conceitos básicos, evolução da IA e como funcionam os modelos de linguagem
- Objetivo: Compreender o que é Inteligência Artificial, conhecer sua evolução e entender, sem matemática, por que os modelos de linguagem acertam, erram e às vezes inventam informações.
- Momento 1 (conteúdo): Definições de IA, teste de Turing, IA estreita e IA geral e subáreas da IA. Linha do tempo: conferência de Dartmouth (1956), "invernos da IA", sistemas especialistas, aprendizado de máquina, aprendizado profundo e modelos de linguagem de grande porte (LLMs). Como um LLM gera texto: tokens e previsão da próxima palavra. Por que ocorrem alucinações e por que a mesma pergunta gera respostas diferentes.
- Momento 2 (laboratório): Parte 1: no Tokenizer, os alunos observam como frases em português são quebradas em tokens. Parte 2: no Google AI Studio, enviam o mesmo pedido variando a "temperatura" e comparam as respostas. Parte 3: caça à alucinação: pedir a um assistente cinco referências bibliográficas sobre um tema e verificar no Google Acadêmico quais existem de fato.
- Uso consciente: Toda resposta de IA é uma probabilidade, não uma verdade: a responsabilidade pelo uso do resultado é sempre de quem a utiliza.
- Ferramentas: Tokenizer (platform.openai.com/tokenizer), Google AI Studio, Google Acadêmico.
- Entrega: Registro no diário de bordo com o experimento de temperatura e a lista de referências verdadeiras e inventadas (formativa).

### Encontro 03 (Aula 2): Engenharia de prompt I: estrutura de um bom prompt e verificação de respostas
- Objetivo: Escrever prompts claros e completos e verificar as respostas obtidas antes de utilizá-las.
- Momento 1 (conteúdo): O que é engenharia de prompt. Estrutura recomendada: papel, contexto, tarefa, restrições, formato de saída e público. Técnicas básicas: prompt sem exemplos (zero-shot) e com exemplos (few-shot), definição de formato e de tom. Erros comuns: pedidos vagos, informação irrelevante e falta de critério de qualidade. Como verificar uma resposta: conferir fontes, comparar ferramentas e testar na prática.
- Momento 2 (laboratório): Oficina "do prompt fraco ao prompt profissional": os alunos reescrevem cinco prompts mal escritos aplicando a estrutura ensinada e comparam os resultados antes e depois em dois assistentes diferentes (ChatGPT e Gemini). Em seguida, montam sua "Biblioteca de prompts" com modelos reutilizáveis para estudar e trabalhar (explicar conceito, resumir texto, gerar exercícios, revisar trabalho e preparar apresentação).
- Uso consciente: Um bom prompt não transfere a responsabilidade: quem assina o resultado é o usuário.
- Ferramentas: ChatGPT, Gemini, Claude, Google Docs.
- Entrega: Biblioteca de prompts com no mínimo cinco modelos no diário de bordo (formativa).

### Encontro 04 (Aula 3): Agentes inteligentes e engenharia de prompt II
- Objetivo: Compreender o conceito de agente inteligente e criar um assistente de IA personalizado usando apenas instruções em linguagem natural.
- Momento 1 (conteúdo): Agente, ambiente, sensores e atuadores, descrição PEAS (desempenho, ambiente, atuadores e sensores), tipos de ambiente e tipos de agentes (reativo, baseado em modelo, em objetivos, em utilidade e com aprendizado). Agentes de IA atuais, que pesquisam, planejam e executam tarefas. Técnicas avançadas de prompt: cadeia de raciocínio (pensar passo a passo), decomposição de tarefas, iteração e autocrítica.
- Momento 2 (laboratório): Parte 1: em duplas, descrição PEAS de três agentes reais (carro autônomo, aspirador robô e chatbot de atendimento). Parte 2: criação de um assistente personalizado (Gem, no Gemini) com instruções escritas em português, por exemplo um "tutor de estudos que não entrega respostas prontas". Os alunos testam o assistente com perguntas difíceis e ajustam as instruções até que ele se comporte como o esperado.
- Uso consciente: Até onde um agente pode agir sozinho? Decisões importantes exigem supervisão humana.
- Ferramentas: Gemini (Gems), ChatGPT, Claude.
- Entrega: Instruções do assistente criado e registro dos testes no diário de bordo (formativa).

### Encontro 05 (Aula 4): Problemas de busca: busca cega e busca heurística
- Objetivo: Entender como a IA resolve problemas por meio de busca e como o GPS encontra caminhos.
- Momento 1 (conteúdo): Formulação de problemas: estado inicial, ações, objetivo e custo. Espaço de estados e árvore de busca. Busca cega (em largura e em profundidade) e busca heurística (gulosa e A*) explicadas com exemplos visuais: labirinto, mapa de cidades da região e aplicativos de navegação. O que é uma heurística e por que ela acelera a busca.
- Momento 2 (laboratório): Parte 1: no simulador PathFinding.js, os alunos desenham labirintos e comparam busca em largura, em profundidade e A*, anotando quantos quadrados cada uma explorou e o tamanho do caminho. Parte 2: em grupo, resolvem à mão o problema das jarras d'água desenhando a árvore de busca. Parte 3: pedem a um assistente de IA que resolva o mesmo problema e conferem se a solução está correta. Parte 4: comparam rotas entre Santa Bárbara d'Oeste e Campinas no Google Maps e discutem os critérios usados (distância, tempo e trânsito).
- Uso consciente: A IA resolveu o problema corretamente? Como conferir sem confiar cegamente?
- Ferramentas: PathFinding.js (qiao.github.io/PathFinding.js/visual), Google Maps, assistente de IA.
- Entrega: Quadro comparativo dos algoritmos e árvore de busca conferida (formativa).

### Encontro 06 (Aula 5): Busca local e algoritmos genéticos
- Objetivo: Entender como a IA busca boas soluções em problemas de otimização e como a evolução natural inspira algoritmos.
- Momento 1 (conteúdo): Otimização: quando importa o melhor resultado e não o caminho. Subida de encosta (hill climbing), máximos locais e têmpera simulada, explicados com analogias (subir uma montanha no nevoeiro). Algoritmos genéticos: população, aptidão, seleção, cruzamento e mutação. Aplicações: escalas de trabalho, rotas de entrega e projeto de peças.
- Momento 2 (laboratório): Parte 1: no simulador Genetic Cars, os alunos acompanham a evolução de "carros" ao longo das gerações, alteram a taxa de mutação e o tamanho da população e registram o efeito. Parte 2: o professor demonstra como pedir a um assistente de IA (Claude ou Gemini) que crie, sem programar, um simulador interativo de algoritmo genético que "evolui" uma frase aleatória até chegar a uma frase-alvo (ex.: INTELIGENCIA ARTIFICIAL), mostrando a cada geração a seleção, o cruzamento e a mutação; os alunos alteram a frase-alvo, a taxa de mutação e o tamanho da população e comparam o número de gerações necessárias. Parte 3: com prompt estruturado, pedir à IA uma tabela-resumo das técnicas de busca estudadas, conferida e corrigida pelos alunos. Orientações para a Atividade 1.
- Uso consciente: A IA otimiza o que mandamos otimizar: um objetivo mal definido gera resultados ruins para as pessoas.
- Ferramentas: Genetic Cars (rednuht.org/genetic_cars_2), Claude (artefatos) ou Gemini (Canvas), assistente de IA.
- Entrega: Registro do experimento com os parâmetros e tabela-resumo corrigida (formativa).

### Encontro 07 (Avaliação): Revisão e Atividade 1 (3 pontos, presencial)
- Avaliação: Atividade 1
- Objetivo: Avaliar a capacidade de usar a IA de forma estruturada e crítica para analisar e resolver um problema de busca ou otimização.
- Momento 1 (conteúdo): Revisão por estudo de caso: um pequeno comércio de Santa Bárbara d'Oeste precisa organizar suas entregas. A turma analisa o caso sob a ótica de agentes, busca e otimização, e o professor demonstra como conduzir a análise com bons prompts e como verificar as respostas.
- Momento 2 (laboratório): Atividade 1, realizada em sala: o aluno recebe um problema novo e deve (a) descrevê-lo em linguagem simples (estados, ações e objetivo); (b) escrever um prompt estruturado pedindo à IA uma estratégia de solução; (c) testar a estratégia no simulador ou à mão; (d) apontar erros ou limites da resposta da IA; (e) apresentar a solução final com a declaração de uso de IA.
- Uso consciente: A nota valoriza a análise crítica do aluno, não a resposta da IA.
- Ferramentas: Assistente de IA, PathFinding.js, Google Docs.
- Entrega: Atividade 1 entregue no Google Classroom ao final da aula (3 pontos, somente para alunos presentes).

### Encontro 08 (Aula 6): Segurança e privacidade no uso de IA
- Objetivo: Reconhecer os principais riscos de segurança e privacidade no uso de ferramentas de IA e adotar práticas de proteção.
- Momento 1 (conteúdo): Riscos ao usar IA: vazamento de dados pessoais e corporativos, uso de ferramentas não autorizadas nas empresas (Shadow AI), injeção de prompt, manipulação de assistentes (jailbreak), golpes com voz e vídeo falsos (deepfakes) e engenharia social. LGPD aplicada ao uso de IA: o que nunca deve ser colado em um chatbot. Boas práticas: anonimização, contas institucionais, revisão humana e configurações de privacidade.
- Momento 2 (laboratório): Parte 1: desafio Gandalf, em que os alunos tentam fazer uma IA revelar uma senha, vivenciando como funcionam os ataques de injeção de prompt. Parte 2: em grupos, elaboram um "Checklist de uso seguro de IA" para uma empresa fictícia, classificando exemplos de dados em "pode usar", "anonimizar antes" e "nunca usar". Parte 3: revisão das configurações de privacidade dos assistentes usados (histórico e uso dos dados para treinamento).
- Uso consciente: Um único prompt com dados de clientes pode gerar um incidente de segurança: proteger dados é responsabilidade de quem usa a IA.
- Ferramentas: Gandalf (gandalf.lakera.ai), assistentes de IA, Google Docs.
- Entrega: Checklist de uso seguro de IA do grupo (formativa).

### Encontro 09 (Aula 7): Representação do conhecimento e IA com fontes
- Objetivo: Compreender como o conhecimento é organizado para sistemas de IA e usar assistentes que respondem com base em fontes confiáveis.
- Momento 1 (conteúdo): Formas de representar conhecimento: regras, redes semânticas, mapas conceituais, ontologias e grafos de conhecimento (Google Knowledge Graph e Wikidata). Como as IAs atuais consultam bases externas para responder com fontes (geração aumentada por recuperação, RAG), reduzindo alucinações.
- Momento 2 (laboratório): Parte 1: em duplas, construção de um mapa conceitual sobre um tema do curso, identificando conceitos e relações. Parte 2: no NotebookLM, os alunos carregam fontes confiáveis (apostila, artigo ou regulamento), fazem perguntas e conferem as citações; geram o mapa mental automático e comparam com o feito à mão. Parte 3: fazem as mesmas perguntas a um chatbot sem fontes e comparam a confiabilidade das respostas.
- Uso consciente: Resposta com fonte é resposta verificável: o aluno aprende a exigir e conferir as fontes.
- Ferramentas: NotebookLM, diagrams.net (draw.io) ou quadro branco para o mapa conceitual, assistente de IA.
- Entrega: Mapa conceitual e comparação entre respostas com e sem fontes (formativa).

### Encontro 10 (Aula 8): Lógica proposicional e lógica de primeira ordem
- Objetivo: Representar afirmações com lógica, verificar raciocínios e identificar erros de raciocínio, inclusive os cometidos por IA.
- Momento 1 (conteúdo): Proposições e conectivos, tabela-verdade, regras de inferência (modus ponens e modus tollens) e falácias comuns. Lógica de primeira ordem: predicados, variáveis e quantificadores "para todo" e "existe", com tradução de frases do cotidiano. Como sistemas de IA usam lógica para deduzir fatos novos.
- Momento 2 (laboratório): Parte 1: tradução de frases do cotidiano para lógica e verificação na ferramenta online de tabela-verdade de Stanford. Parte 2: enigmas lógicos ("quem é o culpado") resolvidos em grupo. Parte 3: os mesmos enigmas são enviados a assistentes de IA, primeiro com prompt simples e depois com prompt de cadeia de raciocínio; os alunos comparam e identificam onde a IA errou. Parte 4: uso da IA como revisora de traduções para lógica de primeira ordem, avaliando se a correção dela está certa.
- Uso consciente: IA generativa não raciocina como a lógica formal: conclusões importantes precisam ser conferidas.
- Ferramentas: Truth Table Tool (web.stanford.edu/class/cs103/tools/truth-table-tool), assistentes de IA.
- Entrega: Enigmas resolvidos e registro das falhas de raciocínio encontradas na IA (formativa).

### Encontro 11 (Aula 9): Prolog e sistemas especialistas com auxílio de IA
- Objetivo: Compreender como funciona um sistema especialista baseado em regras, construindo um com o Prolog gerado por IA a partir de regras escritas em português.
- Momento 1 (conteúdo): Paradigma lógico: fatos, regras e consultas, apresentados por exemplos e sem exigência de programação. Sistemas especialistas: base de conhecimento, motor de inferência e explicação. Casos históricos (MYCIN) e comparação com os chatbots atuais: regras explícitas e transparentes versus modelos estatísticos.
- Momento 2 (laboratório): Parte 1: em grupo, os alunos escrevem em português as regras de um sistema especialista de suporte técnico de informática (sintomas e diagnósticos) ou de recomendação de EPI por atividade. Parte 2: pedem a um assistente de IA que converta as regras para Prolog, colam o resultado no SWISH e fazem consultas. Parte 3: testam cinco casos e verificam se as respostas do sistema correspondem às regras que escreveram, corrigindo as regras em português e pedindo nova conversão quando houver erro.
- Uso consciente: A IA escreve o código, mas quem define e valida as regras é o ser humano.
- Ferramentas: SWISH (swish.swi-prolog.org), assistente de IA.
- Entrega: Regras em português, base gerada e registro dos testes (formativa).

### Encontro 12 (Avaliação): Revisão e Atividade 2 (3 pontos, presencial)
- Avaliação: Atividade 2
- Objetivo: Avaliar o uso de IA com fontes, lógica e regras para resolver um problema, com atenção à segurança e à verificação dos resultados.
- Momento 1 (conteúdo): Revisão integradora das aulas 6 a 9: segurança, representação do conhecimento, lógica e sistemas especialistas. Exemplo resolvido pelo professor mostrando como documentar prompts, verificar respostas e declarar o uso de IA.
- Momento 2 (laboratório): Atividade 2, realizada em sala: o aluno recebe um caso (ex.: uma empresa que quer implantar um assistente de atendimento com IA) e deve (a) identificar riscos de segurança e privacidade; (b) organizar o conhecimento necessário em mapa conceitual ou regras; (c) usar uma ferramenta com fontes para responder às perguntas do caso; (d) verificar as respostas e corrigir erros; (e) propor um plano de implantação com supervisão humana.
- Uso consciente: Será avaliada a capacidade de identificar riscos e verificar o que a IA produziu.
- Ferramentas: NotebookLM, assistentes de IA, Google Docs.
- Entrega: Atividade 2 entregue no Google Classroom ao final da aula (3 pontos, somente para alunos presentes).

### Encontro 13 (Aula 10): Planejamento automatizado e agentes que planejam
- Objetivo: Entender como sistemas de IA planejam sequências de ações e aplicar técnicas de planejamento em prompts.
- Momento 1 (conteúdo): O que é planejamento em IA: estado inicial, ações com pré-condições e efeitos, e objetivo. Representação STRIPS e linguagem PDDL apresentadas por exemplos prontos. Planejamento em agentes de IA atuais: decomposição de tarefas, plano e execução. Riscos de agentes que executam ações sem supervisão.
- Momento 2 (laboratório): Parte 1: no editor online Planning.Domains, os alunos abrem um exemplo pronto (mundo dos blocos), executam o planejador e alteram apenas o objetivo para ver o plano mudar. Parte 2: "prompt de planejamento": pedir a um assistente de IA um plano para um projeto real (ex.: organizar um evento acadêmico), com etapas, responsáveis, prazos e riscos. Parte 3: avaliar criticamente o plano: o que falta e o que não é viável? Parte 4: apresentação da Atividade 3 (trabalho final), do modelo de relatório ABNT e dos critérios; os alunos escolhem o problema que vão trabalhar e já aplicam a técnica de planejamento para organizar o próprio trabalho.
- Uso consciente: Um plano gerado por IA é um rascunho: a validação e a decisão final são humanas.
- Ferramentas: Planning.Domains (editor.planning.domains), assistentes de IA.
- Entrega: Plano do projeto revisado pelo grupo (formativa).

### Encontro 14 (Aula 11): Raciocínio com incerteza: redes bayesianas e lógica fuzzy
- Objetivo: Compreender como a IA lida com incerteza (probabilidade) e com imprecisão (lógica fuzzy) e interpretar corretamente resultados desse tipo.
- Momento 1 (conteúdo): Redes bayesianas: probabilidade condicional e regra de Bayes com exemplos do cotidiano (teste médico, filtro de spam e alarme), falso positivo, falso negativo e redes como "mapa de causas e efeitos". Lógica fuzzy: conceitos imprecisos (quente, rápido, alto risco), graus de pertinência, regras SE...ENTÃO e controladores fuzzy (ar-condicionado, máquina de lavar e avaliação de risco).
- Momento 2 (laboratório): Parte 1: o professor demonstra como pedir a um assistente de IA (Claude ou Gemini) que crie, sem programar, uma calculadora interativa da regra de Bayes; os alunos alteram os valores e descobrem o efeito dos falsos positivos. Parte 2: em grupo, desenham no diagrams.net (draw.io) ou no quadro branco uma rede bayesiana para falha de internet (roteador, provedor, cabo e Wi-Fi). Parte 3: definem em um documento compartilhado as faixas "frio", "agradável" e "quente" e as regras de um ar-condicionado inteligente e pedem à IA que crie um simulador fuzzy interativo com essas regras, testando se o comportamento corresponde ao que definiram.
- Uso consciente: Um percentual alto não significa certeza, e quem define as regras define o comportamento do sistema.
- Ferramentas: Claude (artefatos) ou Gemini (Canvas), diagrams.net (draw.io), Google Docs, assistentes de IA.
- Entrega: Rede bayesiana desenhada, regras fuzzy e registro dos testes nos simuladores (formativa).

### Encontro 15 (Aula 12): Aprendizado de máquina, viés e IA responsável
- Objetivo: Compreender como uma máquina aprende a partir de dados, treinar um modelo sem programar, reconhecer vieses e refletir sobre os impactos éticos da IA.
- Momento 1 (conteúdo): Aprendizado supervisionado, não supervisionado e por reforço; dados de treino e teste; classificação e acurácia explicadas de forma intuitiva. Viés nos dados e casos reais de discriminação por algoritmos. Princípios de IA responsável (transparência, justiça, privacidade, segurança e responsabilização), Recomendação da UNESCO, LGPD e o debate sobre a regulação da IA no Brasil (PL 2338/2023) e na União Europeia. Autoria, direitos autorais, integridade acadêmica e o conceito de humano no circuito (human-in-the-loop).
- Momento 2 (laboratório): Parte 1: no Teachable Machine, os alunos treinam um classificador de imagens por upload de arquivos, sem necessidade de câmera no computador. As imagens podem vir de um conjunto preparado pelo professor e disponibilizado no Google Drive ou de fotos tiradas pelos próprios alunos com o celular (ex.: caneta, celular e caderno) e enviadas para o Drive. Os alunos testam o modelo com imagens novas e depois treinam novamente com dados desbalanceados (muitas imagens de uma classe e poucas de outra) para observar o viés surgindo. Parte 2: discussão em grupos de um caso de uso indevido de IA (deepfake, trabalho acadêmico gerado inteiramente por IA ou demissão decidida por algoritmo): quem é o responsável? Parte 3: acompanhamento da Atividade 3, com exemplos de bons trabalhos, revisão das versões preliminares e atendimento por dupla.
- Uso consciente: Modelos aprendem com dados humanos e reproduzem preconceitos humanos; a tecnologia não tem responsabilidade, as pessoas e as organizações têm.
- Ferramentas: Teachable Machine (teachablemachine.withgoogle.com, com upload de imagens), Google Drive, celular dos alunos (opcional), assistentes de IA.
- Entrega: Registro do experimento de viés e da discussão do caso (formativa).

### Encontro 16 (Avaliação): Atividade 3: apresentação dos trabalhos finais (4 pontos)
- Avaliação: Atividade 3
- Objetivo: Demonstrar a aplicação consciente, segura e responsável das ferramentas de IA na solução de um problema real.
- Momento 1 (conteúdo): Apresentações curtas (até 5 minutos): problema, ferramentas usadas, prompts mais importantes, erros encontrados na IA e como foram corrigidos, riscos identificados e declaração de uso de IA.
- Momento 2 (laboratório): Continuação das apresentações e avaliação entre pares. Fechamento do conteúdo do semestre: tendências da IA (agentes autônomos e IA multimodal) e autoavaliação com base no diário de bordo.
- Uso consciente: O profissional do futuro sabe usar a IA, verificar seus resultados e responder por eles.
- Ferramentas: Projetor e ferramentas escolhidas pelos alunos.
- Entrega: Atividade 3 entregue no Google Classroom (4 pontos, obrigatória para todos os alunos).

### Encontro 17 (Revisão): Revisão para a prova N2
- Objetivo: Consolidar os conteúdos das aulas 1 a 12 e preparar os alunos para a prova N2.
- Momento 1 (conteúdo): Revisão dialogada dos principais conceitos: funcionamento dos LLMs, engenharia de prompt, agentes, busca, otimização, segurança, representação do conhecimento, lógica, sistemas especialistas, planejamento, redes bayesianas, lógica fuzzy, aprendizado de máquina e IA responsável. Resolução comentada de questões no formato da prova.
- Momento 2 (laboratório): Estudo guiado com IA: cada aluno cria, com prompt estruturado, um simulado de 10 questões sobre os conteúdos, resolve, confere o gabarito no material da disciplina e registra os erros da IA (questões ambíguas ou gabaritos incorretos). Uso do NotebookLM com o material da disciplina para tirar dúvidas com fontes.
- Uso consciente: Estudar com IA é eficiente desde que o material de referência seja a fonte da verdade.
- Ferramentas: NotebookLM, assistentes de IA.
- Entrega: Simulado resolvido e conferido (formativa).

### Encontro 18 (Prova): Prova N2 (30% da média)
- Avaliação: N2
- Objetivo: Avaliar individualmente a compreensão dos conteúdos das aulas 1 a 12.
- Momento 1 (conteúdo): Aplicação da prova N2, individual, com questões objetivas e discursivas que privilegiam situações práticas: análise de prompts, identificação de riscos, interpretação de resultados de IA e aplicação dos conceitos da ementa.
- Momento 2 (laboratório): Continuação da prova. Sem uso de IA ou consulta, salvo orientação contrária do professor.
- Ferramentas: Prova impressa ou no Google Classroom (formulário com questionário).
- Entrega: Prova N2.

### Encontro 19 (Revisão): Revisão para a Avaliação de Recuperação
- Objetivo: Retomar os conteúdos do semestre com os alunos que não atingiram a média e esclarecer dúvidas.
- Momento 1 (conteúdo): Revisão dos pontos de maior dificuldade identificados na N2, na N3 e nas atividades. Resolução comentada de questões.
- Momento 2 (laboratório): Plantão de dúvidas e estudo guiado com o NotebookLM a partir do material da disciplina. Alunos já aprovados podem atuar como monitores dos colegas.
- Ferramentas: NotebookLM, material da disciplina.
- Entrega: Sem entrega.

### Encontro 20 (Prova): Avaliação de Recuperação (AR)
- Avaliação: AR
- Objetivo: Oferecer nova oportunidade de avaliação aos alunos que não atingiram a média, conforme o regimento da FAM.
- Momento 1 (conteúdo): Aplicação da Avaliação de Recuperação, individual, abrangendo os conteúdos do semestre.
- Momento 2 (laboratório): Continuação da avaliação e encerramento da disciplina.
- Ferramentas: Prova impressa ou no Google Classroom (formulário com questionário).
- Entrega: Avaliação de Recuperação.

