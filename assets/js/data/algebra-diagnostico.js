/* Diagnóstico do módulo 1 (Matrizes) — perguntas conceptuais de escolha múltipla. */

window.DIAGNOSTICO = window.DIAGNOSTICO || {};

window.DIAGNOSTICO.am1 = [  {
    q: "A matriz B é do tipo 3×2. Quantos elementos tem?",
    opts: ["5", "6", "9"],
    a: 1,
    cap: "a1-1",
    fb: "É o produto do número de linhas pelo de colunas: 3 × 2 = 6."
  },
  {
    q: "A e B são matrizes quadradas de ordem 2. A expressão AB − BA…",
    opts: [
      "é sempre a matriz nula, porque os produtos têm o mesmo tipo",
      "pode não ser nula, porque AB ≠ BA em geral",
      "não está definida"
    ],
    a: 1,
    cap: "a1-2",
    fb: "Os dois produtos existem e têm o mesmo tipo, mas em geral AB ≠ BA. Só é nula quando as matrizes comutam."
  },
  {
    q: "Para uma matriz quadrada A, a afirmação (AB)ᵀ = BᵀAᵀ…",
    opts: [
      "mantém a ordem dos fatores",
      "inverte a ordem dos fatores, e é essa a fórmula correta",
      "só vale para matrizes simétricas"
    ],
    a: 1,
    cap: "a1-3",
    fb: "A transposta de um produto é o produto das transpostas pela ordem contrária. Sempre."
  },
  {
    q: "Se A é invertível, então (Aᵀ)⁻¹ é igual a…",
    opts: ["(A⁻¹)ᵀ", "Aᵀ", "A⁻¹"],
    a: 0,
    cap: "a1-4",
    fb: "Transpor e inverter comutam: (Aᵀ)⁻¹ = (A⁻¹)ᵀ. É o que permite simplificar expressões com transpostas e inversas encadeadas."
  },
  {
    q: "Uma matriz A de ordem 3 tem fer(A) = I₃. Então car(A) é…",
    opts: ["0", "1", "3"],
    a: 2,
    cap: "a1-5",
    fb: "A identidade tem 3 pivôs, logo car(A) = 3 = n. É exatamente o critério de invertibilidade."
  }
];

window.DIAGNOSTICO.am2 = [
  {
    q: "A regra de Sarrus serve para matrizes de que ordem?",
    opts: ["2×2 e 3×3", "só 3×3", "qualquer ordem"],
    a: 1,
    cap: "a2-1",
    fb: "Sarrus é a disposição da fórmula de Leibniz para ordem 3. Para ordem 2 usa-se ad − bc; para ordem ≥ 4, Laplace."
  },
  {
    q: "Sabendo que |A| = 2 e que A é de ordem 3, quanto vale |2A|?",
    opts: ["4", "8", "16"],
    a: 2,
    cap: "a2-2",
    fb: "|kA| = k³|A| = 8·2 = 16. Multiplicar a matriz inteira multiplica as três linhas."
  },
  {
    q: "Se |A| = 0, então…",
    opts: ["A é invertível", "A é singular", "A é a matriz nula"],
    a: 1,
    cap: "a2-2",
    fb: "Determinante nulo ⇔ não invertível ⇔ car(A) < n. A matriz não tem de ser nula: basta ter linhas dependentes."
  },
  {
    q: "Na inversa pela adjunta, o passo que mais se esquece é…",
    opts: ["dividir pelo determinante", "transpor a matriz dos cofatores", "calcular os sinais"],
    a: 1,
    cap: "a2-3",
    fb: "adj(A) é a transposta da matriz dos cofatores. Sem esse passo a inversa fica errada (embora o determinante esteja certo)."
  },
  {
    q: "Para uma matriz que depende de x, |A| = (x − 2)(x + 1). A é invertível…",
    opts: ["para todo o x", "para x ∉ {−1, 2}", "só para x > 0"],
    a: 1,
    cap: "a2-4",
    fb: "Excluem-se as raízes do determinante: x = 2 e x = −1 tornam a matriz singular."
  }
];

window.DIAGNOSTICO.am3 = [
  {
    q: "Se car(A) = car([A|b]) = 3 e o sistema tem 5 incógnitas, então…",
    opts: ["é SPD", "é SPI com 2 variáveis livres", "é impossível"],
    a: 1,
    cap: "a3-1",
    fb: "É possível (características iguais) mas n − car(A) = 5 − 3 = 2 variáveis livres."
  },
  {
    q: "Numa matriz ampliada em escada aparece [0 0 0 | −1]. Isso significa…",
    opts: ["SPI", "SI", "SPD"],
    a: 1,
    cap: "a3-2",
    fb: "A linha traduz 0 = −1: contradição. Nesse caso car(A) < car([A|b]) e o sistema é impossível."
  },
  {
    q: "Num sistema quadrado, |A| ≠ 0 garante…",
    opts: ["SPD para qualquer b", "que há variáveis livres", "que o sistema é homogéneo"],
    a: 0,
    cap: "a3-3",
    fb: "car(A) = n, logo car([A|b]) = n para qualquer b: solução única. É o critério de Cramer."
  },
  {
    q: "Um sistema homogéneo com 3 equações e 4 incógnitas é…",
    opts: ["sempre impossível", "sempre possível e indeterminado", "possível e determinado se |A| ≠ 0"],
    a: 1,
    cap: "a3-4",
    fb: "Homogéneo ⇒ sempre possível; car(A) ≤ 3 < 4 = n ⇒ há sempre variáveis livres, logo é indeterminado."
  },
  {
    q: "A regra de Cramer aplica-se quando…",
    opts: [
      "o sistema é quadrado e |A| ≠ 0",
      "o sistema tem mais incógnitas do que equações",
      "car(A) < n"
    ],
    a: 0,
    cap: "a3-4",
    fb: "Cramer exige matriz quadrada com determinante não nulo — é o mesmo que ser sistema de Cramer (SPD para qualquer b)."
  }
];

window.DIAGNOSTICO.am4 = [
  {
    q: "Para provar que F é subespaço, é preciso verificar…",
    opts: ["só o vetor nulo", "o vetor nulo e os dois fechos", "só o fecho para a soma"],
    a: 1,
    cap: "a4-1",
    fb: "As três condições (ou o critério αu + βv ∈ F, que as engloba)."
  },
  {
    q: "w = 7u − 3v significa que…",
    opts: ["w ∈ 〈u, v〉", "u, v e w são LI", "w é perpendicular a u e v"],
    a: 0,
    cap: "a4-2",
    fb: "Uma combinação linear explícita prova a pertença ao subespaço gerado."
  },
  {
    q: "Três vetores de ℝ² são…",
    opts: ["sempre LI", "sempre LD", "LI se não forem nulos"],
    a: 1,
    cap: "a4-3",
    fb: "Em ℝⁿ não há mais de n vetores independentes: com 3 vetores em ℝ² há sempre um que é combinação dos outros."
  },
  {
    q: "Um conjunto com tantos vetores quanto a dimensão do espaço, sendo LI, é…",
    opts: ["uma base", "só um gerador", "necessariamente LD"],
    a: 0,
    cap: "a4-4",
    fb: "LI com o número certo de vetores garante que também gera: é base."
  },
  {
    q: "O número de elementos de uma base de um subespaço próprio de ℝ⁴ é…",
    opts: ["sempre 4", "menor ou igual a 3", "depende da base escolhida"],
    a: 1,
    cap: "a4-4",
    fb: "A dimensão não depende da base; um subespaço próprio tem dimensão ≤ 3."
  }
];

window.DIAGNOSTICO.am5 = [
  {
    q: "λ é valor próprio de A quando existe…",
    opts: ["v ≠ 0 com Av = λv", "v = 0 com Av = 0", "λ com |A| = λ"],
    a: 0,
    cap: "a5-1",
    fb: "O vetor próprio tem de ser não nulo; caso contrário qualquer λ serviria."
  },
  {
    q: "Os valores próprios obtêm-se…",
    opts: ["da diagonal de A", "das raízes de |A − λI|", "das raízes de |A| = 0"],
    a: 1,
    cap: "a5-1",
    fb: "Só em matrizes triangulares o espetro é a diagonal. Em geral é preciso o polinómio característico."
  },
  {
    q: "Se λ é duplo e dim E(λ) = 1, a matriz…",
    opts: ["é diagonalizável", "não é diagonalizável", "é invertível"],
    a: 1,
    cap: "a5-3",
    fb: "Faltam vetores próprios: a multiplicidade geométrica é menor que a algébrica."
  },
  {
    q: "Se λ(A) = {1, 3}, então λ(A²) é…",
    opts: ["{1, 3}", "{1, 9}", "{2, 6}"],
    a: 1,
    cap: "a5-4",
    fb: "Os valores próprios elevam-se ao quadrado; os vetores próprios mantêm-se."
  },
  {
    q: "A soma dos valores próprios é igual a…",
    opts: ["|A|", "tr(A)", "0"],
    a: 1,
    cap: "a5-4",
    fb: "Σλ = tr(A) e Πλ = |A| — as duas relações de confirmação."
  }
];

window.DIAGNOSTICO.am6 = [
  {
    q: "O produto interno de dois vetores de ℝ³ dá…",
    opts: ["um número", "um vetor perpendicular", "uma matriz"],
    a: 0,
    cap: "a6-1",
    fb: "É um escalar. O produto externo é que dá um vetor."
  },
  {
    q: "u × v é…",
    opts: ["paralelo a u", "perpendicular a u e a v", "igual a u·v"],
    a: 1,
    cap: "a6-2",
    fb: "É essa a propriedade que permite obter a normal de um plano."
  },
  {
    q: "A equação x + 2y + 3z = 4 representa…",
    opts: ["uma reta", "um plano de normal (1,2,3)", "uma esfera"],
    a: 1,
    cap: "a6-3",
    fb: "Os coeficientes das incógnitas são as componentes da normal."
  },
  {
    q: "A distância de um ponto a um plano divide por…",
    opts: ["‖v‖ do diretor", "‖n‖ da normal", "|A|"],
    a: 1,
    cap: "a6-4",
    fb: "d = |n·P − d|/‖n‖. Dividir pelo diretor é o erro típico de quem confunde reta com plano."
  },
  {
    q: "A equação x² − 2y² = 1 representa…",
    opts: ["uma elipse", "uma hipérbole", "uma circunferência"],
    a: 1,
    cap: "a6-5",
    fb: "Sinais opostos nos dois quadrados: hipérbole."
  }
];
