/* Álgebra Linear e Geometria Analítica — metadados e módulos.
   Os capítulos usam a mesma estrutura do curso de Física:
   { id, numero, titulo, resumo, secoes[], formulas[], exemplos[], exercicios[] } */

window.ALGEBRA = window.ALGEBRA || {
  id: "algebra",
  nome: "Álgebra Linear e Geometria Analítica",
  curto: "Álgebra Linear",
  sub: "ALGAE · EIC 2026/27",
  icone: "∑",
  modulos: [],
  aPreparar: []
};

window.ALGEBRA.modulos.push({
  id: "am1",
  numero: "1",
  titulo: "Matrizes",
  subtitulo: "Operações, transposta, traço, inversa e característica — a linguagem de todo o resto do programa.",
  icone: "▦",
  capitulos: [
    {
      id: "a1-1",
      numero: "1.1",
      titulo: "Matrizes: tipo, elemento e matrizes especiais",
      resumo: "Ler uma matriz, identificar o seu tipo e reconhecer as matrizes que têm nome próprio.",
      secoes: [
        {
          titulo: "Matriz, tipo e elemento",
          html:
            '<p>Uma <strong>matriz</strong> é uma tabela de números reais organizada em linhas e colunas. Se tem ' +
            '<i>m</i> linhas e <i>n</i> colunas diz-se do <strong>tipo</strong> <span class="math"><i>m</i> × <i>n</i></span> ' +
            '(lê-se «<i>m</i> por <i>n</i>»). O conjunto de todas as matrizes desse tipo representa-se por ' +
            '<span class="math"><i>M</i><sub><i>m</i>×<i>n</i></sub>(ℝ)</span>.</p>' +
            '<p>O elemento da linha <i>i</i> e da coluna <i>j</i> escreve-se <span class="math">(<i>A</i>)<sub><i>ij</i></sub></span> ' +
            'e a matriz representa-se por <span class="math"><i>A</i> = [<i>a<sub>ij</sub></i>]</span>. ' +
            'Dizer «elemento 23» é dizer <strong>dois-três</strong> — linha 2, coluna 3 — e não «vinte e três». ' +
            'Neste curso as letras <i>i</i> e <i>j</i> são sempre índices, nunca a unidade imaginária.</p>' +
            '<p>Duas matrizes são <strong>iguais</strong> quando têm o mesmo tipo e todos os elementos correspondentes ' +
            'coincidem. Basta um elemento diferente para serem matrizes diferentes.</p>' +
            '<p>Exemplo: em ' + MAT([["1", "2", "3", "4"], ["5", "6", "7", "8"]]) + ' tem-se ' +
            '<span class="math">(<i>A</i>)<sub>23</sub> = 7</span>, a segunda linha é <span class="math">ℓ<sub>2</sub> = (5, 6, 7, 8)</span> ' +
            'e a terceira coluna é <span class="math"><i>c</i><sub>3</sub> = (3, 7)</span>.</p>'
        },
        {
          titulo: "Matrizes com nome próprio",
          html:
            '<p>Além do tipo, há famílias de matrizes que aparecem em todos os capítulos seguintes:</p>' +
            '<div class="table-scroll"><table><thead><tr><th>Nome</th><th>Condição</th><th>Exemplo</th></tr></thead><tbody>' +
            '<tr><td>Quadrada de ordem <i>n</i></td><td><span class="math"><i>m</i> = <i>n</i></span></td><td>' +
            MAT([["1", "2"], ["0", "3"]]) + '</td></tr>' +
            '<tr><td>Linha / coluna</td><td><span class="math"><i>m</i> = 1</span> / <span class="math"><i>n</i> = 1</span></td><td>' +
            MAT([["1", "1", "0"]]) + ' / ' + MATV(["1", "2"]) + '</td></tr>' +
            '<tr><td>Diagonal</td><td><span class="math">(<i>A</i>)<sub><i>ij</i></sub> = 0</span> se <span class="math"><i>i</i> ≠ <i>j</i></span></td><td>' +
            MAT([["1", "0", "0"], ["0", "2", "0"], ["0", "0", "3"]]) + '</td></tr>' +
            '<tr><td>Escalar</td><td>diagonal com todos os elementos iguais</td><td>' +
            MAT([["2", "0"], ["0", "2"]]) + '</td></tr>' +
            '<tr><td>Identidade <span class="math"><i>I<sub>n</sub></i></span></td><td>diagonal com 1 em toda a diagonal</td><td>' +
            MAT([["1", "0"], ["0", "1"]]) + '</td></tr>' +
            '<tr><td>Triangular superior</td><td><span class="math">(<i>A</i>)<sub><i>ij</i></sub> = 0</span> se <span class="math"><i>i</i> &gt; <i>j</i></span></td><td>' +
            MAT([["1", "2"], ["0", "3"]]) + '</td></tr>' +
            '<tr><td>Triangular inferior</td><td><span class="math">(<i>A</i>)<sub><i>ij</i></sub> = 0</span> se <span class="math"><i>i</i> &lt; <i>j</i></span></td><td>' +
            MAT([["1", "0"], ["5", "3"]]) + '</td></tr>' +
            '</tbody></table></div>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>Uma matriz de ordem 1, como ' +
            '<span class="math"><i>A</i> = [5]</span>, <strong>não tem</strong> elementos fora da diagonal — por isso é ' +
            'simultaneamente diagonal, escalar, triangular superior e triangular inferior. É o caso mais frequente de ' +
            'pergunta de verdadeiro/falso neste capítulo.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Elemento ij", expr: "(<i>A</i>)<sub><i>ij</i></sub> = <i>a<sub>ij</sub></i>", onde: "linha <i>i</i>, coluna <i>j</i>" },
        { nome: "Igualdade", expr: "<i>A</i> = <i>B</i> ⇔ (<i>A</i>)<sub><i>ij</i></sub> = (<i>B</i>)<sub><i>ij</i></sub> para todos <i>i</i>, <i>j</i>", onde: "exige o mesmo tipo" }
      ],
      exemplos: [
        {
          titulo: "Ler a matriz",
          enunciado: '<p>Para ' + MAT([["1", "2", "3", "4"], ["5", "6", "7", "8"]]) + ' indica o elemento 23, o elemento 12, ' +
            'a segunda linha e a terceira coluna.</p>',
          passos: [
            'O elemento 23 está na <strong>linha 2</strong> e na <strong>coluna 3</strong>: <span class="math">(<i>A</i>)<sub>23</sub> = 7</span>.',
            'O elemento 12 está na linha 1, coluna 2: <span class="math">(<i>A</i>)<sub>12</sub> = 2</span>.',
            'A linha 2 é o 2-úplo dos elementos dessa linha: <span class="math">ℓ<sub>2</sub> = (5, 6, 7, 8)</span>.',
            'A coluna 3 é o 2-úplo dos elementos dessa coluna: <span class="math"><i>c</i><sub>3</sub> = (3, 7)</span>.'
          ],
          resultado: '<span class="math">(<i>A</i>)<sub>23</sub> = 7</span>, <span class="math">(<i>A</i>)<sub>12</sub> = 2</span>'
        },
        {
          titulo: "Construir a matriz pela lei dos elementos",
          enunciado: '<p>Seja <span class="math"><i>A</i> ∈ <i>M</i><sub>2×3</sub>(ℝ)</span> definida por ' +
            '<span class="math">(<i>A</i>)<sub><i>ij</i></sub> = <i>j</i> − <i>i</i></span>. Escreve <i>A</i>.</p>',
          passos: [
            'A matriz tem 2 linhas e 3 colunas; calcula-se cada elemento substituindo <i>i</i> e <i>j</i>.',
            'Linha 1 (<span class="math"><i>i</i> = 1</span>): <span class="math">1−1 = 0</span>, <span class="math">2−1 = 1</span>, <span class="math">3−1 = 2</span>.',
            'Linha 2 (<span class="math"><i>i</i> = 2</span>): <span class="math">1−2 = −1</span>, <span class="math">2−2 = 0</span>, <span class="math">3−2 = 1</span>.'
          ],
          resultado: '<span class="math"><i>A</i> = ' + MAT([["0", "1", "2"], ["−1", "0", "1"]]) + '</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            '<p>Considera as matrizes</p>' +
            '<p>' + MAT([["1", "1", "0", "0"], ["2", "−1", "1", "2"]]) + ' ' +
            MAT([["1", "0", "0"], ["0", "2", "0"], ["0", "0", "3"]]) + ' ' + MATV(["1", "1", "1"]) + ' ' +
            MAT([["1", "1"], ["2", "2"], ["0", "0"]]) + ' ' + MAT([["1", "1", "0", "0"]]) + ' ' +
            MAT([["1", "2"], ["0", "3"]]) + ' ' + MAT([["1"]]) + ' ' +
            MAT([["1", "0"], ["0", "1"]]) + ' ' +
            MAT([["0", "0", "0"], ["0", "0", "0"], ["0", "0", "0"]]) + ' ' + MAT([["0"]]) + '</p>' +
            '<p>Indica (a) as matrizes retangulares e o seu tipo; (b) as quadradas e a sua ordem; (c) as matrizes linha; ' +
            '(d) as coluna; (e) as diagonais; (f) as escalares; (g) as triangulares superiores; (h) as triangulares inferiores.</p>',
          solucao:
            '<p><strong>(a)</strong> Retangulares (não quadradas): as do tipo 2×4, 3×1, 3×2 e 1×4.</p>' +
            '<p><strong>(b)</strong> Quadradas: as de ordem 3 (a diagonal e a nula), ordem 2 (<i>F</i>, a identidade ' +
            'e a triangular) e ordem 1 (<span class="math">[1]</span> e <span class="math">[0]</span>).</p>' +
            '<p><strong>(c)</strong> Matriz linha: só a de tipo 1×4. <strong>(d)</strong> Matriz coluna: só a de tipo 3×1.</p>' +
            '<p><strong>(e)</strong> Diagonais: a matriz diagonal de ordem 3, <span class="math">[1]</span>, ' +
            '<span class="math">[0]</span>, a identidade e a matriz nula 3×3.</p>' +
            '<p><strong>(f)</strong> Escalares: <span class="math">[1]</span>, <span class="math">[0]</span>, a identidade ' +
            '(é <span class="math">1·<i>I</i><sub>2</sub></span>) e a nula 3×3 (é <span class="math">0·<i>I</i><sub>3</sub></span>). ' +
            'A matriz <span class="math">diag(1, 2, 3)</span> <strong>não</strong> é escalar: os elementos da diagonal não são todos iguais.</p>' +
            '<p><strong>(g)</strong> Triangulares superiores: a diagonal de ordem 3, <span class="math">[1]</span>, ' +
            '<span class="math">[0]</span>, a identidade, a nula 3×3 e <span class="math">' + MAT([["1", "2"], ["0", "3"]]) + '</span>.</p>' +
            '<p><strong>(h)</strong> Triangulares inferiores: as mesmas de (g) <em>exceto</em> a última, porque ' +
            '<span class="math">(<i>F</i>)<sub>12</sub> = 2 ≠ 0</span>.</p>',
          fonte: "TALGA TP — cap. 1, ex. 1"
        },
        {
          nivel: "Básico",
          enunciado:
            '<p>Indica, justificando, o valor lógico de:</p>' +
            '<p><strong>P<sub>1</sub></strong>: a matriz <span class="math">[2]</span> é diagonal. ' +
            '<strong>P<sub>2</sub></strong>: a matriz <span class="math">[3]</span> é escalar. ' +
            '<strong>P<sub>3</sub></strong>: a matriz <span class="math">[4]</span> é triangular superior. ' +
            '<strong>P<sub>4</sub></strong>: a matriz <span class="math">[5]</span> é triangular inferior.</p>',
          solucao:
            '<p>As quatro são <strong>verdadeiras</strong>. Numa matriz de ordem 1 não existe nenhum elemento fora da ' +
            'diagonal, logo a condição «os elementos fora da diagonal são nulos» verifica-se sempre. Como a diagonal tem ' +
            'um único elemento, também é escalar (todos os elementos da diagonal são iguais, porque só há um).</p>',
          fonte: "TALGA TP — cap. 1, ex. 2"
        },
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Explicita:</p>' +
            '<p>(a) <span class="math"><i>A</i> ∈ <i>M</i><sub>2×3</sub>(ℝ)</span> com ' +
            '<span class="math">(<i>A</i>)<sub><i>ij</i></sub> = <i>j</i> − <i>i</i></span>.</p>' +
            '<p>(b) <span class="math"><i>X</i> = [ξ<sub><i>ij</i></sub>] ∈ <i>M</i><sub>2×2</sub>(ℝ)</span> com ' +
            '<span class="math">ξ<sub><i>ij</i></sub> = <i>ij</i> + 1</span>.</p>',
          solucao:
            '<p><strong>(a)</strong> <span class="math"><i>A</i> = ' + MAT([["0", "1", "2"], ["−1", "0", "1"]]) + '</span></p>' +
            '<p><strong>(b)</strong> <span class="math">ξ<sub>11</sub> = 1·1+1 = 2</span>, <span class="math">ξ<sub>12</sub> = 3</span>, ' +
            '<span class="math">ξ<sub>21</sub> = 3</span>, <span class="math">ξ<sub>22</sub> = 5</span>, ou seja ' +
            '<span class="math"><i>X</i> = ' + MAT([["2", "3"], ["3", "5"]]) + '</span>.</p>',
          fonte: "TALGA T — Exe 1.8"
        }
      ]
    },
    {
      id: "a1-2",
      numero: "1.2",
      titulo: "Soma, produto por escalar e produto matricial",
      resumo: "As três operações, a regra das dimensões e as armadilhas que a álgebra dos números não prepara.",
      secoes: [
        {
          titulo: "Soma e produto por escalar",
          html:
            '<p>A <strong>soma</strong> só está definida entre matrizes do <strong>mesmo tipo</strong>: soma-se ' +
            'elemento com elemento. A soma é comutativa e associativa, tem elemento neutro (a matriz nula) e cada ' +
            'matriz tem oposta <span class="math">−<i>A</i></span> — é por isso que <span class="math"><i>A</i> − <i>B</i></span> ' +
            'faz sentido.</p>' +
            '<p>O <strong>produto por um escalar</strong> multiplica <em>todos</em> os elementos por esse número. ' +
            'Verificam-se <span class="math">λ(<i>A</i>+<i>B</i>) = λ<i>A</i> + λ<i>B</i></span> e ' +
            '<span class="math">(λμ)<i>A</i> = λ(μ<i>A</i>)</span>.</p>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>Somar matrizes de tipos diferentes ' +
            '(<span class="math">2×3</span> com <span class="math">3×2</span>) não é «difícil»: está <strong>mal definido</strong>. ' +
            'Escrever os tipos antes de calcular evita metade dos erros deste capítulo.</p></div></div>'
        },
        {
          titulo: "Produto matricial",
          html:
            '<p>O produto <span class="math"><i>AB</i></span> define-se elemento a elemento: o elemento da linha <i>i</i> ' +
            'e coluna <i>j</i> é o <strong>produto interno da linha <i>i</i> de <i>A</i> com a coluna <i>j</i> de <i>B</i></strong>, ' +
            'isto é, <span class="math">(<i>AB</i>)<sub><i>ij</i></sub> = Σ<sub><i>k</i></sub> <i>a<sub>ik</sub></i> <i>b<sub>kj</sub></i></span>.</p>' +
            '<p>A regra prática das dimensões: <span class="math">(<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) = <i>m</i> × <i>p</i></span> — ' +
            'o <i>n</i> do meio tem de coincidir e «desaparece». Se não coincidir, o produto não existe.</p>' +
            '<p>O produto é associativo e distributivo em relação à soma, e a identidade é neutra: ' +
            '<span class="math"><i>AI<sub>n</sub></i> = <i>I<sub>m</sub>A</i> = <i>A</i></span> para <i>A</i> do tipo <i>m</i>×<i>n</i>. ' +
            'As potências definem-se por repetição, com <span class="math"><i>A</i><sup>0</sup> = <i>I<sub>n</sub></i></span>.</p>'
        },
        {
          titulo: "O que não se transpõe dos números",
          html:
            '<p>Três armadilhas que valem pontos nos testes:</p>' +
            '<ul>' +
            '<li><strong>A ordem dos fatores altera o produto.</strong> Em geral <span class="math"><i>AB</i> ≠ <i>BA</i></span>; ' +
            'às vezes um dos produtos existe e o outro não.</li>' +
            '<li><strong>Produto nulo não implica fator nulo.</strong> Há matrizes não nulas com ' +
            '<span class="math"><i>AB</i> = 0</span>.</li>' +
            '<li><strong>Não há fórmula do quadrado da soma:</strong> <span class="math">(<i>A</i>+<i>B</i>)<sup>2</sup> = ' +
            '<i>A</i><sup>2</sup> + <i>AB</i> + <i>BA</i> + <i>B</i><sup>2</sup></span>. Só dá ' +
            '<span class="math"><i>A</i><sup>2</sup> + 2<i>AB</i> + <i>B</i><sup>2</sup></span> se <i>A</i> e <i>B</i> comutarem.</li>' +
            '</ul>'
        }
      ],
      formulas: [
        { nome: "Soma", expr: "(<i>A</i> + <i>B</i>)<sub><i>ij</i></sub> = <i>a<sub>ij</sub></i> + <i>b<sub>ij</sub></i>", onde: "exige o mesmo tipo" },
        { nome: "Produto por escalar", expr: "(λ<i>A</i>)<sub><i>ij</i></sub> = λ <i>a<sub>ij</sub></i>", onde: "multiplica todos os elementos" },
        { nome: "Produto matricial", expr: "(<i>AB</i>)<sub><i>ij</i></sub> = Σ<sub><i>k</i>=1</sub><sup><i>n</i></sup> <i>a<sub>ik</sub></i> <i>b<sub>kj</sub></i>", onde: "<i>A</i> é <i>m</i>×<i>n</i> e <i>B</i> é <i>n</i>×<i>p</i>; o resultado é <i>m</i>×<i>p</i>" },
        { nome: "Dimensões", expr: "(<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) = <i>m</i> × <i>p</i>", onde: "teste rápido antes de multiplicar" },
        { nome: "Associatividade", expr: "(<i>AB</i>)<i>C</i> = <i>A</i>(<i>BC</i>)", onde: "quando os produtos estão definidos" },
        { nome: "Potências", expr: "<i>A</i><sup><i>k</i></sup> = <i>A</i> · <i>A</i> ⋯ <i>A</i> (<i>k</i> fatores), <i>A</i><sup>0</sup> = <i>I<sub>n</sub></i>", onde: "só para matrizes quadradas" }
      ],
      exemplos: [
        {
          titulo: "Produto 3×4 por 4×2",
          enunciado: '<p>Calcula <span class="math"><i>AB</i></span> para ' +
            '<span class="math"><i>A</i> = ' + MAT([["1", "0", "−2", "1"], ["1", "1", "0", "−2"], ["1", "2", "−1", "1"]]) + '</span> e ' +
            '<span class="math"><i>B</i> = ' + MAT([["1", "2"], ["0", "1"], ["2", "1"], ["2", "1"]]) + '</span>.</p>',
          passos: [
            'Dimensões: <span class="math">(3×4)(4×2)</span> — o 4 coincide, logo o produto existe e é <span class="math">3×2</span>.',
            'Elemento (1,1): <span class="math">1·1 + 0·0 + (−2)·2 + 1·2 = −1</span>.',
            'Elemento (1,2): <span class="math">1·2 + 0·1 + (−2)·1 + 1·1 = 1</span>.',
            'Elemento (2,1): <span class="math">1·1 + 1·0 + 0·2 + (−2)·2 = −3</span>; elemento (2,2): <span class="math">1·2 + 1·1 + 0·1 + (−2)·1 = 1</span>.',
            'Elemento (3,1): <span class="math">1·1 + 2·0 + (−1)·2 + 1·2 = 1</span>; elemento (3,2): <span class="math">1·2 + 2·1 + (−1)·1 + 1·1 = 4</span>.'
          ],
          resultado: '<span class="math"><i>AB</i> = ' + MAT([["−1", "1"], ["−3", "1"], ["1", "4"]]) + '</span>'
        },
        {
          titulo: "AB e BA dão resultados diferentes",
          enunciado: '<p>Com <span class="math"><i>A</i> = ' + MAT([["1", "2"], ["0", "1"]]) + '</span> e ' +
            '<span class="math"><i>B</i> = ' + MAT([["2", "0"], ["3", "1"]]) + '</span>, calcula <i>AB</i> e <i>BA</i>.</p>',
          passos: [
            '<span class="math"><i>AB</i> = ' + MAT([["1·2+2·3", "1·0+2·1"], ["0·2+1·3", "0·0+1·1"]]) + ' = ' + MAT([["8", "2"], ["3", "1"]]) + '</span>.',
            '<span class="math"><i>BA</i> = ' + MAT([["2·1+0·0", "2·2+0·1"], ["3·1+1·0", "3·2+1·1"]]) + ' = ' + MAT([["2", "4"], ["3", "7"]]) + '</span>.',
            'Como os resultados são diferentes, a multiplicação não é comutativa.'
          ],
          resultado: '<span class="math"><i>AB</i> ≠ <i>BA</i></span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Com <span class="math"><i>A</i> = ' + MAT([["−1", "1"], ["0", "1"]]) + '</span>, ' +
            '<span class="math"><i>B</i> = [<i>b<sub>ij</sub></i>] ∈ <i>M</i><sub>2×2</sub>(ℝ)</span> com ' +
            '<span class="math"><i>b<sub>ij</sub></i> = 3<i>i</i> − <i>j</i></span> e ' +
            '<span class="math"><i>C</i> = [<i>c<sub>ij</sub></i>] ∈ <i>M</i><sub>3×2</sub>(ℝ)</span> com ' +
            '<span class="math"><i>c<sub>ij</sub></i> = <i>i</i><sup>2</sup></span>, indica se estão bem definidas e efetua: ' +
            '(a) <span class="math"><i>A</i> + <i>B</i></span>; (b) <span class="math"><i>A</i> − <i>C</i></span>; ' +
            '(c) <span class="math">−<i>C</i></span>; (d) <span class="math">4<i>A</i> − <i>B</i></span>.</p>',
          solucao:
            '<p>Primeiro explicitam-se as matrizes: <span class="math"><i>B</i> = ' +
            MAT([["2", "1"], ["5", "4"]]) + '</span> e <span class="math"><i>C</i> = ' +
            MAT([["1", "1"], ["4", "4"], ["9", "9"]]) + '</span>.</p>' +
            '<p><strong>(a)</strong> Mesmo tipo (2×2): <span class="math"><i>A</i> + <i>B</i> = ' +
            MAT([["1", "2"], ["5", "5"]]) + '</span>.</p>' +
            '<p><strong>(b)</strong> <span class="math"><i>A</i></span> é 2×2 e <span class="math"><i>C</i></span> é 3×2: ' +
            'a diferença <strong>não está definida</strong>.</p>' +
            '<p><strong>(c)</strong> <span class="math">−<i>C</i> = ' + MAT([["−1", "−1"], ["−4", "−4"], ["−9", "−9"]]) + '</span>.</p>' +
            '<p><strong>(d)</strong> <span class="math">4<i>A</i> = ' + MAT([["−4", "4"], ["0", "4"]]) + '</span>, logo ' +
            '<span class="math">4<i>A</i> − <i>B</i> = ' + MAT([["−6", "3"], ["−5", "0"]]) + '</span>.</p>',
          fonte: "TALGA TP — cap. 1, ex. 4"
        },
        {
          nivel: "Básico",
          enunciado: '<p>Para <span class="math"><i>B</i> = ' + MAT([["1", "−2"], ["2", "−1"]]) + '</span>, calcula ' +
            '<span class="math"><i>B</i><sup>2</sup></span> e <span class="math"><i>B</i><sup>3</sup></span>.</p>',
          solucao:
            '<p><span class="math"><i>B</i><sup>2</sup> = ' +
            MAT([["1·1 + (−2)·2", "1·(−2) + (−2)·(−1)"], ["2·1 + (−1)·2", "2·(−2) + (−1)·(−1)"]]) + ' = ' +
            MAT([["−3", "0"], ["0", "−3"]]) + ' = −3<i>I</i><sub>2</sub></span>.</p>' +
            '<p><span class="math"><i>B</i><sup>3</sup> = <i>B</i><sup>2</sup><i>B</i> = (−3<i>I</i><sub>2</sub>)<i>B</i> = −3<i>B</i> = ' +
            MAT([["−3", "6"], ["−6", "3"]]) + '</span>. Reparar que <span class="math"><i>B</i><sup>3</sup></span> é muito ' +
            'mais fácil de obter usando <span class="math"><i>B</i><sup>2</sup></span> do que multiplicando três matrizes.</p>',
          fonte: "TALGA TP — cap. 1, ex. 9"
        },
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Sejam <span class="math"><i>A</i></span> do tipo 2×3, <span class="math"><i>B</i></span> de ordem 2 e ' +
            '<span class="math"><i>C</i></span> do tipo 3×2. Indica, justificando, o valor lógico de:</p>' +
            '<p><strong>P<sub>1</sub></strong>: <span class="math"><i>A</i> + <i>B</i></span> está bem definida. ' +
            '<strong>P<sub>2</sub></strong>: <span class="math">2<i>A</i> − 3<i>B</i><sup>2</sup></span> está bem definida. ' +
            '<strong>P<sub>3</sub></strong>: <span class="math"><i>CBA</i></span> está bem definida. ' +
            '<strong>P<sub>4</sub></strong>: <span class="math"><i>ABC</i></span> está bem definida.</p>',
          solucao:
            '<p><strong>P<sub>1</sub> — falsa.</strong> A soma exige o mesmo tipo; 2×3 e 2×2 não coincidem.</p>' +
            '<p><strong>P<sub>2</sub> — falsa.</strong> <span class="math"><i>B</i><sup>2</sup></span> é 2×2, logo ' +
            '<span class="math">3<i>B</i><sup>2</sup></span> é 2×2, mas <span class="math">2<i>A</i></span> é 2×3 — tipos diferentes.</p>' +
            '<p><strong>P<sub>3</sub> — verdadeira.</strong> <span class="math">(3×2)(2×2) = 3×2</span> e depois ' +
            '<span class="math">(3×2)(2×3) = 3×3</span>.</p>' +
            '<p><strong>P<sub>4</sub> — falsa.</strong> <span class="math"><i>AB</i></span> já não está definido: ' +
            '<span class="math">(2×3)(2×2)</span>, o 3 não coincide com o 2.</p>',
          fonte: "TALGA TP — cap. 1, ex. 8"
        }
      ]
    },
    {
      id: "a1-3",
      numero: "1.3",
      titulo: "Transposta, traço e matrizes especiais",
      resumo: "Transpor, tirar o traço, e reconhecer matrizes simétricas, antissimétricas e ortogonais.",
      secoes: [
        {
          titulo: "Transposta",
          html:
            '<p>A <strong>transposta</strong> <span class="math"><i>A</i><sup>T</sup></span> obtém-se trocando as linhas ' +
            'com as colunas: <span class="math">(<i>A</i><sup>T</sup>)<sub><i>ij</i></sub> = (<i>A</i>)<sub><i>ji</i></sub></span>. ' +
            'O tipo inverte-se — uma matriz <span class="math"><i>m</i>×<i>n</i></span> passa a <span class="math"><i>n</i>×<i>m</i></span>.</p>' +
            '<p>Propriedades imediatas: <span class="math">(<i>A</i><sup>T</sup>)<sup>T</sup> = <i>A</i></span>, ' +
            '<span class="math">(<i>A</i>+<i>B</i>)<sup>T</sup> = <i>A</i><sup>T</sup> + <i>B</i><sup>T</sup></span> e ' +
            '<span class="math">(λ<i>A</i>)<sup>T</sup> = λ<i>A</i><sup>T</sup></span>.</p>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>No produto a ordem <strong>inverte-se</strong>: ' +
            '<span class="math">(<i>AB</i>)<sup>T</sup> = <i>B</i><sup>T</sup><i>A</i><sup>T</sup></span>, e não ' +
            '<span class="math"><i>A</i><sup>T</sup><i>B</i><sup>T</sup></span>. É o erro mais comum deste capítulo — ' +
            'e é fácil de detetar pelas dimensões: se <i>A</i> é <i>m</i>×<i>n</i> e <i>B</i> é <i>n</i>×<i>p</i>, ' +
            '<span class="math"><i>A</i><sup>T</sup><i>B</i><sup>T</sup></span> nem sequer está definido.</p></div></div>'
        },
        {
          titulo: "Traço",
          html:
            '<p>O <strong>traço</strong> define-se apenas para matrizes quadradas e é a soma dos elementos da diagonal ' +
            'principal. É linear, <span class="math"><i>tr</i>(<i>A</i>+<i>B</i>) = <i>tr</i>(<i>A</i>) + <i>tr</i>(<i>B</i>)</span>, ' +
            'mas <strong>não</strong> é multiplicativo: <span class="math"><i>tr</i>(<i>AB</i>) ≠ <i>tr</i>(<i>A</i>)·<i>tr</i>(<i>B</i>)</span>.</p>' +
            '<p>A propriedade útil é a <strong>ciclicidade</strong>: <span class="math"><i>tr</i>(<i>AB</i>) = <i>tr</i>(<i>BA</i>)</span> ' +
            'sempre que os dois produtos existam. Daqui sai, por exemplo, que <span class="math"><i>tr</i>(<i>AB</i> − <i>BA</i>) = 0</span> ' +
            '— e por isso <span class="math"><i>AB</i> − <i>BA</i></span> nunca pode ser a identidade.</p>'
        },
        {
          titulo: "Simétricas, antissimétricas e ortogonais",
          html:
            '<p><strong>Simétrica:</strong> <span class="math"><i>A</i><sup>T</sup> = <i>A</i></span>. ' +
            '<strong>Antissimétrica:</strong> <span class="math"><i>A</i><sup>T</sup> = −<i>A</i></span> (o que obriga a ' +
            'diagonal a ser nula). Dada qualquer matriz quadrada <i>B</i>, a matriz <span class="math"><i>B</i> − <i>B</i><sup>T</sup></span> ' +
            'é sempre antissimétrica.</p>' +
            '<p><strong>Ortogonal:</strong> <span class="math"><i>A</i><sup>T</sup><i>A</i> = <i>AA</i><sup>T</sup> = <i>I<sub>n</sub></i></span>. ' +
            'Numa matriz ortogonal a inversa é a transposta, <span class="math"><i>A</i><sup>−1</sup> = <i>A</i><sup>T</sup></span>, ' +
            'e as colunas têm norma 1 e são perpendiculares entre si.</p>' +
            '<p>Atenção: multiplicar uma matriz por um escalar estraga a ortogonalidade (as normas deixam de valer 1). ' +
            'É por isso que <span class="math">' + MAT([["4", "3"], ["3", "−4"]]) + '</span> não é ortogonal mas ' +
            '<span class="math">' + MAT([["4/5", "3/5"], ["3/5", "−4/5"]]) + '</span> é.</p>'
        }
      ],
      formulas: [
        { nome: "Transposta do produto", expr: "(<i>AB</i>)<sup>T</sup> = <i>B</i><sup>T</sup><i>A</i><sup>T</sup>", onde: "a ordem inverte-se" },
        { nome: "Traço", expr: "<i>tr</i>(<i>A</i>) = Σ<sub><i>i</i></sub> <i>a<sub>ii</sub></i>", onde: "só matrizes quadradas" },
        { nome: "Traço do produto", expr: "<i>tr</i>(<i>AB</i>) = <i>tr</i>(<i>BA</i>)", onde: "ambos os produtos definidos" },
        { nome: "Matriz ortogonal", expr: "<i>A</i><sup>T</sup><i>A</i> = <i>AA</i><sup>T</sup> = <i>I<sub>n</sub></i> ⇔ <i>A</i><sup>−1</sup> = <i>A</i><sup>T</sup>", onde: "quadrada, com colunas ortonormadas" }
      ],
      exemplos: [
        {
          titulo: "(AB)ᵀ = BᵀAᵀ com números",
          enunciado: '<p>Verifica a propriedade para <span class="math"><i>A</i> = ' + MAT([["1", "2"], ["0", "1"]]) + '</span> e ' +
            '<span class="math"><i>B</i> = ' + MAT([["2", "0"], ["3", "1"]]) + '</span>.</p>',
          passos: [
            '<span class="math"><i>AB</i> = ' + MAT([["8", "2"], ["3", "1"]]) + '</span>, logo <span class="math">(<i>AB</i>)<sup>T</sup> = ' +
            MAT([["8", "3"], ["2", "1"]]) + '</span>.',
            '<span class="math"><i>B</i><sup>T</sup><i>A</i><sup>T</sup> = ' + MAT([["2", "3"], ["0", "1"]]) + ' ' +
            MAT([["1", "0"], ["2", "1"]]) + ' = ' + MAT([["8", "3"], ["2", "1"]]) + '</span>.',
            'Os resultados coincidem. Se se tentasse <span class="math"><i>A</i><sup>T</sup><i>B</i><sup>T</sup> = ' +
            MAT([["8", "2"], ["3", "1"]]) + '</span> obter-se-ia <span class="math"><i>AB</i></span>, não a sua transposta.'
          ],
          resultado: '<span class="math">(<i>AB</i>)<sup>T</sup> = <i>B</i><sup>T</sup><i>A</i><sup>T</sup></span>'
        },
        {
          titulo: "Decidir se é ortogonal",
          enunciado: '<p>As matrizes <span class="math"><i>A</i> = ' + MAT([["4", "3"], ["3", "−4"]]) + '</span> e ' +
            '<span class="math"><i>B</i> = ' + MAT([["0,8", "0,6"], ["0,6", "−0,8"]]) + '</span> são ortogonais?</p>',
          passos: [
            'Calcula-se <span class="math"><i>AA</i><sup>T</sup> = ' +
            MAT([["16+9", "12−12"], ["12−12", "9+16"]]) + ' = ' + MAT([["25", "0"], ["0", "25"]]) + '</span>.',
            '<span class="math"><i>AA</i><sup>T</sup> = 25<i>I</i><sub>2</sub> ≠ <i>I</i><sub>2</sub></span>, logo <i>A</i> ' +
            '<strong>não</strong> é ortogonal: as colunas têm norma 5.',
            'Para <i>B</i>: <span class="math"><i>BB</i><sup>T</sup> = ' +
            MAT([["0,64+0,36", "0,48−0,48"], ["0,48−0,48", "0,36+0,64"]]) + ' = <i>I</i><sub>2</sub></span>. É ortogonal, ' +
            'e confirma-se <span class="math"><i>B</i><sup>−1</sup> = <i>B</i><sup>T</sup></span>.'
          ],
          resultado: '<span class="math"><i>A</i></span> não é ortogonal; <span class="math"><i>B</i></span> é ortogonal'
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: '<p>Calcula <span class="math"><i>tr</i>(<i>A</i>)</span> e <span class="math"><i>tr</i>(<i>B</i>)</span> para ' +
            '<span class="math"><i>A</i> = ' + MAT([["2", "−1", "3"], ["0", "4", "5"], ["1", "2", "−2"]]) + '</span> e ' +
            '<span class="math"><i>B</i> = ' + MAT([["1", "0", "2"], ["−3", "1", "4"], ["2", "5", "0"]]) + '</span>.</p>',
          solucao:
            '<p>O traço soma <em>apenas</em> a diagonal principal:</p>' +
            '<p><span class="math"><i>tr</i>(<i>A</i>) = 2 + 4 + (−2) = 4</span> e ' +
            '<span class="math"><i>tr</i>(<i>B</i>) = 1 + 1 + 0 = 2</span>.</p>',
          fonte: "TALGA TP — cap. 1, ex. 3"
        },
        {
          nivel: "Avançado",
          enunciado:
            '<p>Indica, justificando, o valor lógico de:</p>' +
            '<p><strong>P<sub>1</sub></strong>: o produto de duas matrizes simétricas da mesma ordem é simétrico. ' +
            '<strong>P<sub>2</sub></strong>: a soma de duas matrizes simétricas da mesma ordem é simétrica.</p>',
          solucao:
            '<p><strong>P<sub>1</sub> — falsa.</strong> Contraexemplo: <span class="math"><i>A</i> = ' +
            MAT([["1", "1"], ["1", "2"]]) + '</span> e <span class="math"><i>B</i> = ' + MAT([["1", "1"], ["1", "3"]]) + '</span> ' +
            'são simétricas, mas <span class="math"><i>AB</i> = ' + MAT([["2", "4"], ["3", "7"]]) + '</span> não é ' +
            '(note-se que <span class="math">(<i>AB</i>)<sup>T</sup> = <i>B</i><sup>T</sup><i>A</i><sup>T</sup> = <i>BA</i></span>, ' +
            'e <span class="math"><i>BA</i> ≠ <i>AB</i></span>).</p>' +
            '<p><strong>P<sub>2</sub> — verdadeira.</strong> Se <span class="math"><i>A</i><sup>T</sup> = <i>A</i></span> e ' +
            '<span class="math"><i>B</i><sup>T</sup> = <i>B</i></span>, então ' +
            '<span class="math">(<i>A</i>+<i>B</i>)<sup>T</sup> = <i>A</i><sup>T</sup> + <i>B</i><sup>T</sup> = <i>A</i> + <i>B</i></span>.</p>',
          fonte: "TALGA TP — cap. 1, ex. 29"
        },
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Indica, justificando, quais destas matrizes são ortogonais:</p>' +
            '<p>(a) <span class="math">' + MAT([["4", "3"], ["3", "−4"]]) + '</span> ' +
            '(b) <span class="math">' + MAT([["4/5", "3/5"], ["3/5", "−4/5"]]) + '</span> ' +
            '(c) <span class="math">' + MAT([["1/3", "2/3", "−2/3"], ["2/3", "1/3", "2/3"], ["−2/3", "2/3", "1/3"]]) + '</span></p>',
          solucao:
            '<p>Cálculo de <span class="math"><i>AA</i><sup>T</sup></span> em cada caso:</p>' +
            '<p><strong>(a)</strong> <span class="math">25<i>I</i><sub>2</sub> ≠ <i>I</i><sub>2</sub></span> — não é ortogonal ' +
            '(as colunas têm norma 5).</p>' +
            '<p><strong>(b)</strong> <span class="math"><i>AA</i><sup>T</sup> = ' +
            MAT([["16/25+9/25", "12/25−12/25"], ["12/25−12/25", "9/25+16/25"]]) + ' = <i>I</i><sub>2</sub></span> — é ortogonal.</p>' +
            '<p><strong>(c)</strong> Cada linha tem norma <span class="math">(1+4+4)/9 = 1</span> e o produto interno de linhas ' +
            'distintas é <span class="math">(2 + 2 − 4)/9 = 0</span>; logo <span class="math"><i>AA</i><sup>T</sup> = <i>I</i><sub>3</sub></span> ' +
            'e a matriz é ortogonal.</p>',
          fonte: "TALGA TP — cap. 1, ex. 32"
        }
      ]
    },
    {
      id: "a1-4",
      numero: "1.4",
      titulo: "Matrizes invertíveis",
      resumo: "O que é a inversa, que propriedades tem e como se calcula por Gauss-Jordan.",
      secoes: [
        {
          titulo: "Definição e propriedades",
          html:
            '<p>Uma matriz quadrada <i>A</i> de ordem <i>n</i> diz-se <strong>invertível</strong> (ou não singular) se ' +
            'existir uma matriz <i>B</i> da mesma ordem tal que <span class="math"><i>AB</i> = <i>BA</i> = <i>I<sub>n</sub></i></span>. ' +
            'Essa matriz é única e representa-se por <span class="math"><i>A</i><sup>−1</sup></span>.</p>' +
            '<p>Propriedades: <span class="math">(<i>A</i><sup>−1</sup>)<sup>−1</sup> = <i>A</i></span>, ' +
            '<span class="math">(<i>AB</i>)<sup>−1</sup> = <i>B</i><sup>−1</sup><i>A</i><sup>−1</sup></span> (a ordem inverte-se), ' +
            '<span class="math">(<i>A</i><sup>T</sup>)<sup>−1</sup> = (<i>A</i><sup>−1</sup>)<sup>T</sup></span> e ' +
            '<span class="math">(λ<i>A</i>)<sup>−1</sup> = (1/λ)<i>A</i><sup>−1</sup></span> para <span class="math">λ ≠ 0</span>. ' +
            'A matriz nula nunca é invertível.</p>' +
            '<div class="callout"><span class="ci">⚠</span><div><p><span class="math">(<i>A</i>+<i>B</i>)<sup>−1</sup> ≠ ' +
            '<i>A</i><sup>−1</sup> + <i>B</i><sup>−1</sup></span>. Basta tomar <span class="math"><i>A</i> = <i>I</i><sub>2</sub></span> e ' +
            '<span class="math"><i>B</i> = −<i>I</i><sub>2</sub></span>: as duas são invertíveis, mas ' +
            '<span class="math"><i>A</i>+<i>B</i> = 0</span> não é. A inversa da soma não é a soma das inversas.</p></div></div>'
        },
        {
          titulo: "Cálculo da inversa por Gauss-Jordan",
          html:
            '<p>Constrói-se a matriz ampliada <span class="math">[<i>A</i> | <i>I<sub>n</sub></i>]</span> e aplicam-se ' +
            'operações elementares às linhas até a esquerda ficar na identidade. O que aparecer à direita é ' +
            '<span class="math"><i>A</i><sup>−1</sup></span>.</p>' +
            '<p>Se durante o processo aparecer uma linha nula do lado esquerdo, a matriz <strong>não é invertível</strong> — ' +
            'não há inversa para calcular. É exatamente o mesmo critério de <span class="math">car(<i>A</i>) = <i>n</i></span> ' +
            'do capítulo seguinte.</p>'
        }
      ],
      formulas: [
        { nome: "Definição de inversa", expr: "<i>AA</i><sup>−1</sup> = <i>A</i><sup>−1</sup><i>A</i> = <i>I<sub>n</sub></i>", onde: "quadrada, mesma ordem" },
        { nome: "Inversa do produto", expr: "(<i>AB</i>)<sup>−1</sup> = <i>B</i><sup>−1</sup><i>A</i><sup>−1</sup>", onde: "<i>A</i> e <i>B</i> invertíveis; a ordem inverte-se" },
        { nome: "Inversa da transposta", expr: "(<i>A</i><sup>T</sup>)<sup>−1</sup> = (<i>A</i><sup>−1</sup>)<sup>T</sup>", onde: "<i>A</i> invertível" },
        { nome: "Gauss-Jordan", expr: "[<i>A</i> | <i>I<sub>n</sub></i>] ⟶ [<i>I<sub>n</sub></i> | <i>A</i><sup>−1</sup>]", onde: "se a esquerda não chegar a <i>I<sub>n</sub></i>, <i>A</i> é singular" }
      ],
      exemplos: [
        {
          titulo: "Inversa de uma matriz 2×2",
          enunciado: '<p>Determina a inversa de <span class="math"><i>A</i> = ' + MAT([["1", "2"], ["1", "3"]]) + '</span>.</p>',
          passos: [
            'Começa-se de <span class="math">[<i>A</i> | <i>I</i><sub>2</sub>] = ' +
            MAT([["1", "2", "|", "1", "0"], ["1", "3", "|", "0", "1"]], { cls: "mat-aug" }) + '</span>.',
            '<span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − ℓ<sub>1</sub></span>: ' +
            MAT([["1", "2", "|", "1", "0"], ["0", "1", "|", "−1", "1"]], { cls: "mat-aug" }) + '.',
            '<span class="math">ℓ<sub>1</sub> ← ℓ<sub>1</sub> − 2ℓ<sub>2</sub></span>: ' +
            MAT([["1", "0", "|", "3", "−2"], ["0", "1", "|", "−1", "1"]], { cls: "mat-aug" }) + '.',
            'A esquerda está em <span class="math"><i>I</i><sub>2</sub></span>, logo a direita é a inversa.'
          ],
          resultado: '<span class="math"><i>A</i><sup>−1</sup> = ' + MAT([["3", "−2"], ["−1", "1"]]) + '</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Indica se as matrizes são invertíveis e, em caso afirmativo, calcula a inversa:</p>' +
            '<p>(a) <span class="math"><i>B</i> = ' + MAT([["1", "2"], ["2", "4"]]) + '</span> ' +
            '(b) <span class="math"><i>D</i> = ' + MAT([["1", "1"], ["1", "0"]]) + '</span></p>',
          solucao:
            '<p><strong>(a)</strong> <span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − 2ℓ<sub>1</sub></span> em ' +
            '<span class="math">[<i>B</i> | <i>I</i><sub>2</sub>]</span> dá ' +
            MAT([["1", "2", "|", "1", "0"], ["0", "0", "|", "−2", "1"]], { cls: "mat-aug" }) +
            ': aparece uma linha nula à esquerda, logo <i>B</i> <strong>não é invertível</strong> ' +
            '(as linhas são proporcionais: <span class="math">ℓ<sub>2</sub> = 2ℓ<sub>1</sub></span>).</p>' +
            '<p><strong>(b)</strong> ' + MAT([["1", "1", "|", "1", "0"], ["1", "0", "|", "0", "1"]], { cls: "mat-aug" }) +
            ' <span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − ℓ<sub>1</sub></span> dá ' +
            MAT([["1", "1", "|", "1", "0"], ["0", "−1", "|", "−1", "1"]], { cls: "mat-aug" }) + ', ' +
            'depois <span class="math">ℓ<sub>2</sub> ← −ℓ<sub>2</sub></span>: ' +
            MAT([["1", "1", "|", "1", "0"], ["0", "1", "|", "1", "−1"]], { cls: "mat-aug" }) + ', ' +
            'e <span class="math">ℓ<sub>1</sub> ← ℓ<sub>1</sub> − ℓ<sub>2</sub></span>: ' +
            MAT([["1", "0", "|", "0", "1"], ["0", "1", "|", "1", "−1"]], { cls: "mat-aug" }) + '.</p>' +
            '<p>Logo <span class="math"><i>D</i><sup>−1</sup> = ' + MAT([["0", "1"], ["1", "−1"]]) + '</span>. ' +
            'Verificação rápida: <span class="math"><i>DD</i><sup>−1</sup> = ' +
            MAT([["0+1", "1−1"], ["0+0", "1+0"]]) + ' = <i>I</i><sub>2</sub></span>.</p>',
          fonte: "TALGA TP — cap. 1, ex. 37"
        },
        {
          nivel: "Avançado",
          enunciado:
            '<p>Indica, justificando, o valor lógico da proposição «se <i>A</i> e <i>B</i> são matrizes invertíveis da ' +
            'mesma ordem, então <span class="math">(<i>A</i>+<i>B</i>)<sup>−1</sup> = <i>A</i><sup>−1</sup> + <i>B</i><sup>−1</sup></span>».</p>',
          solucao:
            '<p><strong>Falsa.</strong> Contraexemplo com <span class="math"><i>A</i> = <i>I</i><sub>2</sub></span> e ' +
            '<span class="math"><i>B</i> = −<i>I</i><sub>2</sub></span>: ambas são invertíveis ' +
            '(<span class="math"><i>A</i><sup>−1</sup> = <i>I</i><sub>2</sub></span>, ' +
            '<span class="math"><i>B</i><sup>−1</sup> = −<i>I</i><sub>2</sub></span>), mas ' +
            '<span class="math"><i>A</i> + <i>B</i> = 0<sub>2×2</sub></span>, que não é invertível — o lado esquerdo da ' +
            'igualdade não existe. Mesmo quando <span class="math"><i>A</i>+<i>B</i></span> é invertível a igualdade falha ' +
            'em geral, porque a inversa não é linear.</p>',
          fonte: "TALGA TP — cap. 1, ex. 20"
        }
      ]
    },
    {
      id: "a1-5",
      numero: "1.5",
      titulo: "Operações elementares, forma de escada e característica",
      resumo: "Reduzir uma matriz, obter fer(A) e ler a característica — a ferramenta dos sistemas lineares.",
      secoes: [
        {
          titulo: "Operações elementares e formas de escada",
          html:
            '<p>Há três <strong>operações elementares</strong> sobre as linhas de uma matriz:</p>' +
            '<ul>' +
            '<li><strong>Tipo I</strong> — trocar duas linhas;</li>' +
            '<li><strong>Tipo II</strong> — multiplicar uma linha por um escalar <span class="math">λ ≠ 0</span>;</li>' +
            '<li><strong>Tipo III</strong> — somar a uma linha um múltiplo de outra linha.</li>' +
            '</ul>' +
            '<p>Uma matriz está em <strong>forma de escada</strong> quando o primeiro elemento não nulo de cada linha ' +
            '(o <em>pivô</em>) está mais à direita do que o da linha anterior e todas as linhas nulas ficam em baixo. ' +
            'Está em <strong>forma de escada reduzida</strong> quando, além disso, cada pivô vale 1 e é o único elemento ' +
            'não nulo da sua coluna.</p>' +
            '<p>A forma de escada reduzida é <strong>única</strong>: escreve-se <span class="math">fer(<i>A</i>)</span>. ' +
            'Já a forma de escada (não reduzida) não é única — depende das operações escolhidas.</p>'
        },
        {
          titulo: "Característica",
          html:
            '<p>A <strong>característica</strong> <span class="math">car(<i>A</i>)</span> é o número de pivôs, ou seja, ' +
            'o número de linhas não nulas de qualquer forma de escada obtida a partir de <i>A</i>. Não depende das ' +
            'operações elementares escolhidas.</p>' +
            '<p>Consequências úteis: <span class="math">car(<i>A</i>) ≤ min(<i>m</i>, <i>n</i>)</span>; ' +
            '<span class="math">car(<i>A</i>) = 0</span> só para a matriz nula; e, para matrizes quadradas de ordem <i>n</i>, ' +
            '<span class="math"><i>A</i> é invertível ⇔ car(<i>A</i>) = <i>n</i> ⇔ fer(<i>A</i>) = <i>I<sub>n</sub></i></span>. ' +
            'Este critério é o que permite decidir invertibilidade sem calcular a inversa.</p>'
        }
      ],
      formulas: [
        { nome: "Característica", expr: "car(<i>A</i>) = nº de pivôs de fer(<i>A</i>)", onde: "também igual ao nº de linhas não nulas de uma forma de escada" },
        { nome: "Invertibilidade", expr: "<i>A</i> invertível ⇔ car(<i>A</i>) = <i>n</i> ⇔ fer(<i>A</i>) = <i>I<sub>n</sub></i>", onde: "<i>A</i> quadrada de ordem <i>n</i>" }
      ],
      exemplos: [
        {
          titulo: "Determinar fer(X) e a característica",
          enunciado: '<p>Determina <span class="math">fer(<i>X</i>)</span> para ' +
            '<span class="math"><i>X</i> = ' + MAT([["1", "1", "0"], ["1", "0", "1"]]) + '</span> e indica ' +
            '<span class="math">car(<i>X</i>)</span>.</p>',
          passos: [
            '<span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − ℓ<sub>1</sub></span>: ' +
            MAT([["1", "1", "0"], ["0", "−1", "1"]]) + '.',
            '<span class="math">ℓ<sub>2</sub> ← −ℓ<sub>2</sub></span>: ' +
            MAT([["1", "1", "0"], ["0", "1", "−1"]]) + ' — já há dois pivôs (colunas 1 e 2).',
            '<span class="math">ℓ<sub>1</sub> ← ℓ<sub>1</sub> − ℓ<sub>2</sub></span> para limpar a coluna do segundo pivô: ' +
            MAT([["1", "0", "1"], ["0", "1", "−1"]]) + '.',
            'A forma está reduzida (pivôs iguais a 1 e únicos nas suas colunas), logo é <span class="math">fer(<i>X</i>)</span>. ' +
            'Contam-se 2 linhas não nulas: <span class="math">car(<i>X</i>) = 2</span>.'
          ],
          resultado: '<span class="math">fer(<i>X</i>) = ' + MAT([["1", "0", "1"], ["0", "1", "−1"]]) + '</span>, ' +
            '<span class="math">car(<i>X</i>) = 2</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Determina a forma de escada reduzida de ' +
            '<span class="math"><i>X</i> = ' + MAT([["1", "1", "0"], ["1", "0", "1"]]) + '</span> e indica ' +
            '<span class="math">car(<i>X</i>)</span>.</p>',
          solucao:
            '<p><span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − ℓ<sub>1</sub></span>: ' +
            MAT([["1", "1", "0"], ["0", "−1", "1"]]) + '; <span class="math">ℓ<sub>2</sub> ← −ℓ<sub>2</sub></span>: ' +
            MAT([["1", "1", "0"], ["0", "1", "−1"]]) + '; <span class="math">ℓ<sub>1</sub> ← ℓ<sub>1</sub> − ℓ<sub>2</sub></span>: ' +
            MAT([["1", "0", "1"], ["0", "1", "−1"]]) + '.</p>' +
            '<p>Logo <span class="math">fer(<i>X</i>) = ' + MAT([["1", "0", "1"], ["0", "1", "−1"]]) + '</span> e ' +
            '<span class="math">car(<i>X</i>) = 2</span>, que é o máximo possível (2 linhas).</p>',
          fonte: "TALGA TP — cap. 1, ex. 36"
        },
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Indica, justificando, o valor lógico de:</p>' +
            '<p><strong>P<sub>1</sub></strong>: <span class="math">∀<i>A</i> ∈ <i>M</i><sub>2×2</sub>(ℝ) ∖ {0<sub>2×2</sub>}, ' +
            '<i>A</i><sup>2</sup> ≠ 0<sub>2×2</sub></span>.</p>' +
            '<p><strong>P<sub>2</sub></strong>: <span class="math">∀<i>A</i> ∈ <i>M</i><sub>2×2</sub>(ℝ) ∖ {−<i>I</i><sub>2</sub>, ' +
            '<i>I</i><sub>2</sub>}, <i>A</i><sup>2</sup> ≠ <i>I</i><sub>2</sub></span>.</p>',
          solucao:
            '<p><strong>P<sub>1</sub> — falsa.</strong> Com <span class="math"><i>A</i> = ' + MAT([["0", "1"], ["0", "0"]]) +
            '</span> (não nula), <span class="math"><i>A</i><sup>2</sup> = ' + MAT([["0", "0"], ["0", "0"]]) + ' = 0<sub>2×2</sub></span>.</p>' +
            '<p><strong>P<sub>2</sub> — falsa.</strong> Com <span class="math"><i>A</i> = ' + MAT([["0", "1"], ["1", "0"]]) +
            '</span> (que não é <span class="math">±<i>I</i><sub>2</sub></span>), <span class="math"><i>A</i><sup>2</sup> = ' +
            MAT([["1", "0"], ["0", "1"]]) + ' = <i>I</i><sub>2</sub></span>. Note-se que esta <i>A</i> é invertível: ' +
            '<span class="math"><i>A</i><sup>−1</sup> = <i>A</i></span>.</p>',
          fonte: "TALGA TP — cap. 1, ex. 17"
        },
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Aplicando operações elementares, determina uma forma de escada de ' +
            '<span class="math"><i>A</i> = ' + MAT([["1", "2", "−1"], ["2", "4", "−2"], ["3", "6", "−3"]]) + '</span> e indica ' +
            '<span class="math">car(<i>A</i>)</span>. <i>A</i> é invertível?</p>',
          solucao:
            '<p><span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − 2ℓ<sub>1</sub></span> e ' +
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> − 3ℓ<sub>1</sub></span> dão ' +
            MAT([["1", "2", "−1"], ["0", "0", "0"], ["0", "0", "0"]]) + '.</p>' +
            '<p>Há uma só linha não nula, logo <span class="math">car(<i>A</i>) = 1</span>. Como <i>A</i> é de ordem 3 e ' +
            '<span class="math">car(<i>A</i>) ≠ 3</span>, <i>A</i> <strong>não é invertível</strong> — as três linhas são ' +
            'múltiplas umas das outras (<span class="math">ℓ<sub>2</sub> = 2ℓ<sub>1</sub></span>, ' +
            '<span class="math">ℓ<sub>3</sub> = 3ℓ<sub>1</sub></span>).</p>',
          fonte: "TALGA TP — cap. 1, ex. 35 (adaptado)"
        }
      ]
    }
  ]
});
