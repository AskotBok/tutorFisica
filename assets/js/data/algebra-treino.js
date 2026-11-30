/* Treino de álgebra — dois tipos de exercício:
   procedimentos: dada a matriz, escolher a próxima operação elementar;
   vf: verdadeiro/falso com justificação. */

window.TREINO_ALG = {
  procedimentos: [
    {
      id: "p-fer-1",
      q: "A matriz já está em forma de escada. Qual é o passo seguinte para obter a forma reduzida?",
      matriz: [["1", "2", "0"], ["0", "1", "3"]],
      opts: ["ℓ₁ ← ℓ₁ − 2ℓ₂", "ℓ₂ ← ℓ₂ − 3ℓ₁", "Trocar ℓ₁ com ℓ₂"],
      a: 0,
      fb: "Na forma reduzida o pivô da 2.ª linha tem de ser o único não nulo da sua coluna: somar a ℓ₁ o simétrico de 2ℓ₂ anula o 2. Trocar linhas estragaria a escada."
    },
    {
      id: "p-fer-2",
      q: "Para começar a reduzir, qual é a operação mais direta?",
      matriz: [["2", "1"], ["0", "1"]],
      opts: ["ℓ₁ ← ½ℓ₁", "ℓ₂ ← ℓ₂ − ℓ₁", "Não é preciso fazer nada"],
      a: 0,
      fb: "O pivô tem de valer 1: multiplica-se a linha por ½ (operação de tipo II, com escalar ≠ 0). Só depois se limpam as colunas."
    },
    {
      id: "p-fer-3",
      q: "Falta o pivô da segunda coluna valer 1. Qual é a operação?",
      matriz: [["1", "0", "3"], ["0", "2", "4"]],
      opts: ["ℓ₂ ← ½ℓ₂", "ℓ₁ ← ℓ₁ − 3ℓ₂", "ℓ₂ ← ℓ₂ + ℓ₁"],
      a: 0,
      fb: "O pivô é o 2: multiplica-se a linha por ½ para o tornar 1. Só então se anulam os elementos acima dele."
    },
    {
      id: "p-fer-4",
      q: "Primeiro passo para pôr X em forma de escada:",
      matriz: [["1", "1", "0"], ["1", "0", "1"]],
      opts: ["ℓ₂ ← ℓ₂ − ℓ₁", "ℓ₁ ← ℓ₁ − ℓ₂", "ℓ₂ ← 2ℓ₂"],
      a: 0,
      fb: "Abaixo do pivô 1 da primeira coluna há um 1: subtrai-se a linha 1 à linha 2. Ficaria [0 −1 1], com o pivô da 2.ª linha à direita."
    },
    {
      id: "p-fer-5",
      q: "A matriz não tem pivô na primeira coluna. O que se faz?",
      matriz: [["0", "1"], ["1", "0"]],
      opts: ["Trocar ℓ₁ com ℓ₂ (operação de tipo I)", "ℓ₁ ← 0·ℓ₁", "Multiplicar ℓ₂ por −1"],
      a: 0,
      fb: "Troca-se a ordem das linhas para trazer um pivô para a primeira posição. Multiplicar uma linha por 0 não é operação elementar (o tipo II exige escalar ≠ 0)."
    },
    {
      id: "p-det-1",
      q: "Para calcular este determinante, qual é o desenvolvimento mais económico?",
      matriz: [["1", "0", "3", "0"], ["2", "1", "0", "4"], ["0", "0", "5", "0"], ["7", "0", "0", "2"]],
      opts: [
        "Laplace pela 3.ª linha (só tem um elemento não nulo)",
        "Regra de Sarrus aplicada às quatro colunas",
        "Leibniz: somar todas as 24 parcelas"
      ],
      a: 0,
      fb: "A 3.ª linha só tem o 5: sobra um único determinante 3×3. Sarrus não vale para ordem 4."
    },
    {
      id: "p-det-2",
      q: "Para calcular |A| com A triangular 4×4, o passo mais eficiente é…",
      matriz: [["2", "−1", "3", "5"], ["0", "1", "2", "3"], ["0", "0", "−10", "−12"], ["0", "0", "0", "3"]],
      opts: [
        "Multiplicar os elementos da diagonal: 2·1·(−10)·3",
        "Desenvolver por Laplace pela primeira linha",
        "Aplicar Sarrus"
      ],
      a: 0,
      fb: "Numa triangular o determinante é o produto da diagonal: −60. É o atalho que a redução a triangular permite usar."
    },
    {
      id: "p-sys-1",
      q: "Sistema [A|b] já em escada. Qual é o passo seguinte?",
      matriz: [["1", "1", "0", "|", "2"], ["0", "1", "−1", "|", "0"], ["0", "0", "1", "|", "1"]],
      opts: [
        "Resolver de baixo para cima: x₃ = 1, x₂ = 1, x₁ = 1",
        "Multiplicar a última linha por 0",
        "Concluir que é impossível por haver zeros"
      ],
      a: 0,
      fb: "Três pivôs em três incógnitas: SPD. Substitui-se de baixo para cima (MeSTaF) e obtém-se CS = {(1, 1, 1)}."
    },
    {
      id: "p-sys-2",
      q: "A última linha ficou [0 0 0 | 4]. O que se conclui?",
      matriz: [["1", "2", "1", "|", "3"], ["0", "1", "1", "|", "2"], ["0", "0", "0", "|", "4"]],
      opts: [
        "O sistema é impossível: 0 = 4 é contradição",
        "O sistema é possível e indeterminado",
        "Falta apenas dividir a última linha por 4"
      ],
      a: 0,
      fb: "A equação 0x₁ + 0x₂ + 0x₃ = 4 é falsa. car(A) = 2 < car([A|b]) = 3, logo SI."
    },
    {
      id: "p-sys-3",
      q: "O sistema é quadrado com |A| ≠ 0. Qual é a conclusão imediata?",
      matriz: [["3", "1"], ["2", "4"]],
      opts: [
        "SPD para qualquer segundo membro",
        "SPI, porque há duas incógnitas",
        "É preciso calcular o CS para saber"
      ],
      a: 0,
      fb: "|A| = 12 − 2 = 10 ≠ 0, logo car(A) = 2 = n e a solução é única, independentemente de b."
    },
    {
      id: "p-sub-1",
      q: "F = {(x,y,z) : x + y + z = 1}. Qual é o passo decisivo para decidir se é subespaço?",
      matriz: [["1", "1", "1", "|", "1"]],
      opts: [
        "Testar o vetor nulo: 0 + 0 + 0 = 1 é falso",
        "Contar as incógnitas",
        "Calcular a característica da matriz dos coeficientes"
      ],
      a: 0,
      fb: "Não passa na origem: (0,0,0) não pertence. É um plano paralelo ao plano pela origem, não um subespaço."
    },
    {
      id: "p-base-1",
      q: "Em ℝ³, quatro vetores (v₁, v₂, v₃, v₄) com car(M) = 3. O que se conclui?",
      matriz: [["1", "0", "0"], ["0", "1", "0"], ["0", "0", "1"], ["1", "1", "0"]],
      opts: [
        "Geram ℝ³ mas são LD",
        "São uma base de ℝ³",
        "Não geram ℝ³"
      ],
      a: 0,
      fb: "característica 3 = dim ℝ³ ⇒ geram; mas 4 vetores em ℝ³ são sempre dependentes, logo não são base."
    },
    {
      id: "p-lambda-1",
      q: "A = [[2,0],[0,3]]. Qual é o próximo passo para os valores próprios?",
      matriz: [["2", "0"], ["0", "3"]],
      opts: [
        "Como é triangular, o espetro é a diagonal: {2, 3}",
        "Calcular |A| e concluir que não há valores próprios",
        "Inverter a matriz primeiro"
      ],
      a: 0,
      fb: "Numa triangular (ou diagonal) o polinómio é Π(λ) = (2−λ)(3−λ): o espetro lê-se na diagonal."
    },
    {
      id: "p-diag-1",
      q: "Uma matriz 3×3 tem λ = 2 duplo com dim E(2) = 1 e λ = 5 simples. É diagonalizável?",
      matriz: [["2", "1", "0"], ["0", "2", "0"], ["0", "0", "5"]],
      opts: [
        "Não: só há 2 vetores próprios independentes (1 + 1)",
        "Sim, porque 2 é valor próprio",
        "Sim, porque tem valores próprios distintos"
      ],
      a: 0,
      fb: "Soma das dimensões dos espaços próprios = 1 + 1 = 2 < 3. Faltam vetores próprios, logo não é diagonalizável."
    },
    {
      id: "p-plan-1",
      q: "Plano que passa em A e tem diretores u e v. Qual é o passo para a equação cartesiana?",
      matriz: [["1", "2", "3"], ["3", "2", "3"]],
      opts: [
        "Calcular n = u × v e usar n·(P − A) = 0",
        "Somar u + v e usar como normal",
        "Calcular u·v e usar como normal"
      ],
      a: 0,
      fb: "A normal é o produto externo dos diretores. u + v é um diretor (não uma normal) e u·v é um número."
    }
  ],
  vf: [
    {
      id: "v-ab",
      q: "Se AB está definido, então BA também está definido.",
      v: false,
      fb: "Se A é 2×3 e B é 3×4, AB é 2×4 mas BA é (3×4)(2×3) — o 4 não coincide com o 2. Um dos produtos pode existir sem o outro."
    },
    {
      id: "v-comm",
      q: "Duas matrizes quadradas da mesma ordem comutam sempre.",
      v: false,
      fb: "Contraexemplo com [[1,2],[0,1]] e [[2,0],[3,1]]: AB = [[8,2],[3,1]] e BA = [[2,4],[3,7]]."
    },
    {
      id: "v-tr",
      q: "Para matrizes quadradas da mesma ordem tem-se tr(AB) = tr(BA).",
      v: true,
      fb: "É a ciclicidade do traço: a soma dos elementos diagonais de AB depende só dos produtos a_ik b_ki, que é a mesma lista em BA."
    },
    {
      id: "v-sim",
      q: "O produto de duas matrizes simétricas da mesma ordem é sempre simétrico.",
      v: false,
      fb: "(AB)ᵀ = BᵀAᵀ = BA, e BA ≠ AB em geral. Exemplo: [[1,1],[1,2]]·[[1,1],[1,3]] = [[2,4],[3,7]], não simétrica."
    },
    {
      id: "v-inv",
      q: "Se A e B são invertíveis, então A + B é invertível.",
      v: false,
      fb: "Com A = I₂ e B = −I₂ tem-se A + B = 0, que não é invertível. A soma de invertíveis pode ser singular."
    },
    {
      id: "v-car",
      q: "Uma matriz quadrada de ordem 4 com car(A) = 4 é invertível.",
      v: true,
      fb: "car(A) = n significa n pivôs, logo fer(A) = I₄ — e isso é equivalente a existir inversa."
    },
    {
      id: "v-det-soma",
      q: "Para matrizes quadradas da mesma ordem, |A + B| = |A| + |B|.",
      v: false,
      fb: "Só o produto tem regra (|AB| = |A||B|). Com A = I₂ e B = −I₂: |A+B| = 0 mas |A| + |B| = 2."
    },
    {
      id: "v-det-k",
      q: "Se A é de ordem 3, então |2A| = 2|A|.",
      v: false,
      fb: "|kA| = kⁿ|A| com n = 3: |2A| = 8|A|. O fator multiplica cada uma das três linhas."
    },
    {
      id: "v-homog",
      q: "Um sistema homogéneo quadrado com |A| = 0 tem soluções além da nula.",
      v: true,
      fb: "|A| = 0 ⇒ car(A) < n ⇒ há variáveis livres; o conjunto-solução é um subespaço de dimensão ≥ 1."
    },
    {
      id: "v-car-sistema",
      q: "Se car(A) < car([A|b]), o sistema é possível e indeterminado.",
      v: false,
      fb: "É impossível: a diferença significa que apareceu uma linha [0 … 0 | c] com c ≠ 0, ou seja uma contradição."
    },
    {
      id: "v-cramer",
      q: "A regra de Cramer exige que o número de equações iguale o número de incógnitas.",
      v: true,
      fb: "Cramer usa |A|, que só existe para matrizes quadradas, e exige |A| ≠ 0."
    },
    {
      id: "v-sub",
      q: "Todo o subconjunto não vazio de ℝⁿ é subespaço vetorial.",
      v: false,
      fb: "É preciso fechar para a soma e para o produto por escalar. {(1,1)} ⊂ ℝ² é não vazio mas 2(1,1) = (2,2) sai do conjunto."
    },
    {
      id: "v-dim",
      q: "Um subespaço de ℝ⁴ pode ter dimensão 5.",
      v: false,
      fb: "A dimensão de um subespaço nunca excede a do espaço que o contém: dim ≤ 4 em ℝ⁴."
    },
    {
      id: "v-lambda",
      q: "Se 0 é valor próprio de A, então A não é invertível.",
      v: true,
      fb: "Av = 0 com v ≠ 0 significa que o núcleo não é trivial: car(A) < n, logo A é singular."
    },
    {
      id: "v-eig-soma",
      q: "A soma de dois vetores próprios associados ao mesmo λ é sempre um vetor próprio de λ.",
      v: true,
      fb: "E(λ) é um subespaço, logo é fechado para a soma. (Atenção: se a soma der 0, o resultado não conta como vetor próprio.)"
    },
    {
      id: "v-diag-distintos",
      q: "Uma matriz com n valores próprios distintos pode não ser diagonalizável.",
      v: false,
      fb: "Valores próprios distintos garantem n vetores próprios independentes: é sempre diagonalizável."
    },
    {
      id: "v-cross",
      q: "u × v é perpendicular a u e a v.",
      v: true,
      fb: "É a propriedade que se usa para obter a normal de um plano definido por dois vetores diretores."
    },
    {
      id: "v-angulo",
      q: "O ângulo entre uma reta e um plano calcula-se com o cosseno entre o diretor da reta e a normal do plano.",
      v: false,
      fb: "Usa-se o SENO entre diretor e normal: o ângulo com a normal é complementar do ângulo com o plano."
    }
  ]
};
