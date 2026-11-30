/* Álgebra Linear — módulo 4: Espaços Vetoriais. */

window.ALGEBRA.modulos.push({
  id: "am4",
  numero: "4",
  titulo: "Espaços Vetoriais",
  subtitulo: "Subespaços, geradores, independência linear, base e dimensão.",
  icone: "⊂",
  capitulos: [
    {
      id: "a4-1",
      numero: "4.1",
      titulo: "Subespaços vetoriais",
      resumo: "O que faz de um subconjunto um subespaço e como refutar candidatos com um contraexemplo.",
      secoes: [
        {
          titulo: "Definição e critério prático",
          html:
            '<p>Um subconjunto <span class="math"><i>F</i></span> de um espaço vetorial <span class="math"><i>V</i></span> ' +
            'é um <strong>subespaço</strong> quando, com as operações herdadas de <i>V</i>:</p>' +
            '<ol>' +
            '<li>o vetor nulo pertence a <i>F</i>;</li>' +
            '<li>a soma de dois vetores de <i>F</i> fica em <i>F</i> (fecho para a soma);</li>' +
            '<li>o produto de um escalar por um vetor de <i>F</i> fica em <i>F</i> (fecho para o produto por escalar).</li>' +
            '</ol>' +
            '<p>Na prática prova-se tudo de uma vez: <span class="math">α<i>u</i> + β<i>v</i> ∈ <i>F</i></span> para ' +
            'quaisquer <span class="math"><i>u</i>, <i>v</i> ∈ <i>F</i></span> e <span class="math">α, β ∈ ℝ</span>. ' +
            'Com <span class="math">α = β = 0</span> sai o vetor nulo, e com <span class="math">α = β = 1</span> sai o fecho da soma.</p>' +
            '<p>Um subespaço de <span class="math">ℝ<sup>3</sup></span> definido por <strong>equações lineares homogéneas</strong> ' +
            'é sempre subespaço: retas e planos que passam na origem.</p>'
        },
        {
          titulo: "Como mostrar que NÃO é subespaço",
          html:
            '<p>Basta <strong>um</strong> contraexemplo de uma das três condições. A ordem mais rápida é:</p>' +
            '<ul>' +
            '<li><strong>o vetor nulo pertence?</strong> Se a condição é «<span class="math">z = 1</span>», «' +
            '<span class="math">x = 1 − y</span>» ou «produto = 1», o nulo falha logo;</li>' +
            '<li><strong>fecho para escalares:</strong> conjuntos com desigualdades (<span class="math">y ≥ 0</span>) ou ' +
            'módulos (<span class="math">|x|</span>) falham com um escalar negativo;</li>' +
            '<li><strong>fecho para a soma:</strong> conjuntos com quadrados (<span class="math">x = y<sup>2</sup></span>) ' +
            'falham ao somar dois elementos.</li>' +
            '</ul>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>Um conjunto com <strong>um só vetor não nulo</strong> ' +
            'nunca é subespaço (<span class="math">2<i>v</i></span> já sai do conjunto), e o conjunto ' +
            '<span class="math">{0, <i>v</i>}</span> também não é, porque <span class="math">{0, <i>v</i>}</span> não é ' +
            'fechado para a soma: <span class="math">0 + 0 + … </span> e <span class="math"><i>v</i> + <i>v</i> = 2<i>v</i></span> ' +
            'também não está lá.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Critério de subespaço", expr: "α<i>u</i> + β<i>v</i> ∈ <i>F</i>, ∀ <i>u</i>,<i>v</i> ∈ <i>F</i>, ∀ α,β ∈ ℝ", onde: "engloba o vetor nulo e os dois fechos" },
        { nome: "Equação homogénea", expr: "{<i>x</i> : <i>Ax</i> = 0} é subespaço", onde: "retas e planos pela origem" }
      ],
      exemplos: [
        {
          titulo: "Provar que um plano pela origem é subespaço",
          enunciado: '<p>Mostra que <span class="math"><i>F</i><sub>1</sub> = {(<i>x</i>, <i>y</i>, <i>z</i>) ∈ ℝ<sup>3</sup> : ' +
            '<i>x</i> = <i>y</i>}</span> é subespaço de <span class="math">ℝ<sup>3</sup></span>.</p>',
          passos: [
            'Os elementos têm a forma <span class="math">(<i>a</i>, <i>a</i>, <i>b</i>)</span> — o plano bissector.',
            'Vetor nulo: <span class="math">(0, 0, 0)</span> tem as duas primeiras coordenadas iguais, logo pertence.',
            'Soma: <span class="math">(<i>a</i>,<i>a</i>,<i>b</i>) + (<i>c</i>,<i>c</i>,<i>d</i>) = (<i>a</i>+<i>c</i>, <i>a</i>+<i>c</i>, <i>b</i>+<i>d</i>)</span>, ' +
            'com primeiras coordenadas iguais.',
            'Escalar: <span class="math">λ(<i>a</i>,<i>a</i>,<i>b</i>) = (λ<i>a</i>, λ<i>a</i>, λ<i>b</i>)</span>, também com coordenadas iguais.'
          ],
          resultado: '<span class="math"><i>F</i><sub>1</sub></span> é subespaço: as três condições verificam-se'
        },
        {
          titulo: "Refutar com um contraexemplo",
          enunciado: '<p>Mostra que <span class="math"><i>A</i> = {(<i>x</i>, <i>x</i> + 1) : <i>x</i> ∈ ℝ}</span> não é ' +
            'subespaço de <span class="math">ℝ<sup>2</sup></span>.</p>',
          passos: [
            'Os elementos são pontos da reta <span class="math"><i>y</i> = <i>x</i> + 1</span>, que não passa na origem.',
            'O vetor nulo <span class="math">(0,0)</span> não pertence: seria <span class="math">0 = 0 + 1</span>, falso.',
            'Alternativa: <span class="math">(0,1) ∈ <i>A</i></span>, mas <span class="math">2(0,1) = (0,2) ∉ <i>A</i></span> ' +
            '(porque <span class="math">2 ≠ 0+1</span>).'
          ],
          resultado: 'Não é subespaço: falha o vetor nulo e o fecho para escalares'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Mostra que não são subespaços, indicando primeiro o que caracteriza os elementos:</p>' +
            '<p>(a) <span class="math"><i>A</i> = {(<i>x</i>, <i>x</i> + 1) : <i>x</i> ∈ ℝ} ⊂ ℝ<sup>2</sup></span>. ' +
            '(b) <span class="math"><i>B</i> = {(<i>x</i>, <i>y</i>) ∈ ℝ<sup>2</sup> : <i>y</i> ≥ 0}</span>. ' +
            '(c) <span class="math"><i>C</i> = {(<i>x</i>, |<i>x</i>|) : <i>x</i> ∈ ℝ}</span>.</p>',
          solucao:
            '<p><strong>(a)</strong> Elementos da reta <span class="math"><i>y</i> = <i>x</i> + 1</span>. O vetor nulo não ' +
            'pertence (<span class="math">0 ≠ 1</span>), logo não é subespaço.</p>' +
            '<p><strong>(b)</strong> Semi-plano superior. <span class="math">(1,1) ∈ <i>B</i></span> mas ' +
            '<span class="math">−(1,1) = (−1,−1) ∉ <i>B</i></span>: falha o fecho para escalares.</p>' +
            '<p><strong>(c)</strong> Vértice de um «V». <span class="math">(1,1)</span> e <span class="math">(−1,1)</span> ' +
            'pertencem, mas a soma <span class="math">(0,2) ∉ <i>C</i></span> porque <span class="math">|0| = 0 ≠ 2</span>: ' +
            'falha o fecho para a soma.</p>',
          fonte: "TALGA TP — cap. 4, ex. 3"
        },
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Indica, justificando, o valor lógico de:</p>' +
            '<p><strong>P<sub>1</sub></strong>: <span class="math"><i>A</i> = {(<i>x</i>, <i>y</i>, <i>z</i>) : ' +
            '<i>x</i> = 1 − <i>y</i>}</span> é subespaço de <span class="math">ℝ<sup>3</sup></span>. ' +
            '<strong>P<sub>2</sub></strong>: <span class="math"><i>B</i> = {(<i>x</i>, <i>y</i>, <i>z</i>) : ' +
            '<i>z</i> = <i>x</i> + <i>y</i>}</span> é subespaço. ' +
            '<strong>P<sub>3</sub></strong>: <span class="math"><i>C</i> = {(<i>x</i>, <i>y</i>, 0) : <i>x</i> = ' +
            '<i>y</i><sup>2</sup>}</span> é subespaço.</p>',
          solucao:
            '<p><strong>P<sub>1</sub> — falsa.</strong> O vetor nulo não satisfaz <span class="math">x = 1 − y</span> ' +
            '(<span class="math">0 ≠ 1 − 0</span>): é um plano que não passa na origem.</p>' +
            '<p><strong>P<sub>2</sub> — verdadeira.</strong> É uma equação linear homogénea: o plano ' +
            '<span class="math">−<i>x</i> − <i>y</i> + <i>z</i> = 0</span> passa na origem e é fechado para somas e ' +
            'escalares.</p>' +
            '<p><strong>P<sub>3</sub> — falsa.</strong> <span class="math">(1,1,0) ∈ <i>C</i></span>, mas ' +
            '<span class="math">2(1,1,0) = (2,2,0) ∉ <i>C</i></span> (porque <span class="math">2 ≠ 4</span>).</p>',
          fonte: "TALGA TP — cap. 4, ex. 5"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Mostra que <span class="math"><i>F</i><sub>2</sub> = {(0, <i>x</i>, 2<i>x</i>, 3<i>x</i>) : ' +
            '<i>x</i> ∈ ℝ}</span> é subespaço de <span class="math">ℝ<sup>4</sup></span>.</p>',
          solucao:
            '<p>Os elementos dependem de <strong>um único parâmetro</strong>: é uma reta que passa na origem.</p>' +
            '<p>Vetor nulo: <span class="math"><i>x</i> = 0</span> dá <span class="math">(0,0,0,0)</span>.</p>' +
            '<p>Soma: <span class="math">(0,<i>a</i>,2<i>a</i>,3<i>a</i>) + (0,<i>b</i>,2<i>b</i>,3<i>b</i>) = ' +
            '(0, <i>a</i>+<i>b</i>, 2(<i>a</i>+<i>b</i>), 3(<i>a</i>+<i>b</i>))</span>, que é da mesma forma.</p>' +
            '<p>Escalar: <span class="math">λ(0,<i>a</i>,2<i>a</i>,3<i>a</i>) = (0, λ<i>a</i>, 2λ<i>a</i>, 3λ<i>a</i>)</span>, ' +
            'também da mesma forma.</p>',
          fonte: "TALGA TP — cap. 4, ex. 2"
        }
      ]
    },
    {
      id: "a4-2",
      numero: "4.2",
      titulo: "Combinações lineares e conjuntos geradores",
      resumo: "Escrever um vetor como combinação e decidir se um conjunto gera o espaço.",
      secoes: [
        {
          titulo: "Combinação linear e subespaço gerado",
          html:
            '<p>Uma <strong>combinação linear</strong> de <span class="math"><i>v</i><sub>1</sub>, …, <i>v</i><sub><i>k</i></sub></span> ' +
            'é qualquer soma <span class="math">α<sub>1</sub><i>v</i><sub>1</sub> + ⋯ + α<sub><i>k</i></sub><i>v</i><sub><i>k</i></sub></span>. ' +
            'O conjunto de todas elas representa-se por <span class="math">〈<i>v</i><sub>1</sub>, …, <i>v</i><sub><i>k</i></sub>〉</span> ' +
            'e é sempre um subespaço (o <strong>subespaço gerado</strong>).</p>' +
            '<p>Para saber se um vetor <i>w</i> pertence a <span class="math">〈<i>v</i><sub>1</sub>, …, <i>v</i><sub><i>k</i></sub>〉</span> ' +
            'escreve-se a equação vetorial e resolve-se o <strong>sistema linear</strong> nas incógnitas ' +
            '<span class="math">α<sub>1</sub>, …, α<sub><i>k</i></sub></span>. Se o sistema for possível, <i>w</i> pertence; ' +
            'se for impossível, não pertence.</p>' +
            '<p>Diz-se que <span class="math">{<i>v</i><sub>1</sub>, …, <i>v</i><sub><i>k</i></sub>}</span> <strong>gera</strong> ' +
            '<i>V</i> quando <span class="math"><i>V</i> = 〈<i>v</i><sub>1</sub>, …, <i>v</i><sub><i>k</i></sub>〉</span>. Em ' +
            '<span class="math">ℝ<sup><i>n</i></sup></span> basta que a matriz com esses vetores (em linhas ou colunas) tenha ' +
            'característica <i>n</i>.</p>'
        },
        {
          titulo: "Reduzir um conjunto gerador",
          html:
            '<p>Se um dos vetores é combinação dos outros, pode sair do conjunto sem alterar o subespaço gerado. ' +
            'Para obter um conjunto gerador <strong>mínimo</strong> (ou seja, uma base), reduz-se a matriz cujas linhas são ' +
            'os vetores: as linhas não nulas da forma de escada geram o mesmo subespaço e são independentes.</p>' +
            '<div class="callout tip"><span class="ci">→</span><div><p>Não é preciso «adivinhar» qual vetor sobra: ' +
            'a forma de escada diz exatamente quantos e quais são necessários.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Combinação linear", expr: "<i>w</i> = α<sub>1</sub><i>v</i><sub>1</sub> + ⋯ + α<sub><i>k</i></sub><i>v</i><sub><i>k</i></sub>", onde: "α<sub><i>i</i></sub> ∈ ℝ" },
        { nome: "Pertença a 〈…〉", expr: "<i>w</i> ∈ 〈<i>v</i><sub>1</sub>,…,<i>v</i><sub><i>k</i></sub>〉 ⇔ sistema possível", onde: "resolve-se em ordem aos coeficientes" },
        { nome: "Gerar ℝⁿ", expr: "{<i>v</i><sub>1</sub>,…,<i>v</i><sub><i>k</i></sub>} gera ℝ<sup><i>n</i></sup> ⇔ car(<i>M</i>) = <i>n</i>", onde: "<i>M</i> com os vetores em linhas" }
      ],
      exemplos: [
        {
          titulo: "Escrever um vetor como combinação linear",
          enunciado: '<p>Escreve <span class="math"><i>w</i> = (1, −1, −10)</span> como combinação linear de ' +
            '<span class="math"><i>u</i> = (1, 2, −4)</span> e <span class="math"><i>v</i> = (2, 5, −6)</span>.</p>',
          passos: [
            'Pretende-se <span class="math">α<i>u</i> + β<i>v</i> = <i>w</i></span>, ou seja o sistema ' +
            'com a matriz ampliada ' + MAT([["1", "2", "|", "1"], ["2", "5", "|", "−1"], ["−4", "−6", "|", "−10"]], { cls: "mat-aug" }) + '.',
            '<span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − 2ℓ<sub>1</sub></span> e ' +
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> + 4ℓ<sub>1</sub></span>: ' +
            MAT([["1", "2", "|", "1"], ["0", "1", "|", "−3"], ["0", "2", "|", "−6"]], { cls: "mat-aug" }) + '.',
            'Da segunda equação: <span class="math">β = −3</span>. A terceira confirma: <span class="math">2β = −6</span>. ' +
            'De <span class="math">α + 2β = 1</span> vem <span class="math">α = 7</span>.'
          ],
          resultado: '<span class="math"><i>w</i> = 7<i>u</i> − 3<i>v</i></span>'
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: '<p>Escreve, se possível, <span class="math"><i>v</i> = (−1, 2) ∈ ℝ<sup>2</sup></span> como combinação ' +
            'linear de: (a) <span class="math"><i>v</i><sub>1</sub> = (2, −4)</span>; (b) <span class="math"><i>v</i><sub>1</sub> = (1, 2), ' +
            '<i>v</i><sub>2</sub> = (0, 1)</span>; (c) <span class="math"><i>v</i><sub>1</sub> = (1, −1), <i>v</i><sub>2</sub> = (−1, 1)</span>.</p>',
          solucao:
            '<p><strong>(a)</strong> <span class="math">λ(2,−4) = (−1,2)</span> dá <span class="math">λ = −½</span> ' +
            '(a segunda coordenada confirma: <span class="math">−4·(−½) = 2</span>). Resultado: <span class="math">−½<i>v</i><sub>1</sub></span>.</p>' +
            '<p><strong>(b)</strong> <span class="math">α(1,2) + β(0,1) = (−1,2)</span> dá <span class="math">α = −1</span> e ' +
            '<span class="math">2α + β = 2 → β = 4</span>.</p>' +
            '<p><strong>(c)</strong> Os dois vetores são múltiplos: geram só a reta <span class="math">{(<i>t</i>, −<i>t</i>)}</span>. ' +
            'Como <span class="math">(−1,2)</span> não está nessa reta, a combinação <strong>não é possível</strong>.</p>',
          fonte: "TALGA TP — cap. 4, ex. 6"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Indica para que valores de <span class="math">α ∈ ℝ</span> o vetor ' +
            '<span class="math"><i>r</i> = (1, 0, α)</span> é combinação linear de ' +
            '<span class="math"><i>u</i> = (1, 2, −4)</span> e <span class="math"><i>v</i> = (2, 5, −6)</span>.</p>',
          solucao:
            '<p>Sistema <span class="math">α<sub>1</sub><i>u</i> + α<sub>2</sub><i>v</i> = <i>r</i></span>: ' +
            '<span class="math">α<sub>1</sub> + 2α<sub>2</sub> = 1</span> e ' +
            '<span class="math">2α<sub>1</sub> + 5α<sub>2</sub> = 0</span>.</p>' +
            '<p>Da segunda, <span class="math">α<sub>1</sub> = −5α<sub>2</sub>/2</span>; substituindo na primeira, ' +
            '<span class="math">−5α<sub>2</sub>/2 + 2α<sub>2</sub> = 1 → α<sub>2</sub> = −2</span> e ' +
            '<span class="math">α<sub>1</sub> = 5</span>.</p>' +
            '<p>A terceira coordenada fica então fixada: <span class="math">α = −4·5 − 6·(−2) = −8</span>. ' +
            'Só para <span class="math">α = −8</span> o sistema é possível — para os outros valores ' +
            '<span class="math">car(A) &lt; car(A|b)</span>.</p>',
          fonte: "TALGA TP — cap. 4, ex. 8"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Indica, através da definição, quais destes conjuntos geram <span class="math">ℝ<sup>2</sup></span>:</p>' +
            '<p>(a) <span class="math">{(1,0), (0,1)}</span> (b) <span class="math">{(1,2), (−1,0)}</span> ' +
            '(c) <span class="math">{(1,2), (2,4), (−1,−2)}</span> (d) <span class="math">{(1,−1), (−2,2)}</span></p>',
          solucao:
            '<p>Em <span class="math">ℝ<sup>2</sup></span> dois vetores geram se e só se <strong>não forem múltiplos</strong> ' +
            '(determinante não nulo).</p>' +
            '<p><strong>(a)</strong> <span class="math">|1 0; 0 1| = 1 ≠ 0</span> → gera.</p>' +
            '<p><strong>(b)</strong> <span class="math">|1 2; −1 0| = 0 + 2 = 2 ≠ 0</span> → gera.</p>' +
            '<p><strong>(c)</strong> Todos são múltiplos de <span class="math">(1,2)</span>: geram só uma reta → <strong>não</strong> gera.</p>' +
            '<p><strong>(d)</strong> <span class="math">(−2,2) = −2(1,−1)</span>: geram só a reta <span class="math"><i>y</i> = −<i>x</i></span> → <strong>não</strong> gera.</p>',
          fonte: "TALGA TP — cap. 4, ex. 11"
        }
      ]
    },
    {
      id: "a4-3",
      numero: "4.3",
      titulo: "Independência linear",
      resumo: "LI ou LD? O critério da característica e as consequências imediatas.",
      secoes: [
        {
          titulo: "Definição e critério",
          html:
            '<p>Um conjunto <span class="math">{<i>v</i><sub>1</sub>, …, <i>v</i><sub><i>k</i></sub>}</span> é ' +
            '<strong>linearmente independente</strong> (LI) quando a única combinação linear que dá o vetor nulo é a trivial:</p>' +
            '<p><span class="math">α<sub>1</sub><i>v</i><sub>1</sub> + ⋯ + α<sub><i>k</i></sub><i>v</i><sub><i>k</i></sub> = 0 ' +
            '⇒ α<sub>1</sub> = ⋯ = α<sub><i>k</i></sub> = 0</span>.</p>' +
            '<p>Caso contrário é <strong>linearmente dependente</strong> (LD): há uma combinação não trivial que dá zero, ' +
            'o que significa que um dos vetores é combinação dos outros.</p>' +
            '<p>Critério prático: resolve-se o <strong>sistema homogéneo</strong>. Em <span class="math">ℝ<sup><i>n</i></sup></span>, ' +
            'com os vetores em colunas, o conjunto é LI se e só se <span class="math">car(<i>M</i>) = <i>k</i></span> ' +
            '(uma coluna por vetor). Se <span class="math"><i>k</i> &gt; <i>n</i></span>, é forçosamente LD.</p>'
        },
        {
          titulo: "Consequências imediatas",
          html:
            '<ul>' +
            '<li>Qualquer conjunto que contenha o <strong>vetor nulo</strong> é LD.</li>' +
            '<li>Em <span class="math">ℝ<sup><i>n</i></sup></span>, mais de <i>n</i> vetores são sempre LD.</li>' +
            '<li>Um conjunto com um só vetor é LI ⇔ esse vetor não é nulo.</li>' +
            '<li>Dois vetores são LD ⇔ um é múltiplo do outro.</li>' +
            '<li>Um conjunto é LD ⇔ algum dos vetores é combinação linear dos anteriores.</li>' +
            '</ul>'
        }
      ],
      formulas: [
        { nome: "Independência linear", expr: "α<sub>1</sub><i>v</i><sub>1</sub> + ⋯ + α<sub><i>k</i></sub><i>v</i><sub><i>k</i></sub> = 0 ⇒ α<sub><i>i</i></sub> = 0", onde: "a implicação é o que se prova" },
        { nome: "Critério da característica", expr: "{<i>v</i><sub>1</sub>,…,<i>v</i><sub><i>k</i></sub>} LI ⇔ car(<i>M</i>) = <i>k</i>", onde: "<i>M</i> com os vetores em colunas" }
      ],
      exemplos: [
        {
          titulo: "Decidir LI/LD por característica",
          enunciado: '<p>O conjunto <span class="math">{<i>v</i><sub>1</sub> = (0, −3, 1), <i>v</i><sub>2</sub> = (2, 4, 1), ' +
            '<i>v</i><sub>3</sub> = (−2, 8, 5)}</span> é LI?</p>',
          passos: [
            'Matriz com os vetores em colunas: ' + MAT([["0", "2", "−2"], ["−3", "4", "8"], ["1", "1", "5"]]) + '.',
            'Calcula-se o determinante (Sarrus): ' +
            '<span class="math">(0 + 16 + 6) − (−8 + 0 − 30) = 22 + 38 = 60 ≠ 0</span>.',
            'Determinante não nulo ⇒ três pivôs ⇒ as colunas são LI.'
          ],
          resultado: 'O conjunto é LI'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Indica quais destes conjuntos são linearmente independentes:</p>' +
            '<p>(a) <span class="math">{(3,1), (4,2)}</span> em <span class="math">ℝ<sup>2</sup></span>; ' +
            '(b) <span class="math">{(3,1), (4,−2), (7,2)}</span> em <span class="math">ℝ<sup>2</sup></span>; ' +
            '(c) <span class="math">{(0,−3,1), (2,4,1), (−2,8,5)}</span> em <span class="math">ℝ<sup>3</sup></span>; ' +
            '(d) <span class="math">{(−1,2,0,2), (5,0,1,1), (8,−6,1,−5)}</span> em <span class="math">ℝ<sup>4</sup></span>.</p>',
          solucao:
            '<p><strong>(a)</strong> <span class="math">|3 4; 1 2| = 6 − 4 = 2 ≠ 0</span> → <strong>LI</strong>.</p>' +
            '<p><strong>(b)</strong> Três vetores em <span class="math">ℝ<sup>2</sup></span>: são sempre <strong>LD</strong>.</p>' +
            '<p><strong>(c)</strong> Determinante <span class="math">60 ≠ 0</span> → <strong>LI</strong>.</p>' +
            '<p><strong>(d)</strong> Procura-se uma combinação não trivial nula. De <span class="math">2α − 6γ = 0</span> vem ' +
            '<span class="math">α = 3γ</span>; da 1.ª, <span class="math">−3γ + 5β + 8γ = 0 → β = −γ</span>. Com ' +
            '<span class="math">γ = 1</span>: <span class="math">3(−1,2,0,2) − (5,0,1,1) + (8,−6,1,−5) = (0,0,0,0)</span>. ' +
            'Logo é <strong>LD</strong>.</p>',
          fonte: "TALGA TP — cap. 4, ex. 15"
        },
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Indica, justificando, o valor lógico de:</p>' +
            '<p><strong>P<sub>1</sub></strong>: <span class="math">(1,0,0) ∈ 〈(1,0), (0,0)〉</span>. ' +
            '<strong>P<sub>2</sub></strong>: <span class="math">(1,0,0) ∈ 〈(2,1,0), (0,1,0)〉</span>. ' +
            '<strong>P<sub>3</sub></strong>: <span class="math">(1,0,0) ∈ 〈(1,2,3), (2,4,6)〉</span>.</p>',
          solucao:
            '<p><strong>P<sub>1</sub> — falsa.</strong> Os geradores são vetores de <span class="math">ℝ<sup>2</sup></span>; ' +
            '<span class="math">(1,0,0)</span> é de <span class="math">ℝ<sup>3</sup></span> — nem faz sentido.</p>' +
            '<p><strong>P<sub>2</sub> — verdadeira.</strong> <span class="math">(1,0,0) = ½(2,1,0) − ½(0,1,0)</span>: ' +
            'o subespaço gerado é o plano <span class="math"><i>z</i> = 0</span>.</p>' +
            '<p><strong>P<sub>3</sub> — falsa.</strong> Os dois vetores são múltiplos ' +
            '(<span class="math">(2,4,6) = 2(1,2,3)</span>), geram só uma reta, e <span class="math">(1,0,0)</span> não está nela.</p>',
          fonte: "TALGA TP — cap. 4, ex. 10"
        }
      ]
    },
    {
      id: "a4-4",
      numero: "4.4",
      titulo: "Base, dimensão e coordenadas",
      resumo: "Base = gerador + independente; dimensão; coordenadas numa base ordenada.",
      secoes: [
        {
          titulo: "Base e dimensão",
          html:
            '<p>Uma <strong>base</strong> de <i>V</i> é um conjunto que é simultaneamente <strong>gerador</strong> e ' +
            '<strong>linearmente independente</strong>. A <strong>dimensão</strong> é o número de vetores de uma base ' +
            '(não depende da base escolhida).</p>' +
            '<p>Consequências: <span class="math">dim(ℝ<sup><i>n</i></sup>) = <i>n</i></span>; um conjunto com mais de ' +
            '<span class="math">dim(<i>V</i>)</span> vetores é LD; com menos nunca gera <i>V</i>; qualquer conjunto com ' +
            'exatamente <span class="math">dim(<i>V</i>)</span> vetores LI é automaticamente base.</p>' +
            '<p>Para subespaços dados por equações, resolve-se o sistema e conta-se o número de <strong>parâmetros livres</strong>: ' +
            'é a dimensão. Uma base obtém-se dando a cada parâmetro o valor 1 e aos outros 0.</p>'
        },
        {
          titulo: "Coordenadas numa base ordenada",
          html:
            '<p>Fixada uma base ordenada <span class="math"><i>B</i> = (<i>b</i><sub>1</sub>, …, <i>b</i><sub><i>n</i></sub>)</span>, ' +
            'todo o vetor <i>z</i> se escreve de forma <strong>única</strong> como combinação linear dos vetores da base. ' +
            'Os coeficientes são as <strong>coordenadas</strong> <span class="math">[<i>z</i>]<sub><i>B</i></sub></span>.</p>' +
            '<p>Na prática resolve-se o sistema <span class="math">α<sub>1</sub><i>b</i><sub>1</sub> + ⋯ + ' +
            'α<sub><i>n</i></sub><i>b</i><sub><i>n</i></sub> = <i>z</i></span> — o mesmo sistema linear de sempre.</p>'
        }
      ],
      formulas: [
        { nome: "Base", expr: "gerador + linearmente independente", onde: "o número de vetores é a dimensão" },
        { nome: "Dimensão de ℝⁿ", expr: "dim(ℝ<sup><i>n</i></sup>) = <i>n</i>", onde: "base canónica: <i>e</i><sub>1</sub>,…,<i>e</i><sub><i>n</i></sub>" },
        { nome: "Coordenadas", expr: "[<i>z</i>]<sub><i>B</i></sub> = (α<sub>1</sub>,…,α<sub><i>n</i></sub>) tal que <i>z</i> = Σ α<sub><i>i</i></sub><i>b</i><sub><i>i</i></sub>", onde: "existe e é única porque <i>B</i> é base" }
      ],
      exemplos: [
        {
          titulo: "Base e dimensão a partir das equações",
          enunciado: '<p>Determina uma base e a dimensão de <span class="math"><i>F</i> = {(<i>x</i>, <i>y</i>, <i>z</i>, <i>w</i>) ∈ ℝ<sup>4</sup> : ' +
            '<i>x</i> − <i>y</i> + 3<i>z</i> = 0 ∧ <i>z</i> − 2<i>w</i> = 0}</span>.</p>',
          passos: [
            'Isolam-se as variáveis principais: <span class="math"><i>z</i> = 2<i>w</i></span> e ' +
            '<span class="math"><i>x</i> = <i>y</i> − 3<i>z</i> = <i>y</i> − 6<i>w</i></span>.',
            'Ficam dois parâmetros livres, <span class="math"><i>y</i></span> e <span class="math"><i>w</i></span>: ' +
            '<span class="math">dim(<i>F</i>) = 4 − 2 = 2</span>.',
            'Cada elemento é <span class="math">(<i>y</i> − 6<i>w</i>, <i>y</i>, 2<i>w</i>, <i>w</i>) = ' +
            '<i>y</i>(1,1,0,0) + <i>w</i>(−6,0,2,1)</span>.'
          ],
          resultado: 'Base <span class="math">{(1,1,0,0), (−6,0,2,1)}</span>, <span class="math">dim(<i>F</i>) = 2</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: '<p>Averigua quais destes conjuntos são bases de <span class="math">ℝ<sup>2</sup></span>:</p>' +
            '<p>(a) <span class="math">{(1,1), (3,0)}</span> (b) <span class="math">{(1,1), (0,2), (2,3)}</span> ' +
            '(c) <span class="math">{(1,1), (0,8)}</span> (d) <span class="math">{(1,−2), (−2,4)}</span></p>',
          solucao:
            '<p><strong>(a)</strong> <span class="math">|1 3; 1 0| = −3 ≠ 0</span> → LI, dois vetores em ' +
            '<span class="math">ℝ<sup>2</sup></span> → <strong>base</strong>.</p>' +
            '<p><strong>(b)</strong> Três vetores em <span class="math">ℝ<sup>2</sup></span>: LD → <strong>não é base</strong>.</p>' +
            '<p><strong>(c)</strong> <span class="math">|1 0; 1 8| = 8 ≠ 0</span> → <strong>base</strong>.</p>' +
            '<p><strong>(d)</strong> <span class="math">(−2,4) = −2(1,−2)</span>: LD → <strong>não é base</strong>.</p>',
          fonte: "TALGA TP — cap. 4, ex. 19"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Para <span class="math"><i>B</i> = ((1,1,1), (0,1,1), (1,0,1))</span>, base ordenada de ' +
            '<span class="math">ℝ<sup>3</sup></span>, determina as coordenadas de <span class="math"><i>z</i> = (0,1,0)</span> em <i>B</i>.</p>',
          solucao:
            '<p>Resolve-se <span class="math">α(1,1,1) + β(0,1,1) + γ(1,0,1) = (0,1,0)</span>:</p>' +
            '<p><span class="math">α + γ = 0</span>; <span class="math">α + β = 1</span>; ' +
            '<span class="math">α + β + γ = 0</span>. Da primeira, <span class="math">γ = −α</span>; da terceira, ' +
            '<span class="math">β = 0</span>; então <span class="math">α = 1</span> e <span class="math">γ = −1</span>.</p>' +
            '<p><span class="math">[<i>z</i>]<sub><i>B</i></sub> = (1, 0, −1)</span>. Confirmação: ' +
            '<span class="math">(1,1,1) − (1,0,1) = (0,1,0)</span>.</p>',
          fonte: "TALGA TP — cap. 4, ex. 20"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Determina uma base e a dimensão de <span class="math"><i>F</i> = ' +
            '{(<i>x</i>, <i>y</i>, <i>z</i>, <i>w</i>) ∈ ℝ<sup>4</sup> : <i>x</i> = <i>z</i> = <i>w</i>}</span>.</p>',
          solucao:
            '<p>As três coordenadas são iguais, por isso só <span class="math"><i>x</i></span> e ' +
            '<span class="math"><i>y</i></span> são livres: <span class="math">(<i>x</i>, <i>y</i>, <i>z</i>, <i>w</i>) = ' +
            '(<i>x</i>, <i>y</i>, <i>x</i>, <i>x</i>)</span>.</p>' +
            '<p>Separando os parâmetros: <span class="math"><i>x</i>(1,0,1,1) + <i>y</i>(0,1,0,0)</span>. Os dois vetores ' +
            'são LI (nenhum é múltiplo do outro), logo formam base de <i>F</i>.</p>' +
            '<p><span class="math">dim(<i>F</i>) = 2</span>. Confirma-se pela contagem: as condições ' +
            '<span class="math"><i>x</i> − <i>z</i> = 0</span> e <span class="math"><i>x</i> − <i>w</i> = 0</span> são ' +
            'duas equações independentes em quatro incógnitas.</p>',
          fonte: "TALGA TP — cap. 4, ex. 26"
        }
      ]
    }
  ]
});
