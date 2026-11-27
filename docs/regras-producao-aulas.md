# Regras de produção das aulas: Inteligência Artificial (FAM 2027-1)

Pedido do Prof.º Esp. Hernane Bini (17/11/2026): toda sexta-feira, elaborar 1 aula, na sequência do plano de ensino (claude/plano-ensino-ia-2027-1.md).

## Entregas de cada aula
1. Slides em PowerPoint (.pptx), arquivo "AulaNN_<tema>_IA_FAM_2027.pptx" (NN = número do encontro).
2. Plano de aula em Word (.docx) OBRIGATORIAMENTE no MODELO FAM fornecido pelo professor ("FAM - FACULDADE DE AMERICANA / PLANO DE AULA / Modelo 2013"), arquivo "Plano_de_Aula_NN_<Tema>_IA.docx". Estrutura do modelo: tabela (Aula, Data, Tema, Tipo de Aula, Docente "Prof. Esp. Hernane Bini"), Objetivos (marcadores), Conteúdo (marcadores), Metodologia de ensino (marcadores), Atividades práticas supervisionadas (marcadores com o laboratório, ou "Não Aplicável - N.A."), Referência (marcadores, citar livros do plano de ensino e "Material de aula (slides): <título>. Prof. Esp. Hernane Bini."), Situação ("Ativo"). Data: "Conforme calendário FAM 2027" até o professor informar as datas. Como gerar: decodificar o modelo (base64 -d claude/modelo_plano_aula_FAM.b64.txt > modelo.docx), escrever um JSON no formato de claude/plano_aula_enc01.json e rodar "python3 gerar_plano_aula.py modelo.docx dados.json saida.docx" (script em claude/gerar_plano_aula.py, usa python-docx e preserva a formatação do modelo).
3. Copiar os dois arquivos para a pasta Downloads do computador do professor (C:\Users\usuario\Downloads) quando o computador estiver conectado, e enviar no chat.

## Regras dos slides (definidas pelo professor)
- Cerca de 20 slides de conteúdo, mais os slides das atividades/laboratório quando necessário.
- Nenhuma fonte menor que 14; manter 16 ou maior sempre que possível.
- O mais explicado e visual possível; agir como especialista; pode pesquisar na web para melhorar o conteúdo.
- Usar os referenciais do plano de ensino.
- Acrescentar imagens elucidativas encontradas na web, SEMPRE com créditos (autor, título, licença, fonte), de preferência de licença livre (Wikimedia Commons).
- Acrescentar gráficos elucidativos com dados reais da web (gráficos nativos do PowerPoint, com "Fonte dos dados" no slide).
- Acrescentar esquemas elucidativos.
- Incluir um MAPA MENTAL em cada aula.
- Slide final de "Créditos das imagens e fontes dos dados".
- Sem travessão (—) nem meia-risca (–); sem espaços não separáveis ou caracteres invisíveis.
- Zero programação para os alunos; foco em engenharia de prompt, uso consciente, segurança e responsabilidade.
- Laboratório sem câmeras e sem material impresso; só ferramentas gratuitas no navegador.
- Se tiver dúvidas, perguntar antes de continuar.

## Identidade visual (manter igual ao Encontro 01)
- pptxgenjs, LAYOUT_WIDE (13,33 x 7,5 pol), fontes Calibri.
- Cores: azul-marinho 14213D (dominante, capas), teal 0E7C86, âmbar F29F05, violeta 7B2CBF, vermelho E63946, verde 2A9D8F, cinza 8D99AE, fundo claro EEF3F8.
- Layouts: CAPA_ESCURA (fundo marinho), CONTEUDO (título 34 pt no topo, rodapé "Inteligência Artificial | Prof.º Esp. Hernane Bini | FAM 2027" em 14 pt e número do slide), DIVISOR (fundo teal, para o laboratório).
- Motivo visual: ícones Font Awesome (react-icons) em círculos coloridos, cartões arredondados com sombra leve.
- Estrutura do Encontro 01 (referência): capa escura com rede neural desenhada; slides de conteúdo com cartões, ícones em círculos, gráficos nativos com "Fonte dos dados" no rodapé em 14 pt itálico; slide-divisor teal para o laboratório; slides de passo a passo do laboratório; encerramento escuro "Para a próxima aula"; slide final de créditos. Gráficos: fonte do eixo 14 a 16 pt, rótulos de dados 16 a 18 pt, grade cinza clara DDE3EA. Notas do apresentador em cada slide.
- Arquivos de apoio no projeto: claude/modelo_plano_aula_FAM.b64.txt (modelo Word do plano de aula), claude/gerar_plano_aula.py e claude/plano_aula_enc01.json (exemplo preenchido do Encontro 01).

## Como obter imagens da web
O ambiente de nuvem não acessa o Wikimedia. Caminho que funcionou: pelo Claude in Chrome do professor, abrir uma página em upload.wikimedia.org, buscar a imagem pela API do Commons (miniaturas em tamanhos padrão, ex.: 960px), gerar o arquivo e baixar para C:\Users\usuario\Downloads, depois usar device_stage_files. O Chrome bloqueia vários downloads seguidos do mesmo site: juntar as imagens em UM arquivo (montagem vertical) e recortar depois, ou pedir ao professor para permitir "vários downloads" para o site. Se não der, usar esquemas e gráficos próprios e avisar o professor.

## Dados do professor (para slides de apresentação)
Fonte: Currículo Lattes (atualizado 10/08/2026) e diplomas em C:\Users\usuario\Downloads\Graduações. Foto: "Foto do Professor.png" na mesma pasta.

## Controle de produção
- Encontro 01 (Apresentação do professor e da disciplina): CONCLUÍDO em 17/11/2026 (slides + plano de aula; plano refeito no modelo FAM em 17/11/2026).
- Próximo a elaborar: Encontro 02 (Aula 1: Conceitos básicos, evolução da IA e como funcionam os modelos de linguagem).
- Observação: encontros de avaliação/revisão/prova (07, 12, 16, 17, 18, 19, 20) também recebem material (slides de revisão, enunciado da atividade com critérios, ou orientações), seguindo a sequência.
