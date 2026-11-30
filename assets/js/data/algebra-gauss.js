/* Escalonamento guiado: cada exercício tem uma matriz e a sequência de operações elementares
   que a leva a uma forma de escada. As matrizes intermédias são calculadas — não são escritas à mão.
   Passo: { op: texto, tipo: "soma"|"troca"|"escala", alvo, fonte, k, porque }
     soma   → ℓ_alvo ← ℓ_alvo + k·ℓ_fonte
     troca  → ℓ_alvo ↔ ℓ_fonte
     escala → ℓ_alvo ← k·ℓ_alvo */
window.GAUSS_ALG = [
  {
    id: "g1",
    titulo: "Sistema 3×3 com solução única",
    nota: "Pivôs 1, 2 e 3 — no fim lê-se car(A) = 3 e o sistema é possível e determinado.",
    matriz: [[1, 2, 3], [2, 5, 3], [1, 0, 8]],
    passos: [
      { op: "ℓ₂ ← ℓ₂ − 2ℓ₁", tipo: "soma", alvo: 1, fonte: 0, k: -2,
        porque: "O pivô em (1,1) vale 1: usa-se a linha 1 para anular o 2 da linha 2." },
      { op: "ℓ₃ ← ℓ₃ − ℓ₁", tipo: "soma", alvo: 2, fonte: 0, k: -1,
        porque: "Falta o 1 da linha 3 na primeira coluna — mesma linha 1 como referência." },
      { op: "ℓ₃ ← ℓ₃ + 2ℓ₂", tipo: "soma", alvo: 2, fonte: 1, k: 2,
        porque: "O novo pivô está em (2,2) e vale 1: somar 2× a linha 2 anula o −2 da linha 3." }
    ],
    erradas: ["ℓ₁ ← ℓ₁ − 2ℓ₂", "trocar ℓ₁ com ℓ₃", "ℓ₂ ← ℓ₂ + ℓ₁"]
  },
  {
    id: "g2",
    titulo: "Duas linhas dependentes",
    nota: "A segunda linha é o dobro da primeira: no fim sobra uma linha de zeros.",
    matriz: [[1, -1, 2], [2, -2, 4], [3, 0, 1]],
    passos: [
      { op: "ℓ₂ ← ℓ₂ − 2ℓ₁", tipo: "soma", alvo: 1, fonte: 0, k: -2,
        porque: "A linha 2 é 2× a linha 1: a operação mostra isso mesmo — fica uma linha de zeros." },
      { op: "ℓ₃ ← ℓ₃ − 3ℓ₁", tipo: "soma", alvo: 2, fonte: 0, k: -3,
        porque: "Agora anula-se o 3 da linha 3 com a mesma linha 1." },
      { op: "trocar ℓ₂ com ℓ₃", tipo: "troca", alvo: 1, fonte: 2, k: 1,
        porque: "A linha nula desce para o fim: é a forma de escada (os zeros vão para baixo)." }
    ],
    erradas: ["ℓ₁ ← ℓ₁ − ℓ₂", "ℓ₃ ← ℓ₃ + ℓ₂", "ℓ₁ ← 3ℓ₁"]
  },
  {
    id: "g3",
    titulo: "Pivô a normalizar",
    nota: "Primeiro normaliza-se o pivô (tipo II), só depois se eliminam os de baixo (tipo III).",    matriz: [[3, 6, 9], [2, 5, 7], [1, 4, 6]],
    passos: [
      { op: "ℓ₁ ← ⅓ℓ₁", tipo: "escala", alvo: 0, fonte: 0, k: 1 / 3,
        porque: "O pivô vale 3: normaliza-se a 1 antes de eliminar (senão aparecem frações nas outras linhas)." },
      { op: "ℓ₂ ← ℓ₂ − 2ℓ₁", tipo: "soma", alvo: 1, fonte: 0, k: -2,
        porque: "Com o pivô a 1, anula-se o 2 da linha 2." },
      { op: "ℓ₃ ← ℓ₃ − ℓ₁", tipo: "soma", alvo: 2, fonte: 0, k: -1,
        porque: "E o 1 da linha 3, com a mesma referência." },
      { op: "ℓ₃ ← ℓ₃ − 2ℓ₂", tipo: "soma", alvo: 2, fonte: 1, k: -2,
        porque: "O pivô em (2,2) vale 1: anula-se o 2 da linha 3." }
    ],
    erradas: ["ℓ₁ ← 3ℓ₁", "ℓ₂ ← ℓ₂ + 2ℓ₁", "trocar ℓ₁ com ℓ₂"]
  },
  {
    id: "g4",
    titulo: "Pivô em falta na primeira linha",
    nota: "Se a entrada (1,1) é 0, começa-se por trocar linhas — é a operação de tipo I.",
    matriz: [[0, 1, 2], [2, 3, 1], [4, 1, 0]],
    passos: [
      { op: "trocar ℓ₁ com ℓ₂", tipo: "troca", alvo: 0, fonte: 1, k: 1,
        porque: "Em (1,1) está 0: sem entrada não nula não há pivô, por isso troca-se com uma linha que tenha." },
      { op: "ℓ₃ ← ℓ₃ − 2ℓ₁", tipo: "soma", alvo: 2, fonte: 0, k: -2,
        porque: "Com o pivô 2 em (1,1), anula-se o 4 da linha 3." },
      { op: "ℓ₃ ← ℓ₃ + 5ℓ₂", tipo: "soma", alvo: 2, fonte: 1, k: 5,
        porque: "O pivô em (2,2) vale 1: somar 5× a linha 2 anula o −5 da linha 3." }
    ],
    erradas: ["ℓ₁ ← ℓ₁ + ℓ₂", "ℓ₂ ← ℓ₂ + 2ℓ₃", "ℓ₁ ← 0ℓ₁"]
  }
];
