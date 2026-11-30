# Fundamentos de Física — Tutor interativo

Website de estudo (HTML + CSS + JavaScript puro, **sem dependências**) com **34 capítulos** organizados em 8 módulos,
**113 problemas resolvidos** e um **formulário global** com 144 fórmulas. Todo o conteúdo foi construído a partir dos
12 documentos em [`fontes/`](./fontes).

O plano de implementação e as decisões de arquitetura estão em [IMPLEMENTACAO.md](./IMPLEMENTACAO.md).

---

## Como usar

**Basta abrir [`index.html`](./index.html) com duplo clique.** Não é preciso servidor, `npm install` nem ligação à internet.

Cada capítulo segue sempre a mesma ordem:

1. **Explicação** da matéria
2. **Fórmulas úteis** (formulário do capítulo, com legenda de símbolos)
3. **Exemplos resolvidos** passo a passo
4. **Problemas para resolver**, com **dicas progressivas** (que ferramentas → que equações), **verificação
   numérica da resposta** e a **resolução completa** só quando a pedires
5. **Autoavaliação** por problema: *acertei / quase / errei* e, se bloqueaste, em que fase

Funcionalidades:

| Funcionalidade | Onde |
|---|---|
| Índice navegável com progresso por módulo | barra lateral / `#/indice` |
| Pesquisa de capítulos, fórmulas e exercícios | campo no topo (atalho `/`) |
| Formulário global com filtro | menu **Formulário** |
| Condições de aplicação em cada fórmula (quando usar e quando **não** usar) | formulário do capítulo e global |
| Checkpoints de leitura com feedback imediato | fim de cada secção (143) |
| Etiquetas de situação pesquisáveis (sistema, princípio, conceito) | em cada problema; clicar abre a pesquisa |
| Duas dicas por exercício (geradas do formulário do capítulo; podem ser escritas à mão) | botões **Dica 1 / Dica 2** |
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
│     ├─ data/modulo0…7-*.js      ← conteúdo do curso (um ficheiro por módulo)
│     ├─ data/respostas.js        ← chave de respostas numéricas (“Verifica a tua resposta”)
│     ├─ data/condicoes.js        ← condições de aplicação de cada fórmula
│     ├─ data/checkpoints.js      ← perguntas de verificação por secção
│     ├─ data/tags.js             ← etiquetas de situação dos exercícios
│     └─ app.js                   ← router, render, progresso, busca, tema
├─ IMPLEMENTACAO.md               ← análise e plano por iterações
└─ fontes/                        ← PDFs originais (não são usados em runtime)
```

### Mapa dos módulos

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

#### Dicas por exercício (opcional)

Por defeito, a *Dica 1* lista as ferramentas (nomes das fórmulas do capítulo) e a *Dica 2* mostra as
expressões dessas fórmulas. Se quiseres uma dica específica, acrescenta ao exercício:

```js
dicas: ["<p>Começa por identificar as forças no bloco.</p>", "<p>Usa ΣF = ma nos dois eixos.</p>"]
```

#### Condições de aplicação de uma fórmula

As 144 fórmulas têm uma nota de aplicação (quando usar e quando **não** usar), guardada em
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

### 3. Novo módulo

Cria `assets/js/data/modulo8-….js` com

```js
window.CURSO = window.CURSO || [];
window.CURSO.push({ id: "m8", numero: "8", titulo: "…", subtitulo: "…", icone: "🔭", capitulos: [ … ] });
```

e acrescenta a linha `<script src="assets/js/data/modulo8-….js"></script>` em `index.html`, **antes** de `app.js`.

### 4. Figuras

As figuras são **SVG gerado por JavaScript** (vetorial: nítido na impressão e adapta-se ao tema claro/escuro).
Estão em `assets/js/figures.js` e usam-se assim:

```js
// numa secção, exemplo ou exercício
figura: FIG.inclinado()
```

Figuras disponíveis: `componentes`, `soma`, `vtGrafico`, `xtGrafico`, `projetil`, `circular`, `inclinado`,
`forcasPerp`, `elevador`, `atwood`, `mola`, `loop`, `fxGrafico`, `choque`, `impulsoTri`, `barra`,
`roldanaDupla`, `discoForca`, `rolamento`.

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
