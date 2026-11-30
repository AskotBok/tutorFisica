/* Condições de aplicação dos resultados do módulo 1 (Álgebra).
   Chave: "<capítulo>::<índice da fórmula>". */
window.CONDICOES = Object.assign(window.CONDICOES || {}, {
  /* ---- Módulo 1 — Matrizes ---- */
  "a1-1::0": "Para localizar um elemento: linha primeiro, coluna depois. Índices sempre a partir de 1 — «23» é linha 2, coluna 3.",
  "a1-1::1": "Só entre matrizes do mesmo tipo. Basta um elemento diferente para as matrizes serem diferentes — não basta «parecerem-se».",

  "a1-2::0": "Só com matrizes do mesmo tipo. Não existe soma de 2×3 com 3×2; nesse caso a expressão está mal definida.",
  "a1-2::1": "Sempre que multiplicas uma matriz por um número. Multiplica todos os elementos — não só a diagonal.",
  "a1-2::2": "Só quando o número de colunas de A iguala o de linhas de B. Escreve os tipos antes de calcular: (2×3)(3×4) dá 2×4.",
  "a1-2::3": "Teste rápido de dimensões. Não confundir com a comutatividade: AB e BA podem ter tipos diferentes e nem existir ambos.",
  "a1-2::4": "Só para produtos encadeados com dimensões compatíveis. Não autoriza trocar a ordem dos fatores: (AB)C = A(BC), não ACB.",
  "a1-2::5": "Só para matrizes quadradas. A⁰ = I serve para escrever somas de potências; não confundir com A elevado a 0 elemento a elemento.",

  "a1-3::0": "Sempre que transpões um produto. A ordem inverte-se: pôr AᵀBᵀ em vez de BᵀAᵀ dá, em geral, outra matriz (ou nem está definido).",
  "a1-3::1": "Só para matrizes quadradas. O traço não é multiplicativo: tr(AB) ≠ tr(A)·tr(B).",
  "a1-3::2": "Quando queres simplificar um traço de um produto sem calcular as matrizes. É a base do resultado tr(AB − BA) = 0.",
  "a1-3::3": "Só para matrizes quadradas com colunas ortonormadas. Multiplicar uma matriz ortogonal por um escalar ≠ ±1 destrói a ortogonalidade.",

  "a1-4::0": "Só para matrizes quadradas. A inversa, quando existe, é única; escrever A⁻¹ já pressupõe que ela existe.",
  "a1-4::1": "Só com A e B invertíveis. A ordem inverte-se e a inversa da soma NÃO é a soma das inversas.",
  "a1-4::2": "Para passar de (Aᵀ)⁻¹ para (A⁻¹)ᵀ, o que é útil em expressões com transpostas encadeadas.",
  "a1-4::3": "Quando a inversa existe ou se quer decidir se existe. Se a esquerda não chegar a I, a matriz é singular — não há inversa.",

  "a1-5::0": "Para decidir invertibilidade sem calcular a inversa e para classificar sistemas. Conta pivôs, não linhas nulas escritas à mão.",
  "a1-5::1": "Só para matrizes quadradas de ordem n. car(A) < n significa linhas linearmente dependentes — logo, sem inversa.",

  /* ---- Módulo 2 — Determinantes ---- */
  "a2-1::0": "Só para ordem 2. Não usar a fórmula ad − bc em matrizes de outra ordem.",
  "a2-1::1": "Apenas ordem 3. Para ordem 4 ou superior usa-se Laplace ou reduz-se a triangular — Sarrus não existe aí.",
  "a2-1::2": "Sempre que houver uma linha ou coluna com muitos zeros. Não esquecer o sinal (−1)^(i+j) de cada termo.",
  "a2-1::3": "Vetores em ℝ² (área) e ℝ³ (volume). Determinante nulo significa vetores dependentes; o sinal só indica orientação.",

  "a2-2::0": "Só para matrizes quadradas da mesma ordem. Não existe regra para |A + B|.",
  "a2-2::1": "Permite trocar linhas por colunas sem alterar o determinante — útil para escolher a linha com mais zeros.",
  "a2-2::2": "Só se |A| ≠ 0. Se a matriz for singular, 1/|A| não existe.",
  "a2-2::3": "Cuidado com o expoente: é a ordem da matriz, não 1. Trocar duas linhas muda o sinal; somar um múltiplo não altera nada.",
  "a2-2::4": "Critério rápido de invertibilidade. Equivale a car(A) = n e a fer(A) = Iₙ.",

  "a2-3::0": "Para calcular a inversa ou escrever a adjunta. O complemento algébrico inclui o sinal; o menor complementar não.",
  "a2-3::1": "A adjunta é a TRANSPOSTA da matriz dos cofatores. Para ordem ≥ 4, Gauss-Jordan dá menos trabalho.",
  "a2-3::2": "Só se |A| ≠ 0. Com |A| = 0 a matriz é singular e a fórmula não se aplica.",

  "a2-4::0": "Responde-se com o conjunto de valores excluídos, não com «determinante ≠ 0». Fatoriza-se e excluem-se as raízes.",

  /* ---- Módulo 3 — Sistemas ---- */
  "a3-1::0": "Sempre que escreves um sistema na forma matricial. A coluna b não entra na matriz dos coeficientes.",
  "a3-1::1": "Decide a classificação sem resolver. Se car(A) < car([A|b]) há contradição: sistema impossível.",
  "a3-1::2": "Só quando o sistema é possível. Conta as incógnitas que NÃO são principais.",

  "a3-2::0": "Ordem natural: escada primeiro, substituição depois. Uma linha [0 … 0 | c] com c ≠ 0 termina a discussão.",
  "a3-2::1": "Quando queres ler a solução diretamente ou escrever o CS com variáveis livres. Os pivôs ficam iguais a 1 e únicos na coluna.",

  "a3-3::0": "Só para sistemas quadrados. Se |A| = 0, é preciso reduzir a ampliada com esse valor substituído.",
  "a3-3::1": "Nos sistemas retangulares não há determinante: discute-se pela característica da escada.",

  "a3-4::0": "Só para sistemas quadrados com |A| ≠ 0. Justificar sempre que é de Cramer antes de aplicar.",
  "a3-4::1": "Para homogéneos: soluções não nulas ⇔ car(A) < n. Com matriz quadrada, equivale a |A| = 0.",
  "a3-4::2": "É a justificação que se escreve antes de Cramer: quadrado mais determinante não nulo.",

  /* ---- Módulo 4 — Espaços Vetoriais ---- */
  "a4-1::0": "Prova as três condições de uma só vez. Não esquecer que α e β podem ser 0 (vetor nulo) e negativos.",
  "a4-1::1": "Só equações lineares homogéneas. Uma equação com termo independente (z = 1) ou não linear (x = y²) não serve.",

  "a4-2::0": "Os coeficientes são incógnitas, não números dados. Admitem-se coeficientes nulos.",
  "a4-2::1": "Resolve-se o sistema em ordem aos coeficientes. Impossível ⇒ não pertence; possível ⇒ pertence.",
  "a4-2::2": "Vale em ℝⁿ. Em subespaços próprios, compara o número de geradores com a dimensão.",

  "a4-3::0": "Prova-se a implicação: se a combinação é nula, então todos os coeficientes são nulos.",
  "a4-3::1": "Com os vetores em colunas: característica igual ao número de vetores ⇒ LI. Mais de n vetores em ℝⁿ são sempre LD.",

  "a4-4::0": "Verificar as duas coisas: gera e é independente. Só uma delas não chega.",
  "a4-4::1": "Só para ℝⁿ com a base canónica. Um subespaço próprio tem dimensão menor.",
  "a4-4::2": "As coordenadas são únicas porque a base é independente. Ordem das colunas conta.",

  /* ---- Módulo 5 — Valores e Vetores Próprios ---- */
  "a5-1::0": "O vetor próprio tem de ser não nulo. Escrever v = 0 como vetor próprio é erro grave.",
  "a5-1::1": "Dá um polinómio de grau n; só contam as raízes reais. Se não houver raízes reais, não há valores próprios reais.",
  "a5-1::2": "Só para ordem 2. Confirma sempre com a soma (traço) e o produto (determinante).",

  "a5-2::0": "Resolve-se (A − λI)x = 0. O espaço próprio inclui o vetor nulo, mas nunca é só {0}.",
  "a5-2::1": "n é a ordem da matriz. A dimensão é a multiplicidade geométrica.",
  "a5-2::2": "A igualdade pode falhar quando λ é múltiplo — é justamente aí que a matriz deixa de ser diagonalizável.",

  "a5-3::0": "As colunas de P são vetores próprios e a diagonal de D tem os λ pela mesma ordem.",
  "a5-3::1": "Se a soma das dimensões for menor que n, não existe P: a matriz não é diagonalizável.",

  "a5-4::0": "Contando multiplicidades. Serve para confirmar o espetro, não para o calcular do zero.",
  "a5-4::1": "Os vetores próprios mantêm-se; só os valores próprios se elevam a k.",
  "a5-4::2": "Exige 0 ∉ λ(A). A inversa troca λ por 1/λ.",
  "a5-4::3": "Consequência de |A| = Πλ. É o critério de invertibilidade escrito na linguagem do espetro.",

  /* ---- Módulo 6 — Geometria Analítica ---- */
  "a6-1::0": "Dá um número. Cuidado com os sinais e com o número de coordenadas dos dois vetores.",
  "a6-1::1": "É sempre ≥ 0 e vale 0 só no vetor nulo.",
  "a6-1::2": "Só para vetores não nulos. O ângulo está entre 0 e π.",
  "a6-1::3": "Produto interno nulo. Inclui o caso em que um dos vetores é nulo.",

  "a6-2::0": "Só em ℝ³. Em ℝ² não há produto externo (o resultado seria um escalar com outro significado).",
  "a6-2::1": "Trocar a ordem muda o sentido, não o módulo. u × u = 0.",
  "a6-2::2": "A norma é área, não comprimento. Para o triângulo, metade.",

  "a6-3::0": "O ponto é do plano/reta e o vetor é diretor. Não confundir ponto com vetor.",
  "a6-3::1": "Só se nenhuma componente do diretor for nula; caso contrário escreve-se a igualdade parcial e as coordenadas constantes.",
  "a6-3::2": "n é perpendicular ao plano e d = n·A. Substituir o ponto para verificar.",
  "a6-3::3": "Os dois diretores não podem ser paralelos, senão o produto externo é nulo.",

  "a6-4::0": "Plano escrito na forma n·x = d. O módulo garante distância ≥ 0.",
  "a6-4::1": "Divide-se pela norma do diretor. Alternativa: projetar e calcular a distância entre pontos.",
  "a6-4::2": "Ângulo entre diretores, com módulo para ficar entre 0 e 90°.",
  "a6-4::3": "Ângulo entre normais. É o mesmo tipo de conta da reta–reta, mas com as normais.",
  "a6-4::4": "Seno, não cosseno. O ângulo da reta com o plano é o complementar do ângulo com a normal.",

  "a6-5::0": "Coeficientes iguais nos dois quadrados. Completar quadrados para encontrar o centro.",
  "a6-5::1": "Mesmo sinal, coeficientes diferentes. Comparar com a forma canónica para os semieixos.",
  "a6-5::2": "Sinais opostos. Se o segundo membro for 0, degenera em duas retas.",
  "a6-5::3": "Uma só variável ao quadrado. Identificar o vértice e a abertura."
});
