/* Álgebra Linear — módulo 6: Geometria Analítica. */

window.ALGEBRA.modulos.push({
  id: "am6",
  numero: "6",
  titulo: "Geometria Analítica",
  subtitulo: "Produto interno e externo, retas e planos, distâncias, ângulos e quádricas.",
  icone: "⟂",
  capitulos: [
    {
      id: "a6-1",
      numero: "6.1",
      titulo: "Produto interno, norma e ângulo",
      resumo: "Comprimentos, ângulos e ortogonalidade em ℝⁿ.",
      secoes: [
        {
          titulo: "Produto interno e norma",
          html:
            '<p>O <strong>produto interno</strong> de dois vetores de <span class="math">ℝ<sup><i>n</i></sup></span> é o número</p>' +
            '<p><span class="math"><i>u</i> · <i>v</i> = <i>u</i><sub>1</sub><i>v</i><sub>1</sub> + ⋯ + ' +
            '<i>u</i><sub><i>n</i></sub><i>v</i><sub><i>n</i></sub></span>.</p>' +
            '<p>É simétrico, linear em cada variável e <span class="math"><i>u</i> · <i>u</i> ≥ 0</span>, com igualdade ' +
            'só para <span class="math"><i>u</i> = 0</span>. Daí a <strong>norma</strong> ' +
            '<span class="math">‖<i>u</i>‖ = √(<i>u</i> · <i>u</i>)</span>, que generaliza o comprimento, e a ' +
            '<strong>distância</strong> <span class="math"><i>d</i>(<i>u</i>,<i>v</i>) = ‖<i>u</i> − <i>v</i>‖</span>.</p>' +
            '<p>Dois vetores são <strong>ortogonais</strong> quando <span class="math"><i>u</i> · <i>v</i> = 0</span>. ' +
            'O vetor nulo é ortogonal a tudo — mas não se diz «perpendicular» a nada.</p>'
        },
        {
          titulo: "Ângulo entre vetores",
          html:
            '<p>O ângulo entre dois vetores <strong>não nulos</strong> define-se por</p>' +
            '<p><span class="math">cos θ = (<i>u</i> · <i>v</i>) / (‖<i>u</i>‖ ‖<i>v</i>‖)</span>, com ' +
            '<span class="math">θ ∈ [0, π]</span>.</p>' +
            '<p>Consequências: ângulo agudo ⇔ produto interno positivo; obtuso ⇔ negativo; reto ⇔ nulo. ' +
            'Em <span class="math">ℝ<sup>3</sup></span> isto permite medir ângulos entre arestas de sólidos e entre ' +
            'diagonais, e é a base das fórmulas de ângulos entre retas e planos do capítulo 6.4.</p>'
        }
      ],
      formulas: [
        { nome: "Produto interno", expr: "<i>u</i> · <i>v</i> = Σ <i>u<sub>i</sub>v<sub>i</sub></i>", onde: "resulta num número, não num vetor" },
        { nome: "Norma", expr: "‖<i>u</i>‖ = √(<i>u</i> · <i>u</i>)", onde: "distância à origem" },
        { nome: "Ângulo", expr: "cos θ = (<i>u</i> · <i>v</i>) / (‖<i>u</i>‖‖<i>v</i>‖)", onde: "vetores não nulos" },
        { nome: "Ortogonalidade", expr: "<i>u</i> ⊥ <i>v</i> ⇔ <i>u</i> · <i>v</i> = 0", onde: "inclui o caso em que um deles é nulo" }
      ],
      exemplos: [
        {
          titulo: "Normas e ângulo em ℝ³",
          enunciado: '<p>Para <span class="math"><i>u</i> = (1,0,1)</span> e <span class="math"><i>v</i> = (1,1,0)</span>, ' +
            'calcula as normas, o produto interno e o ângulo.</p>',
          passos: [
            '<span class="math"><i>u</i> · <i>v</i> = 1·1 + 0·1 + 1·0 = 1</span>.',
            '<span class="math">‖<i>u</i>‖ = √2</span> e <span class="math">‖<i>v</i>‖ = √2</span>.',
            '<span class="math">cos θ = 1/(√2·√2) = 1/2</span>, logo <span class="math">θ = 60°</span>.',
            'O ângulo é agudo, como se esperava do produto interno positivo.'
          ],
          resultado: '<span class="math">θ = π/3</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: '<p>Para <span class="math"><i>u</i> = (1,1,0)</span> e <span class="math"><i>v</i> = (1,2,2)</span>, ' +
            'calcula <span class="math"><i>u</i> · <i>v</i></span>, as normas e o ângulo entre eles.</p>',
          solucao:
            '<p><span class="math"><i>u</i> · <i>v</i> = 1 + 2 + 0 = 3</span>, <span class="math">‖<i>u</i>‖ = √2</span> e ' +
            '<span class="math">‖<i>v</i>‖ = √(1+4+4) = 3</span>.</p>' +
            '<p><span class="math">cos θ = 3/(3√2) = 1/√2 → θ = π/4 = 45°</span>.</p>',
          fonte: "TALGA T — cap. 6 (adaptado)"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Determina <span class="math">α</span> de modo que <span class="math">(1, α, 2)</span> e ' +
            '<span class="math">(2, 1, −1)</span> sejam ortogonais. E de modo que tenham ângulo de 90°? E de 0°?</p>',
          solucao:
            '<p>Ortogonalidade: <span class="math">1·2 + α·1 + 2·(−1) = 0 → 2 + α − 2 = 0 → α = 0</span>.</p>' +
            '<p>Ângulo de 90° é exactamente a ortogonalidade, logo também <span class="math">α = 0</span>.</p>' +
            '<p>Ângulo de 0° significa <strong>paralelos no mesmo sentido</strong>: ' +
            '<span class="math">(1,α,2) = λ(2,1,−1)</span> daria <span class="math">1 = 2λ</span> e ' +
            '<span class="math">2 = −λ</span>, impossível. Logo não existe α nessas condições.</p>',
          fonte: "TALGA T — cap. 6 (adaptado)"
        }
      ]
    },
    {
      id: "a6-2",
      numero: "6.2",
      titulo: "Produto externo",
      resumo: "O produto vetorial em ℝ³: perpendicular aos dois, anti-comutativo e ligado a áreas.",
      secoes: [
        {
          titulo: "Definição e propriedades",
          html:
            '<p>Em <span class="math">ℝ<sup>3</sup></span>, o <strong>produto externo</strong> (ou vetorial) de ' +
            '<i>u</i> e <i>v</i> é o vetor</p>' +
            '<p><span class="math"><i>u</i> × <i>v</i> = ' +
            '(‖<i>u</i>‖‖<i>v</i>‖ sen θ) <i>n</i></span>, onde <i>n</i> é unitário, perpendicular a ambos, segundo a ' +
            'regra da mão direita.</p>' +
            '<p>Calcula-se pelo «determinante» formal com a base canónica: ' +
            '<span class="math">' + MAT([["<i>e</i>₁", "<i>e</i>₂", "<i>e</i>₃"], ["<i>u</i>₁", "<i>u</i>₂", "<i>u</i>₃"], ["<i>v</i>₁", "<i>v</i>₂", "<i>v</i>₃"]]) +
            '</span>, desenvolvendo pela primeira linha.</p>' +
            '<p>Propriedades: <span class="math"><i>u</i> × <i>v</i> = −(<i>v</i> × <i>u</i>)</span> ' +
            '(<strong>anti-comutativo</strong>), <span class="math"><i>u</i> × <i>u</i> = 0</span>, e ' +
            '<span class="math"><i>u</i> × <i>v</i></span> é perpendicular a <i>u</i> e a <i>v</i>.</p>' +
            '<p>A norma tem significado geométrico: <span class="math">‖<i>u</i> × <i>v</i>‖</span> é a ' +
            '<strong>área do paralelogramo</strong> definido pelos dois vetores (metade, no triângulo).</p>'
        },
        {
          titulo: "Quando usar produto interno e quando produto externo",
          html:
            '<ul>' +
            '<li><strong>Ângulos, normas, ortogonalidade, projeções</strong> → produto interno (dá um número).</li>' +
            '<li><strong>Vetor perpendicular a dois dados, áreas, planos</strong> → produto externo (dá um vetor).</li>' +
            '</ul>' +
            '<p>É o produto externo que produz o <strong>vetor normal</strong> de um plano definido por dois vetores ' +
            'diretores — a ferramenta do capítulo seguinte.</p>'
        }
      ],
      formulas: [
        { nome: "Produto externo", expr: "<i>u</i> × <i>v</i> = (<i>u</i>₂<i>v</i>₃ − <i>u</i>₃<i>v</i>₂, <i>u</i>₃<i>v</i>₁ − <i>u</i>₁<i>v</i>₃, <i>u</i>₁<i>v</i>₂ − <i>u</i>₂<i>v</i>₁)", onde: "só em ℝ³" },
        { nome: "Anti-comutatividade", expr: "<i>v</i> × <i>u</i> = −(<i>u</i> × <i>v</i>)", onde: "trocar a ordem muda o sentido" },
        { nome: "Área", expr: "‖<i>u</i> × <i>v</i>‖ = área do paralelogramo", onde: "metade para o triângulo" }
      ],
      exemplos: [
        {
          titulo: "Produto externo e perpendicularidade",
          enunciado: '<p>Para <span class="math"><i>u</i> = (1,2,3)</span> e <span class="math"><i>v</i> = (0,1,1)</span>, ' +
            'calcula <span class="math"><i>u</i> × <i>v</i></span> e verifica que é ortogonal aos dois.</p>',
          passos: [
            '<span class="math"><i>u</i> × <i>v</i> = ' + MAT([["<i>e</i>₁", "<i>e</i>₂", "<i>e</i>₃"], ["1", "2", "3"], ["0", "1", "1"]]) + '</span> ' +
            '<span class="math">= (2·1 − 3·1, −(1·1 − 3·0), 1·1 − 2·0) = (−1, −1, 1)</span>.',
            'Verificação: <span class="math"><i>u</i> · (<i>u</i>×<i>v</i>) = −1 − 2 + 3 = 0</span> e ' +
            '<span class="math"><i>v</i> · (<i>u</i>×<i>v</i>) = 0 − 1 + 1 = 0</span>.',
            'Por anti-comutatividade, <span class="math"><i>v</i> × <i>u</i> = (1, 1, −1)</span>.'
          ],
          resultado: '<span class="math"><i>u</i> × <i>v</i> = (−1,−1,1)</span>, ortogonal a <i>u</i> e a <i>v</i>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Para <span class="math"><i>x</i> = (0,−1,1)</span> e <span class="math"><i>y</i> = (2,0,3)</span>:</p>' +
            '<p>(a) determina <span class="math"><i>x</i> × <i>y</i></span> e <span class="math"><i>y</i> × <i>x</i></span>; ' +
            '(b) mostra que <span class="math">(<i>x</i>×<i>y</i>) ⊥ <i>x</i></span> e <span class="math">(<i>x</i>×<i>y</i>) ⊥ <i>y</i></span>.</p>',
          solucao:
            '<p><strong>(a)</strong> Desenvolvendo ' +
            MAT([["<i>e</i>₁", "<i>e</i>₂", "<i>e</i>₃"], ["0", "−1", "1"], ["2", "0", "3"]]) +
            ': <span class="math"><i>x</i> × <i>y</i> = ((−1)(3) − (1)(0), −(0·3 − 1·2), 0·0 − (−1)(2)) = (−3, 2, 2)</span>. ' +
            'E <span class="math"><i>y</i> × <i>x</i> = (3, −2, −2)</span>.</p>' +
            '<p><strong>(b)</strong> <span class="math">(0,−1,1)·(−3,2,2) = 0 − 2 + 2 = 0</span> e ' +
            '<span class="math">(2,0,3)·(−3,2,2) = −6 + 0 + 6 = 0</span>.</p>',
          fonte: "TALGA TP — cap. 6, ex. 1"
        },
        {
          nivel: "Básico",
          enunciado: '<p>Calcula a área do paralelogramo e do triângulo definidos por ' +
            '<span class="math"><i>u</i> = (2,1,0)</span> e <span class="math"><i>v</i> = (1,2,1)</span>.</p>',
          solucao:
            '<p><span class="math"><i>u</i> × <i>v</i> = ' +
            MAT([["<i>e</i>₁", "<i>e</i>₂", "<i>e</i>₃"], ["2", "1", "0"], ["1", "2", "1"]]) + '</span> ' +
            '<span class="math">= (1·1 − 0·2, −(2·1 − 0·1), 2·2 − 1·1) = (1, −2, 3)</span>.</p>' +
            '<p>Área do paralelogramo: <span class="math">‖<i>u</i>×<i>v</i>‖ = √(1+4+9) = √14</span>.</p>' +
            '<p>Área do triângulo: metade, <span class="math">√14/2 ≈ 1,87</span>.</p>',
          fonte: "TALGA T — cap. 6 (adaptado)"
        }
      ]
    },
    {
      id: "a6-3",
      numero: "6.3",
      titulo: "Retas e planos",
      resumo: "Equação vetorial, paramétrica e cartesiana; como passar de umas às outras.",
      secoes: [
        {
          titulo: "Retas",
          html:
            '<p>Uma reta fica determinada por um <strong>ponto</strong> <span class="math"><i>A</i></span> e um ' +
            '<strong>vetor diretor</strong> <span class="math"><i>v</i></span>:</p>' +
            '<p>vetorial: <span class="math">(<i>x</i>,<i>y</i>,<i>z</i>) = <i>A</i> + λ<i>v</i>, λ ∈ ℝ</span>; ' +
            'paramétricas: <span class="math"><i>x</i> = <i>a</i><sub>1</sub> + λ<i>v</i><sub>1</sub></span>, … ; ' +
            'cartesianas: <span class="math">(<i>x</i> − <i>a</i><sub>1</sub>)/<i>v</i><sub>1</sub> = ' +
            '(<i>y</i> − <i>a</i><sub>2</sub>)/<i>v</i><sub>2</sub> = (<i>z</i> − <i>a</i><sub>3</sub>)/<i>v</i><sub>3</sub></span>.</p>' +
            '<p>Dois pontos <i>A</i> e <i>B</i> dão o diretor <span class="math"><i>v</i> = <i>B</i> − <i>A</i></span>. ' +
            'Se alguma componente do diretor for nula, a forma cartesiana escreve-se à parte: ' +
            'por exemplo <span class="math"><i>v</i> = (1,0,2)</span> dá <span class="math">(<i>x</i>−1)/1 = ' +
            '(<i>z</i>−<i>z</i><sub>0</sub>)/2</span> e <span class="math"><i>y</i> = <i>y</i><sub>0</sub></span> — ' +
            'nunca se divide por zero.</p>'
        },
        {
          titulo: "Planos",
          html:
            '<p>Um plano fica determinado por um ponto e um <strong>vetor normal</strong> <i>n</i> (perpendicular), ' +
            'ou por um ponto e <strong>dois vetores diretores</strong> não paralelos — nesse caso ' +
            '<span class="math"><i>n</i> = <i>u</i> × <i>v</i></span>.</p>' +
            '<p>Equação cartesiana: <span class="math"><i>n</i> · ((<i>x</i>,<i>y</i>,<i>z</i>) − <i>A</i>) = 0</span>, ' +
            'que se escreve <span class="math"><i>n</i><sub>1</sub><i>x</i> + <i>n</i><sub>2</sub><i>y</i> + ' +
            '<i>n</i><sub>3</sub><i>z</i> = <i>d</i></span>, com <span class="math"><i>d</i> = <i>n</i> · <i>A</i></span>.</p>' +
            '<p>Três pontos não colineares definem um plano: usam-se dois vetores entre eles como diretores.</p>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>O <strong>vetor normal</strong> de um plano é ' +
            'perpendicular ao plano — é o que se usa nas distâncias e nos ângulos. Já o <strong>vetor diretor</strong> ' +
            'de uma reta é <em>paralelo</em> à reta. Confundir os dois é o erro que estraga as contas seguintes.</p></div></div>',
          figura: FIG.retaPlano()
        }
      ],
      formulas: [
        { nome: "Reta (vetorial)", expr: "(<i>x</i>,<i>y</i>,<i>z</i>) = <i>A</i> + λ<i>v</i>", onde: "<i>A</i> ponto, <i>v</i> diretor" },
        { nome: "Reta (cartesiana)", expr: "(<i>x</i>−<i>a</i>₁)/<i>v</i>₁ = (<i>y</i>−<i>a</i>₂)/<i>v</i>₂ = (<i>z</i>−<i>a</i>₃)/<i>v</i>₃", onde: "só se todas as componentes de <i>v</i> forem não nulas" },
        { nome: "Plano (normal)", expr: "<i>n</i> · (<i>P</i> − <i>A</i>) = 0 ⇔ <i>n</i>₁<i>x</i> + <i>n</i>₂<i>y</i> + <i>n</i>₃<i>z</i> = <i>n</i> · <i>A</i>", onde: "<i>n</i> perpendicular ao plano" },
        { nome: "Normal por dois diretores", expr: "<i>n</i> = <i>u</i> × <i>v</i>", onde: "<i>u</i>, <i>v</i> não paralelos" }
      ],
      exemplos: [
        {
          titulo: "Todas as equações de uma reta",
          enunciado: '<p>Escreve a equação vetorial, as paramétricas e as cartesianas da reta que passa em ' +
            '<span class="math"><i>A</i> = (−1, 0, 2)</span> e tem diretor <span class="math"><i>v</i> = (1, 2, 3)</span>.</p>',
          passos: [
            'Vetorial: <span class="math">(<i>x</i>,<i>y</i>,<i>z</i>) = (−1,0,2) + λ(1,2,3)</span>.',
            'Paramétricas: <span class="math"><i>x</i> = −1 + λ</span>, <span class="math"><i>y</i> = 2λ</span>, ' +
            '<span class="math"><i>z</i> = 2 + 3λ</span>.',
            'Isolando λ em cada uma: <span class="math">λ = <i>x</i> + 1 = <i>y</i>/2 = (<i>z</i> − 2)/3</span>.'
          ],
          resultado: '<span class="math">(<i>x</i>+1)/1 = <i>y</i>/2 = (<i>z</i>−2)/3</span>'
        },
        {
          titulo: "Plano por um ponto e dois diretores",
          enunciado: '<p>Determina a equação cartesiana do plano que passa em <span class="math"><i>A</i> = (1,0,1)</span> ' +
            'e tem diretores <span class="math"><i>u</i> = (1,2,3)</span> e <span class="math"><i>v</i> = (3,2,3)</span>.</p>',
          passos: [
            'Normal: <span class="math"><i>n</i> = <i>u</i> × <i>v</i> = ' +
            MAT([["<i>e</i>₁", "<i>e</i>₂", "<i>e</i>₃"], ["1", "2", "3"], ["3", "2", "3"]]) + '</span> ' +
            '<span class="math">= (6−6, −(3−9), 2−6) = (0, 6, −4)</span>.',
            'Simplificando (multiplicar a normal por ½ não muda o plano): <span class="math">(0,3,−2)</span>.',
            'Equação: <span class="math">0(<i>x</i>−1) + 3(<i>y</i>−0) − 2(<i>z</i>−1) = 0</span>, ou seja ' +
            '<span class="math">3<i>y</i> − 2<i>z</i> + 2 = 0</span>.'
          ],
          resultado: '<span class="math">3<i>y</i> − 2<i>z</i> = −2</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: '<p>Determina a equação cartesiana do plano que: (a) passa na origem e é perpendicular a ' +
            '<span class="math"><i>v</i> = (1,2,3)</span>; (b) passa nos pontos <span class="math">(1,0,0)</span>, ' +
            '<span class="math">(0,1,0)</span> e <span class="math">(0,0,1)</span>.</p>',
          solucao:
            '<p><strong>(a)</strong> A normal é <span class="math">(1,2,3)</span> e o ponto é a origem: ' +
            '<span class="math"><i>x</i> + 2<i>y</i> + 3<i>z</i> = 0</span>.</p>' +
            '<p><strong>(b)</strong> Os vetores entre os pontos são <span class="math">(−1,1,0)</span> e ' +
            '<span class="math">(−1,0,1)</span>; a normal é <span class="math">(−1,1,0)×(−1,0,1) = (1,1,1)</span>. ' +
            'Com o ponto <span class="math">(1,0,0)</span>: <span class="math"><i>x</i>+<i>y</i>+<i>z</i> = 1</span>.</p>',
          fonte: "TALGA TP — cap. 6, ex. 2 (a), (c)"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Escreve a equação vetorial, as paramétricas e as cartesianas das retas que passam em ' +
            '<span class="math"><i>A</i> = (1, 2, 3)</span> e <span class="math"><i>B</i> = (3, 1, 5)</span> ' +
            '(alínea b) e em <span class="math"><i>A</i> = (1, 2, 3)</span> e ' +
            '<span class="math"><i>B</i> = (3, 1, 3)</span> (alínea c).</p>',
          solucao:
            '<p><strong>(b)</strong> <span class="math"><i>v</i> = <i>B</i> − <i>A</i> = (2,−1,2)</span>. Vetorial: ' +
            '<span class="math">(<i>x</i>,<i>y</i>,<i>z</i>) = (1,2,3) + λ(2,−1,2)</span>; paramétricas ' +
            '<span class="math"><i>x</i> = 1+2λ</span>, <span class="math"><i>y</i> = 2−λ</span>, ' +
            '<span class="math"><i>z</i> = 3+2λ</span>; cartesianas ' +
            '<span class="math">(<i>x</i>−1)/2 = (<i>y</i>−2)/(−1) = (<i>z</i>−3)/2</span>.</p>' +
            '<p><strong>(c)</strong> <span class="math"><i>v</i> = (2,−1,0)</span>: a reta é paralela ao plano ' +
            '<span class="math"><i>z</i> = 0</span>, por isso <span class="math"><i>z</i></span> é constante. ' +
            'Paramétricas <span class="math"><i>x</i> = 1+2λ</span>, <span class="math"><i>y</i> = 2−λ</span>, ' +
            '<span class="math"><i>z</i> = 3</span>; cartesianas ' +
            '<span class="math">(<i>x</i>−1)/2 = (<i>y</i>−2)/(−1)</span> <em>e</em> ' +
            '<span class="math"><i>z</i> = 3</span> — não se divide por zero.</p>',
          fonte: "TALGA TP — cap. 6, ex. 4 (b), (c)"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Determina a equação cartesiana do plano que passa em <span class="math"><i>A</i> = (1,1,1)</span>, ' +
            '<span class="math"><i>B</i> = (0,1,0)</span> e <span class="math"><i>C</i> = (0,0,1)</span>.</p>',
          solucao:
            '<p>Diretores: <span class="math">→<i>AB</i> = (−1,0,−1)</span> e <span class="math">→<i>AC</i> = (−1,−1,0)</span>.</p>' +
            '<p>Normal: <span class="math">(−1,0,−1)×(−1,−1,0) = (0·0 − (−1)(−1), −((−1)·0 − (−1)(−1)), (−1)(−1) − 0·(−1)) = ' +
            '(−1, −1, 1)</span>.</p>' +
            '<p>Com <span class="math"><i>B</i> = (0,1,0)</span>: <span class="math">−(<i>x</i>−0) − (<i>y</i>−1) + <i>z</i> = 0</span>, ' +
            'ou seja <span class="math">−<i>x</i> − <i>y</i> + <i>z</i> = −1</span>, isto é ' +
            '<span class="math"><i>x</i> + <i>y</i> − <i>z</i> = 1</span>.</p>',
          fonte: "TALGA TP — cap. 6, ex. 5 (d)"
        }
      ]
    },
    {
      id: "a6-4",
      numero: "6.4",
      titulo: "Distâncias e ângulos",
      resumo: "Fórmulas com normas e produtos internos — e a diferença entre ângulo de retas e de reta com plano.",
      secoes: [
        {
          titulo: "Distâncias",
          html:
            '<p><strong>Ponto–plano</strong> (plano <span class="math"><i>ax</i>+<i>by</i>+<i>cz</i> = <i>d</i></span>):</p>' +
            '<p><span class="math"><i>d</i>(<i>P</i>, α) = |<i>a x</i><sub>0</sub> + <i>b y</i><sub>0</sub> + ' +
            '<i>c z</i><sub>0</sub> − <i>d</i>| / √(<i>a</i><sup>2</sup>+<i>b</i><sup>2</sup>+<i>c</i><sup>2</sup>)</span>.</p>' +
            '<p><strong>Ponto–reta</strong> (reta por <span class="math"><i>P</i><sub>0</sub></span> com diretor <i>v</i>):</p>' +
            '<p><span class="math"><i>d</i>(<i>P</i>, <i>r</i>) = ‖(<i>P</i> − <i>P</i><sub>0</sub>) × <i>v</i>‖ / ‖<i>v</i>‖</span>.</p>' +
            '<p>Alternativa para o ponto–reta: projetar <span class="math"><i>P</i> − <i>P</i><sub>0</sub></span> sobre <i>v</i> ' +
            'para achar o pé da perpendicular e calcular a distância entre os dois pontos. As duas vias têm de dar o mesmo.</p>' +
            '<p><strong>Ponto–ponto:</strong> <span class="math">‖<i>Q</i> − <i>P</i>‖</span>.</p>'
        },
        {
          titulo: "Ângulos — atenção às convenções",
          html:
            '<ul>' +
            '<li><strong>Reta–reta:</strong> usa-se o ângulo entre os <em>diretores</em>: ' +
            '<span class="math">cos θ = |<i>u</i>·<i>v</i>| / (‖<i>u</i>‖‖<i>v</i>‖)</span>.</li>' +
            '<li><strong>Plano–plano:</strong> usa-se o ângulo entre as <em>normais</em>, com o mesmo módulo no numerador.</li>' +
            '<li><strong>Reta–plano:</strong> o ângulo pedido é o <strong>complementar</strong> do ângulo com a normal, logo ' +
            '<span class="math">sen θ = |<i>v</i>·<i>n</i>| / (‖<i>v</i>‖‖<i>n</i>‖)</span>.</li>' +
            '</ul>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>O módulo no numerador garante ângulos entre 0 e 90°. ' +
            'E o <strong>seno</strong> na reta–plano não é distração: se a reta for paralela ao plano o ângulo é 0 e ' +
            '<span class="math"><i>v</i>·<i>n</i> = 0</span>; se for perpendicular é 90° e o produto interno é máximo.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Distância ponto–plano", expr: "|<i>n</i>·<i>P</i> − <i>d</i>| / ‖<i>n</i>‖", onde: "plano <i>n</i>·<i>x</i> = <i>d</i>" },
        { nome: "Distância ponto–reta", expr: "‖(<i>P</i>−<i>P</i><sub>0</sub>) × <i>v</i>‖ / ‖<i>v</i>‖", onde: "reta por <i>P</i><sub>0</sub> com diretor <i>v</i>" },
        { nome: "Ângulo reta–reta", expr: "cos θ = |<i>u</i>·<i>v</i>| / (‖<i>u</i>‖‖<i>v</i>‖)", onde: "diretores" },
        { nome: "Ângulo plano–plano", expr: "cos θ = |<i>n</i>₁·<i>n</i>₂| / (‖<i>n</i>₁‖‖<i>n</i>₂‖)", onde: "normais" },
        { nome: "Ângulo reta–plano", expr: "sen θ = |<i>v</i>·<i>n</i>| / (‖<i>v</i>‖‖<i>n</i>‖)", onde: "diretor da reta e normal do plano" }
      ],
      exemplos: [
        {
          titulo: "Distância de um ponto a um plano",
          enunciado: '<p>Determina a distância de <span class="math"><i>P</i> = (1, −1, 2)</span> ao plano ' +
            '<span class="math">π : <i>x</i> + 2<i>y</i> − 2<i>z</i> = 3</span>.</p>',
          passos: [
            'Normal <span class="math">(1,2,−2)</span>, <span class="math">‖<i>n</i>‖ = √(1+4+4) = 3</span>.',
            'Substitui-se <i>P</i> na expressão: <span class="math">1 + 2(−1) − 2(2) − 3 = −8</span>.',
            'Distância <span class="math">|−8|/3 = 8/3 ≈ 2,67</span>. O sinal negativo inicial só diz que ' +
            '<i>P</i> está do lado oposto ao da normal.'
          ],
          resultado: '<span class="math"><i>d</i> = 8/3 ≈ 2,67</span>'
        },
        {
          titulo: "Ângulo entre dois planos",
          enunciado: '<p>Determina o ângulo entre <span class="math"><i>x</i>+<i>y</i>+<i>z</i> = 1</span> e ' +
            '<span class="math">2<i>x</i>−<i>y</i>+<i>z</i> = 2</span>.</p>',
          passos: [
            'Normais <span class="math">(1,1,1)</span> e <span class="math">(2,−1,1)</span>.',
            '<span class="math"><i>n</i>₁·<i>n</i>₂ = 2 − 1 + 1 = 2</span>, <span class="math">‖<i>n</i>₁‖ = √3</span>, ' +
            '<span class="math">‖<i>n</i>₂‖ = √6</span>.',
            '<span class="math">cos θ = 2/(√3√6) = 2/(3√2) = √2/3</span>.'
          ],
          resultado: '<span class="math">θ = arccos(√2/3) ≈ 61,9°</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: '<p>Calcula a distância de <span class="math"><i>P</i> = (0,1,−2)</span> ao plano ' +
            '<span class="math"><i>x</i> + <i>y</i> + <i>z</i> = 1</span>.</p>',
          solucao:
            '<p><span class="math"><i>d</i> = |0 + 1 − 2 − 1| / √(1+1+1) = 2/√3 = 2√3/3 ≈ 1,15</span>.</p>',
          fonte: "TALGA TP — cap. 6, ex. 7"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Calcula a distância de <span class="math"><i>A</i> = (1,2,3)</span> ao plano ' +
            '<span class="math">π : 2<i>x</i> + <i>y</i> − 5<i>z</i> = 4</span>.</p>',
          solucao:
            '<p><span class="math">2·1 + 2 − 5·3 − 4 = 2 + 2 − 15 − 4 = −15</span>; ' +
            '<span class="math">‖<i>n</i>‖ = √(4+1+25) = √30</span>.</p>' +
            '<p><span class="math"><i>d</i> = 15/√30 = √30/2 ≈ 2,74</span>.</p>',
          fonte: "TALGA TP — cap. 6, ex. 8"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Calcula a distância de <span class="math"><i>P</i> = (2,5,−1)</span> à reta que passa em ' +
            '<span class="math"><i>P</i><sub>0</sub> = (1,−1,2)</span> com diretor <span class="math"><i>v</i> = (1,0,1)</span>.</p>',
          solucao:
            '<p><span class="math"><i>P</i> − <i>P</i><sub>0</sub> = (1,6,−3)</span>.</p>' +
            '<p>Produto externo: <span class="math">(1,6,−3) × (1,0,1) = (6·1 − (−3)·0, −(1·1 − (−3)·1), 1·0 − 6·1) = ' +
            '(6, −4, −6)</span>.</p>' +
            '<p><span class="math">‖(6,−4,−6)‖ = √88 = 2√22</span> e <span class="math">‖<i>v</i>‖ = √2</span>, logo ' +
            '<span class="math"><i>d</i> = 2√22/√2 = 2√11 ≈ 6,63</span>.</p>',
          fonte: "TALGA TP — cap. 6, ex. 9"
        }
      ]
    },
    {
      id: "a6-5",
      numero: "6.5",
      titulo: "Cónicas e quádricas",
      resumo: "Reconhecer a figura a partir da equação, completando quadrados.",
      secoes: [
        {
          titulo: "Identificar pelo formato da equação",
          html:
            '<p>Em <span class="math">ℝ<sup>2</sup></span> as equações do segundo grau descrevem <strong>cónicas</strong>. ' +
            'O método é sempre o mesmo: completar quadrados e comparar com a forma canónica.</p>' +
            '<div class="table-scroll"><table><thead><tr><th>Forma canónica</th><th>Figura</th></tr></thead><tbody>' +
            '<tr><td><span class="math">(<i>x</i>−<i>h</i>)<sup>2</sup> + (<i>y</i>−<i>k</i>)<sup>2</sup> = <i>r</i><sup>2</sup></span></td><td>circunferência</td></tr>' +
            '<tr><td><span class="math">(<i>x</i>−<i>h</i>)<sup>2</sup>/<i>a</i><sup>2</sup> + (<i>y</i>−<i>k</i>)<sup>2</sup>/<i>b</i><sup>2</sup> = 1</span></td><td>elipse</td></tr>' +
            '<tr><td><span class="math">(<i>x</i>−<i>h</i>)<sup>2</sup>/<i>a</i><sup>2</sup> − (<i>y</i>−<i>k</i>)<sup>2</sup>/<i>b</i><sup>2</sup> = 1</span></td><td>hipérbole</td></tr>' +
            '<tr><td><span class="math"><i>y</i> − <i>k</i> = <i>a</i>(<i>x</i>−<i>h</i>)<sup>2</sup></span></td><td>parábola</td></tr>' +
            '</tbody></table></div>' +
            '<p>Se só uma das variáveis aparece ao quadrado, é <strong>parábola</strong>; se as duas aparecem com o mesmo ' +
            'coeficiente, é <strong>circunferência</strong>; com coeficientes diferentes e o mesmo sinal, ' +
            '<strong>elipse</strong>; com sinais opostos, <strong>hipérbole</strong>.</p>' +
            '<p>Uma equação do primeiro grau (<span class="math"><i>y</i> = <i>x</i> + 1</span>) é sempre uma <strong>reta</strong>.</p>',
          figura: FIG.conicas()
        },
        {
          titulo: "Completar o quadrado",
          html:
            '<p>Para <span class="math"><i>x</i><sup>2</sup> + 2<i>y</i><sup>2</sup> − 2<i>x</i> = 0</span>: agrupam-se os ' +
            'termos em <i>x</i>, soma-se e subtrai-se o quadrado de metade do coeficiente:</p>' +
            '<p><span class="math">(<i>x</i><sup>2</sup> − 2<i>x</i> + 1) − 1 + 2<i>y</i><sup>2</sup> = 0 ⇔ ' +
            '(<i>x</i>−1)<sup>2</sup> + 2<i>y</i><sup>2</sup> = 1</span>.</p>' +
            '<p>Comparando com <span class="math"><i>X</i><sup>2</sup>/1 + <i>Y</i><sup>2</sup>/(1/2) = 1</span>, é uma ' +
            '<strong>elipse</strong> centrada em <span class="math">(1,0)</span>.</p>'
        }
      ],
      formulas: [
        { nome: "Circunferência", expr: "(<i>x</i>−<i>h</i>)<sup>2</sup> + (<i>y</i>−<i>k</i>)<sup>2</sup> = <i>r</i><sup>2</sup>", onde: "coeficientes iguais nos dois quadrados" },
        { nome: "Elipse", expr: "(<i>x</i>−<i>h</i>)<sup>2</sup>/<i>a</i><sup>2</sup> + (<i>y</i>−<i>k</i>)<sup>2</sup>/<i>b</i><sup>2</sup> = 1", onde: "coeficientes diferentes, mesmo sinal" },
        { nome: "Hipérbole", expr: "(<i>x</i>−<i>h</i>)<sup>2</sup>/<i>a</i><sup>2</sup> − (<i>y</i>−<i>k</i>)<sup>2</sup>/<i>b</i><sup>2</sup> = 1", onde: "sinais opostos" },
        { nome: "Parábola", expr: "<i>y</i> − <i>k</i> = <i>a</i>(<i>x</i>−<i>h</i>)<sup>2</sup>", onde: "só uma variável ao quadrado" }
      ],
      exemplos: [
        {
          titulo: "Identificar uma cónica",
          enunciado: '<p>Identifica a figura dada por <span class="math"><i>x</i><sup>2</sup> + 2<i>y</i><sup>2</sup> − 2<i>x</i> = 0</span>.</p>',
          passos: [
            'Agrupa-se: <span class="math">(<i>x</i><sup>2</sup> − 2<i>x</i>) + 2<i>y</i><sup>2</sup> = 0</span>.',
            'Completa-se o quadrado: <span class="math">(<i>x</i>−1)<sup>2</sup> − 1 + 2<i>y</i><sup>2</sup> = 0</span>.',
            'Forma canónica: <span class="math">(<i>x</i>−1)<sup>2</sup> + 2<i>y</i><sup>2</sup> = 1</span>, isto é ' +
            '<span class="math">(<i>x</i>−1)<sup>2</sup>/1 + <i>y</i><sup>2</sup>/(1/2) = 1</span>.',
            'Sinais iguais e denominadores diferentes: elipse.'
          ],
          resultado: 'Elipse de centro <span class="math">(1,0)</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Identifica as figuras geométricas de <span class="math">ℝ<sup>2</sup></span> dadas por:</p>' +
            '<p>(a) <span class="math"><i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 2</span> ' +
            '(b) <span class="math"><i>x</i><sup>2</sup> + 2<i>y</i><sup>2</sup> = 1</span> ' +
            '(c) <span class="math"><i>y</i> = 2<i>x</i><sup>2</sup></span> ' +
            '(d) <span class="math"><i>x</i><sup>2</sup> − 2<i>y</i><sup>2</sup> − 1 = 0</span></p>',
          solucao:
            '<p><strong>(a)</strong> Coeficientes iguais: <span class="math"><i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = ' +
            '(√2)<sup>2</sup></span> → <strong>circunferência</strong> de raio √2 centrada na origem.</p>' +
            '<p><strong>(b)</strong> <span class="math"><i>x</i><sup>2</sup>/1 + <i>y</i><sup>2</sup>/(1/2) = 1</span> → ' +
            '<strong>elipse</strong>.</p>' +
            '<p><strong>(c)</strong> Só <i>x</i> está ao quadrado → <strong>parábola</strong> de vértice na origem.</p>' +
            '<p><strong>(d)</strong> <span class="math"><i>x</i><sup>2</sup> − 2<i>y</i><sup>2</sup> = 1</span> → sinais ' +
            'opostos: <strong>hipérbole</strong>.</p>',
          fonte: "TALGA TP — cap. 6, ex. 13"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Identifica as superfícies de <span class="math">ℝ<sup>3</sup></span> dadas por:</p>' +
            '<p>(a) <span class="math"><i>x</i><sup>2</sup> + 2<i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> = 2</span> ' +
            '(b) <span class="math"><i>x</i><sup>2</sup> − 3<i>y</i><sup>2</sup> + 2<i>z</i><sup>2</sup> = 7</span> ' +
            '(c) <span class="math">−4<i>x</i><sup>2</sup> − 4<i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> = 4</span> ' +
            '(d) <span class="math">3<i>x</i><sup>2</sup> − 2<i>y</i><sup>2</sup> = <i>z</i></span></p>',
          solucao:
            '<p><strong>(a)</strong> Três quadrados com o mesmo sinal positivo e termo independente: ' +
            '<span class="math"><i>x</i><sup>2</sup>/2 + <i>y</i><sup>2</sup>/1 + <i>z</i><sup>2</sup>/2 = 1</span> → ' +
            '<strong>elipsóide</strong>.</p>' +
            '<p><strong>(b)</strong> Um coeficiente com sinal contrário → <strong>hiperbolóide de uma folha</strong> ' +
            '(a variável isolada com sinal diferente é <i>y</i>).</p>' +
            '<p><strong>(c)</strong> <span class="math"><i>z</i><sup>2</sup>/4 − <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> = 1</span>: ' +
            'dois sinais negativos e um positivo → <strong>hiperbolóide de duas folhas</strong>.</p>' +
            '<p><strong>(d)</strong> <span class="math"><i>z</i> = 3<i>x</i><sup>2</sup> − 2<i>y</i><sup>2</sup></span>: ' +
            'uma variável linear e as outras duas ao quadrado com sinais opostos → ' +
            '<strong>parabolóide hiperbólico</strong> (sela).</p>',
          fonte: "TALGA TP — cap. 6, ex. 14 (k), (m), (n), (q)"
        }
      ]
    }
  ]
});
