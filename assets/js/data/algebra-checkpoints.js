/* Checkpoints de leitura — uma pergunta por secção do módulo 1 (Álgebra).
   Chave: "<capítulo>::<índice da secção>". */
window.CHECKPOINTS = Object.assign(window.CHECKPOINTS || {}, {
  /* ---- 1.1 Matrizes: tipo, elemento e matrizes especiais ---- */
  "a1-1::0": {
    q: "A matriz [1 2 3] é do tipo…",
    opts: ["1×3 — é uma matriz linha", "3×1 — é uma matriz coluna", "3×3 — é quadrada"],
    a: 0,
    fb: "Uma linha e três colunas dão o tipo 1×3. Matriz linha é precisamente o caso <i>m</i> = 1."
  },
  "a1-1::1": {
    q: "A matriz [7], de ordem 1, é…",
    opts: [
      "apenas diagonal",
      "diagonal, escalar, triangular superior e triangular inferior ao mesmo tempo",
      "nem diagonal nem triangular, porque não tem diagonal"
    ],
    a: 1,
    fb: "Não existem elementos fora da diagonal, logo todas as condições se verificam — e a diagonal tem um único elemento, pelo que também é escalar."
  },

  /* ---- 1.2 Soma, produto por escalar e produto matricial ---- */
  "a1-2::0": {
    q: "Com A de tipo 2×3 e B de tipo 3×2, a expressão A + B…",
    opts: ["dá uma matriz 2×3", "não está definida", "dá uma matriz 3×3"],
    a: 1,
    fb: "A soma exige o mesmo tipo. 2×3 e 3×2 não coincidem."
  },
  "a1-2::1": {
    q: "Para o produto AB estar definido é necessário que…",
    opts: [
      "A e B sejam quadradas da mesma ordem",
      "o número de colunas de A seja igual ao número de linhas de B",
      "A e B tenham o mesmo tipo"
    ],
    a: 1,
    fb: "É a regra (m×n)(n×p) = m×p: o índice do meio tem de coincidir e desaparece."
  },
  "a1-2::2": {
    q: "De AB = 0 pode concluir-se que A = 0 ou B = 0?",
    opts: [
      "Sim — é a lei do anulamento do produto",
      "Não: há matrizes não nulas cujo produto é a matriz nula",
      "Só se A e B forem quadradas"
    ],
    a: 1,
    fb: "Contraexemplo: [0 1; 0 0]·[1 0; 0 0] = 0, com os dois fatores não nulos. Em matrizes não há divisores de zero «proibidos»."
  },

  /* ---- 1.3 Transposta, traço e matrizes especiais ---- */
  "a1-3::0": {
    q: "(AB)ᵀ é igual a…",
    opts: ["AᵀBᵀ", "BᵀAᵀ", "AB, porque a transposta do produto não altera nada"],
    a: 1,
    fb: "A ordem inverte-se: (AB)ᵀ = BᵀAᵀ. Se A é m×n e B é n×p, AᵀBᵀ nem sequer estaria definido — sinal de que a fórmula está trocada."
  },
  "a1-3::1": {
    q: "O traço do produto tr(AB) é sempre igual a…",
    opts: ["tr(A)·tr(B)", "tr(BA)", "tr(A) + tr(B)"],
    a: 1,
    fb: "A ciclicidade tr(AB) = tr(BA) é a propriedade útil. O traço não é multiplicativo: tr(AB) ≠ tr(A)·tr(B)."
  },
  "a1-3::2": {
    q: "Numa matriz ortogonal A…",
    opts: [
      "a inversa é a transposta: A⁻¹ = Aᵀ",
      "tem-se sempre A² = I",
      "as colunas têm norma igual à ordem n"
    ],
    a: 0,
    fb: "A ortogonalidade é AᵀA = AAᵀ = I, ou seja A⁻¹ = Aᵀ. As colunas têm norma 1 (e não n), e A² = I só em casos particulares."
  },

  /* ---- 1.4 Matrizes invertíveis ---- */
  "a1-4::0": {
    q: "Com A e B invertíveis, (AB)⁻¹ é…",
    opts: ["A⁻¹B⁻¹", "B⁻¹A⁻¹", "(BA)⁻¹, porque AB = BA"],
    a: 1,
    fb: "A inversa do produto é o produto das inversas pela ordem contrária. E AB ≠ BA em geral, pelo que (BA)⁻¹ é outra matriz."
  },
  "a1-4::1": {
    q: "Ao reduzir [A | I] aparece uma linha nula à esquerda. Então…",
    opts: [
      "a inversa tem uma linha nula",
      "A não é invertível",
      "é preciso continuar a reduzir até ao fim para decidir"
    ],
    a: 1,
    fb: "Se a esquerda não puder chegar a I, não existe A⁻¹. É o mesmo que car(A) < n."
  },

  /* ---- 1.5 Forma de escada e característica ---- */
  "a1-5::0": {
    q: "Numa forma de escada, os pivôs…",
    opts: [
      "aparecem cada vez mais à direita, de linha para linha",
      "ficam sempre na diagonal principal",
      "podem ocupar qualquer posição, desde que valham 1"
    ],
    a: 0,
    fb: "O pivô de cada linha está à direita do pivô da linha anterior; é a forma «em escada». Na forma reduzida cada pivô vale 1 e é único na sua coluna."
  },
  "a1-5::1": {
    q: "A é quadrada de ordem 3 e car(A) = 2. Então A…",
    opts: ["é invertível", "não é invertível", "pode ser invertível, depende dos elementos"],
    a: 1,
    fb: "Para uma matriz de ordem n ser invertível é preciso car(A) = n. Com car(A) = 2 há linhas dependentes e fer(A) ≠ I₃."
  },

  /* ---- 2.1 Definição e cálculo de determinantes ---- */
  "a2-1::0": {
    q: "A fórmula |A| = ad − bc…",
    opts: ["vale para qualquer ordem", "vale só para ordem 2", "vale para ordem 2 e 3"],
    a: 1,
    fb: "É o caso particular da fórmula de Leibniz para ordem 2. Para ordem 3 usa-se Sarrus; para ordem ≥ 4, Laplace."
  },
  "a2-1::1": {
    q: "A regra de Sarrus pode aplicar-se a uma matriz 4×4?",
    opts: ["Sim, repetindo três colunas", "Não — só vale para ordem 3", "Sim, mas só se for triangular"],
    a: 1,
    fb: "Sarrus é uma arrumação visual da fórmula de Leibniz para n = 3. Para ordem 4 há 24 parcelas: é preciso Laplace ou reduzir a triangular."
  },
  "a2-1::2": {
    q: "Ao desenvolver por Laplace, escolhe-se a linha ou coluna…",
    opts: [
      "com mais zeros, para reduzir o número de termos",
      "sempre a primeira",
      "a que tem os elementos maiores"
    ],
    a: 0,
    fb: "Cada zero anula um termo inteiro. O valor do determinante não depende da escolha — só o trabalho muda."
  },

  /* ---- 2.2 Propriedades dos determinantes ---- */
  "a2-2::0": {
    q: "Quanto vale |kA|, para A de ordem 3?",
    opts: ["k|A|", "k³|A|", "3k|A|"],
    a: 1,
    fb: "Multiplicar a matriz inteira por k multiplica cada uma das 3 linhas por k: o determinante sobe k³. Só multiplicar UMA linha dá k|A|."
  },
  "a2-2::1": {
    q: "Se |A| = 0, então…",
    opts: ["A é invertível", "A é singular e car(A) < n", "A tem de ser a matriz nula"],
    a: 1,
    fb: "Determinante nulo ⇔ não invertível ⇔ característica menor que a ordem. A matriz pode ser não nula — basta ter linhas dependentes."
  },

  /* ---- 2.3 Matriz adjunta e inversa ---- */
  "a2-3::0": {
    q: "A matriz adjunta é…",
    opts: [
      "a matriz dos complementos algébricos",
      "a transposta da matriz dos complementos algébricos",
      "a inversa da matriz"
    ],
    a: 1,
    fb: "adj(A) = [C_ji]: transposta dos cofatores. Esquecer a transposição é o erro clássico — a inversa obtida deixa de funcionar."
  },
  "a2-3::1": {
    q: "A fórmula A⁻¹ = adj(A)/|A| exige…",
    opts: ["apenas que A seja quadrada", "que |A| ≠ 0", "que A seja simétrica"],
    a: 1,
    fb: "Se |A| = 0 não há inversa: a matriz é singular e a fórmula não se pode aplicar."
  },

  /* ---- 2.4 Determinantes com parâmetros ---- */
  "a2-4::0": {
    q: "A matriz depende de x e |A| = (x − 1)²(x + 2). Então A é invertível para…",
    opts: ["x ≠ 0", "x ∈ ℝ ∖ {−2, 1}", "qualquer x real"],
    a: 1,
    fb: "Excluem-se as raízes do determinante. O expoente 2 não muda o conjunto de exclusão: basta que o fator se anule."
  },
  "a2-4::1": {
    q: "Se |A| = 0 para um certo valor do parâmetro, sabe-se que…",
    opts: [
      "car(A) = n",
      "car(A) < n, mas o valor exato exige reduzir a matriz",
      "o sistema é sempre impossível"
    ],
    a: 1,
    fb: "|A| = 0 garante dependência entre linhas, logo car(A) < n. Para saber se é n − 1, n − 2, … é preciso reduzir com esse valor."
  },

  /* ---- 3.1 Forma matricial e classificação ---- */
  "a3-1::0": {
    q: "Num sistema Ax = b, a matriz ampliada é…",
    opts: ["A com a coluna b acrescentada à direita", "A multiplicada por b", "A com a linha b em cima"],
    a: 0,
    fb: "A ampliada [A | b] tem n + 1 colunas: os coeficientes e, na última, os termos independentes."
  },
  "a3-1::1": {
    q: "Se car(A) = car([A|b]) = 2 e o sistema tem 4 incógnitas, então…",
    opts: ["é impossível", "é SPD", "é SPI com 2 variáveis livres"],
    a: 2,
    fb: "As características coincidem (possível) mas são menores que n: n − car(A) = 4 − 2 = 2 variáveis livres."
  },

  /* ---- 3.2 Gauss e Gauss-Jordan ---- */
  "a3-2::0": {
    q: "Ao reduzir [A|b] aparece uma linha [0 0 0 | 5]. O que se conclui?",
    opts: [
      "que o sistema é impossível",
      "que há uma variável livre",
      "que houve um erro de cálculo obrigatoriamente"
    ],
    a: 0,
    fb: "A linha representa 0 = 5, uma contradição. Nesse caso car(A) < car([A|b]) e o sistema é impossível."
  },
  "a3-2::1": {
    q: "Num sistema SPI com 3 incógnitas e car(A) = 2, o conjunto-solução…",
    opts: [
      "tem 1 parâmetro livre",
      "tem 2 parâmetros livres",
      "é um conjunto com 2 elementos"
    ],
    a: 0,
    fb: "Variáveis livres = n − car(A) = 3 − 2 = 1. É uma reta (ou um conjunto com um parâmetro), não dois pontos."
  },

  /* ---- 3.3 Discussão com parâmetros ---- */
  "a3-3::0": {
    q: "Num sistema quadrado, |A| ≠ 0 garante…",
    opts: ["SPD, para qualquer segundo membro", "SI", "SPI"],
    a: 0,
    fb: "car(A) = n, logo car([A|b]) = n seja qual for b: solução única. É a forma mais rápida de garantir SPD."
  },
  "a3-3::1": {
    q: "Na discussão de um sistema com parâmetro, o caso em que |A| = 0…",
    opts: [
      "pode dar SPI ou SI, conforme o segundo membro",
      "dá sempre SPI",
      "dá sempre SI"
    ],
    a: 0,
    fb: "Com |A| = 0 há dependência entre as equações; se a contradição aparecer na coluna de b o sistema é impossível, senão é indeterminado."
  },

  /* ---- 3.4 Cramer e homogéneos ---- */
  "a3-4::0": {
    q: "A regra de Cramer pode aplicar-se a um sistema 3×4?",
    opts: ["Sim, com determinantes 3×3", "Não — exige matriz quadrada", "Sim, se car(A) = 2"],
    a: 1,
    fb: "Cramer exige n equações e n incógnitas com |A| ≠ 0. Num sistema retangular usa-se Gauss."
  },
  "a3-4::1": {
    q: "Um sistema homogéneo quadrado tem soluções além da nula se e só se…",
    opts: ["|A| ≠ 0", "|A| = 0", "b ≠ 0"],
    a: 1,
    fb: "Soluções não nulas ⇔ car(A) < n ⇔ |A| = 0. Se |A| ≠ 0, a única solução é x = 0."
  },

  /* ---- 4.1 Subespaços ---- */
  "a4-1::0": {
    q: "Para provar que F é subespaço, o critério mais rápido é mostrar que…",
    opts: [
      "αu + βv ∈ F para quaisquer u, v ∈ F e α, β ∈ ℝ",
      "F tem pelo menos um vetor",
      "F é fechado para a soma, apenas"
    ],
    a: 0,
    fb: "Esse critério inclui o vetor nulo (α = β = 0) e os dois fechos. Mostrar só um dos fechos não chega."
  },
  "a4-1::1": {
    q: "O conjunto B = {(x,y) ∈ ℝ² : y ≥ 0} é subespaço?",
    opts: ["Sim, contém a origem", "Não, porque −(1,1) ∉ B", "Não, porque não é fechado para a soma"],
    a: 1,
    fb: "Falha o fecho para escalares: (1,1) ∈ B mas multiplicar por −1 sai do conjunto."
  },

  /* ---- 4.2 Geradores ---- */
  "a4-2::0": {
    q: "w pertence a 〈v₁, v₂〉 quando…",
    opts: [
      "o sistema αv₁ + βv₂ = w é possível",
      "o sistema αv₁ + βv₂ = 0 só tem a solução trivial",
      "w é múltiplo de v₁"
    ],
    a: 0,
    fb: "Pertencer ao subespaço gerado é exatamente existir uma combinação linear que dê w. A opção B descreve independência."
  },
  "a4-2::1": {
    q: "Para que dois vetores de ℝ² gerem ℝ², é necessário e suficiente que…",
    opts: ["sejam não nulos", "não sejam múltiplos um do outro", "tenham normas diferentes"],
    a: 1,
    fb: "Dois vetores de ℝ² geram o plano se e só se forem independentes, isto é, se não estiverem na mesma reta."
  },

  /* ---- 4.3 Independência ---- */
  "a4-3::0": {
    q: "Um conjunto que contém o vetor nulo é…",
    opts: ["sempre linearmente independente", "sempre linearmente dependente", "dependente só se tiver mais de 2 vetores"],
    a: 1,
    fb: "1·0 + 0·v₁ + … = 0 com coeficiente não nulo: há combinação não trivial que dá zero."
  },
  "a4-3::1": {
    q: "Quatro vetores de ℝ³ são…",
    opts: ["sempre LI", "sempre LD", "LI se nenhum for nulo"],
    a: 1,
    fb: "Em ℝⁿ nunca há mais de n vetores independentes: quatro vetores em ℝ³ são forçosamente dependentes."
  },

  /* ---- 4.4 Base e dimensão ---- */
  "a4-4::0": {
    q: "Uma base de V é um conjunto que…",
    opts: ["gera V", "é linearmente independente", "gera V e é linearmente independente"],
    a: 2,
    fb: "As duas condições ao mesmo tempo. Só gerar não garante unicidade das coordenadas; só ser LI não garante que gere tudo."
  },
  "a4-4::1": {
    q: "Um subespaço de ℝ⁴ definido por duas equações independentes tem dimensão…",
    opts: ["4", "2", "0"],
    a: 1,
    fb: "dim = n − nº de equações independentes = 4 − 2 = 2. Cada equação retira uma liberdade."
  },

  /* ---- 5.1 Valores próprios ---- */
  "a5-1::0": {
    q: "Um valor próprio de A é um λ para o qual existe…",
    opts: [
      "v ≠ 0 com Av = λv",
      "qualquer v com Av = λv (incluindo v = 0)",
      "v com Av = 0"
    ],
    a: 0,
    fb: "v = 0 daria 0 = 0 para qualquer λ, por isso é excluído. A opção C descreve o núcleo, não valores próprios."
  },
  "a5-1::1": {
    q: "Os valores próprios de A são…",
    opts: [
      "as raízes de ΠA(λ) = |A − λI|",
      "os elementos da diagonal de A",
      "as raízes de |A| = 0"
    ],
    a: 0,
    fb: "Só numa matriz triangular o espetro é a diagonal. Em geral é preciso o polinómio característico."
  },

  /* ---- 5.2 Espaços próprios ---- */
  "a5-2::0": {
    q: "O espaço próprio E(λ) é…",
    opts: [
      "o conjunto-solução de (A − λI)x = 0",
      "o conjunto dos valores próprios",
      "sempre de dimensão 1"
    ],
    a: 0,
    fb: "É o núcleo de A − λI. A dimensão pode ser maior do que 1 quando λ é múltiplo."
  },
  "a5-2::1": {
    q: "Se λ é valor próprio duplo e dim E(λ) = 1, então…",
    opts: [
      "a matriz é diagonalizável",
      "faltam vetores próprios: não é diagonalizável",
      "há um erro de cálculo obrigatoriamente"
    ],
    a: 1,
    fb: "A multiplicidade geométrica é menor que a algébrica: não há vetores próprios suficientes para formar P."
  },

  /* ---- 5.3 Diagonalização ---- */
  "a5-3::0": {
    q: "Na igualdade P⁻¹AP = D…",
    opts: [
      "as colunas de P são vetores próprios e D tem os λ pela mesma ordem",
      "D tem os λ e P é arbitrária",
      "as linhas de P são vetores próprios"
    ],
    a: 0,
    fb: "As colunas de P são os vetores próprios, e a ordem tem de coincidir com a diagonal de D."
  },
  "a5-3::1": {
    q: "Uma matriz de ordem 3 com três valores próprios distintos é…",
    opts: ["diagonalizável", "não diagonalizável", "só diagonalizável se for simétrica"],
    a: 0,
    fb: "Valores próprios distintos dão automaticamente três vetores próprios independentes."
  },

  /* ---- 5.4 Propriedades ---- */
  "a5-4::0": {
    q: "A soma dos valores próprios (com multiplicidades) é igual a…",
    opts: ["|A|", "tr(A)", "1"],
    a: 1,
    fb: "Σλ = tr(A) e Πλ = |A|. São as relações que permitem confirmar o espetro."
  },
  "a5-4::1": {
    q: "Se λ é valor próprio de A, então λ² é valor próprio de…",
    opts: ["A⁻¹", "A²", "A + 2I"],
    a: 1,
    fb: "A²v = A(λv) = λ²v. Para A⁻¹ seria 1/λ e para A + 2I seria λ + 2."
  },

  /* ---- 6.1 Produto interno ---- */
  "a6-1::0": {
    q: "O produto interno de dois vetores de ℝ³ é…",
    opts: ["um vetor", "um número", "uma matriz"],
    a: 1,
    fb: "É um escalar. O que dá um vetor é o produto externo."
  },
  "a6-1::1": {
    q: "Dois vetores são ortogonais quando…",
    opts: ["têm a mesma norma", "o produto interno é 0", "o produto externo é 0"],
    a: 1,
    fb: "Produto interno nulo. Produto externo nulo significa que são paralelos, não perpendiculares."
  },

  /* ---- 6.2 Produto externo ---- */
  "a6-2::0": {
    q: "u × v é…",
    opts: ["perpendicular a u e a v", "paralelo a u", "um número"],
    a: 0,
    fb: "É perpendicular aos dois — é essa a propriedade que se usa para obter a normal de um plano."
  },
  "a6-2::1": {
    q: "Trocar a ordem no produto externo…",
    opts: ["não altera o resultado", "muda o sinal do vetor", "duplica a norma"],
    a: 1,
    fb: "v × u = −(u × v): o módulo é o mesmo, o sentido inverte-se."
  },

  /* ---- 6.3 Retas e planos ---- */
  "a6-3::0": {
    q: "O vetor normal de um plano é…",
    opts: ["paralelo ao plano", "perpendicular ao plano", "um ponto do plano"],
    a: 1,
    fb: "Perpendicular. Já o vetor diretor de uma reta é paralelo à reta — não confundir."
  },
  "a6-3::1": {
    q: "Se o diretor de uma reta é (1,0,2), a forma cartesiana…",
    opts: [
      "divide também por 0 em y",
      "escreve-se com a igualdade parcial e y = y₀",
      "não existe"
    ],
    a: 1,
    fb: "Nunca se divide por zero: escreve-se (x−x₀)/1 = (z−z₀)/2 e a coordenada constante y = y₀."
  },

  /* ---- 6.4 Distâncias e ângulos ---- */
  "a6-4::0": {
    q: "O ângulo entre uma reta e um plano calcula-se com…",
    opts: ["o cosseno entre diretor e normal", "o seno entre diretor e normal", "o cosseno entre dois diretores"],
    a: 1,
    fb: "O ângulo com a normal é complementar do ângulo com o plano, por isso usa-se o seno."
  },
  "a6-4::1": {
    q: "A distância de um ponto a um plano usa…",
    opts: ["a norma do vetor diretor", "a norma do vetor normal", "o determinante da matriz"],
    a: 1,
    fb: "Divide-se pelo comprimento da normal: |n·P − d| / ‖n‖."
  },

  /* ---- 6.5 Cónicas ---- */
  "a6-5::0": {
    q: "A equação x² + 2y² = 1 representa…",
    opts: ["uma circunferência", "uma elipse", "uma hipérbole"],
    a: 1,
    fb: "Coeficientes diferentes e com o mesmo sinal: elipse. Seria circunferência se fossem iguais."
  },
  "a6-5::1": {
    q: "A equação x² − 2y² = 1 representa…",
    opts: ["uma elipse", "uma hipérbole", "uma parábola"],
    a: 1,
    fb: "Sinais opostos nos dois quadrados: hipérbole."
  }
});
