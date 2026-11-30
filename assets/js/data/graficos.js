/* Treino de leitura de gráficos — escolha múltipla com feedback imediato.
   Item: { id, q, figura, opts: [...], a: índice correto, fb: explicação } */
window.GRAFICOS = [
  {
    id: "g-acel",
    q: "Qual é a aceleração entre t = 0 e t = 4 s?",
    figura: FIG.grV1(),
    opts: ["8 m/s²", "2 m/s²", "0,5 m/s²"],
    a: 1,
    fb: "O declive do gráfico v(t) é a aceleração: a = Δv/Δt = 8/4 = 2 m/s²."
  },
  {
    id: "g-dx1",
    q: "Qual é o deslocamento entre t = 0 e t = 8 s?",
    figura: FIG.grV1(),
    opts: ["32 m", "64 m", "48 m"],
    a: 2,
    fb: "Área com sinal: triângulo ½ × 4 × 8 = 16 m mais retângulo 4 × 8 = 32 m → 48 m."
  },
  {
    id: "g-dx2",
    q: "Qual é o deslocamento entre t = 0 e t = 6 s?",
    figura: FIG.grV2(),
    opts: ["10 m", "30 m", "−10 m"],
    a: 0,
    fb: "Somam-se as áreas com sinal: +10 (0–2 s) +10 (2–4 s) −10 (4–6 s) = 10 m."
  },
  {
    id: "g-dist",
    q: "Qual é a distância percorrida entre t = 0 e t = 6 s?",
    figura: FIG.grV2(),
    opts: ["10 m", "30 m", "20 m"],
    a: 1,
    fb: "Distância soma os módulos das áreas: 10 + 10 + 10 = 30 m. Só o deslocamento leva sinal."
  },
  {
    id: "g-vzero",
    q: "Em que instante a velocidade é nula?",
    figura: FIG.grX1(),
    opts: ["t = 4 s", "t = 0 s", "t = 2 s"],
    a: 2,
    fb: "No máximo de x(t) a tangente é horizontal, logo v = 0 (em t = 2 s)."
  },
  {
    id: "g-neg",
    q: "Em que intervalo o movimento é no sentido negativo?",
    figura: FIG.grX1(),
    opts: ["de 2 s a 4 s", "de 0 a 2 s", "depois de 4 s"],
    a: 0,
    fb: "Entre 2 s e 4 s a posição diminui — o declive de x(t) é negativo, logo v < 0."
  },
  {
    id: "g-v3",
    q: "Partindo do repouso, qual é a velocidade em t = 3 s?",
    figura: FIG.grA1(),
    opts: ["12 m/s", "0", "6 m/s"],
    a: 2,
    fb: "A área sob a(t) dá Δv: 2 × 3 = 6 m/s. Como parte do repouso, v(3 s) = 6 m/s."
  },
  {
    id: "g-v6",
    q: "E a velocidade em t = 6 s?",
    figura: FIG.grA1(),
    opts: ["6 m/s", "−6 m/s", "18 m/s"],
    a: 1,
    fb: "No segundo troço Δv = −4 × 3 = −12 m/s; logo v = 6 − 12 = −6 m/s."
  }
];
