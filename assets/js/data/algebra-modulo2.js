/* Álgebra Linear — módulo 2: Determinantes. */

window.ALGEBRA.modulos.push({
  id: "am2",
  numero: "2",
  titulo: "Determinantes",
  subtitulo: "Calcular, usar propriedades e decidir invertibilidade — a ponte entre matrizes e sistemas.",
  icone: "▧",
  capitulos: [
    {
      id: "a2-1",
      numero: "2.1",
      titulo: "Definição e cálculo de determinantes",
      resumo: "Determinante de 2×2, regra de Sarrus, Teorema de Laplace e significado geométrico.",
      secoes: [
        {
          titulo: "Determinante de 2×2 e de 3×3",
          html:
            '<p>O <strong>determinante</strong> é um número que se associa a uma matriz <strong>quadrada</strong>. ' +
            'Representa-se por <span class="math">|<i>A</i>|</span> (a convenção do curso) ou por ' +
            '<span class="math">det(<i>A</i>)</span>. Para uma matriz de ordem 1, <span class="math">|[<i>a</i>]| = <i>a</i></span>.</p>' +
            '<p>Para ordem 2, a <strong>fórmula de Leibniz</strong> reduz-se a dois produtos: ' +
            '<span class="math">' + MAT([["a", "b"], ["c", "d"]]) + ' → |<i>A</i>| = <i>ad</i> − <i>bc</i></span>.</p>' +
            '<p>Para ordem 3 usa-se a <strong>regra de Sarrus</strong>: repetem-se as duas primeiras colunas à direita ' +
            'e somam-se os três produtos das diagonais descendentes, subtraindo os três das ascendentes.</p>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>A regra de Sarrus <strong>só vale para ordem 3</strong>. ' +
            'Para ordem 4 ou superior é preciso o Teorema de Laplace (ou reduzir a triangular). Usar Sarrus numa matriz ' +
            '4×4 é o erro mais frequente deste capítulo.</p></div></div>' +
            '<p>Casos imediatos: numa matriz <strong>triangular</strong> (ou diagonal), o determinante é o produto dos ' +
            'elementos da diagonal principal.</p>'
        },
        {
          titulo: "Teorema de Laplace",
          html:
            '<p>Desenvolve-se o determinante ao longo de uma linha (ou coluna) qualquer, multiplicando cada elemento pelo ' +
            'seu <strong>complemento algébrico</strong>: o determinante da matriz que sobra ao apagar essa linha e essa ' +
            'coluna, com sinal <span class="math">(−1)<sup><i>i</i>+<i>j</i></sup></span>.</p>' +
            '<p>Na prática escolhe-se a linha ou coluna com <strong>mais zeros</strong>: os termos correspondentes ' +
            'desaparecem e o trabalho reduz-se.</p>'
        },
        {
          titulo: "Interpretação geométrica",
          html:
            '<p>O determinante mede <strong>áreas e volumes</strong>, com sinal:</p>' +
            '<ul>' +
            '<li>dois vetores de <span class="math">ℝ<sup>2</sup></span> → área do paralelogramo ' +
            '<span class="math">= |det|</span>; a área do triângulo é metade;</li>' +
            '<li>três vetores de <span class="math">ℝ<sup>3</sup></span> → volume do paralelepípedo ' +
            '<span class="math">= |det|</span>.</li>' +
            '</ul>' +
            '<p>Se o determinante é <strong>0</strong>, os vetores são linearmente dependentes: a figura fica «achatada» ' +
            '(área ou volume nulo). Isto é a mesma ideia que «matriz singular» do capítulo seguinte.</p>'
        }
      ],
      formulas: [
        { nome: "Determinante 2×2", expr: "|<i>A</i>| = <i>a<sub>11</sub>a<sub>22</sub></i> − <i>a<sub>12</sub>a<sub>21</sub></i>", onde: "só para ordem 2" },
        { nome: "Regra de Sarrus", expr: "|<i>A</i>| = <i>a<sub>11</sub>a<sub>22</sub>a<sub>33</sub></i> + <i>a<sub>12</sub>a<sub>23</sub>a<sub>31</sub></i> + <i>a<sub>13</sub>a<sub>21</sub>a<sub>32</sub></i> − <i>a<sub>13</sub>a<sub>22</sub>a<sub>31</sub></i> − <i>a<sub>11</sub>a<sub>23</sub>a<sub>32</sub></i> − <i>a<sub>12</sub>a<sub>21</sub>a<sub>33</sub></i>", onde: "apenas ordem 3" },
        { nome: "Teorema de Laplace", expr: "|<i>A</i>| = Σ<sub><i>k</i>=1</sub><sup><i>n</i></sup> (−1)<sup><i>i</i>+<i>k</i></sup> <i>a<sub>ik</sub></i> |<i>A<sub>ik</sub></i>|", onde: "expansão ao longo da linha <i>i</i> (ou coluna, trocando índices)" },
        { nome: "Áreas e volumes", expr: "área = |det(<i>u</i>, <i>v</i>)| · volume = |det(<i>u</i>, <i>v</i>, <i>w</i>)|", onde: "determinante 0 → vetores dependentes" }
      ],
      exemplos: [
        {
          titulo: "Determinante 3×3 pela regra de Sarrus",
          enunciado: '<p>Calcula o determinante de <span class="math"><i>C</i> = ' +
            MAT([["2", "−1", "3"], ["−1", "2", "−2"], ["1", "4", "0"]]) + '</span>.</p>',
          passos: [
            'Diagonais descendentes: <span class="math">2·2·0 = 0</span>, <span class="math">(−1)(−2)(1) = 2</span>, ' +
            '<span class="math">3·(−1)·4 = −12</span>.',
            'Diagonais ascendentes: <span class="math">3·2·1 = 6</span>, <span class="math">2·(−2)·4 = −16</span>, ' +
            '<span class="math">(−1)(−1)·0 = 0</span>.',
            'Soma das descendentes menos soma das ascendentes: <span class="math">(0 + 2 − 12) − (6 − 16 + 0) = −10 + 10 = 0</span>.'
          ],
          resultado: '<span class="math">|<i>C</i>| = 0</span> — a matriz é singular (a 3.ª linha é combinação das outras)'
        },
        {
          titulo: "Área de um paralelogramo",
          enunciado: '<p>Determina a área do paralelogramo formado pelos vetores <span class="math">(1, 3)</span> e ' +
            '<span class="math">(1, 1)</span>.</p>',
          passos: [
            'Escrevem-se os vetores como colunas (ou linhas) de uma matriz 2×2: ' +
            '<span class="math">' + MAT([["1", "1"], ["3", "1"]]) + '</span>.',
            'Calcula-se o determinante: <span class="math">1·1 − 1·3 = −2</span>.',
            'A área é o módulo: <span class="math">|−2| = 2</span>. O sinal negativo indica apenas a orientação.'
          ],
          resultado: 'Área <span class="math">= 2</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: '<p>Calcula o determinante de <span class="math"><i>B</i> = ' + MAT([["3", "−6"], ["2", "4"]]) + '</span>.</p>',
          solucao:
            '<p><span class="math">|<i>B</i>| = 3·4 − (−6)·2 = 12 + 12 = 24</span>.</p>' +
            '<p>Reparar no sinal: o termo é <span class="math">−(−6·2)</span>, e como o segundo elemento é negativo ' +
            'a contribuição é positiva.</p>',
          fonte: "TALGA TP — cap. 2, ex. 1"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Calcula o determinante de <span class="math"><i>D</i> = ' +
            MAT([["0", "−1", "2"], ["−1", "2", "0"], ["2", "−3", "−2"]]) + '</span> pela fórmula de Leibniz e confirma ' +
            'com a regra de Sarrus.</p>',
          solucao:
            '<p>Leibniz soma os seis produtos <span class="math"><i>a</i><sub>1σ(1)</sub><i>a</i><sub>2σ(2)</sub>' +
            '<i>a</i><sub>3σ(3)</sub></span> com o sinal da permutação:</p>' +
            '<p><span class="math">0·2·(−2) − (−1)(−1)(−2) − 2·2·2 + 0·0·(−3) + (−1)·0·2 + 2·(−1)(−3)</span> ' +
            '<span class="math">= 0 + 2 − 8 + 0 + 0 + 6 = 0</span>.</p>' +
            '<p>Por Sarrus: descendentes <span class="math">0 + 0 + 6 = 6</span>, ascendentes ' +
            '<span class="math">8 + 0 − 2 = 6</span>, logo <span class="math">|<i>D</i>| = 6 − 6 = 0</span>.</p>' +
            '<p>As duas contas coincidem. E há uma razão para o zero: ' +
            '<span class="math">ℓ<sub>1</sub> + ℓ<sub>3</sub> = (2, −4, 0) = −2ℓ<sub>2</sub></span>, ' +
            'logo as linhas são linearmente dependentes.</p>',
          fonte: "TALGA TP — cap. 2, ex. 22 (D)"
        },
        {
          nivel: "Básico",
          enunciado: '<p>Calcula o determinante de <span class="math"><i>A</i> = ' +
            MAT([["1", "0", "1"], ["0", "1", "0"], ["1", "1", "0"]]) + '</span>.</p>',
          solucao:
            '<p>A segunda linha só tem o elemento 2,1 nulo e o 2,2 igual a 1: compensa desenvolver por essa linha. ' +
            'O único termo que sobrevive é <span class="math">(−1)<sup>2+2</sup>·1·</span>determinante de ' +
            '<span class="math">' + MAT([["1", "1"], ["1", "0"]]) + '</span>.</p>' +
            '<p><span class="math">|<i>A</i>| = 1·(1·0 − 1·1) = −1</span>.</p>',
          fonte: "TALGA TP — cap. 2, ex. 5"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Determina o volume do paralelepípedo formado pelos vetores ' +
            '<span class="math">(1, 2, 3)</span>, <span class="math">(0, 4, 5)</span> e <span class="math">(0, 0, −6)</span>.</p>',
          solucao:
            '<p>O determinante da matriz com estes vetores nas linhas é triangular: ' +
            '<span class="math">1·4·(−6) = −24</span>.</p>' +
            '<p>O volume é o módulo: <span class="math">|−24| = 24</span>. O sinal diz apenas que o triedro é ' +
            '«esquerdino».</p>',
          fonte: "TALGA TP — cap. 2, ex. 9"
        }
      ]
    },
    {
      id: "a2-2",
      numero: "2.2",
      titulo: "Propriedades dos determinantes",
      resumo: "As regras que evitam calcular tudo de novo: produtos, transposta, escalares e operações elementares.",
      secoes: [
        {
          titulo: "As propriedades essenciais",
          html:
            '<p>O determinante é <strong>multiplicativo</strong> e <strong>invariante sob transposição</strong>:</p>' +
            '<p><span class="math">|<i>AB</i>| = |<i>A</i>||<i>B</i>|</span>, ' +
            '<span class="math">|<i>A</i><sup>T</sup>| = |<i>A</i>|</span> e, se <i>A</i> é invertível, ' +
            '<span class="math">|<i>A</i><sup>−1</sup>| = 1/|<i>A</i>|</span>.</p>' +
            '<p>Multiplicar <strong>uma linha</strong> por um escalar multiplica o determinante por esse escalar; ' +
            'multiplicar a <strong>matriz inteira</strong> (de ordem <i>n</i>) por <i>k</i> multiplica-o por ' +
            '<span class="math"><i>k</i><sup><i>n</i></sup></span>. Por isso <span class="math">|−<i>A</i>| = ' +
            '(−1)<sup><i>n</i></sup>|<i>A</i>|</span> — e não <span class="math">−|<i>A</i>|</span> quando <i>n</i> é par.</p>' +
            '<p>Efeito das operações elementares: trocar duas linhas <strong>muda o sinal</strong>; multiplicar uma linha ' +
            'por <i>k</i> multiplica o determinante por <i>k</i>; somar a uma linha um múltiplo de outra ' +
            '<strong>não altera</strong> o determinante. É esta última que permite triangular e multiplicar a diagonal.</p>'
        },
        {
          titulo: "Determinante, invertibilidade e característica",
          html:
            '<p>Para uma matriz quadrada de ordem <i>n</i>, as afirmações seguintes são todas equivalentes:</p>' +
            '<p><span class="math">|<i>A</i>| ≠ 0</span> · <span class="math"><i>A</i></span> é invertível · ' +
            '<span class="math">car(<i>A</i>) = <i>n</i></span> · <span class="math">fer(<i>A</i>) = <i>I<sub>n</sub></i></span> · ' +
            'as linhas são linearmente independentes.</p>' +
            '<p>Consequências diretas: uma linha nula dá determinante 0; duas linhas iguais (ou proporcionais) dão 0; ' +
            'e se <span class="math"><i>A</i><sup><i>p</i></sup> = 0</span> então <span class="math">|<i>A</i>|<sup><i>p</i></sup> = 0</span>, ' +
            'logo <span class="math">|<i>A</i>| = 0</span>.</p>' +
            '<div class="callout"><span class="ci">⚠</span><div><p><span class="math">|<i>A</i>+<i>B</i>| ≠ |<i>A</i>| + |<i>B</i>|</span> ' +
            'e <span class="math">|<i>A</i>+<i>B</i>|</span> não pode ser determinado a partir de <span class="math">|<i>A</i>|</span> ' +
            'e <span class="math">|<i>B</i>|</span>. Só o <strong>produto</strong> tem regra.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Determinante do produto", expr: "|<i>AB</i>| = |<i>A</i>| |<i>B</i>|", onde: "matrizes quadradas da mesma ordem" },
        { nome: "Determinante da transposta", expr: "|<i>A</i><sup>T</sup>| = |<i>A</i>|", onde: "linhas e colunas contam o mesmo" },
        { nome: "Determinante da inversa", expr: "|<i>A</i><sup>−1</sup>| = 1 / |<i>A</i>|", onde: "só se |<i>A</i>| ≠ 0" },
        { nome: "Escalar", expr: "|<i>kA</i>| = <i>k</i><sup><i>n</i></sup> |<i>A</i>|", onde: "<i>A</i> de ordem <i>n</i>; o expoente é a ordem, não 1" },
        { nome: "Invertibilidade", expr: "|<i>A</i>| ≠ 0 ⇔ car(<i>A</i>) = <i>n</i> ⇔ <i>A</i> invertível", onde: "matriz quadrada de ordem <i>n</i>" }
      ],
      exemplos: [
        {
          titulo: "Calcular um determinante sem calcular tudo",
          enunciado: '<p>Sejam <i>A</i> e <i>B</i> de ordem 3 com <span class="math">|<i>A</i>| = 1</span> e ' +
            '<span class="math">|<i>B</i>| = 4</span>. Calcula <span class="math">|(2<i>A</i>)<sup>−1</sup><i>B</i><sup>T</sup>|</span>.</p>',
          passos: [
            '<span class="math">|2<i>A</i>| = 2<sup>3</sup>|<i>A</i>| = 8·1 = 8</span> (a ordem é 3, logo o expoente é 3).',
            '<span class="math">|(2<i>A</i>)<sup>−1</sup>| = 1/8</span> e <span class="math">|<i>B</i><sup>T</sup>| = |<i>B</i>| = 4</span>.',
            'Pelo produto: <span class="math">|(2<i>A</i>)<sup>−1</sup><i>B</i><sup>T</sup>| = (1/8)·4 = 1/2</span>.'
          ],
          resultado: '<span class="math">1/2</span>'
        },
        {
          titulo: "Triangular para calcular",
          enunciado: '<p>Calcula <span class="math">|<i>A</i>|</span> para ' +
            '<span class="math"><i>A</i> = ' + MAT([["2", "−1", "3", "5"], ["0", "1", "2", "3"], ["4", "−1", "−2", "1"], ["−2", "3", "1", "4"]]) +
            '</span>.</p>',
          passos: [
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> − 2ℓ<sub>1</sub></span> e ' +
            '<span class="math">ℓ<sub>4</sub> ← ℓ<sub>4</sub> + ℓ<sub>1</sub></span> (operações de tipo III: não alteram o determinante).',
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> − ℓ<sub>2</sub></span> e ' +
            '<span class="math">ℓ<sub>4</sub> ← ℓ<sub>4</sub> − 2ℓ<sub>2</sub></span> obtém-se uma matriz triangular ' +
            'com diagonal <span class="math">2, 1, −10, 3</span>.',
            'O determinante é o produto da diagonal: <span class="math">2·1·(−10)·3 = −60</span>.'
          ],
          resultado: '<span class="math">|<i>A</i>| = −60</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Sejam <span class="math"><i>A</i>, <i>B</i> ∈ <i>M</i><sub>2×2</sub>(ℝ)</span> com ' +
            '<span class="math">det(<i>A</i>) = 2</span> e <span class="math">det(<i>B</i>) = −2</span>. Indica, ' +
            'justificando, o valor lógico de:</p>' +
            '<p><strong>P<sub>1</sub></strong>: <span class="math">det(<i>A</i>+<i>B</i>) = 0</span>. ' +
            '<strong>P<sub>2</sub></strong>: <span class="math">det(−<i>A</i>) = −det(<i>A</i>)</span>. ' +
            '<strong>P<sub>3</sub></strong>: <span class="math">det(−<i>A</i>) = det(<i>A</i>)</span>. ' +
            '<strong>P<sub>4</sub></strong>: <span class="math">det(<i>AB</i>) = 0</span>.</p>',
          solucao:
            '<p><strong>P<sub>1</sub> — falsa.</strong> Só o produto tem regra; a soma não. Contraexemplo: ' +
            '<span class="math"><i>A</i> = ' + MAT([["2", "0"], ["0", "1"]]) + '</span> tem det 2 e ' +
            '<span class="math"><i>B</i> = ' + MAT([["1", "0"], ["0", "−2"]]) + '</span> tem det −2, mas ' +
            '<span class="math"><i>A</i>+<i>B</i> = ' + MAT([["3", "0"], ["0", "−1"]]) + '</span> tem det ' +
            '<span class="math">−3 ≠ 0</span>.</p>' +
            '<p><strong>P<sub>2</sub> — falsa</strong> e <strong>P<sub>3</sub> — verdadeira.</strong> Como a ordem é 2, ' +
            '<span class="math">det(−<i>A</i>) = (−1)<sup>2</sup>det(<i>A</i>) = det(<i>A</i>) = 2</span>. ' +
            'Só para ordem ímpar é que <span class="math">det(−<i>A</i>) = −det(<i>A</i>)</span>.</p>' +
            '<p><strong>P<sub>4</sub> — falsa.</strong> <span class="math">det(<i>AB</i>) = det(<i>A</i>)det(<i>B</i>) = 2·(−2) = −4 ≠ 0</span>.</p>',
          fonte: "TALGA TP — cap. 2, ex. 18"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Para <span class="math"><i>A</i> = ' + MAT([["2", "3", "4"], ["0", "1", "1"], ["0", "0", "1"]]) +
            '</span>, calcula <span class="math">det(<i>AA</i><sup>T</sup>)·det(<i>A</i><sup>−1</sup>)</span>.</p>',
          solucao:
            '<p><i>A</i> é triangular, logo <span class="math">|<i>A</i>| = 2·1·1 = 2</span>.</p>' +
            '<p><span class="math">det(<i>AA</i><sup>T</sup>) = |<i>A</i>|·|<i>A</i><sup>T</sup>| = 2·2 = 4</span> e ' +
            '<span class="math">det(<i>A</i><sup>−1</sup>) = 1/2</span>, donde o produto é <span class="math">4·(1/2) = 2</span>.</p>' +
            '<p>Em geral este produto vale sempre <span class="math">|<i>A</i>|</span>: simplifica-se antes de calcular ' +
            'tudo.</p>',
          fonte: "TALGA TP — cap. 2, ex. 19"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Sejam <i>A</i>, <i>B</i> de ordem 4 com <span class="math">|<i>A</i>| = −60</span> e ' +
            '<span class="math">|<i>B</i>| = 12</span>. Calcula <span class="math">|(<i>AB</i><sup>−1</sup>)<sup>T</sup>|</span>.</p>',
          solucao:
            '<p><span class="math">|(<i>AB</i><sup>−1</sup>)<sup>T</sup>| = |<i>AB</i><sup>−1</sup>| = ' +
            '|<i>A</i>|·|<i>B</i><sup>−1</sup>| = |<i>A</i>|/|<i>B</i>|</span>.</p>' +
            '<p><span class="math">= (−60)/12 = −5</span>.</p>',
          fonte: "TALGA TP — cap. 2, ex. 14"
        },
        {
          nivel: "Básico",
          enunciado: '<p>Indica, sem calcular, o determinante de <span class="math"><i>A</i> = ' +
            MAT([["0", "3", "0"], ["2", "1", "2"], ["2", "1", "3"]]) + '</span>.</p>',
          solucao:
            '<p>A primeira linha só tem um elemento não nulo: desenvolve-se por ela. ' +
            'O termo é <span class="math">(−1)<sup>1+2</sup>·3·</span>determinante de ' +
            '<span class="math">' + MAT([["2", "2"], ["2", "3"]]) + '</span> ' +
            '<span class="math">= −3(6 − 4) = −6</span>.</p>',
          fonte: "TALGA TP — cap. 2, ex. 31"
        }
      ]
    },
    {
      id: "a2-3",
      numero: "2.3",
      titulo: "Matriz adjunta e cálculo da inversa",
      resumo: "Complementos algébricos, matriz adjunta e a fórmula A⁻¹ = adj(A)/|A|.",
      secoes: [
        {
          titulo: "Complementos algébricos e matriz adjunta",
          html:
            '<p>O <strong>complemento algébrico</strong> (ou cofator) do elemento <span class="math"><i>a<sub>ij</sub></i></span> é ' +
            '<span class="math"><i>C<sub>ij</sub></i> = (−1)<sup><i>i</i>+<i>j</i></sup>|<i>A<sub>ij</sub></i>|</span>, ' +
            'onde <span class="math"><i>A<sub>ij</sub></i></span> é a matriz que sobra ao retirar a linha <i>i</i> e a coluna <i>j</i>.</p>' +
            '<p>A <strong>matriz adjunta</strong> é a transposta da matriz dos complementos algébricos: ' +
            '<span class="math">adj(<i>A</i>) = [<i>C<sub>ji</sub></i>]</span>. A transposição é o passo que se esquece — ' +
            'e que estraga o resultado.</p>' +
            '<p>Propriedade central: <span class="math"><i>A</i> · adj(<i>A</i>) = adj(<i>A</i>) · <i>A</i> = |<i>A</i>| <i>I<sub>n</sub></i></span>.</p>'
        },
        {
          titulo: "Inversa pelo método da adjunta",
          html:
            '<p>Se <span class="math">|<i>A</i>| ≠ 0</span>, então <span class="math"><i>A</i><sup>−1</sup> = ' +
            'adj(<i>A</i>) / |<i>A</i>|</span>. Se <span class="math">|<i>A</i>| = 0</span> a matriz é singular e ' +
            'não há inversa: a fórmula não se aplica.</p>' +
            '<p>Para ordem 2 há um atalho: trocam-se os elementos da diagonal principal, mudam-se os sinais dos outros ' +
            'dois e divide-se por <span class="math">|<i>A</i>|</span>.</p>' +
            '<div class="callout tip"><span class="ci">→</span><div><p>Qual método usar? A adjunta é boa para ' +
            '<strong>ordem 2 e 3</strong> e quando se quer o determinante de qualquer forma. Para ordem ≥ 4, ' +
            'Gauss-Jordan em <span class="math">[<i>A</i>|<i>I</i>]</span> dá muito menos trabalho.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Complemento algébrico", expr: "<i>C<sub>ij</sub></i> = (−1)<sup><i>i</i>+<i>j</i></sup> |<i>A<sub>ij</sub></i>|", onde: "retirar linha <i>i</i> e coluna <i>j</i>" },
        { nome: "Matriz adjunta", expr: "adj(<i>A</i>) = [<i>C<sub>ji</sub></i>] — transposta dos cofatores", onde: "não esquecer a transposição" },
        { nome: "Inversa pela adjunta", expr: "<i>A</i><sup>−1</sup> = adj(<i>A</i>) / |<i>A</i>|", onde: "só se |<i>A</i>| ≠ 0" }
      ],
      exemplos: [
        {
          titulo: "Inversa de uma triangular 3×3 pela adjunta",
          enunciado: '<p>Mostra que <span class="math"><i>E</i> = ' +
            MAT([["1", "1", "1"], ["0", "1", "1"], ["0", "0", "1"]]) + '</span> é invertível e determina a sua inversa.</p>',
          passos: [
            '<i>E</i> é triangular: <span class="math">|<i>E</i>| = 1·1·1 = 1 ≠ 0</span>, logo é invertível.',
            'Complementos algébricos: <span class="math"><i>C</i><sub>11</sub> = 1</span>, ' +
            '<span class="math"><i>C</i><sub>12</sub> = 0</span>, <span class="math"><i>C</i><sub>13</sub> = 0</span>; ' +
            '<span class="math"><i>C</i><sub>21</sub> = −1</span>, <span class="math"><i>C</i><sub>22</sub> = 1</span>, ' +
            '<span class="math"><i>C</i><sub>23</sub> = 0</span>; <span class="math"><i>C</i><sub>31</sub> = 0</span>, ' +
            '<span class="math"><i>C</i><sub>32</sub> = −1</span>, <span class="math"><i>C</i><sub>33</sub> = 1</span>.',
            'A matriz dos cofatores é ' + MAT([["1", "0", "0"], ["−1", "1", "0"], ["0", "−1", "1"]]) +
            '; a adjunta é a sua transposta.',
            'Divide-se por <span class="math">|<i>E</i>| = 1</span>.'
          ],
          resultado: '<span class="math"><i>E</i><sup>−1</sup> = ' +
            MAT([["1", "−1", "0"], ["0", "1", "−1"], ["0", "0", "1"]]) + '</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Para <span class="math"><i>E</i> = ' + MAT([["1", "1", "1"], ["0", "1", "1"], ["0", "0", "1"]]) +
            '</span>: (a) verifica que é invertível; (b) determina a inversa pelo método da adjunta.</p>',
          solucao:
            '<p><strong>(a)</strong> <i>E</i> é triangular, <span class="math">|<i>E</i>| = 1 ≠ 0</span>, logo invertível.</p>' +
            '<p><strong>(b)</strong> Matriz dos cofatores: ' + MAT([["1", "0", "0"], ["−1", "1", "0"], ["0", "−1", "1"]]) +
            '; adjunta (transposta): ' + MAT([["1", "−1", "0"], ["0", "1", "−1"], ["0", "0", "1"]]) + '.</p>' +
            '<p><span class="math"><i>E</i><sup>−1</sup> = adj(<i>E</i>)/|<i>E</i>| = ' +
            MAT([["1", "−1", "0"], ["0", "1", "−1"], ["0", "0", "1"]]) + '</span>. Verificação: ' +
            '<span class="math"><i>E</i><i>E</i><sup>−1</sup> = <i>I</i><sub>3</sub></span>.</p>',
          fonte: "TALGA TP — cap. 2, ex. 21"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Calcula o determinante, a adjunta e a inversa de ' +
            '<span class="math"><i>A</i> = ' + MAT([["3", "2"], ["1", "1"]]) + '</span> e de ' +
            '<span class="math"><i>B</i> = ' + MAT([["1", "2"], ["3", "−1"]]) + '</span>.</p>',
          solucao:
            '<p><strong><i>A</i>:</strong> <span class="math">|<i>A</i>| = 3·1 − 2·1 = 1</span>; ' +
            'adj(<i>A</i>) = ' + MAT([["1", "−2"], ["−1", "3"]]) + ' (trocar a diagonal, mudar o sinal das outras entradas); ' +
            '<span class="math"><i>A</i><sup>−1</sup> = ' + MAT([["1", "−2"], ["−1", "3"]]) + '</span>.</p>' +
            '<p><strong><i>B</i>:</strong> <span class="math">|<i>B</i>| = 1·(−1) − 2·3 = −7</span>; ' +
            'adj(<i>B</i>) = ' + MAT([["−1", "−2"], ["−3", "1"]]) + '; ' +
            '<span class="math"><i>B</i><sup>−1</sup> = ' + MAT([["1/7", "2/7"], ["3/7", "−1/7"]]) + '</span> ' +
            '(dividir por −7 muda o sinal de todos os elementos).</p>',
          fonte: "TALGA TP — cap. 2, ex. 23"
        }
      ]
    },
    {
      id: "a2-4",
      numero: "2.4",
      titulo: "Determinantes com parâmetros",
      resumo: "Discutir |A| em função de um parâmetro e concluir quando a matriz é invertível.",
      secoes: [
        {
          titulo: "Inverter com parâmetros",
          html:
            '<p>Quando a matriz depende de um parâmetro <span class="math">λ</span>, a invertibilidade resolve-se pelo ' +
            'determinante: calcula-se <span class="math">|<i>A</i>|</span> como expressão em <span class="math">λ</span>, ' +
            'fatoriza-se e excluem-se as raízes.</p>' +
            '<p>A resposta final é sempre um <strong>conjunto de exclusão</strong>: «<i>A</i> é invertível se e só se ' +
            '<span class="math">λ ∈ ℝ ∖ {…}</span>». Não basta dizer «quando o determinante é diferente de zero».</p>' +
            '<p>Para fatorizar polinómios de grau 3, procura-se uma raiz inteira (divisor do termo independente), ' +
            'aplica-se Ruffini e resolve-se o fator quadrático que sobra.</p>'
        },
        {
          titulo: "Ligação à característica",
          html:
            '<p>Se <span class="math">|<i>A</i>| = 0</span>, então <span class="math">car(<i>A</i>) &lt; <i>n</i></span>: ' +
            'há linhas (ou colunas) linearmente dependentes. O valor exato da característica obtém-se reduzindo a matriz ' +
            'para aquele valor do parâmetro e contando os pivôs — é o que se faz na discussão de sistemas, no módulo 3.</p>'
        }
      ],
      formulas: [
        { nome: "Invertibilidade com parâmetro", expr: "<i>A</i>(λ) invertível ⇔ |<i>A</i>(λ)| ≠ 0", onde: "responder com o conjunto de valores excluídos" }
      ],
      exemplos: [
        {
          titulo: "Determinante 3×3 com dois parâmetros",
          enunciado: '<p>Para que valores de <i>x</i> e <i>y</i> é invertível <span class="math"><i>A</i> = ' +
            MAT([["1", "1", "x"], ["1", "1", "y"], ["x", "y", "1"]]) + '</span>?</p>',
          passos: [
            'Por Sarrus: <span class="math">|<i>A</i>| = (1 + <i>x y</i> + <i>x y</i>) − (<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + 1)</span>.',
            'Simplificando: <span class="math">|<i>A</i>| = −<i>x</i><sup>2</sup> + 2<i>x y</i> − <i>y</i><sup>2</sup> = −(<i>x</i> − <i>y</i>)<sup>2</sup></span>.',
            'Um quadrado é nulo apenas na base: <span class="math">|<i>A</i>| = 0 ⇔ <i>x</i> = <i>y</i></span>.',
            'Reparar que <span class="math">|<i>A</i>| ≤ 0</span> sempre: quando <i>x</i> e <i>y</i> se aproximam, ' +
            'as duas primeiras linhas ficam quase iguais.'
          ],
          resultado: '<i>A</i> é invertível ⇔ <span class="math"><i>x</i> ≠ <i>y</i></span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Seja <span class="math"><i>A</i> = ' +
            MAT([["1", "2", "0"], ["0", "α", "0"], ["0", "0", "α − β"]]) + '</span> com ' +
            '<span class="math">α, β ∈ ℝ</span>. Indica para que valores de <i>α</i> e <i>β</i> é <i>A</i> invertível.</p>',
          solucao:
            '<p><i>A</i> é triangular, logo <span class="math">|<i>A</i>| = 1·α·(α − β) = α(α − β)</span>.</p>' +
            '<p><span class="math">|<i>A</i>| ≠ 0 ⇔ α ≠ 0</span> e <span class="math">α ≠ β</span>. ' +
            'Portanto <i>A</i> é invertível ⇔ <span class="math">α ∈ ℝ ∖ {0}</span> e <span class="math">β ≠ α</span>.</p>',
          fonte: "TALGA TP — cap. 2, ex. 11"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Para que valores de <i>x</i> é invertível <span class="math"><i>Z</i> = ' +
            MAT([["x", "1", "1"], ["1", "x", "1"], ["1", "1", "x"]]) + '</span>?</p>',
          solucao:
            '<p><span class="math">|<i>Z</i>| = x<sup>3</sup> − 3x + 2 = (x − 1)<sup>2</sup>(x + 2)</span>.</p>' +
            '<p>Então <span class="math">|<i>Z</i>| = 0 ⇔ x = 1 ∨ x = −2</span>, pelo que <i>Z</i> é invertível se e só se ' +
            '<span class="math">x ∈ ℝ ∖ {−2, 1}</span>.</p>' +
            '<p>Nota: em <span class="math">x = 1</span> a raiz é dupla, mas isso não muda a conclusão — basta anular ' +
            'o determinante.</p>',
          fonte: "TALGA TP — cap. 2, ex. 13"
        }
      ]
    }
  ]
});
