# Inteligência Artificial: FAM, 1º semestre de 2027

Material da disciplina Inteligência Artificial (Faculdade de Americana), Prof.º Esp. Hernane Bini.

## Conteúdo

- `plano-de-ensino/`: plano de ensino aprovado pela coordenação (Word, padrão ABNT).
- `encontros/Encontro NN/`: slides em PowerPoint e plano de aula no modelo FAM de cada um dos 20 encontros.
- `gerador/`: arquivos usados para gerar os slides e os planos.
  - `specs/eNN.js`: conteúdo de cada encontro (textos, gráficos, mapa mental, laboratório e dados do plano de aula).
  - `engine.js`: motor que transforma o conteúdo em PowerPoint com a identidade visual da disciplina.
  - `plano.js` e `gerar_plano_aula.py`: geram o plano de aula no modelo FAM (`modelo.docx`).
  - `img/`: imagens usadas, com créditos no slide final de cada aula.
  - `encontro01/`: gerador do Encontro 01.
- `docs/`: plano de ensino detalhado por encontro e regras de produção.

## Encontros

| Nº | Tipo | Tema |
|----|------|------|
| 01 | Apresentação | Apresentação do professor e da disciplina |
| 02 | Aula 1 | Conceitos básicos, evolução da IA e modelos de linguagem |
| 03 | Aula 2 | Engenharia de prompt I |
| 04 | Aula 3 | Agentes inteligentes e engenharia de prompt II |
| 05 | Aula 4 | Busca cega e busca heurística |
| 06 | Aula 5 | Busca local e algoritmos genéticos |
| 07 | Avaliação | Revisão e Atividade 1 (3 pontos) |
| 08 | Aula 6 | Segurança e privacidade no uso de IA |
| 09 | Aula 7 | Representação do conhecimento e IA com fontes |
| 10 | Aula 8 | Lógica proposicional e de primeira ordem |
| 11 | Aula 9 | Prolog e sistemas especialistas com auxílio de IA |
| 12 | Avaliação | Revisão e Atividade 2 (3 pontos) |
| 13 | Aula 10 | Planejamento automatizado e lançamento da Atividade 3 |
| 14 | Aula 11 | Redes bayesianas e lógica fuzzy |
| 15 | Aula 12 | Aprendizado de máquina, viés e IA responsável |
| 16 | Avaliação | Atividade 3: apresentações (4 pontos) |
| 17 | Revisão | Revisão para a N2 |
| 18 | Prova | N2 (30% da média) |
| 19 | Revisão | Revisão para a AR |
| 20 | Prova | Avaliação de Recuperação |

## Como gerar novamente

```bash
cd gerador
node engine.js e02          # gera os slides do Encontro 02 em out/
node plano.js e02           # gera o plano de aula do Encontro 02 em out/
```

Requer Node.js com `pptxgenjs`, `react`, `react-dom`, `react-icons` e `sharp`, e Python com `python-docx`. O `engine.js` usa o script `apply_theme.js` da skill de PowerPoint; ajuste o caminho no início do arquivo se for gerar em outro computador.

Material produzido com auxílio da ferramenta de IA Claude (Anthropic), com revisão e responsabilidade do professor.
