# Tutor interativo — Física e Álgebra Linear

Website de estudo (HTML + CSS + JavaScript puro, **sem dependências**) com **duas disciplinas** no mesmo ficheiro
[`index.html`](./index.html), à escolha no seletor da barra lateral:

| Disciplina | Conteúdo | Fonte |
|---|---|---|
| **Fundamentos de Física** | 34 capítulos, 8 módulos, 113 problemas, 144 fórmulas | 12 PDFs em [`fontes/fisica/`](./fontes/fisica) |
| **Álgebra Linear e Geometria Analítica** (ALGAE, EIC 2026/27) | módulos 1 a 6: 26 capítulos, 71 exercícios, 83 resultados | 7 PDFs em [`fontes/algebra/`](./fontes/algebra) |

O plano de implementação e as decisões de arquitetura estão em [IMPLEMENTACAO.md](./IMPLEMENTACAO.md).

---

## Como usar

**Basta abrir [`index.html`](./index.html) com duplo clique.** Não é preciso servidor, `npm install` nem ligação à internet.
No topo da barra lateral escolhes a disciplina (**Física** / **Álgebra Linear**); a escolha fica guardada no browser.
A pesquisa e os resultados procuram nas duas disciplinas e mudam de disciplina automaticamente quando abres um
capítulo da outra.

Cada capítulo segue sempre a mesma ordem:

1. **Explicação** da matéria
2. **Fórmulas úteis** / **Resultados úteis** (formulário do capítulo, com legenda de símbolos)
3. **Exemplos resolvidos** passo a passo
4. **Problemas / Exercícios para resolver**, com **dicas progressivas** (Física: que ferramentas → que equações;
   Álgebra: o que reconhecer → como montar → onde se erra), **verificação
   numérica da resposta** (quando o resultado é um número) e a **resolução completa** só quando a pedires
5. **Autoavaliação** por exercício: *acertei / quase / errei* e, se bloqueaste, em que fase

Funcionalidades:

| Funcionalidade | Onde |
|---|---|
| **Seletor de disciplina** (Física / Álgebra Linear), guardado no browser | barra lateral |
| Índice navegável com progresso por módulo | barra lateral / `#/indice` |
| Pesquisa de capítulos, fórmulas e exercícios (ignora acentos) | campo no topo (atalho `/`) |
| Formulário global com filtro | menu **Formulário** |
| Condições de aplicação em cada fórmula (quando usar e quando **não** usar) | formulário do capítulo e global |
| Checkpoints de leitura com feedback imediato | fim de cada secção (198) |
| Etiquetas de situação pesquisáveis (sistema, princípio, conceito) | em cada problema; clicar abre a pesquisa |
| Treino de diagramas de corpo livre (8 cenários, feedback progressivo) | menu **Treino** (`#/treino`) |
| Treino de leitura de gráficos (8 gráficos, opções com feedback imediato) | menu **Treino** (`#/treino/graficos`) |
| Diagnóstico por módulo (72 perguntas conceptuais, resultado no fim) | menu **Diagnóstico** (`#/diagnostico`) |
| Dicas progressivas por exercício (Física: 2 níveis; Álgebra: 3 — reconhecer / montar / onde se erra) | botões **Dica 1…3** |
| **Confirma tu mesmo** (Álgebra): verificação estrutural da resposta — invariantes, pertença, substituição | caixa verde em cada exercício |
| **Como se justifica** (Álgebra): esqueleto de demonstração e justificações inválidas | botão **Justificar** nos exercícios de prova e V/F |
| **Fluência** (Álgebra): micro-exercícios gerados a cada tentativa (determinantes, propriedades, Gauss, produto externo e interno) | menu **Treino → Fluência** (`#/treino/fluencia`) |
| **Escalonamento guiado** (Álgebra): a matriz avança a cada operação elementar escolhida, até à forma de escada | menu **Treino → Escalonar** (`#/treino/gauss`) |
| **Competências**: domínio por etiqueta (o que já dominas, não só quanto fizeste) | página `#/competencias` |
| **Perfil de erros**: onde se concentram os bloqueios, com o próximo passo sugerido | página inicial |
| Verificação numérica da resposta (tolerância ≈ 2 %) | campo **Verifica a tua resposta** |
| Autoavaliação *acertei / quase / errei* + fase de bloqueio (guardada no browser) | barra inferior de cada problema |
| Revisão espaçada: fila “hoje” com os problemas a vencer | menu **Revisão** (`#/revisao`) |
| Tema claro/escuro (respeita o sistema) | botão ◐ |
| Figuras (diagramas, gráficos e esquemas) desenhadas por código | junto à explicação e em exemplos/exercícios |
| Navegação por teclado | `←` / `→` entre capítulos, `Esc` fecha menus |
| Impressão com soluções visíveis | botão **Imprimir** no capítulo |

O progresso é guardado em `localStorage` (chave `ff-tutor-progress-v1`), no formato
`{ "capitulo::índice": { e: "acertei" | "quase" | "errei", b: "fase", t: timestamp, n: acertos seguidos, due: timestamp } }`.
A barra global conta apenas os **acertos**. Podes apagar tudo em *Reiniciar progresso*, na barra lateral.

### Revisão espaçada

Cada avaliação agenda a próxima revisão do problema:

| Avaliação | Próxima revisão |
|---|---|
| Errei | +1 dia |
| Quase | +3 dias |
| Acertei (1.º, 2.º, 3.º, 4.º acerto seguido) | +3, +7, +21, +60 dias |

O menu **Revisão** mostra o número de problemas a vencer (no topo e na barra lateral) e a fila do dia — cada
problema aparece com o capítulo de origem, as dicas, a verificação numérica e a autoavaliação. Avaliar um
problema reagenda-o e retira-o da fila. Um erro faz recuar a fila (volta a 1 dia), o que é intencional:
revê-se mais o que ainda não está consolidado.

---

## Estrutura

```
tutor/
├─ index.html                     ← página única (shell + carregamento dos dados)
├─ assets/
│  ├─ css/styles.css              ← todo o estilo (temas, componentes, impressão)
│  └─ js/
│     ├─ figures.js               ← figuras (SVG gerado por código)
│     ├─ matrizes.js              ← notação de matrizes e sistemas em HTML (MAT / MATV / SYS)
│     ├─ data/modulo0…7-*.js      ← Física: conteúdo do curso (um ficheiro por módulo)
│     ├─ data/algebra-modulo1…6-*.js ← Álgebra: módulos 1 a 6 (o 1 traz os metadados da disciplina)
│     ├─ data/respostas.js        ← chave de respostas numéricas (“Verifica a tua resposta”)
│     ├─ data/condicoes.js        ← condições de aplicação de cada fórmula
│     ├─ data/checkpoints.js      ← perguntas de verificação por secção
│     ├─ data/tags.js             ← etiquetas de situação dos exercícios
│     ├─ data/treino.js           ← cenários do treino de diagramas de corpo livre
│     ├─ data/graficos.js         ← itens do treino de leitura de gráficos
│     ├─ data/diagnostico.js      ← perguntas do diagnóstico por módulo
│     ├─ data/algebra-{condicoes,checkpoints,tags,respostas,treino,diagnostico}.js
│     ├─ data/algebra-{dicas,confirma,drills,gauss}.js  ← dicas em 3 níveis, confirmação, geradores e escalonamento
│     └─ app.js                   ← router, render, progresso, busca, tema, disciplinas
├─ IMPLEMENTACAO.md               ← análise e plano por iterações
└─ fontes/                        ← PDFs originais (não são usados em runtime)
   ├─ fisica/                     ← fichas e diapositivos de Fundamentos de Física
   └─ algebra/                    ← teoria, folhas TP e guião de ALGAE
```

### Duas disciplinas no mesmo motor

O motor é o mesmo; o que muda é o conjunto de módulos. `window.CURSO` (Física) e `window.ALGEBRA.modulos`
(Álgebra) são reunidos numa lista única (`flat`), com a disciplina marcada em cada capítulo, e a disciplina ativa
fica em `localStorage` (`ff-tutor-subject`).

- Os `id` de capítulo são prefixados por disciplina (`c4-3` na Física, `a1-2` na Álgebra), pelo que progresso,
  revisão espaçada, diagnóstico e marcadores continuam a funcionar sem conflitos.
- As rotas não mudam (`#/capitulo/a1-2`, `#/formulario`, `#/revisao`, `#/treino`, `#/diagnostico`,
  `#/competencias`): abrir um
  capítulo da outra disciplina muda-a automaticamente.
- Os mapas auxiliares (`RESPOSTAS`, `CONDICOES`, `CHECKPOINTS`, `TAGS`, `DIAGNOSTICO`) são **um só**, com chaves
  `capítulo::índice`; os ficheiros de dados usam `Object.assign` para se juntarem em vez de se substituírem, pelo
  que a ordem de carregamento não é crítica.
- O progresso global, a barra lateral, o formulário, o treino e o diagnóstico mostram apenas a disciplina ativa.

### Mapa dos módulos (Física)

| Módulo | Capítulos | Fonte principal |
|---|---|---|
| 0 · Introdução à Física | 2 | `Introducao à Física.pdf` |
| 1 · Grandezas, Unidades e Dimensões | 4 | `Grandezas Físicas (1).pdf`, F1 |
| 2 · Cálculo Vetorial | 4 | `Revisão Cálculo Vetorial (1).pdf`, F1 |
| 3 · Cinemática da Partícula | 6 | F2 |
| 4 · Dinâmica da Partícula | 4 | F3 |
| 5 · Trabalho e Energia | 5 | `Trabalho&Energia.pdf`, F5 |
| 6 · Sistemas de Partículas, Impulso e Choques | 4 | `Sistemas Partículas - Impulso - Choques (1).pdf`, F4 |
| 7 · Dinâmica do Corpo Rígido | 5 | `Dinâmica Corpo Rigido.pdf`, F6 |

### Mapa dos módulos (Álgebra Linear)

| Módulo | Estado | Fonte principal |
|---|---|---|
| 1 · Matrizes | **completo** (5 capítulos, 14 exercícios) | `talga_t_v6.2_ToPrint.pdf` (cap. 1), `talga_tp_v6.2_per_res.pdf` (cap. 1) |
| 2 · Determinantes | **completo** (4 capítulos, 12 exercícios) | teoria cap. 2, TP cap. 2 |
| 3 · Sistemas de Equações Lineares | **completo** (4 capítulos, 12 exercícios) | teoria cap. 3, TP cap. 3 |
| 4 · Espaços Vetoriais | **completo** (4 capítulos, 11 exercícios) | teoria cap. 4, TP cap. 4 |
| 5 · Valores e Vetores Próprios | **completo** (4 capítulos, 10 exercícios) | teoria cap. 5, TP cap. 5 |
| 6 · Geometria Analítica | **completo** (5 capítulos, 12 exercícios) | teoria cap. 6, TP cap. 6 |

O módulo 1 segue a ordem do programa oficial e mantém as convenções do documento da unidade curricular:
`|A|` para determinante, `Aᵀ` para transposta, `car(A)` para característica, `fer(A)` para a forma de escada
reduzida, `tr(A)` para traço e `λ(A)` para o espetro. As resoluções indicam sempre a fonte (`TALGA TP — cap. 1, ex. N`).

O treino de álgebra tem dois separadores próprios (`#/treino` e `#/treino/vf`): **próximo passo** (escolher a
operação elementar que faz sentido a seguir) e **verdadeiro/falso** (com justificação ou contraexemplo).

---

## Como acrescentar conteúdo

### 1. Novo capítulo

Basta adicionar um objeto ao array `capitulos` do módulo respetivo em `assets/js/data/moduloX-*.js`:

```js
{
  id: "c1-5",                  // único, usado no URL (#/capitulo/c1-5)
  numero: "1.5",
  titulo: "Algarismos significativos",
  resumo: "Uma frase que aparece no índice.",
  secoes: [
    { titulo: "Ideia-chave", html: "<p>Texto com <strong>HTML</strong>.</p>" }
  ],
  formulas: [
    { nome: "Nome da fórmula", expr: "<i>x</i> = <i>v t</i>", onde: "legenda dos símbolos" }
  ],
  exemplos: [
    { titulo: "Exemplo", enunciado: "<p>Enunciado…</p>", passos: ["Passo 1", "Passo 2"], resultado: "<span class=\"math\"><i>x</i> = 5 m</span>" }
  ],
  exercicios: [
    { nivel: "Básico", enunciado: "<p>…</p>", solucao: "<p>…</p>", fonte: "Ficha F1 — prob. 1.1" }
  ]
}
```

Os campos `nivel` aceites são `"Básico"`, `"Intermédio"` e `"Avançado"` (controlam a cor da etiqueta).

#### Resposta numérica (verificação automática)

As respostas não ficam nos exercícios: vivem em [`assets/js/data/respostas.js`](./assets/js/data/respostas.js),
com a chave `<id do capítulo>::<índice do exercício>` (índice começa em **0**):

```js
window.RESPOSTAS = {
  "c4-3::0": [
    { rot: "a", v: 1.60, u: "m/s²" },              // rótulo, valor, unidade
    { rot: "F", v: 2.2, u: "N", tol: 0.01 }        // tolerância relativa opcional (default 2 %)
  ]
};
```

O campo aceita vírgula decimal, notação científica (`2,0 × 10^6`, `2e6`) e sinal negativo.
Exercícios sem entrada simplesmente não mostram a caixa de verificação.

#### Dicas por exercício

Em **Física**, por defeito a *Dica 1* lista as ferramentas (nomes das fórmulas do capítulo) e a *Dica 2* mostra as
expressões dessas fórmulas. Se quiseres uma dica específica, acrescenta ao exercício:

```js
dicas: ["<p>Começa por identificar as forças no bloco.</p>", "<p>Usa ΣF = ma nos dois eixos.</p>"]
```

Em **Álgebra** as dicas vão por **três níveis** e vêm de
[`assets/js/data/algebra-dicas.js`](./assets/js/data/algebra-dicas.js) (nunca do formulário do capítulo, que daria
uma lista de expressões em vez de um plano):

| Nível | Pergunta a que responde |
|---|---|
| `r` — Dica 1 | **O que reconhecer**: que tipo de pedido é este e o que decide a resposta |
| `m` — Dica 2 | **Como montar**: a matriz/sistema/equação concreta a escrever |
| `e` — Dica 3 | **Onde se erra**: a armadilha típica daquele procedimento |

Há um guia por capítulo (chave `"a4-3"`) e, quando o procedimento geral não se aplica (verdadeiro/falso, provas,
casos especiais), uma exceção por exercício (chave `"a1-1::1"`, índice do exercício a começar em **0**):

```js
window.DICAS_ALG = Object.assign(window.DICAS_ALG || {}, {
  "a4-3": { r: "<p>LI ⇔ car(M) = nº de vetores.</p>", m: "<p>Monta a matriz…</p>", e: "<p>…</p>" },
  "a4-3::1": { r: "…", m: "…", e: "…" }   // exceção para o exercício 2 do capítulo
});
```

O `verificar.mjs` exige os três níveis em todos os capítulos de álgebra.

#### Confirma tu mesmo e Como se justifica (Álgebra)

Em Álgebra a resposta raramente é um número, por isso a caixa «Verifica a tua resposta» (tolerância 2 %) não chega.
Dois complementos vivem em [`assets/js/data/algebra-confirma.js`](./assets/js/data/algebra-confirma.js):

- **`CONFIRMA_ALG`** — lista de verificação <em>estrutural</em>, sempre visível em cada exercício: espetro →
  `Σλ = tr(A)` e `Πλ = |A|`; base → «tem `dim(F)` vetores? são LI? pertencem a F?»; sistema → substituir a
  solução nas equações originais; inversa → `A·A⁻¹ = I`. Há um valor por defeito por capítulo (`"a5-1"`) e
  exceções com os números concretos do exercício (`"a5-1::0"`).
- **`JUSTIFICA_ALG`** — esqueleto de demonstração para os exercícios «mostre que» e de verdadeiro/falso:
  `{ passos: [ … ], armadilha: "…" }`, mostrado pelo botão **Justificar** antes da resolução completa.
  O campo `armadilha` regista as justificações inválidas típicas («provei com um exemplo», «vê-se que é
  perpendicular»).

O `verificar.mjs` exige uma lista com pelo menos 2 pontos em **todos** os exercícios de álgebra e, para cada
esqueleto, 3 passos e uma armadilha.

#### Condições de aplicação de uma fórmula

As 227 fórmulas (144 de Física, 83 de Álgebra) têm uma nota de aplicação (quando usar e quando **não** usar), guardada em
[`assets/js/data/condicoes.js`](./assets/js/data/condicoes.js) pela chave `<id do capítulo>::<índice da fórmula>`
(índice começa em **0**, na ordem do array `formulas`):

```js
window.CONDICOES = {
  "c3-6::5": "Só com chegada à mesma altura do lançamento e sem arrasto. Em plano inclinado ou cesto, resolve y(t)."
};
```

Aparece no formulário do capítulo, no formulário global e na pesquisa (o texto também é pesquisável).

#### Checkpoint de uma secção

Uma pergunta de escolha múltipla no fim da secção, com feedback imediato. Chave `<id do capítulo>::<índice da secção>`
(índice começa em **0**):

```js
window.CHECKPOINTS = {
  "c4-3::0": {
    q: "Enquanto o corpo está parado, a força de atrito estático…",
    opts: ["é sempre μeN", "pode ser menor que μeN", "é sempre nula"],
    a: 1,                                   // índice da opção correta
    fb: "Ajusta-se até ao máximo μeN, que só ocorre na iminência de deslizar."
  }
};
```

Ao acertar, a explicação substitui o aviso; ao errar, pode tentar outra vez. Todas as 143 secções têm checkpoint.

#### Etiquetas de situação

Cada problema tem 2–4 etiquetas (sistema, princípio e conceito) em
[`assets/js/data/tags.js`](./assets/js/data/tags.js), pela chave `<id do capítulo>::<índice do exercício>`:

```js
window.TAGS = {
  "c4-3::0": ["atrito", "plano inclinado", "2 corpos", "Newton"]
};
```

As etiquetas aparecem sob o enunciado como etiquetas clicáveis — clicar preenche a pesquisa com essa
etiqueta — e entram no índice de pesquisa, pelo que “plano inclinado com atrito” encontra os problemas
mesmo sem saber o capítulo.

### Treino de diagramas de corpo livre

A página **Treino** (`#/treino`) tem dois separadores: *Diagramas de corpo livre* (`#/treino`) e *Gráficos de
movimento* (`#/treino/graficos`).

**Diagramas de corpo livre** — 8 cenários (mesa, mesa com atrito, plano inclinado, bloco suspenso,
loop, pêndulo cónico, curva plana e dois blocos). Em cada um escolhes **só** as forças que atuam no corpo
indicado:

- ao errar, recebes apenas a contagem (“faltam 2 forças e sobra 1”), para pensares de novo;
- à segunda tentativa, as opções em falta e a mais ficam assinaladas;
- ao acertar, aparece a explicação e o cenário fica concluído.

Os cenários estão em [`assets/js/data/treino.js`](./assets/js/data/treino.js); as cenas (SVG **sem** setas de
força, para não dar a resposta) estão em [`assets/js/figures.js`](./assets/js/figures.js) (`FIG.cenaMesa`,
`FIG.cenaRampa`, `FIG.cenaSuspenso`, `FIG.cenaLoop`, `FIG.cenaPendulo`, `FIG.cenaCurva`, `FIG.cenaDoisBlocos`).

**Gráficos de movimento** — 8 itens sobre os gráficos *v*(*t*), *x*(*t*) e *a*(*t*): declive como aceleração ou
velocidade, área com sinal como Δ*x* ou Δ*v*, deslocamento vs. distância, instante em que *v* = 0 no máximo de
*x*(*t*) e sentido negativo do movimento. Cada item tem 2–4 opções; ao escolher, o feedback é imediato:

- opção errada: fica marcada a vermelho com “Ainda não. Relê o gráfico e tenta outra vez.” (as restantes continuam
  disponíveis);
- opção certa: fica a verde, bloqueia as opções, mostra a explicação e soma um ponto ao contador “x de 8”.

Os itens estão em [`assets/js/data/graficos.js`](./assets/js/data/graficos.js) e as figuras neutras (eixos e linhas,
sem legendas de resposta) em [`assets/js/figures.js`](./assets/js/figures.js) (`FIG.grV1`, `FIG.grV2`, `FIG.grX1`,
`FIG.grA1`). Para acrescentar um item: `{ id, q, figura: FIG.x, opts: [...], a: índiceCorreto, fb: "explicação" }` —
`verificar.mjs` confirma que o índice aponta para uma opção existente.

### Diagnóstico por módulo

O menu **Diagnóstico** (`#/diagnostico`) tem um teste curto por módulo — 72 perguntas conceptuais no total, 5 por
módulo, cada uma ligada ao capítulo onde a matéria é explicada.

O funcionamento é **deliberadamente diferente** dos checkpoints e do treino:

| | Checkpoint / treino | Diagnóstico |
|---|---|---|
| Feedback | imediato, por tentativa | só no fim, pergunta a pergunta |
| Objetivo | aprender e corrigir | medir o que está consolidado |
| Efeito | fica no progresso dos exercícios | guardado à parte, não conta para o progresso |

Ao escolher uma opção, nada é revelado; o botão **Ver resultado** só ativa quando todas as perguntas têm resposta. O
relatório mostra a pontuação, uma classificação (*Frágil* abaixo de 60 %, *Em consolidação* até 90 %, *Sólido* acima),
a resposta certa e a explicação de cada pergunta, e um **próximo passo** com ligações aos capítulos a rever. O
resultado fica guardado no browser (chave `ff-tutor-diag-v1`), pelo que a página inicial do diagnóstico mostra a
última pontuação e há quantos dias foi. **Repetir o diagnóstico** recomeça do zero.

As perguntas estão em [`assets/js/data/diagnostico.js`](./assets/js/data/diagnostico.js), na forma
`window.DIAGNOSTICO.m4 = [{ q, opts, a, cap, fb }, …]` — `cap` é o capítulo a que a pergunta se refere e `a` é o
índice da opção correta. `verificar.mjs` confirma módulos, número de opções, índice da resposta, explicação e se o
capítulo indicado pertence mesmo àquele módulo.

### 2. Notação matemática

Não há MathJax/KaTeX: as fórmulas são HTML + CSS, para funcionar offline.

| Efeito | Marcação |
|---|---|
| Itálico de grandeza | `<i>v</i>` |
| Expoente / índice | `v<sup>2</sup>`, `v<sub>0</sub>` |
| Fração | `<span class="frac"><span class="num">Δx</span><span class="den">Δt</span></span>` |
| Vetor (seta) | `<span class="vec">F</span>` |
| Bloco de fórmula | envolver em `<span class="math">…</span>` |
| Unidades | texto normal (`m/s`), sem itálico |
| Matriz | `MAT([["1","2"],["0","1"]])` |
| Matriz ampliada | `MAT([["1","2","|","1","0"], …])` — o `"|"` desenha a barra |
| Coluna | `MATV(["1","2"])` |
| Sistema de equações | `SYS([["x₁","+ x₂","= 2"], ["x₁","+ x₃","= 2"]])` — alinha as colunas e desenha a chaveta |

As quatro últimas linhas usam [`assets/js/matrizes.js`](./assets/js/matrizes.js), que é carregado antes dos dados
(tal como `figures.js`). Não é preciso escrever tabelas HTML à mão: os helpers alinham as colunas e desenham os
parênteses retos e a chaveta.

### 3. Novo módulo

Cria `assets/js/data/modulo8-….js` com

```js
window.CURSO = window.CURSO || [];
window.CURSO.push({ id: "m8", numero: "8", titulo: "…", subtitulo: "…", icone: "🔭", capitulos: [ … ] });
```

e acrescenta a linha `<script src="assets/js/data/modulo8-….js"></script>` em `index.html`, **antes** de `app.js`.

Depois há que preencher os ficheiros de dados auxiliares, porque `verificar.mjs` os exige: condições de aplicação
(`condicoes.js`), checkpoints por secção (`checkpoints.js`), etiquetas dos exercícios (`tags.js`) e as perguntas do
diagnóstico do módulo (`diagnostico.js`).

Para **Álgebra** o processo é o mesmo, mas os dados vão para ficheiros `algebra-*.js` e o módulo entra em
`window.ALGEBRA.modulos` (não em `window.CURSO`):

```js
window.ALGEBRA.modulos.push({ id: "am2", numero: "2", titulo: "Determinantes", icone: "▧", capitulos: [ … ] });
```

Os `id` de capítulo têm de ser únicos entre disciplinas — usa o prefixo da disciplina (`a2-1`, `a2-2`, …). Ao
preencher as condições, checkpoints, etiquetas, respostas, treino e diagnóstico, acrescenta as chaves aos ficheiros
`algebra-condicoes.js`, `algebra-checkpoints.js`, `algebra-tags.js`, `algebra-respostas.js`, `algebra-treino.js` e
`algebra-diagnostico.js` (todos usam `Object.assign`, portanto basta juntar entradas). Por fim, acrescenta o novo
`<script>` em `index.html`. A lista `ALGEBRA.aPreparar` em `algebra-modulo1.js` está hoje vazia (todos os módulos do
programa estão completos) e serve para anunciar módulos futuros não implementados.

### 4. Figuras

As figuras são **SVG gerado por JavaScript** (vetorial: nítido na impressão e adapta-se ao tema claro/escuro).
Estão em `assets/js/figures.js` e usam-se assim:

```js
// numa secção, exemplo ou exercício
figura: FIG.inclinado()
```

Figuras disponíveis: `componentes`, `soma`, `vtGrafico`, `xtGrafico`, `projetil`, `circular`, `inclinado`,
`forcasPerp`, `elevador`, `atwood`, `mola`, `loop`, `fxGrafico`, `choque`, `impulsoTri`, `barra`,
`roldanaDupla`, `discoForca`, `rolamento` (Física) e `autovetores`, `retaPlano`, `conicas` (Álgebra).

Para criar uma nova, acrescenta uma função a `FIG` que componha as primitivas (`L`, `A`, `T`, `C`, `R`, `POLY`,
`PATH`, `DL`, `dim`, `ground`, `arcPath`, `SB`) e devolva `fig(conteudo, { caption, alt, vb })`.

---

## Verificação rápida

Um script de validação (Node) confirma que todos os capítulos têm secções, fórmulas, exemplos e exercícios, que os `id`
são únicos, que o HTML está balanceado e que as chaves de `respostas.js` apontam para exercícios existentes, com
valores numéricos válidos. Exemplo de uso:

```powershell
node verificar.mjs
```

*(Mantido fora da pasta do site para não ser carregado pelo browser.)*
