# Tutor de Física — Documento de Implementação

> Website interativo de estudo (lições + formulário + exercícios resolvidos com solução oculta)
> construído a partir das 12 fontes em `fontes/`.

---

## 1. Análise do problema

### 1.1 Objetivo

Construir um site interativo, autónomo e offline-first que permita estudar a matéria de
**Fundamentos de Física** (1.º ano universitário, Univ. do Minho), organizada em **capítulos
mais granulares do que as fontes**.

Cada capítulo deve seguir sempre a mesma sequência pedagógica:

1. **Explicação da matéria** (teoria, com linguagem simples e intuição antes das fórmulas)
2. **Fórmulas úteis** (caixa de formulário do capítulo, com legenda de símbolos e unidades)
3. **Exemplos resolvidos** (problema → raciocínio passo a passo → resultado)
4. **Problemas para resolver** (solução **oculta** até o utilizador clicar em “Revelar solução”)
5. **Progresso** (marcar exercício como resolvido, guardado no browser)

Além dos capítulos, o site tem **Índice** navegável, **Formulário global** pesquisável,
**pesquisa de conteúdo** e **modo claro/escuro**.

### 1.2 Levantamento das fontes

**Teoria (6 documentos):**

| Fonte | Conteúdo |
|---|---|
| `Introducao à Física.pdf` | Natureza da Física, método científico, ramos |
| `Grandezas Físicas (1).pdf` | Grandezas fundamentais/derivadas, SI, prefixos, dimensões, homogeneidade |
| `Revisão Cálculo Vetorial (1).pdf` | Trigonometria, vetores, componentes 2D/3D, versores, produto escalar/vectorial |
| `Trabalho&Energia.pdf` | Trabalho, energia cinética, potência, energia potencial, conservação |
| `Sistemas Partículas - Impulso - Choques (1).pdf` | Centro de massa, quantidade de movimento, impulso, colisões |
| `Dinâmica Corpo Rigido.pdf` | Rotação, momento de inércia, momento de força, momento angular |

**Problemas (6 fichas, todas com soluções):**

| Ficha | Tema | N.º de problemas |
|---|---|---|
| F1 | Grandezas, unidades, dimensões **+** cálculo vetorial | 14 + 11 |
| F2 | Cinemática da partícula, movimento circular, projéteis | 11 + 6 + 7 |
| F3 | Dinâmica da partícula | 13 |
| F4 | Impulso e quantidade de movimento | 7 |
| F5 | Trabalho e energia | 10 |
| F6 | Dinâmica do corpo rígido | 11 |

### 1.3 Lacunas das fontes (a preencher na redação)

- **Cinemática** e **dinâmica da partícula** não têm diapositivos de teoria: só existem fichas de
  problemas. A teoria destes módulos será redigida a partir do enunciado dos problemas e do
  formulário clássico (MRU/MRUV, projéteis, MCU, leis de Newton, atrito, força centrípeta).
- As fórmulas nos PDFs estão “partidas” pela extração de texto (ex.: `x = v.t`, `E_c = ½mv²`,
  `τ = r F sen θ`). Serão reescritas em HTML com notação própria.
- As soluções das fichas são apenas **resultados finais**. Cada exercício do site terá resolução
  **desenvolvida** (passos, substituição, unidades).

### 1.4 Decisões de arquitetura

| Decisão | Escolha | Justificação |
|---|---|---|
| Stack | HTML + CSS + JavaScript puro (sem framework, sem build) | Abre com duplo clique em `index.html`, sem servidor nem `npm install` |
| Figuras | SVG gerado por JS (`assets/js/figures.js`) | Vetorial (nítido na impressão), adapta-se ao tema via `currentColor`, sem imagens externas |
| Dados | Ficheiros `assets/js/data/*.js` que preenchem `window.CURSO` | Conteúdo separado da lógica → fácil de acrescentar capítulos |
| Módulos ES | **Não** (`<script>` clássicos) | `type="module"` é bloqueado em `file://` por CORS |
| Matemática | HTML/CSS próprio (`<sub>`, `<sup>`, classe `.frac`) | Funciona offline, sem CDN, sem MathJax |
| Rotas | `location.hash` (`#/capitulo/c3-2`) | Deep-linking e botão “voltar” funcionam sem servidor |
| Progresso | `localStorage` | Persistente, sem backend |
| Tema | `data-theme` no `<html>` + `localStorage` | Claro/escuro com preferência do sistema como default |
| Acessibilidade | Landmarks, `aria-expanded`, foco visível, contraste AA | Leitura confortável em ecrã pequeno e leitor de ecrã |

### 1.5 Estrutura de ficheiros

```
tutor/
├─ index.html                  ← shell: cabeçalho, índice, conteúdo, formulário
├─ IMPLEMENTACAO.md            ← este documento
├─ README.md                   ← como usar / como acrescentar capítulos
└─ assets/
   ├─ css/styles.css
   └─ js/
      ├─ data/
      │  ├─ modulo0-introducao.js
      │  ├─ modulo1-grandezas.js
      │  ├─ modulo2-vetores.js
      │  ├─ modulo3-cinematica.js
      │  ├─ modulo4-dinamica.js
      │  ├─ modulo5-energia.js
      │  ├─ modulo6-sistemas.js
      │  └─ modulo7-corpo-rigido.js
      └─ app.js                ← router, render, progresso, busca, tema
```

---

## 2. Modelo de dados

```js
window.CURSO = [{
  id: 'm3', titulo: 'Cinemática da Partícula', icone: '🏃',
  capitulos: [{
    id: 'c3-2', numero: '3.2', titulo: 'Movimento retilíneo uniformemente variado',
    resumo: 'Uma frase para o índice.',
    secoes: [ { titulo: '…', html: '…' } ],          // explicação da matéria
    formulas: [ { nome, expr, onde } ],              // formulário do capítulo
    exemplos: [ { titulo, enunciado, passos[], resultado } ],
    exercicios: [ {
      nivel: 'Básico' | 'Intermédio' | 'Avançado',
      enunciado: 'html',
      solucao: 'html (passos + resultado)',
      fonte: 'Ficha F2 — prob. 5'
    } ]
  }]
}]
```

Regras de conteúdo:

- **Granularidade**: uma ideia-chave por capítulo (≈ 5–10 min de leitura), não uma ficha inteira.
- **Sempre** as quatro partes: `secoes` → `formulas` → `exemplos` → `exercicios`.
- Cada exercício tem solução **desenvolvida** e indicação da ficha de origem.
- Notação: vetores com seta (`.vec`), grandezas em itálico, unidades em romano.

---

## 3. Mapa de capítulos (34 capítulos em 8 módulos)

> A divisão das fontes é por ficha (1 tema). Aqui cada tema é fatiado em capítulos temáticos.

**Módulo 0 — Introdução (2)**
- 0.1 Natureza da Física e método científico
- 0.2 Ramos da Física e fronteira entre física clássica e moderna

**Módulo 1 — Grandezas, Unidades e Dimensões (4)**
- 1.1 Medir: grandezas fundamentais e derivadas
- 1.2 Sistemas de unidades: SI, CGS, gravitatórios e prefixos
- 1.3 Conversão de unidades
- 1.4 Análise dimensional e princípio da homogeneidade

**Módulo 2 — Introdução Matemática: Cálculo Vetorial (4)**
- 2.1 Trigonometria essencial (funções inversas, lei dos senos e dos cosenos)
- 2.2 Vetores: características, componentes 2D/3D e versores
- 2.3 Soma e subtração de vetores; método das componentes
- 2.4 Produto escalar, produto vetorial e aplicações

**Módulo 3 — Cinemática da Partícula (6)**
- 3.1 Posição, deslocamento, velocidade média e instantânea
- 3.2 Aceleração; MRU e MRUV (equações do movimento)
- 3.3 Leitura de gráficos x(t), v(t) e a(t)
- 3.4 Movimento em 2D/3D: vetor posição, velocidade e aceleração
- 3.5 Movimento circular (ω, α, aceleração centrípeta, transmissão)
- 3.6 Lançamento de projéteis

**Módulo 4 — Dinâmica da Partícula (4)**
- 4.1 Leis de Newton e diagrama de corpo livre
- 4.2 Aplicações: tensões, roldanas, elevadores e planos inclinados
- 4.3 Força de atrito
- 4.4 Dinâmica do movimento circular (curvas, inclinação, rotação vertical)

**Módulo 5 — Trabalho e Energia (5)**
- 5.1 Trabalho de uma força (constante, com ângulo e variável)
- 5.2 Energia cinética, teorema do trabalho-energia
- 5.3 Potência e rendimento
- 5.4 Forças conservativas e energia potencial (gravítica e elástica)
- 5.5 Conservação da energia mecânica (com e sem atrito)

**Módulo 6 — Sistemas de Partículas, Impulso e Colisões (4)**
- 6.1 Centro de massa e movimento do sistema
- 6.2 Quantidade de movimento e 2.ª lei de Newton generalizada
- 6.3 Impulso e teorema do impulso-quantidade de movimento
- 6.4 Conservação da quantidade de movimento e colisões (elástica, inelástica, coeficiente de restituição)

**Módulo 7 — Dinâmica do Corpo Rígido (5)**
- 7.1 Cinemática de rotação (ω, α, equações)
- 7.2 Momento de inércia, raio de giração, Steiner e decomposição
- 7.3 Momento de uma força e 2.ª lei de Newton para a rotação
- 7.4 Trabalho, energia de rotação e rolamento
- 7.5 Momento angular e sua conservação

**Rastreabilidade dos exercícios**: cada problema das Fichas F1–F6 é atribuído a um capítulo (ver coluna `fonte` no
modelo de dados). Total implementado: **113 problemas**, todos com resolução desenvolvida, além de exemplos
resolvidos e exercícios criados a partir dos diapositivos.

---

## 4. Plano de implementação por iterações

> **Estado:** iterações 1 a 7 e 9 a 18 concluídas (site funcional, validado com `node verificar.mjs` e verificado no browser).
> A iteração 8 fica como trabalho futuro.

Cada iteração termina com um site **funcional e verificável** (não há estados intermédios
quebrados).

### Iteração 1 — Esqueleto e motor de render (fundação)

1. `index.html`: cabeçalho (título, botões Índice/Formulário/tema), um único `<main>` onde o router
   renderiza as três vistas (índice, capítulo, formulário), *sidebar* do índice, *footer*.
2. `assets/css/styles.css`: variáveis de cor (claro/escuro), tipografia, layout
   *sidebar + conteúdo*, componentes (cartão, tabela, caixa de fórmula, badge de nível,
   botão).
3. `assets/js/app.js`: leitura de `window.CURSO`, router por hash, render do índice e do capítulo,
   prev/next.
4. **Aceitação**: abrir `index.html` mostra o índice com os 8 módulos; clicar num capítulo
   navega e o botão “voltar” do browser funciona.

### Iteração 2 — Capítulo completo (as 4 partes) + solução oculta

1. Render de `secoes`, `formulas`, `exemplos`, `exercicios`.
2. Botão **“Revelar solução”** por exercício (`aria-expanded`, animação suave, `hidden` até clicar);
   segundo clique volta a ocultar (“Ocultar solução”).
3. **“Marcar como resolvido”** por exercício → `localStorage`, com barra de progresso do capítulo.
4. Paginação anterior/próximo + mini-índice do capítulo (ancorado).
5. **Aceitação**: um capítulo de teste mostra teoria, fórmulas, exemplo resolvido e 3 exercícios
   cujas soluções só aparecem ao clicar; o progresso sobrevive a *refresh*.

### Iteração 3 — Formulário global e pesquisa

1. Página **Formulário**: todas as fórmulas agrupadas por módulo, campo de filtro em tempo real,
   âncora para o capítulo de origem.
2. **Pesquisa** no cabeçalho: procura em títulos, resumos, texto e enunciados; resultados
   agrupados com *snippet* destacado.
3. **Aceitação**: escrever “momento de inércia” no filtro reduz a lista; a pesquisa encontra
   exercícios e abre o capítulo no exercício certo.

### Iteração 4 — Redação do conteúdo: Módulos 0, 1 e 2

Capítulos 0.1–0.2, 1.1–1.4, 2.1–2.4 (10 capítulos), com exercícios das Fichas F1.
**Aceitação**: cobertura integral dos problemas de F1 (25 problemas) atribuídos.

### Iteração 5 — Módulos 3 e 4 (Cinemática e Dinâmica)

Capítulos 3.1–3.6 e 4.1–4.4 (10 capítulos), exercícios das Fichas F2 e F3.
**Aceitação**: 24 problemas de F2 + 13 de F3 resolvidos.

### Iteração 6 — Módulos 5, 6 e 7 (Energia, Sistemas, Corpo Rígido)

Capítulos 5.1–5.5, 6.1–6.4, 7.1–7.5 (14 capítulos), exercícios das Fichas F5, F4 e F6.
**Aceitação**: 10 + 7 + 11 problemas resolvidos.

### Iteração 7 — Polimento, acessibilidade e validação

1. Responsividade (sidebar em *drawer* no telemóvel), impressão, atalhos ← →, foco visível.
2. Verificação de links internos, fórmulas sem erros de digitação, unidades coerentes.
3. `README.md` (como usar, como acrescentar um capítulo, como editar exercícios).
4. **Aceitação**: navegação completa sem consola com erros; progresso global correto; todos os
   capítulos têm as 4 partes preenchidas (script de validação em `node`).

### Iteração 9 — Aprendizagem ativa (P0 do plano pedagógico, concluída)

Motivação: a versão 1 estava otimizada para **ler e consultar**. Esta iteração torna a prática
**incremental** e o progresso **significativo**.

1. **Dicas progressivas** por exercício: *Dica 1* (que ferramentas — nomes das fórmulas do capítulo),
   *Dica 2* (que equações — expressões), e só depois a **Resolução** completa. Campo `dicas` opcional
   por exercício permite substituir as dicas automáticas.
2. **Verificação numérica** da resposta: campo por sub-alínea, tolerância de 2 % (configurável),
   aceita vírgula decimal, notação científica e sinais. Chave em `assets/js/data/respostas.js`
   (93 de 113 exercícios; os restantes são qualitativos).
3. **Autoavaliação** em vez de *checkbox*: *Acertei / Quase / Errei* + fase de bloqueio
   (princípio, equações/diagrama, contas, interpretação), guardada com timestamp para futura
   revisão espaçada. Progresso global e por módulo contam **acertos**.
4. **Correções de rigor**: tempo de leitura calculado por palavras (150 ppm) + fórmulas, em vez da
   estimativa anterior (que mostrava sempre ≈3 min); nota explícita sobre algarismos significativos
   nos passos intermédios.

**Aceitação:** todas as 34 páginas de capítulo renderizam com 2 dicas, autoavaliação e (quando
existe resposta) verificação numérica; migração automática do progresso antigo (`true` → `acertei`);
sem erros de consola; `node verificar.mjs` valida também as chaves de respostas.

### Iteração 10 — Revisão espaçada (P1, concluída)

1. **Agendamento** por exercício: a avaliação (*acertei / quase / errei*) grava `n` (acertos consecutivos) e
   `due` (próxima revisão) com intervalos 1 / 3 / 3-7-21-60 dias. Migração automática das avaliações
   anteriores (sem `due`) com base na data em que foram feitas.
2. **Fila “hoje”** (`#/revisao`): lista dos problemas vencidos, ordenados pela data, com capítulo de origem,
   dicas, verificação numérica e autoavaliação; ao avaliar, o problema é reagendado e sai da fila.
3. **Sinalização**: badge no menu (9+ quando saturado), link “↻ N para rever hoje” na barra lateral e cartão
   no índice quando há revisões a vencer.
4. **Rota nova** no router (`revisao`), com ligação de navegação e `aria-current` corretos.

**Aceitação:** com avaliações antigas no `localStorage` (formatos `true`, P0 e P1), a fila e os contadores
aparecem corretamente; avaliar na fila reagenda e atualiza badge/contadores; reiniciar progresso limpa tudo;
sem erros de consola.

### Iteração 11 — Condições de aplicação das fórmulas (P1, concluída)

1. **Nota de aplicação nas 144 fórmulas** — quando usar e, sobretudo, **quando não usar** (ex.: alcance só com
   chegada à mesma altura; Torricelli só com aceleração constante; atrito estático máximo só na iminência de
   deslizar).
2. Conteúdo em `assets/js/data/condicoes.js` (chave `capítulo::índice`), separado dos módulos para não alterar a
   estrutura do conteúdo existente.
3. Renderizada no formulário do capítulo (sob a legenda de símbolos), no formulário global e indexada na pesquisa.
4. `verificar.mjs` valida as chaves contra os arrays `formulas` (índice válido, texto não vazio).

**Aceitação:** 144 de 144 fórmulas com condição; filtro e pesquisa por texto da condição funcionam;
sem erros de consola.

### Iteração 12 — Checkpoints de leitura (P1, primeira fase concluída)

1. **Pergunta curta no fim de cada secção**, de escolha múltipla (2–4 opções), com feedback imediato: ao acertar
   mostra a explicação; ao errar convida a reler e permite nova tentativa (sem revelar a resposta).
2. Conteúdo em `assets/js/data/checkpoints.js` (chave `capítulo::secção`), separado dos módulos.
3. **Cobertura completa:** fase 1 nos módulos 2, 4 e 5 (55 secções, maior risco conceptual) e fase 2 nos módulos
   0, 1, 3, 6 e 7 (88 secções) — **143 de 143 secções**.
4. `verificar.mjs` valida chave, índice de secção, número de opções, índice da resposta e explicação.

**Aceitação:** uma pergunta por secção nos 34 capítulos; o acerto mostra a explicação e bloqueia as opções; o erro
permite nova tentativa; impressão esconde os checkpoints; sem erros de consola.

### Iteração 13 — Etiquetas de situação (P1, concluída — fecha o P1)

1. **351 etiquetas** distribuídas pelos 113 problemas (2–4 por exercício), com vocabulário reutilizado de sistema
   (*2 corpos*, *roldana*, *plano inclinado*, *disco*…), princípio (*Newton*, *energia*, *impulso*…) e conceito
   (*atrito*, *centrípeta*, *torque*, *rolamento*…).
2. **Etiquetas clicáveis** sob o enunciado: preenchem a pesquisa do topo e abrem os resultados (sem navegar para
   outra página).
3. **Pesquisa por situação**: as etiquetas entram no índice, pelo que “plano inclinado com atrito” encontra os
   problemas relevantes sem conhecer o capítulo.
4. `verificar.mjs` valida chaves, índices e formato das etiquetas; conta a cobertura e o vocabulário.

**Aceitação:** 113 de 113 exercícios com etiquetas; contagem de etiquetas por capítulo igual aos dados; clicar numa
etiqueta abre a pesquisa com resultados; impressão esconde as etiquetas; sem erros de consola.

### Iteração 14 — Treino de diagramas de corpo livre (P2, primeira parte)

1. **Rota `#/treino`** com 8 cenários (mesa, mesa com atrito, plano inclinado, suspenso, loop, pêndulo cónico,
   curva plana, dois blocos): escolher **só** as forças que atuam no corpo indicado.
2. **Feedback progressivo:** à primeira falha só a contagem (“faltam 2 forças e sobra 1”); à segunda, as opções
   em falta e a mais ficam assinaladas; ao acertar, aparece a explicação e o cenário conclui-se.
3. **Cenas SVG próprias sem setas de força** (para não revelar a resposta), desenhadas com as primitivas de
   `figures.js`.
4. `verificar.mjs` valida cada cenário (id único, forças válidas, ≥ 2 corretas, ≥ 1 distrator, explicação).

**Aceitação:** 8 cenários e 8 cenas; pontuação “x de 8” atualiza; impressão esconde opções/feedback/explicação;
telemóvel sem overflow; sem erros de consola.

### Iteração 15 — Treino de leitura de gráficos (P2, concluída)

1. **Separadores na página de treino:** `#/treino` (diagramas de corpo livre) e `#/treino/graficos` (gráficos de
   movimento), com `aria-current` no separador ativo e título de página próprio.
2. **8 itens** sobre *v*(*t*), *x*(*t*) e *a*(*t*): declive ↔ aceleração/velocidade, área com sinal ↔ Δ*x*/Δ*v*,
   deslocamento vs. distância, *v* = 0 no máximo de *x*(*t*), sentido negativo e velocidade a partir de *a*(*t*).
3. **Feedback imediato por opção:** errada fica a vermelho e permite nova tentativa; certa fica a verde, bloqueia as
   opções, revela a explicação e soma um ponto ao contador “x de 8”.
4. **Figuras neutras** desenhadas por código (`FIG.grV1`, `grV2`, `grX1`, `grA1`), sem texto que denuncie a resposta.
5. `verificar.mjs` valida id único, pergunta, 2–4 opções, índice da resposta, explicação e presença da figura —
   **8 de 8**.
6. **Pesquisa insensível a acentos:** a indexação, a consulta, o realce e o filtro do formulário passam por
   `semAcentos()`, pelo que “grafico”, “velocidade media” ou “forca” encontram o mesmo que as formas acentuadas.

**Aceitação:** separadores a funcionar; 8 gráficos com feedback correto e pontuação a atualizar; impressão esconde
separadores e opções; telemóvel sem overflow; sem erros de consola.

### Iteração 16 — Diagnóstico por módulo (P2, concluída — fecha o P2)

1. **Rota `#/diagnostico`** com um cartão por módulo (nº de perguntas, capítulos, última pontuação e classificação) e
   `#/diagnostico/<módulo>` com o teste.
2. **42 perguntas conceptuais** (4 a 6 por módulo), cada uma ligada ao capítulo onde a matéria está explicada —
   privilegiam erros típicos (força centrífuga, 3.ª lei, atrito estático, área vs. declive, colisões).
3. **Sem feedback imediato, de propósito:** o resultado só aparece depois de responder a tudo. Mede, não treina —
   distinção explícita face aos checkpoints e ao treino.
4. **Relatório** com pontuação, classificação (*Frágil* / *Em consolidação* / *Sólido*), resposta certa, explicação e
   ligação ao capítulo de cada pergunta falhada, mais um “próximo passo” com os capítulos a rever.
5. **Resultado persistente** em `localStorage` (`ff-tutor-diag-v1`): o cartão do módulo e o índice mostram a última
   pontuação e a data; **Repetir o diagnóstico** recomeça; **Reiniciar progresso** apaga também os diagnósticos.
6. `verificar.mjs` valida cada módulo (4 a 8 perguntas), opções, índice da resposta, explicação e se o capítulo
   indicado pertence ao módulo — **42 perguntas em 8 de 8 módulos**.

**Aceitação:** 8 cartões; botão de resultado só ativo com tudo respondido; relatório correto (testado 4/6 e 6/6);
resultado guardado e visível na hub e no índice; repetição limpa as escolhas; telemóvel sem overflow; impressão
esconde os botões; sem erros de consola.

### Iteração 17 — Segunda disciplina: Álgebra Linear (módulo 1 completo)

1. **Site unificado com seletor de disciplina** na barra lateral (Física / Álgebra Linear), guardado em
   `localStorage` (`ff-tutor-subject`). O motor é um só: `window.CURSO` (8 módulos de Física) e
   `window.ALGEBRA.modulos` (Álgebra) são reunidos numa lista única com a disciplina marcada em cada capítulo.
2. **Rotas inalteradas** (`#/capitulo/a1-2`, `#/formulario`, `#/revisao`, `#/treino`, `#/diagnostico`). Abrir um
   capítulo da outra disciplina muda-a automaticamente; a pesquisa indexa as duas e o clique muda de disciplina.
3. **Módulo 1 — Matrizes completo:** 5 capítulos (tipos e notação, operações, transposta/traço/ortogonais,
   invertíveis, escada e característica), 12 secções com checkpoint, 18 resultados com condições de aplicação,
   7 exemplos resolvidos e 14 exercícios do TP com resolução (fontes `TALGA TP cap. 1, ex. N`).
4. **Notação de matrizes sem MathJax:** `assets/js/matrizes.js` com `MAT`/`MATV` (matrizes, colunas e matriz
   ampliada com barra), alinhadas por CSS grid e com parênteses retos desenhados por pseudo-elementos.
5. **Peças adaptadas:** o texto da página de capítulo muda de “Problemas/Formulário” para
   “Exercícios/Resultados”; a verificação numérica só aparece onde o resultado é um número (traço, característica);
   o treino ganha dois separadores próprios — **próximo passo** (operação elementar) e **verdadeiro/falso** — e o
   diagnóstico ganha um conjunto de perguntas para o módulo 1.
6. **Módulos 2 a 6 em preparação** (determinantes, sistemas, espaços vetoriais, valores próprios e geometria
   analítica): aparecem no índice como cartões “em preparação”, sem capítulos nem progresso fictício.
7. Os ficheiros auxiliares passaram a **juntar-se** (`Object.assign`) em vez de se substituírem, para que a ordem
   de carregamento não possa apagar dados de uma das disciplinas; `verificar.mjs` valida as duas.

**Aceitação:** seletor a funcionar e persistente; 5 capítulos de álgebra com matrizes legíveis (claro e escuro),
checkpoints e verificação numérica a responder; paginação e setas do teclado sem atravessar disciplinas; treino e
diagnóstico de álgebra corretos; impressão e telemóvel sem regressões; as 6 vistas de Física continuam sem erros de
consola; `node verificar.mjs` sem problemas (155 secções, 162 fórmulas, 127 exercícios).

### Iteração 18 — Álgebra: módulos 2 e 3 (determinantes e sistemas)

1. **Módulo 2 — Determinantes** (4 capítulos, 9 secções): definição e cálculo (Leibniz, Sarrus, Laplace, interpretação
   geométrica), propriedades (produto, transposta, escalar, operações elementares), matriz adjunta e inversa por
   `adj(A)/|A|`, e determinantes com parâmetros (fatorização e conjunto de exclusão). 13 resultados e 13 exercícios.
2. **Módulo 3 — Sistemas** (4 capítulos, 8 secções): forma matricial e Rouché-Capelli, Gauss e Gauss-Jordan,
   discussão com parâmetros e regra de Cramer com sistemas homogéneos. 9 resultados e 12 exercícios, incluindo
   interpolação de uma parábola e a relação entre inversa e SPD.
3. **Novo helper `SYS`** em `assets/js/matrizes.js`: sistemas de equações alinhados por colunas com chaveta, para não
   escrever tabelas HTML em cada exercício.
4. **Conteúdo verificado contra as resoluções do TP** (contas refeitas e comparadas: ex. 1, 2, 4, 5, 9, 11, 12, 13, 14,
   18, 19, 21, 23, 30, 31 do cap. 2 e ex. 1, 2, 4, 5, 6, 7, 10, 14, 16, 19 do cap. 3).
5. **Peças auxiliares acrescentadas**: 22 condições de aplicação, 17 checkpoints, 25 etiquetas, respostas numéricas
   onde o resultado é um número (|B| = 24, |A| = −60, CS = (1, 2, 3)…), 5 passos + 5 V/F de treino e 10 perguntas de
   diagnóstico (5 por módulo).
6. `verificar.mjs` passou a contar também os diagnósticos de álgebra (estava a iterar só o curso de Física).

**Aceitação:** 3 módulos e 13 capítulos de álgebra no índice, com 39 exercícios; matrizes e sistemas legíveis em claro
e escuro; verificação numérica correta; treino com 10 passos e 11 V/F; diagnóstico por módulo (5 perguntas);
sem overflow a 390 px; Física sem regressões; `node verificar.mjs` sem problemas (172 secções, 185 fórmulas,
152 exercícios, 57 perguntas de diagnóstico).

### Iteração 19 — Álgebra: módulos 4, 5 e 6 (fecha o programa)

1. **Módulo 4 — Espaços Vetoriais** (4 capítulos, 8 secções): subespaços (critério e contraexemplos), combinações
   lineares e conjuntos geradores, independência linear e base/dimensão/coordenadas. 10 resultados e 11 exercícios.
2. **Módulo 5 — Valores e Vetores Próprios** (4 capítulos, 8 secções): definição e cálculo (`Π_A(λ) = |A − λI|`,
   traço e determinante como atalhos), espaços próprios e multiplicidades, diagonalização e propriedades do espetro
   (potências, inversa, transposta, matrizes idempotentes). 12 resultados e 10 exercícios.
3. **Módulo 6 — Geometria Analítica** (5 capítulos, 10 secções): produto interno, produto externo, retas e planos,
   distâncias e ângulos (com a convenção do **seno** para reta–plano) e cónicas/quádricas. 20 resultados e 12
   exercícios.
4. **Revisão de duplicações exemplo ↔ exercício** em todos os capítulos de álgebra: um exercício resolvido
   exatamente igual ao exemplo do próprio capítulo entrava já com resposta à vista. Corrigidos 8 casos
   (a2-1, a2-4, a4-2, a4-4, a5-1, a6-1, a6-2, a6-4) trocando o item por outro do TP ou mudando o exemplo; o capítulo
   a6-2 ganhou um exercício de área com produto externo (passava a ter só um).
5. **Peças auxiliares acrescentadas**: 42 condições de aplicação, 26 checkpoints, 32 etiquetas, respostas numéricas
   verificáveis, 5 passos novos de treino (15 no total) e 7 itens de verdadeiro/falso (18 no total), além de 15
   perguntas de diagnóstico (5 por módulo, 72 no total).
6. **`aPreparar` ficou vazio** e os `<script>` dos módulos 4–6 entraram em `index.html`; os cartões “em preparação”
   desaparecem do índice.

**Aceitação:** 6 módulos e 26 capítulos de álgebra (60 no site), 71 exercícios de álgebra (184 no total); cada módulo
com 5 perguntas de diagnóstico; treino com 15 passos e 18 V/F; sem overflow a 390 px; Física sem regressões;
`node verificar.mjs` sem problemas (198 secções, 227 fórmulas, 184 exercícios, 72 perguntas de diagnóstico).

### Iteração 20 — Revisão pedagógica da Álgebra (P0: dicas em três níveis)

A Álgebra foi adaptada do modelo de Física e herdou dois defeitos de adaptação: as dicas automáticas falavam de
«unidades SI» e a Dica 2 despejava as expressões do capítulo — em Física isso ajuda (o problema é modelar), em
Álgebra não (o problema é reconhecer o procedimento e executá-lo sem erros de sinal).

1. **Dicas em três níveis, específicas da Álgebra**: *Dica 1 — o que reconhecer* (que tipo de pedido e o que decide a
   resposta), *Dica 2 — como montar* (matriz/sistema/equação a escrever) e *Dica 3 — onde se erra* (a armadilha do
   procedimento). Novo ficheiro `assets/js/data/algebra-dicas.js` com **um guia por capítulo** (26) e **exceções por
   exercício** onde o procedimento geral não se aplica (verdadeiro/falso, provas, casos especiais): 45 entradas.
2. **Motor com número de dicas variável** (`hintBlocks` passou a devolver uma lista): Física continua com 2 níveis e
   o mesmo texto; Álgebra mostra 3 botões. A ordem de Física está intacta.
3. **Texto de abertura dos exercícios** de Álgebra passou a explicar os três níveis em vez de «que resultados usar /
   que passos dar».
4. **«Onde bloqueaste?» por disciplina**: em Álgebra as opções passam a ser *não sabia que método usar · pôr o
   problema em matrizes · contas (sinais e aritmética) · concluir ou justificar* — antes dizia «montar as equações /
   diagrama» e «interpretar o resultado / unidades».
5. **`verificar.mjs`** exige os três níveis em todos os capítulos de álgebra e valida as chaves por exercício
   (capítulo existente, índice dentro do intervalo).

**Aceitação:** 26 de 26 capítulos de álgebra com guia completo (45 entradas, 19 por exercício); nenhum exercício de
álgebra mostra «unidades SI»; Física com 2 dicas e comportamento inalterado; sem erros de consola; sem overflow a
390 px com 3 botões; `node verificar.mjs` sem problemas.

### Iteração 21 — Revisão pedagógica da Álgebra (P1: confirmação e justificação)

Em Álgebra a resposta é muitas vezes um conjunto, uma base ou um espaço — a caixa numérica de Física («tolerância
≈ 2 %») não serve para 44 dos 71 exercícios, e a UC pede justificação («mostre que», «indique justificando»), que
o tutor não treinava.

1. **«Confirma tu mesmo»** — lista de verificação estrutural sempre visível em **todos os 71 exercícios** de álgebra,
   em `assets/js/data/algebra-confirma.js`: invariantes do espetro (`Σλ = tr(A)`, `Πλ = |A|`), contagem de vetores e
   pertença para bases, substituição nas equações originais para sistemas, `A·A⁻¹ = I` para inversas, norma e sinal
   para distâncias. Um valor por defeito por capítulo (26) e exceções com os números concretos do exercício (10).
2. **«Como se justifica»** — esqueleto de demonstração em **17 exercícios** de prova e verdadeiro/falso, mostrado
   pelo botão **Justificar** antes da resolução: 3–4 passos (o que é preciso dizer) e uma **armadilha** com as
   justificações inválidas típicas («provei com um exemplo», «vê-se que é perpendicular», «trocado o sinal do termo
   e₂»).
3. **A caixa numérica passa a chamar-se «Verifica os valores numéricos»** em Álgebra (era «Verifica a tua resposta»,
   com a mesma tolerância), para não sugerir que a resposta é sempre um número.
4. **Página inicial de Álgebra** passa a explicar o novo ciclo: três dicas → «Confirma tu mesmo» → dizer como correu.
5. **`verificar.mjs`** exige lista de verificação em todos os exercícios de álgebra (mínimo 2 pontos) e valida cada
   esqueleto (3 passos + armadilha, índice dentro do intervalo).

**Aceitação:** 71 de 71 exercícios com «Confirma tu mesmo» e 17 com esqueleto de justificação; sem erros de consola;
4 botões por exercício sem overflow a 390 px; Física com o comportamento anterior (2 dicas, caixa numérica com o
nome antigo, sem caixa de confirmação); `node verificar.mjs` sem problemas.

### Iteração 22 — Revisão pedagógica da Álgebra (P2: treino, competências e figuras)

Fecha o plano pedagógico da segunda disciplina com o que faltava do lado do <em>treino</em> e do <em>feedback</em>.

1. **Fluência** (`#/treino/fluencia`): cinco geradores de micro-exercícios que produzem itens novos a cada tentativa —
   determinante 3×3, propriedades do determinante, próxima operação de Gauss, produto externo e produto interno.
   Sessões de 6 perguntas com correção imediata, explicação do erro e pontuação; os distratores são os erros reais
   (sinal do termo <i>e₂</i>, expoente de <i>k</i>, simétrico do determinante). Em `assets/js/data/algebra-drills.js`.
2. **Escalonamento guiado** (`#/treino/gauss`): quatro matrizes com a sequência correta de operações elementares
   registada como dados (`algebra-gauss.js`); o aluno escolhe a operação, a matriz avança e no fim lê-se a
   característica. As matrizes intermédias são calculadas, nunca escritas à mão, e o `verificar.mjs` confirma que
   todos os percursos terminam mesmo em forma de escada.
3. **Competências** (`#/competencias`): mapa de domínio por etiqueta (espetro, base, Gauss, produto externo…) em vez
   de só por capítulo, com as competências por praticar num painel recolhido.
4. **Perfil de erros** na página inicial: agrega o «onde bloqueaste?» de cada avaliação e sugere o próximo passo
   (por exemplo, «contas e sinais → treino de Fluência»).
5. **Três figuras de Álgebra** em `figures.js`: vetores próprios (direção preservada, λ = 2 e λ = ½, e um vetor que
   não é próprio), reta e plano (normal vs diretor e o ângulo α que explica o seno) e as quatro cónicas canónicas.
6. **Contagens novas no `verificar.mjs`**: geradores de fluência (amostragem de 25 itens cada, com opções distintas e
   resposta única) e percursos de escalonamento (forma de escada, passos válidos, distratores que não são passos).

**Aceitação:** 5 de 5 geradores válidos em 125 amostras; 4 de 4 percursos terminam em escada; 23 figuras no site;
competências e perfil de erros a funcionar com e sem progresso; Física inalterada (treino de DCL e de gráficos);
sem erros de consola; sem overflow a 390 px.

### Iteração 8 (futuro, opcional)

- Modo “treino”: 10 exercícios aleatórios do módulo, com correção automática de resultados
  numéricos e tolerância (ex.: 2 %).
- Exportar/importar progresso em JSON.
- Modo offline via `manifest`/PWA.

---

## 5. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Fórmulas ilegíveis vindas dos PDFs | Reescrever à mão em HTML; revisão cruzada com as soluções das fichas |
| Conteúdo de cinemática/dinâmica sem teoria na fonte | Redigir teoria a partir do formulário clássico e validar com os problemas resolvidos |
| Site grande num único `app.js` | Conteúdo isolado em ficheiros por módulo; `app.js` só com lógica |
| `file://` bloqueia módulos/fetch | Scripts clássicos e dados em `window.CURSO`; nenhum `fetch` |
| Perda de progresso | `localStorage` com *namespace* próprio + import/export na iteração 8 |

---

## 6. Critérios de aceitação finais (definição de “pronto”)

- [x] Índice com 14 módulos / 60 capítulos (8 + 34 de Física, 6 + 26 de Álgebra), navegável e pesquisável.
- [x] Cada capítulo: explicação → fórmulas → exemplos resolvidos → exercícios com dicas progressivas e resolução oculta.
- [x] Verificação numérica da resposta em 120 dos 184 exercícios (os restantes são qualitativos).
- [x] Autoavaliação *acertei / quase / errei* (com fase de bloqueio) e progresso contado em acertos.
- [x] Revisão espaçada com fila “hoje” e intervalos 1 / 3 / 3-7-21-60 dias.
- [x] Condições de aplicação (quando usar / quando não usar) nas 227 fórmulas.
- [x] Checkpoints de leitura com feedback imediato em todas as 198 secções.
- [x] Etiquetas de situação nos 184 exercícios, pesquisáveis por situação.
- [x] Treino de diagramas de corpo livre com feedback progressivo (8 cenários).
- [x] Treino de leitura de gráficos com feedback imediato (8 itens).
- [x] Diagnóstico por módulo com relatório final e resultado guardado (72 perguntas em 14 módulos).
- [x] Segunda disciplina (Álgebra Linear) no mesmo site, com seletor e os 6 módulos do programa completos
      (26 capítulos, 71 exercícios).
- [x] Página de Formulário global com filtro (227 fórmulas: 144 de Física + 83 de Álgebra).
- [x] Progresso por exercício persistido e barra de progresso por módulo (+ botão de reinício).
- [x] Tema claro/escuro, layout responsivo, impressão legível.
- [x] 23 figuras (diagramas de forças, gráficos, esquemas e as três de Álgebra) geradas por código em SVG, integradas nos capítulos.
- [x] 113 problemas das fichas F1–F6 com resolução desenvolvida.
- [x] Abre por duplo clique, sem servidor, sem erros na consola.
- [x] `node verificar.mjs` sem problemas estruturais (HTML balanceado, ids únicos, 4 partes por capítulo).
