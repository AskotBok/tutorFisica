/* P1 pedagógico de Álgebra.
   CONFIRMA_ALG  — «Confirma tu mesmo»: verificação estrutural da resposta (substitui o teste
                   numérico quando a resposta não é um número: base, espetro, conjunto-solução…).
   JUSTIFICA_ALG — «Como se justifica»: esqueleto de demonstração para exercícios de prova e V/F.
   Chaves: "capítulo" (valor por defeito) e "capítulo::índice" (exceção daquele exercício). */
window.CONFIRMA_ALG = Object.assign(window.CONFIRMA_ALG || {}, {

  /* ---------------- Módulo 1 ---------------- */
  "a1-1": [
    "O tipo que escreveste é linhas × colunas (e não ao contrário)?",
    "Nos elementos, a primeira coordenada é a linha <i>i</i> e a segunda a coluna <i>j</i>?",
    "A matriz que explicitaste tem exatamente as dimensões pedidas?"
  ],
  "a1-2": [
    "As dimensões encaixam na ordem em que escreveste o produto?",
    "O resultado tem o tipo esperado (m×p)?",
    "Confirmaste uma entrada com a conta completa (linha inteira · coluna inteira)?"
  ],
  "a1-3": [
    "No traço somaste só a diagonal?",
    "Lembraste que <span class=\"math\">tr(<i>AB</i>) = tr(<i>BA</i>)</span>, mas <span class=\"math\">tr(<i>AB</i>) ≠ tr(<i>A</i>)·tr(<i>B</i>)</span>?",
    "Numa matriz ortogonal verificaste <span class=\"math\"><i>A</i><sup>T</sup><i>A</i> = <i>I</i></span> (e não <span class=\"math\"><i>A</i>² = <i>I</i></span>)?"
  ],
  "a1-4": [
    "Multiplicaste <span class=\"math\"><i>A</i>·<i>A</i><sup>−1</sup></span> e deu <span class=\"math\"><i>I</i></span>?",
    "Se disseste que não é invertível, o determinante deu 0?",
    "Em Gauss-Jordan apareceu um pivô em todas as colunas?"
  ],
  "a1-5": [
    "Registaste a sequência de operações (<span class=\"math\">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − 2ℓ<sub>1</sub></span>)?",
    "A característica é o número de linhas <em>não nulas</em> da forma de escada?",
    "Se usaste só operações elementares, a característica não mudou pelo caminho?"
  ],

  /* ---------------- Módulo 2 ---------------- */
  "a2-1": [
    "Repetiste a conta por outro método (Laplace numa linha, ou Sarrus)?",
    "Cada cofator tem o sinal <span class=\"math\">(−1)<sup><i>i</i>+<i>j</i></sup></span> certo?",
    "Nas áreas e volumes o resultado é positivo (é um módulo)?"
  ],
  "a2-2": [
    "Usaste <span class=\"math\">|<i>kA</i>| = <i>k</i><sup><i>n</i></sup>|<i>A</i>|</span> com <span class=\"math\"><i>n</i></span> igual à ordem?",
    "Não aplicaste nenhuma «regra» ao determinante de uma soma?",
    "Nas potências negativas confirmaste que <span class=\"math\">|<i>A</i>| ≠ 0</span>?"
  ],
  "a2-3": [
    "Transpuseste a matriz dos complementos algébricos?",
    "Dividiste todos os elementos por <span class=\"math\">|<i>A</i>|</span>?",
    "Verificaste <span class=\"math\"><i>A</i>·<i>A</i><sup>−1</sup> = <i>I</i></span>?"
  ],
  "a2-4": [
    "Fatorizaste completamente o determinante (produto de fatores)?",
    "A resposta está escrita como conjunto de exclusão, <span class=\"math\">ℝ ∖ {…}</span>?",
    "Testaste um dos valores excluídos na matriz para ver se fica mesmo singular?"
  ],

  /* ---------------- Módulo 3 ---------------- */
  "a3-1": [
    "<span class=\"math\">car(<i>A</i>) ≤ car(<i>A</i>|<i>b</i>)</span>? Se escreveste o contrário, há erro.",
    "As variáveis livres são <span class=\"math\"><i>n</i> − car(<i>A</i>)</span>?",
    "Se disseste «possível e determinado», confirmaste <span class=\"math\">car(<i>A</i>) = <i>n</i></span>?"
  ],
  "a3-2": [
    "Substituíste a solução nas equações originais?",
    "O número de parâmetros da solução é <span class=\"math\"><i>n</i> − car(<i>A</i>)</span>?",
    "Cada variável livre aparece na solução geral (nenhuma foi «perdida»)?"
  ],
  "a3-3": [
    "Cobriste <em>todos</em> os casos, incluindo os valores que anulam um pivô?",
    "Em cada caso disseste SPD / SPI / SI <em>e</em> quantas soluções há?",
    "No caso em que um pivô desaparece, olhaste para o lado direito da equação?"
  ],
  "a3-4": [
    "Em cada <span class=\"math\">|<i>A</i><sub><i>i</i></sub>|</span> substituíste a coluna <i>i</i> pelo termo independente?",
    "A solução verifica o sistema original?",
    "Se usaste Cramer, confirmaste <span class=\"math\">|<i>A</i>| ≠ 0</span>?"
  ],

  /* ---------------- Módulo 4 ---------------- */
  "a4-1": [
    "Testaste o vetor nulo (é o atalho para excluir candidatos)?",
    "Na prova, usaste elementos genéricos com parâmetros <em>diferentes</em> (α e β, não o mesmo)?",
    "No contraexemplo, disseste qual condição falha e com que elementos?"
  ],
  "a4-2": [
    "Se o sistema deu impossível, escreveste «não é combinação linear»?",
    "Os coeficientes encontrados verificam <span class=\"math\">αu + βv = w</span>?",
    "Nos geradores, a característica da matriz dos vetores iguala a dimensão do espaço?"
  ],
  "a4-3": [
    "A matriz tem os vetores nas colunas (e não nas linhas de forma inconsistente)?",
    "<span class=\"math\">car(<i>M</i>)</span> é igual ao número de vetores? Se for menor, são LD.",
    "Em <span class=\"math\">ℝ<sup>n</sup></span>, com mais de <span class=\"math\">n</span> vetores, respondeste LD?"
  ],
  "a4-4": [
    "A base tem exatamente <span class=\"math\">dim(<i>F</i>)</span> vetores?",
    "Cada vetor da base pertence a <span class=\"math\"><i>F</i></span> (verifica as equações)?",
    "Os vetores são LI (escalonaste para confirmar)?"
  ],

  /* ---------------- Módulo 5 ---------------- */
  "a5-1": [
    "A soma dos valores próprios é igual a <span class=\"math\">tr(<i>A</i>)</span>?",
    "O produto é igual a <span class=\"math\">|<i>A</i>|</span>?",
    "O polinómio tem grau <span class=\"math\"><i>n</i></span> (tantos λ como a ordem)?"
  ],
  "a5-1::0": [
    "Os teus três valores somam <span class=\"math\">tr(<i>E</i>) = 6</span> e multiplicam <span class=\"math\">|<i>E</i>| = 6</span>?",
    "Valores distintos ⇒ três vetores próprios LI: cada espaço próprio tem dimensão 1?",
    "Confirma um deles: <span class=\"math\"><i>E</i>·(1,−2,−2) = 2·(1,−2,−2)</span>?"
  ],
  "a5-1::1": [
    "Os teus valores somam <span class=\"math\">tr(<i>C</i>) = 8</span> e multiplicam <span class=\"math\">|<i>C</i>| = 16</span>?",
    "<span class=\"math\">λ = 2</span> é duplo: <span class=\"math\">dim <i>E</i>(2)</span> deu 2?",
    "Confirma <span class=\"math\"><i>C</i>·(1,0,1) = 2·(1,0,1)</span>?"
  ],
  "a5-1::2": [
    "A soma dos dois valores dá 8?",
    "O produto dá 12?",
    "O polinómio <span class=\"math\">λ² − 8λ + 12</span> tem essas raízes?"
  ],
  "a5-2": [
    "<span class=\"math\">dim <i>E</i>(λ) = <i>n</i> − car(<i>A</i>−λ<i>I</i>)</span>?",
    "Nenhum vetor próprio é o vetor nulo?",
    "Se <span class=\"math\">λ = 0</span> é valor próprio, resolveste <span class=\"math\"><i>A</i>x = 0</span> e não <span class=\"math\">(<i>A</i>−0<i>I</i>)</span> «a menos» de nada?"
  ],
  "a5-3": [
    "A soma das dimensões dos espaços próprios é <span class=\"math\"><i>n</i></span>?",
    "<span class=\"math\"><i>P</i></span> tem os vetores próprios nas colunas e <span class=\"math\"><i>D</i></span> os λ na mesma ordem?",
    "Verificaste <span class=\"math\"><i>AP</i> = <i>PD</i></span> (mais rápido do que calcular <span class=\"math\"><i>P</i><sup>−1</sup></span>)?"
  ],
  "a5-4": [
    "Confirmaste <span class=\"math\">Σλ = tr(<i>A</i>)</span> e <span class=\"math\">Πλ = |<i>A</i>|</span>?",
    "Só usaste regras válidas (potências, inversa, transposta) e nenhuma para a soma?",
    "Se a matriz for invertível, nenhum valor próprio é 0?"
  ],
  "a5-4::1": [
    "O espetro de <span class=\"math\"><i>A</i></span> está calculado antes de julgar as alíneas?",
    "Em cada alínea, o valor próprio que aparece é <span class=\"math\">0</span>? (é isso que anula o determinante)",
    "A alínea que escolheste é a única com um λ nulo?"
  ],

  /* ---------------- Módulo 6 ---------------- */
  "a6-1": [
    "O produto interno é um número (não um vetor)?",
    "O ângulo está entre <span class=\"math\">0°</span> e <span class=\"math\">180°</span>?",
    "Simplificaste <span class=\"math\">cos θ</span> antes de calcular o ângulo?"
  ],
  "a6-2": [
    "O resultado é perpendicular a <em>ambos</em> os vetores (dois produtos internos nulos)?",
    "Trocaste o sinal do termo <span class=\"math\">e₂</span>?",
    "Se pediste uma área, o valor é a norma (e o triângulo é metade)?"
  ],
  "a6-3": [
    "Substituíste o ponto dado na equação que escreveste?",
    "Se alguma componente do diretor é nula, evitaste dividir por zero?",
    "A normal é perpendicular aos dois diretores (produto interno nulo)?"
  ],
  "a6-4": [
    "No ângulo reta–plano usaste <em>seno</em>?",
    "Dividiste por <span class=\"math\">‖n‖</span> na distância ao plano e por <span class=\"math\">‖v‖</span> na distância à reta?",
    "A distância é <span class=\"math\">≥ 0</span> e o ângulo está em <span class=\"math\">[0°, 90°]</span> (ângulo entre retas e planos toma-se agudo)?"
  ],
  "a6-5": [
    "Completaste o quadrado em <em>cada</em> variável que aparece ao quadrado?",
    "Depois de dividir, o lado direito é <span class=\"math\">1</span>?",
    "Conferiste os sinais dos coeficientes (é o que distingue elipse de hipérbole)?"
  ],

  /* ---------------- Exceções por exercício ---------------- */
  "a4-2::1": [
    "Com <span class=\"math\">α = −8</span>, experimenta <span class=\"math\">5u − 2v</span> e vê se dá <span class=\"math\">(1,0,−8)</span>.",
    "As duas primeiras coordenadas não dependem de α: resolveu-as primeiro?",
    "Para outros valores de α o sistema é impossível (não é «dá outro α»)?"
  ],
  "a4-4::2": [
    "A base tem 2 vetores (<span class=\"math\">dim = 4 − 2</span>)?",
    "Cada vetor verifica <span class=\"math\">x = z = w</span>?",
    "Os dois vetores são LI?"
  ],
  "a2-4::0": [
    "A é triangular: o determinante é o produto da diagonal?",
    "A condição ficou em função de α <em>e</em> β (os dois parâmetros)?",
    "Os valores excluídos anulam mesmo o determinante?"
  ],
  "a2-4::1": [
    "O determinante fatorizado deu <span class=\"math\">(<i>x</i>−1)²(<i>x</i>+2)</span>?",
    "Em <span class=\"math\">x = 1</span> as três linhas ficam iguais — logo é singular?",
    "A resposta exclui os dois valores e mais nenhum?"
  ],
  "a6-4::2": [
    "Usaste <span class=\"math\">‖(<i>P</i>−<i>P</i>₀)×v‖ / ‖v‖</span> (e não o produto interno)?",
    "A norma do diretor está no denominador?",
    "O resultado é positivo e menor do que a distância à origem?"
  ],
  "a1-5::1": [
    "As proposições são universais (<span class=\"math\">∀</span>): procuraste um contraexemplo em vez de «confirmar»?",
    "Testaste matrizes com uma só entrada não nula (têm quadrado nulo)?",
    "Se disseste «verdadeira», tens um argumento e não apenas exemplos?"
  ],
  "a2-2::3": [
    "Encontraste a razão para o determinante ser 0 (coluna nula, linhas proporcionais)?",
    "Fizeste a conta para confirmar que é mesmo 0?",
    "A justificação menciona a propriedade usada, não só o resultado?"
  ],
  "a3-4::1": [
    "Montaste <em>três</em> equações em <span class=\"math\">a, b, c</span> (uma por ponto)?",
    "O sistema é 3×3 e tem <span class=\"math\">|<i>A</i>| ≠ 0</span>?",
    "A parábola obtida passa nos três pontos (substituir é a prova)?"
  ],
  "a4-1::2": [
    "Caracterizaste os elementos de <span class=\"math\"><i>F</i><sub>2</sub></span> como <span class=\"math\">(0, <i>x</i>, 2<i>x</i>, 3<i>x</i>)</span>?",
    "Mostraste o vetor nulo (com <span class=\"math\">x = 0</span>)?",
    "Fizeste a soma e o escalar com <span class=\"math\">x</span> e <span class=\"math\">y</span> distintos e voltaste à forma <span class=\"math\">(0, ·, 2·, 3·)</span>?"
  ],
  "a6-3::1": [
    "O diretor é <span class=\"math\">v = <i>B</i> − <i>A</i></span> e não o ponto?",
    "Substituíste <span class=\"math\">λ = 0</span> e <span class=\"math\">λ = 1</span> para ver se dão <i>A</i> e <i>B</i>?",
    "Há alguma componente nula no diretor? Então a forma cartesiana é parcial <em>e</em> com a coordenada constante."
  ]
});

window.JUSTIFICA_ALG = Object.assign(window.JUSTIFICA_ALG || {}, {

  "a1-1::1": {
    passos: [
      "Escreve a definição do tipo em causa: diagonal = zeros fora da diagonal; escalar = diagonal constante; triangular = zeros de um dos lados.",
      "Compara a matriz dada com a definição, entrada a entrada.",
      "Se for verdadeira, diz que a definição se verifica; se for falsa, aponta a entrada que a viola."
    ],
    armadilha: "Os tipos estão encaixados: toda a matriz diagonal é triangular (superior e inferior) e toda a escalar é diagonal — por isso «ser X» não impede «ser Y»."
  },
  "a1-2::2": {
    passos: [
      "Escreve o tipo de cada matriz ao lado do nome (A: 2×3, B: 2×2, C: 3×2).",
      "Para cada proposição, verifica a compatibilidade na ordem certa: no produto, colunas da primeira = linhas da segunda.",
      "Conclui «bem definida» só quando as dimensões encaixam em todas as operações envolvidas."
    ],
    armadilha: "«Ordem 2» quer dizer 2×2; somar exige o mesmo tipo, mas multiplicar não — e uma potência só existe para matrizes quadradas."
  },
  "a1-3::1": {
    passos: [
      "Escreve o que significa ser simétrica: <span class=\"math\"><i>A</i><sup>T</sup> = <i>A</i></span>.",
      "Usa as regras <span class=\"math\">(<i>AB</i>)<sup>T</sup> = <i>B</i><sup>T</sup><i>A</i><sup>T</sup></span> e <span class=\"math\">(<i>A</i>+<i>B</i>)<sup>T</sup> = <i>A</i><sup>T</sup>+<i>B</i><sup>T</sup></span>.",
      "Para a soma, conclui; para o produto, nota que <span class=\"math\"><i>B</i><sup>T</sup><i>A</i><sup>T</sup> = <i>AB</i></span> só se as matrizes comutarem.",
      "Se a proposição for falsa, apresenta um par concreto que a viole."
    ],
    armadilha: "Um exemplo que verifica a igualdade não prova a proposição; trocar a ordem em <span class=\"math\">(<i>AB</i>)<sup>T</sup></span> é o que faz o produto parecer simétrico."
  },
  "a1-4::1": {
    passos: [
      "Para refutar, escolhe duas matrizes invertíveis simples (por exemplo <span class=\"math\"><i>I</i></span> e <span class=\"math\">2<i>I</i></span>).",
      "Calcula <span class=\"math\"><i>A</i><sup>−1</sup> + <i>B</i><sup>−1</sup></span>.",
      "Calcula <span class=\"math\">(<i>A</i>+<i>B</i>)<sup>−1</sup></span>.",
      "Compara e conclui que a igualdade é falsa."
    ],
    armadilha: "Escolher um par em que a igualdade se verifica não prova nada; para refutar basta um par em que falha."
  },
  "a1-5::1": {
    passos: [
      "As proposições são universais: para provar precisas de um argumento geral, para refutar basta uma matriz.",
      "Testa os casos clássicos: matrizes nulas, múltiplos de <span class=\"math\"><i>I</i></span> e matrizes com uma só entrada não nula fora da diagonal.",
      "Se um caso falha, apresenta-o com a conta do quadrado e conclui que a proposição é falsa."
    ],
    armadilha: "«Não encontro contraexemplo» não é demonstração — há matrizes não nulas com quadrado nulo."
  },
  "a2-2::0": {
    passos: [
      "Escreve as regras válidas: <span class=\"math\">|<i>AB</i>| = |<i>A</i>||<i>B</i>|</span>, <span class=\"math\">|<i>A</i><sup>T</sup>| = |<i>A</i>|</span>, <span class=\"math\">|<i>cA</i>| = <i>c</i><sup><i>n</i></sup>|<i>A</i>|</span>.",
      "Em cada proposição, identifica se usa uma regra válida ou uma «regra inventada».",
      "Onde não há regra (somas), procura um contraexemplo numérico 2×2."
    ],
    armadilha: "Não existe fórmula para <span class=\"math\">|<i>A</i>+<i>B</i>|</span>; e em ordem 2 o sinal de <span class=\"math\">|−<i>A</i>|</span> desaparece, porque o expoente é par."
  },
  "a2-2::3": {
    passos: [
      "Procura estrutura na matriz: coluna nula, linhas proporcionais, matriz triangular.",
      "Aplica a regra correspondente: linha ou coluna nula ⇒ determinante 0; triangular ⇒ produto da diagonal.",
      "Justifica com a regra usada, não com o resultado."
    ],
    armadilha: "Muitos zeros não implicam determinante nulo: uma triangular com zeros fora da diagonal pode ter determinante não nulo."
  },
  "a3-1::1": {
    passos: [
      "Num sistema homogéneo, <span class=\"math\"><i>b</i> = 0</span> e <span class=\"math\">car(<i>A</i>|0) = car(<i>A</i>)</span>: é sempre possível.",
      "Pelo critério de Rouché-Capelli, é determinado só se <span class=\"math\">car(<i>A</i>) = <i>n</i></span>.",
      "Com mais incógnitas do que equações, conta os graus de liberdade: <span class=\"math\"><i>n</i> − car(<i>A</i>)</span>."
    ],
    armadilha: "«Sempre possível» não é «sempre determinado»; com 5 equações e 10 incógnitas o sistema nunca é determinado."
  },
  "a3-3::2": {
    passos: [
      "A matriz já é triangular: os pivôs são <span class=\"math\">1</span>, <span class=\"math\">1</span> e <span class=\"math\">k₁−1</span>.",
      "Se <span class=\"math\">k₁ ≠ 1</span>, há três pivôs ⇒ possível e determinado para qualquer <span class=\"math\">k₂</span>.",
      "Se <span class=\"math\">k₁ = 1</span>, o último pivô desaparece: olha para o lado direito <span class=\"math\">k₂+k₁</span>. Nulo ⇒ indeterminado; não nulo ⇒ impossível."
    ],
    armadilha: "Concluir «depende de <span class=\"math\">k₂</span>» sem analisar o caso <span class=\"math\">k₁ = 1</span> é o erro típico."
  },
  "a4-1::0": {
    passos: [
      "Caracteriza os elementos do conjunto («são da forma…»).",
      "Toma dois elementos genéricos <span class=\"math\">u</span> e <span class=\"math\">v</span>, com parâmetros diferentes.",
      "Testa a soma e o produto por escalar e mostra que o resultado sai do conjunto.",
      "Conclui indicando qual das três condições falha."
    ],
    armadilha: "Dizer «não é subespaço» sem contraexemplo não vale; e escolher <span class=\"math\">u = v</span> costuma esconder a falha."
  },
  "a4-1::1": {
    passos: [
      "Reescreve a condição na forma «expressão = 0» e vê se é linear e homogénea.",
      "Equação linear homogénea ⇒ subespaço: mostra a soma e o produto por escalar numa linha.",
      "Termo independente ≠ 0 ou equação não linear ⇒ não é subespaço: apresenta o elemento que falha (o vetor nulo é o atalho)."
    ],
    armadilha: "<span class=\"math\">x = 1 − y</span> tem termo independente e <span class=\"math\">x = y²</span> não é linear; em ambos o primeiro a falhar é o vetor nulo."
  },
  "a4-3::1": {
    passos: [
      "Iguala o vetor a uma combinação dos geradores: <span class=\"math\">α₁v₁ + … = x</span>.",
      "Monta o sistema (ou a matriz com os geradores) e escalona.",
      "Conclui: possível ⇒ pertence; impossível ⇒ não pertence.",
      "Confirma os coeficientes encontrados na combinação."
    ],
    armadilha: "Se os geradores forem múltiplos entre si, o subespaço gerado é uma reta; e o número de coordenadas tem de bater certo com o espaço."
  },
  "a5-3::0": {
    passos: [
      "Calcula o espetro de cada matriz.",
      "Valores todos distintos ⇒ diagonalizável: escreve isso e a razão.",
      "Com valor repetido, calcula <span class=\"math\">dim <i>E</i>(λ) = <i>n</i> − car(<i>A</i>−λ<i>I</i>)</span> e compara com a multiplicidade algébrica."
    ],
    armadilha: "Ser triangular não decide nada; e uma matriz escalar é diagonalizável apesar de ter um valor próprio triplo."
  },
  "a5-3::1": {
    passos: [
      "Calcula <span class=\"math\">Π<sub><i>A</i></sub>(λ)</span> e o espetro.",
      "Para cada valor próprio, escreve uma base de <span class=\"math\"><i>E</i>(λ)</span>.",
      "Junta os vetores numa matriz <span class=\"math\"><i>P</i></span> e mostra que são LI (senão <span class=\"math\"><i>P</i></span> não é invertível).",
      "Escreve <span class=\"math\"><i>D</i></span> com os λ na ordem das colunas de <span class=\"math\"><i>P</i></span> e verifica <span class=\"math\"><i>AP</i> = <i>PD</i></span>."
    ],
    armadilha: "A ordem de <span class=\"math\"><i>P</i></span> e de <span class=\"math\"><i>D</i></span> tem de coincidir; e sem dizer que os vetores são LI a demonstração fica incompleta."
  },
  "a5-4::0": {
    passos: [
      "Para a transposta: <span class=\"math\">Π<sub><i>A</i><sup>T</sup></sub>(λ) = |<i>A</i><sup>T</sup>−λ<i>I</i>| = |(<i>A</i>−λ<i>I</i>)<sup>T</sup>| = |<i>A</i>−λ<i>I</i>|</span>.",
      "Para a invertibilidade: <span class=\"math\"><i>Av</i> = 0</span> com <span class=\"math\">v ≠ 0</span> ⇔ núcleo não trivial ⇔ <span class=\"math\">|<i>A</i>| = 0</span>.",
      "Conclui cada proposição nomeando a equivalência usada."
    ],
    armadilha: "Mesmo espetro não significa mesmos vetores próprios; e «0 é valor próprio» é «|<i>A</i>| = 0», não «<i>A</i> = 0»."
  },
  "a5-4::1": {
    passos: [
      "Calcula o espetro de <span class=\"math\"><i>A</i></span> antes de olhar para as alíneas.",
      "Usa as regras: <span class=\"math\">λ(<i>A</i>²) = λ²</span>, <span class=\"math\">λ(<i>A</i>−4<i>I</i>) = λ−4</span>, <span class=\"math\">λ(<i>A</i><sup>−1</sup>+<i>I</i>) = 1/λ+1</span>.",
      "A alínea verdadeira é a que tem 0 no espetro dessa matriz (determinante nulo)."
    ],
    armadilha: "Calcular as quatro matrizes e os quatro determinantes funciona, mas é lento e propenso a erros de conta."
  },
  "a6-2::0": {
    passos: [
      "Calcula <span class=\"math\">x×y</span> pelo determinante simbólico, com o sinal trocado no termo <span class=\"math\">e₂</span>.",
      "Usa <span class=\"math\">y×x = −(x×y)</span> em vez de repetir a conta.",
      "Para provar a perpendicularidade, calcula os dois produtos internos e mostra que são 0."
    ],
    armadilha: "«Vê-se que é perpendicular» não é justificação: a prova são as igualdades <span class=\"math\">(x×y)·x = 0</span> e <span class=\"math\">(x×y)·y = 0</span>."
  }
});
