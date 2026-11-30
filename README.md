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
4. **Problemas para resolver**, com a **solução oculta** até clicares em “Revelar solução”

Funcionalidades:

| Funcionalidade | Onde |
|---|---|
| Índice navegável com progresso por módulo | barra lateral / `#/indice` |
| Pesquisa de capítulos, fórmulas e exercícios | campo no topo (atalho `/`) |
| Formulário global com filtro | menu **Formulário** |
| Marcar exercício como resolvido (guardado no browser) | botão em cada problema |
| Tema claro/escuro (respeita o sistema) | botão ◐ |
| Figuras (diagramas, gráficos e esquemas) desenhadas por código | junto à explicação e em exemplos/exercícios |
| Navegação por teclado | `←` / `→` entre capítulos, `Esc` fecha menus |
| Impressão com soluções visíveis | botão **Imprimir** no capítulo |

O progresso é guardado em `localStorage` (chave `ff-tutor-progress-v1`). Podes apagá-lo em *Reiniciar progresso*, na barra lateral.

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
são únicos e que o HTML está balanceado. Exemplo de uso:

```powershell
node verificar.mjs
```

*(Mantido fora da pasta do site para não ser carregado pelo browser.)*
