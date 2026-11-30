/* Álgebra Linear — módulo 3: Sistemas de Equações Lineares. */

window.ALGEBRA.modulos.push({
  id: "am3",
  numero: "3",
  titulo: "Sistemas de Equações Lineares",
  subtitulo: "Classificar, resolver e discutir — Gauss, Gauss-Jordan, Rouché-Capelli e Cramer.",
  icone: "≡",
  capitulos: [
    {
      id: "a3-1",
      numero: "3.1",
      titulo: "Forma matricial e classificação de sistemas",
      resumo: "Ax = b, matriz ampliada e o critério de Rouché-Capelli para decidir sem resolver.",
      secoes: [
        {
          titulo: "Ax = b e a matriz ampliada",
          html:
            '<p>Um sistema de <i>m</i> equações lineares a <i>n</i> incógnitas escreve-se na forma matricial ' +
            '<span class="math"><i>A</i><i>x</i> = <i>b</i></span>, onde <i>A</i> é a <strong>matriz dos coeficientes</strong> ' +
            '(<span class="math"><i>m</i>×<i>n</i></span>), <i>x</i> a coluna das incógnitas e <i>b</i> o vetor dos ' +
            '<strong>termos independentes</strong>.</p>' +
            '<p>Para resolver junta-se tudo numa só matriz, a <strong>matriz ampliada</strong> ' +
            '<span class="math">[<i>A</i> | <i>b</i>]</span>. É esta que se reduz por operações elementares — nunca se ' +
            'alteram as incógnitas, apenas as equações.</p>' +
            '<p>Quando <span class="math"><i>b</i> = 0</span> o sistema diz-se <strong>homogéneo</strong>: é sempre ' +
            'possível, porque a solução nula (todas as incógnitas iguais a 0) serve sempre.</p>'
        },
        {
          titulo: "Classificação e Rouché-Capelli",
          html:
            '<p>Todo o sistema é <strong>possível e determinado</strong> (SPD, uma só solução), ' +
            '<strong>possível e indeterminado</strong> (SPI, infinitas soluções) ou <strong>impossível</strong> (SI, ' +
            'nenhuma solução).</p>' +
            '<p>O critério de <strong>Rouché-Capelli</strong> decide sem resolver:</p>' +
            '<ul>' +
            '<li>se <span class="math">car(<i>A</i>) &lt; car([<i>A</i>|<i>b</i>])</span> → <strong>SI</strong> ' +
            '(apareceu uma linha <span class="math">[0 … 0 | <i>c</i>]</span> com <span class="math"><i>c</i> ≠ 0</span>);</li>' +
            '<li>se <span class="math">car(<i>A</i>) = car([<i>A</i>|<i>b</i>]) = <i>n</i></span> → <strong>SPD</strong> ' +
            '(todas as incógnitas são principais);</li>' +
            '<li>se <span class="math">car(<i>A</i>) = car([<i>A</i>|<i>b</i>]) &lt; <i>n</i></span> → <strong>SPI</strong>, ' +
            'com <span class="math"><i>n</i> − car(<i>A</i>)</span> variáveis livres.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">→</span><div><p>O número de variáveis livres é ' +
            '<span class="math"><i>n</i> − car(<i>A</i>)</span>: é o que responde à pergunta «quantos parâmetros tem o ' +
            'conjunto-solução». Um sistema com mais incógnitas do que equações nunca pode ser SPD se ' +
            '<span class="math">car(<i>A</i>) &lt; <i>n</i></span>.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Forma matricial", expr: "<i>A</i><i>x</i> = <i>b</i> ⇔ [<i>A</i> | <i>b</i>]", onde: "resolver = reduzir a matriz ampliada" },
        { nome: "Rouché-Capelli", expr: "possível ⇔ car(<i>A</i>) = car([<i>A</i>|<i>b</i>])", onde: "e é determinado quando essa característica iguala <i>n</i>" },
        { nome: "Variáveis livres", expr: "nº de variáveis livres = <i>n</i> − car(<i>A</i>)", onde: "só faz sentido quando o sistema é possível" }
      ],
      exemplos: [
        {
          titulo: "Classificar sem resolver",
          enunciado: '<p>Classifica o sistema ' +
            SYS([["x₁", "+ x₂", "= 2"], ["x₁", "+ x₃", "= 2"], ["2x₁", "+ x₂ + x₃", "= 4"]]) + '</p>',
          passos: [
            'Matriz ampliada: ' + MAT([["1", "1", "0", "|", "2"], ["1", "0", "1", "|", "2"], ["2", "1", "1", "|", "4"]], { cls: "mat-aug" }) + '.',
            '<span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − ℓ<sub>1</sub></span> e ' +
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> − 2ℓ<sub>1</sub></span> dão ' +
            MAT([["1", "1", "0", "|", "2"], ["0", "−1", "1", "|", "0"], ["0", "−1", "1", "|", "0"]], { cls: "mat-aug" }) + '.',
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> − ℓ<sub>2</sub></span>: a última linha fica toda nula.',
            'Contam-se 2 pivôs: <span class="math">car(<i>A</i>) = car([<i>A</i>|<i>b</i>]) = 2 &lt; <i>n</i> = 3</span>.'
          ],
          resultado: 'SPI, com <span class="math">3 − 2 = 1</span> variável livre'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Classifica (sem resolver) cada um dos sistemas:</p>' +
            '<p><span class="math">(<i>S</i><sub>1</sub>)</span> ' +
            SYS([["x₁", "+ x₂ + x₃", "= 3"], ["x₁", "− x₂", "= 0"], ["−x₁", "+ x₃", "= 0"]]) + '</p>' +
            '<p><span class="math">(<i>S</i><sub>2</sub>)</span> ' +
            SYS([["x₁", "+ x₂", "= 2"], ["x₁", "+ x₃", "= 2"], ["2x₁", "+ x₂ + x₃", "= 4"]]) + '</p>' +
            '<p><span class="math">(<i>S</i><sub>3</sub>)</span> ' +
            SYS([["x₁", "+ x₂ + x₃", "= 3"], ["x₁", "+ x₂", "= 2"], ["2x₁", "+ 2x₂ + x₃", "= 1"]]) + '</p>',
          solucao:
            '<p><strong>(<i>S</i><sub>1</sub>)</strong> ' +
            MAT([["1", "1", "1", "|", "3"], ["1", "−1", "0", "|", "0"], ["−1", "0", "1", "|", "0"]], { cls: "mat-aug" }) +
            ' reduz-se a forma triangular com 3 pivôs: ' +
            '<span class="math">car(<i>A</i>) = car([<i>A</i>|<i>b</i>]) = 3 = <i>n</i></span> → <strong>SPD</strong>.</p>' +
            '<p><strong>(<i>S</i><sub>2</sub>)</strong> A terceira equação é a soma das duas primeiras: ' +
            '<span class="math">car(<i>A</i>) = car([<i>A</i>|<i>b</i>]) = 2 &lt; 3</span> → <strong>SPI</strong> ' +
            '(1 variável livre).</p>' +
            '<p><strong>(<i>S</i><sub>3</sub>)</strong> De <span class="math">x₁ + x₂ = 2</span> e ' +
            '<span class="math">x₁ + x₂ + x₃ = 3</span> vem <span class="math">x₃ = 1</span>; a terceira equação pede ' +
            '<span class="math">2(x₁+x₂) + x₃ = 1</span>, ou seja <span class="math">4 + 1 = 1</span>, que é falso. ' +
            '<span class="math">car(<i>A</i>) = 2 &lt; car([<i>A</i>|<i>b</i>]) = 3</span> → <strong>SI</strong>.</p>',
          fonte: "TALGA TP — cap. 3, ex. 1"
        },
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Indica, justificando, o valor lógico de:</p>' +
            '<p><strong>P<sub>1</sub></strong>: um sistema homogéneo é sempre possível. ' +
            '<strong>P<sub>2</sub></strong>: um sistema com 5 equações e 10 incógnitas pode ser possível e determinado.</p>',
          solucao:
            '<p><strong>P<sub>1</sub> — verdadeira.</strong> Todas as incógnitas iguais a 0 satisfazem sempre ' +
            '<span class="math"><i>Ax</i> = 0</span>; um sistema homogéneo nunca é impossível.</p>' +
            '<p><strong>P<sub>2</sub> — falsa.</strong> A característica de <i>A</i> é no máximo 5 (tem 5 linhas), ' +
            'mas há 10 incógnitas: <span class="math">car(<i>A</i>) ≤ 5 &lt; 10 = <i>n</i></span>, logo há sempre pelo ' +
            'menos <span class="math">10 − 5 = 5</span> variáveis livres. Se for possível, é indeterminado.</p>',
          fonte: "TALGA TP — cap. 3, ex. 4"
        },
        {
          nivel: "Básico",
          enunciado: '<p>Um sistema linear <span class="math"><i>Ax</i> = <i>b</i></span> tem <i>n</i> equações e <i>n</i> ' +
            'incógnitas e <span class="math">car(<i>A</i>) = <i>n</i></span>. Quantos elementos tem o conjunto-solução?</p>',
          solucao:
            '<p><span class="math">car(<i>A</i>) = <i>n</i></span> significa <i>n</i> pivôs, logo todas as incógnitas ' +
            'são principais e não há variáveis livres. O sistema é possível e determinado: o conjunto-solução tem ' +
            '<strong>exatamente 1 elemento</strong>.</p>',
          fonte: "TALGA TP — cap. 3, ex. 19"
        }
      ]
    },
    {
      id: "a3-2",
      numero: "3.2",
      titulo: "Eliminação de Gauss e Gauss-Jordan",
      resumo: "O algoritmo completo: reduzir a matriz ampliada, ver a característica e escrever o conjunto-solução.",
      secoes: [
        {
          titulo: "Método de Gauss",
          html:
            '<p>O <strong>método de Gauss</strong> tem três passos:</p>' +
            '<ol>' +
            '<li>escrever a matriz ampliada <span class="math">[<i>A</i>|<i>b</i>]</span>;</li>' +
            '<li>aplicar operações elementares até à <strong>forma de escada</strong> (ATEsc);</li>' +
            '<li>ler a característica e, se possível, resolver de baixo para cima por <strong>substituição</strong> ' +
            '(método de substituição de trás para a frente, MeSTaF).</li>' +
            '</ol>' +
            '<p>Uma linha do tipo <span class="math">[0 … 0 | <i>c</i>]</span> com <span class="math"><i>c</i> ≠ 0</span> ' +
            'é uma contradição (<span class="math">0 = <i>c</i></span>) e termina logo a discussão: sistema impossível.</p>'
        },
        {
          titulo: "Gauss-Jordan e variáveis livres",
          html:
            '<p>O <strong>método de Gauss-Jordan</strong> continua a redução até à <strong>forma de escada reduzida</strong> ' +
            '(ATEscRed): cada pivô vale 1 e é o único não nulo da sua coluna. A solução lê-se diretamente.</p>' +
            '<p>Quando há variáveis livres, passam-se para o segundo membro como parâmetros ' +
            '(<span class="math"><i>t</i>, <i>s</i>, …</span>) e escreve-se o conjunto-solução ' +
            '<span class="math">CS = {… : <i>t</i> ∈ ℝ}</span>. Uma resposta sem o «para <i>t</i> ∈ ℝ» está incompleta.</p>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>O mesmo sistema pode ser resolvido pelos dois métodos, mas ' +
            'o <strong>resultado tem de coincidir</strong>. Se o número de operações não for pedido, ' +
            'Gauss-Jordan é mais seguro para escrever o CS e Gauss é mais rápido.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Algoritmo de Gauss", expr: "[<i>A</i>|<i>b</i>] ⟶ [<i>U</i>|<i>c</i>] (escada)", onde: "depois resolver de baixo para cima" },
        { nome: "Gauss-Jordan", expr: "[<i>A</i>|<i>b</i>] ⟶ [fer(<i>A</i>) | <i>c</i>′]", onde: "a solução lê-se diretamente" }
      ],
      exemplos: [
        {
          titulo: "SPD pelo método de Gauss",
          enunciado: '<p>Resolve ' +
            SYS([["x₁", "+ x₂ + x₃", "= 3"], ["x₁", "− x₂", "= 0"], ["−x₁", "+ x₃", "= 0"]]) + '</p>',
          passos: [
            'Matriz ampliada: ' + MAT([["1", "1", "1", "|", "3"], ["1", "−1", "0", "|", "0"], ["−1", "0", "1", "|", "0"]], { cls: "mat-aug" }) + '.',
            '<span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − ℓ<sub>1</sub></span> e ' +
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> + ℓ<sub>1</sub></span>: ' +
            MAT([["1", "1", "1", "|", "3"], ["0", "−2", "−1", "|", "−3"], ["0", "1", "2", "|", "3"]], { cls: "mat-aug" }) + '.',
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> + ½ℓ<sub>2</sub></span>: última linha ' +
            '<span class="math">[0 0 3/2 | 3/2]</span>, ou seja <span class="math">x₃ = 1</span>.',
            'Substituindo: <span class="math">−2x₂ − 1 = −3 → x₂ = 1</span>; depois ' +
            '<span class="math">x₁ + 1 + 1 = 3 → x₁ = 1</span>.'
          ],
          resultado: '<span class="math">CS = {(1, 1, 1)}</span>'
        },
        {
          titulo: "SPI com uma variável livre",
          enunciado: '<p>Resolve ' +
            SYS([["x₁", "+ x₂ + x₃", "= 3"], ["x₁", "+ x₂", "= 2"], ["2x₁", "+ 2x₂ + x₃", "= 5"]]) + '</p>',
          passos: [
            'Ampliada: ' + MAT([["1", "1", "1", "|", "3"], ["1", "1", "0", "|", "2"], ["2", "2", "1", "|", "5"]], { cls: "mat-aug" }) + '.',
            '<span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − ℓ<sub>1</sub></span> dá <span class="math">[0 0 −1 | −1]</span>; ' +
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> − 2ℓ<sub>1</sub></span> dá <span class="math">[0 0 −1 | −1]</span>.',
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> − ℓ<sub>2</sub></span>: linha nula. Dois pivôs ' +
            '(<span class="math">x₁</span> e <span class="math">x₃</span>), logo <span class="math">x₂</span> é livre.',
            'De <span class="math">−x₃ = −1</span> vem <span class="math">x₃ = 1</span>; de ' +
            '<span class="math">x₁ + x₂ + 1 = 3</span> vem <span class="math">x₁ = 2 − x₂</span>.'
          ],
          resultado: '<span class="math">CS = {(2 − <i>t</i>, <i>t</i>, 1) : <i>t</i> ∈ ℝ}</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Resolve pelo método de Gauss e escreve o conjunto-solução: ' +
            SYS([["x₁", "+ x₂ + x₃", "= 0"], ["x₁", "− x₂ − x₃", "= 0"]]) + '</p>',
          solucao:
            '<p>Ampliada: ' + MAT([["1", "1", "1", "|", "0"], ["1", "−1", "−1", "|", "0"]], { cls: "mat-aug" }) +
            '. Com <span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − ℓ<sub>1</sub></span> vem ' +
            MAT([["1", "1", "1", "|", "0"], ["0", "−2", "−2", "|", "0"]], { cls: "mat-aug" }) + '.</p>' +
            '<p>Dois pivôs em 3 incógnitas: <span class="math">x₃ = <i>t</i></span> é livre. De ' +
            '<span class="math">−2x₂ − 2t = 0</span> vem <span class="math">x₂ = −t</span>; de ' +
            '<span class="math">x₁ − t + t = 0</span> vem <span class="math">x₁ = 0</span>.</p>' +
            '<p><span class="math">CS = {(0, −<i>t</i>, <i>t</i>) : <i>t</i> ∈ ℝ}</span> — é uma reta que passa na origem ' +
            '(sistema homogéneo).</p>',
          fonte: "TALGA TP — cap. 3, ex. 2 (S5)"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Resolve ' +
            SYS([["x₁", "+ x₂ + x₃ + x₄", "= 0"], ["2x₁", "+ x₂ − x₃ + 3x₄", "= 0"], ["x₁", "− 2x₂ + x₃ + x₄", "= 0"]]) + '</p>',
          solucao:
            '<p>Ampliada (com <i>b</i> = 0): ' +
            MAT([["1", "1", "1", "1", "|", "0"], ["2", "1", "−1", "3", "|", "0"], ["1", "−2", "1", "1", "|", "0"]], { cls: "mat-aug" }) + '.</p>' +
            '<p><span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − 2ℓ<sub>1</sub> = [0 −1 −3 1 | 0]</span> e ' +
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> − ℓ<sub>1</sub> = [0 −3 0 0 | 0]</span>.</p>' +
            '<p>De <span class="math">−3x₂ = 0</span> vem <span class="math">x₂ = 0</span>; de ' +
            '<span class="math">−x₂ − 3x₃ + x₄ = 0</span> vem <span class="math">x₄ = 3x₃</span>; de ' +
            '<span class="math">x₁ + x₃ + x₄ = 0</span> vem <span class="math">x₁ = −4x₃</span>.</p>' +
            '<p><span class="math">CS = {(−4<i>t</i>, 0, <i>t</i>, 3<i>t</i>) : <i>t</i> ∈ ℝ}</span>: 3 pivôs, 1 variável livre.</p>',
          fonte: "TALGA TP — cap. 3, ex. 2 (S6)"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Resolve ' +
            SYS([["w", "+ x + y + z", "= 0"], ["−w", "+ 2x − y + z", "= 5"], ["−w", "+ y", "= 0"], ["−w", "+ x", "= 2"]]) + '</p>',
          solucao:
            '<p>Das duas últimas equações: <span class="math">y = w</span> e <span class="math">x = w + 2</span>.</p>' +
            '<p>Na segunda: <span class="math">−w + 2(w+2) − w + z = 5 → 4 + z = 5 → z = 1</span>.</p>' +
            '<p>Na primeira: <span class="math">w + (w+2) + w + 1 = 0 → 3w = −3 → w = −1</span>, logo ' +
            '<span class="math">x = 1</span> e <span class="math">y = −1</span>.</p>' +
            '<p><span class="math">CS = {(−1, 1, −1, 1)}</span> — SPD.</p>',
          fonte: "TALGA TP — cap. 3, ex. 2 (S7)"
        }
      ]
    },
    {
      id: "a3-3",
      numero: "3.3",
      titulo: "Discussão de sistemas com parâmetros",
      resumo: "O caso em que aparecem parâmetros: separar os casos, decidir por característica e concluir.",
      secoes: [
        {
          titulo: "Sistemas quadrados: o determinante decide",
          html:
            '<p>Se o sistema tem tantas equações como incógnitas, começa-se pelo determinante de <i>A</i>:</p>' +
            '<ul>' +
            '<li><span class="math">|<i>A</i>| ≠ 0</span> → Rouché-Capelli garante <strong>SPD</strong> para ' +
            'qualquer segundo membro;</li>' +
            '<li><span class="math">|<i>A</i>| = 0</span> → é preciso reduzir a matriz ampliada com esse valor ' +
            'substituído, e comparar as características.</li>' +
            '</ul>' +
            '<p>Em ambos os casos, quando o sistema é possível, resolve-se para obter o conjunto-solução (que pode ' +
            'depender do parâmetro).</p>'
        },
        {
          titulo: "Como escrever a discussão",
          html:
            '<p>A resposta deve ter três linhas, sempre na mesma ordem: <strong>SPD para…</strong>, ' +
            '<strong>SPI para…</strong>, <strong>SI para…</strong>. Valores que não acontecem escrevem-se como ' +
            '«nunca» — não se omitem.</p>' +
            '<p>Nos sistemas retangulares (mais incógnitas do que equações, ou ao contrário) o determinante não ' +
            'existe; trabalha-se diretamente com a escada da matriz ampliada e discutem-se os casos em que aparece ' +
            'uma linha <span class="math">[0 … 0 | <i>c</i>]</span> ou uma linha toda nula.</p>'
        }
      ],
      formulas: [
        { nome: "Sistema quadrado", expr: "|<i>A</i>| ≠ 0 ⇒ SPD", onde: "para qualquer <i>b</i>; se |<i>A</i>| = 0, discutir pela característica" },
        { nome: "Critério na prática", expr: "car(<i>A</i>) &lt; car([<i>A</i>|<i>b</i>]) ⇒ SI; = <i>n</i> ⇒ SPD; &lt; <i>n</i> ⇒ SPI", onde: "aplicar depois de substituir o valor do parâmetro" }
      ],
      exemplos: [
        {
          titulo: "Discussão completa com um parâmetro",
          enunciado: '<p>Discute, em função de <span class="math">α ∈ ℝ</span>, o sistema com ' +
            '<span class="math"><i>A</i> = ' + MAT([["1", "1", "α"], ["3", "4", "2"], ["2", "3", "−1"]]) + '</span> e ' +
            '<span class="math"><i>b</i> = ' + MATV(["2", "α", "1"]) + '</span></p>',
          passos: [
            '<span class="math">|<i>A</i>| = 1(−4 − 6) − 1(−3 − 4) + α(9 − 8) = −10 + 7 + α = α − 3</span>.',
            'Se <span class="math">α ≠ 3</span>: <span class="math">|<i>A</i>| ≠ 0</span> → <strong>SPD</strong>.',
            'Se <span class="math">α = 3</span>: a matriz ampliada é ' +
            MAT([["1", "1", "3", "|", "2"], ["3", "4", "2", "|", "3"], ["2", "3", "−1", "|", "1"]], { cls: "mat-aug" }) + '.',
            '<span class="math">ℓ<sub>2</sub> ← ℓ<sub>2</sub> − 3ℓ<sub>1</sub></span> e ' +
            '<span class="math">ℓ<sub>3</sub> ← ℓ<sub>3</sub> − 2ℓ<sub>1</sub></span> dão as duas ' +
            '<span class="math">[0 1 −7 | −3]</span>: <span class="math">car(<i>A</i>) = car([<i>A</i>|<i>b</i>]) = 2 &lt; 3</span> → <strong>SPI</strong>.',
            'Com <span class="math">α = 3</span>: <span class="math">x₃ = <i>t</i></span>, ' +
            '<span class="math">x₂ = 7<i>t</i> − 3</span> e <span class="math">x₁ = 5 − 10<i>t</i></span>.'
          ],
          resultado: 'SPD se <span class="math">α ≠ 3</span>; SPI se <span class="math">α = 3</span>, com ' +
            '<span class="math">CS = {(5 − 10<i>t</i>, 7<i>t</i> − 3, <i>t</i>)}</span>; SI nunca'
        }
      ],
      exercicios: [
        {
          nivel: "Avançado",
          enunciado: '<p>Discute, em função de <span class="math">β ∈ ℝ</span>, o sistema com ' +
            '<span class="math"><i>A</i> = ' + MAT([["1", "2", "1"], ["−1", "4", "3"], ["2", "−2", "β"]]) + '</span> e ' +
            '<span class="math"><i>b</i> = ' + MATV(["1", "2", "3"]) + '</span></p>',
          solucao:
            '<p><span class="math">|<i>A</i>| = 1(4β + 6) − 2(−β − 6) + 1(2 − 8) = 4β + 6 + 2β + 12 − 6 = 6β + 12 = 6(β + 2)</span>.</p>' +
            '<p>Se <span class="math">β ≠ −2</span>: <span class="math">|<i>A</i>| ≠ 0</span> → <strong>SPD</strong>.</p>' +
            '<p>Se <span class="math">β = −2</span>: ' +
            MAT([["1", "2", "1", "|", "1"], ["−1", "4", "3", "|", "2"], ["2", "−2", "−2", "|", "3"]], { cls: "mat-aug" }) +
            ' <span class="math">ℓ<sub>2</sub> + ℓ<sub>1</sub></span> e <span class="math">ℓ<sub>3</sub> − 2ℓ<sub>1</sub></span> dão ' +
            '<span class="math">[0 6 4 | 3]</span> e <span class="math">[0 −6 −4 | 1]</span>; ' +
            '<span class="math">ℓ<sub>3</sub> + ℓ<sub>2</sub></span> origina <span class="math">[0 0 0 | 4]</span>, ou seja ' +
            '<span class="math">0 = 4</span>. <span class="math">car(<i>A</i>) = 2 &lt; car([<i>A</i>|<i>b</i>]) = 3</span> → <strong>SI</strong>.</p>',
          fonte: "TALGA TP — cap. 3, ex. 5 (e)"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Para o sistema com ' +
            '<span class="math"><i>A</i> = ' + MAT([["α", "1"], ["2", "α"]]) + '</span> e ' +
            '<span class="math"><i>b</i> = ' + MATV(["2", "1"]) + '</span>, indica justificando para que valores de ' +
            '<span class="math">α ∈ ℝ</span> é possível e determinado.</p>',
          solucao:
            '<p><span class="math">|<i>A</i>| = α<sup>2</sup> − 2</span>. O sistema é SPD se e só se ' +
            '<span class="math">|<i>A</i>| ≠ 0</span>, isto é, <span class="math">α ≠ ±√2</span>.</p>' +
            '<p>Logo é possível e determinado para <span class="math">α ∈ ℝ ∖ {−√2, √2}</span>.</p>',
          fonte: "TALGA TP — cap. 3, ex. 6"
        },
        {
          nivel: "Avançado",
          enunciado:
            '<p>O sistema com ' + MAT([["1", "2", "4"], ["0", "1", "0"], ["0", "0", "<i>k</i>₁ − 1"]]) +
            ' e <span class="math"><i>b</i> = ' + MATV(["1", "2", "<i>k</i>₂ + <i>k</i>₁"]) + '</span> depende de ' +
            '<span class="math"><i>k</i>₁, <i>k</i>₂ ∈ ℝ</span>. Qual das quatro afirmações é verdadeira?</p>' +
            '<p><strong>P<sub>1</sub></strong>: se <span class="math"><i>k</i>₁ = 1</span> é SPD. ' +
            '<strong>P<sub>2</sub></strong>: se <span class="math">2<i>k</i>₂ + <i>k</i>₁ = 0</span> é SPI. ' +
            '<strong>P<sub>3</sub></strong>: se <span class="math"><i>k</i>₁ ∈ [3, 4]</span> e <span class="math"><i>k</i>₂ = 1</span> é impossível. ' +
            '<strong>P<sub>4</sub></strong>: se <span class="math"><i>k</i>₁ = 1</span> e <span class="math"><i>k</i>₂ = 0</span> é impossível.</p>',
          solucao:
            '<p>A matriz já está em escada, com pivôs <span class="math">1, 1, <i>k</i>₁ − 1</span>. Então:</p>' +
            '<p>• <span class="math"><i>k</i>₁ ≠ 1</span>: três pivôs → <strong>SPD</strong>.</p>' +
            '<p>• <span class="math"><i>k</i>₁ = 1</span>: a última linha fica <span class="math">[0 0 0 | 2<i>k</i>₂ + 1]</span>; ' +
            'é <strong>SI</strong> se <span class="math">2<i>k</i>₂ + 1 ≠ 0</span> e <strong>SPI</strong> se ' +
            '<span class="math"><i>k</i>₂ = −½</span>.</p>' +
            '<p>Logo P<sub>1</sub> é falsa (com <span class="math"><i>k</i>₁ = 1</span> pode ser SI), P<sub>2</sub> é falsa ' +
            '(a condição é <span class="math">2<i>k</i>₂ + 1 = 0</span>, não <span class="math">2<i>k</i>₂ + <i>k</i>₁ = 0</span>), ' +
            'P<sub>3</sub> é falsa (<span class="math"><i>k</i>₁ ≠ 1</span> dá sempre SPD) e ' +
            '<strong>P<sub>4</sub> é verdadeira</strong>: com <span class="math"><i>k</i>₁ = 1</span> e ' +
            '<span class="math"><i>k</i>₂ = 0</span> a última equação é <span class="math">0 = 1</span>.</p>',
          fonte: "TALGA TP — cap. 3, ex. 7"
        }
      ]
    },
    {
      id: "a3-4",
      numero: "3.4",
      titulo: "Regra de Cramer e sistemas homogéneos",
      resumo: "Resolver sistemas quadrados com determinantes e reconhecer quando um homogéneo tem soluções não nulas.",
      secoes: [
        {
          titulo: "Regra de Cramer",
          html:
            '<p>Se o sistema tem <i>n</i> equações e <i>n</i> incógnitas e <span class="math">|<i>A</i>| ≠ 0</span> ' +
            '(sistema de <strong>Cramer</strong>), cada incógnita obtém-se por um quociente de determinantes: no ' +
            'numerador substitui-se a coluna dessa incógnita pela coluna <i>b</i>.</p>' +
            '<p>Antes de aplicar, <strong>justifica</strong> que é de Cramer — basta mostrar que ' +
            '<span class="math">|<i>A</i>| ≠ 0</span>. A regra não se aplica a sistemas retangulares nem a ' +
            'sistemas com <span class="math">|<i>A</i>| = 0</span>.</p>'
        },
        {
          titulo: "Sistemas homogéneos",
          html:
            '<p>Um sistema <span class="math"><i>Ax</i> = 0</span> tem sempre a solução nula. A questão é se há ' +
            '<strong>outras</strong>:</p>' +
            '<ul>' +
            '<li>se <span class="math">car(<i>A</i>) = <i>n</i></span> → só a solução nula (<strong>SPD</strong>);</li>' +
            '<li>se <span class="math">car(<i>A</i>) &lt; <i>n</i></span> → há soluções não nulas, ' +
            '<strong>SPI</strong> com <span class="math"><i>n</i> − car(<i>A</i>)</span> variáveis livres.</li>' +
            '</ul>' +
            '<p>Para matrizes quadradas: há soluções não nulas se e só se <span class="math">|<i>A</i>| = 0</span>. ' +
            'É por isso que um sistema homogéneo com mais incógnitas do que equações é sempre indeterminado.</p>'
        }
      ],
      formulas: [
        { nome: "Regra de Cramer", expr: "<i>x<sub>i</sub></i> = |<i>A<sub>i</sub></i>| / |<i>A</i>|", onde: "<i>A</i><sub><i>i</i></sub> = <i>A</i> com a coluna <i>i</i> trocada por <i>b</i>; exige |<i>A</i>| ≠ 0" },
        { nome: "Sistema homogéneo", expr: "<i>Ax</i> = 0 tem soluções não nulas ⇔ car(<i>A</i>) &lt; <i>n</i>", onde: "para <i>A</i> quadrada, equivale a |<i>A</i>| = 0" },
        { nome: "Sistema de Cramer", expr: "quadrado + |<i>A</i>| ≠ 0 ⇒ solução única", onde: "é a justificação que se escreve antes de aplicar Cramer" }
      ],
      exemplos: [
        {
          titulo: "Cramer num sistema 2×2",
          enunciado: '<p>Mostra que o sistema com <span class="math"><i>A</i> = ' +
            MAT([["1", "3"], ["2", "4"]]) + '</span> e <span class="math"><i>b</i> = ' + MATV(["5", "6"]) +
            '</span> é de Cramer e resolve-o.</p>',
          passos: [
            '<span class="math">|<i>A</i>| = 1·4 − 3·2 = −2 ≠ 0</span> → é de Cramer.',
            '<span class="math">x₁ = ' + MAT([["5", "3"], ["6", "4"]]) + ' / (−2) = (20 − 18)/(−2) = −1</span>.',
            '<span class="math">x₂ = ' + MAT([["1", "5"], ["2", "6"]]) + ' / (−2) = (6 − 10)/(−2) = 2</span>.'
          ],
          resultado: '<span class="math">CS = {(−1, 2)}</span>'
        },
        {
          titulo: "Uma parábola a partir de três pontos",
          enunciado: '<p>Determina a parábola <span class="math">y = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i></span> ' +
            'que passa em <span class="math">(1, 2)</span>, <span class="math">(−1, 6)</span> e <span class="math">(2, 3)</span>.</p>',
          passos: [
            'Cada ponto dá uma equação: <span class="math">a + b + c = 2</span>, ' +
            '<span class="math">a − b + c = 6</span>, <span class="math">4a + 2b + c = 3</span>.',
            'Subtraindo as duas primeiras: <span class="math">2b = −4 → b = −2</span>.',
            'Então <span class="math">a + c = 4</span> e <span class="math">4a + c = 3 + 4 = 7</span>; ' +
            'subtraindo, <span class="math">3a = 3 → a = 1</span> e <span class="math">c = 3</span>.'
          ],
          resultado: '<span class="math">y = <i>x</i><sup>2</sup> − 2<i>x</i> + 3</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Mostra que é de Cramer e resolve pela regra de Cramer o sistema com ' +
            '<span class="math"><i>A</i> = ' + MAT([["1", "1", "2"], ["2", "4", "−3"], ["3", "6", "−5"]]) + '</span> e ' +
            '<span class="math"><i>b</i> = ' + MATV(["9", "1", "0"]) + '</span></p>',
          solucao:
            '<p><span class="math">|<i>A</i>| = 1(−20 + 18) − 1(−10 + 9) + 2(12 − 12) = −2 + 1 = −1 ≠ 0</span> → é de Cramer.</p>' +
            '<p><span class="math">x₁ = ' + MAT([["9", "1", "2"], ["1", "4", "−3"], ["0", "6", "−5"]]) + ' / (−1) = (−1)/(−1) = 1</span>.</p>' +
            '<p><span class="math">x₂ = ' + MAT([["1", "9", "2"], ["2", "1", "−3"], ["3", "0", "−5"]]) + ' / (−1) = (−2)/(−1) = 2</span>.</p>' +
            '<p><span class="math">x₃ = ' + MAT([["1", "1", "9"], ["2", "4", "1"], ["3", "6", "0"]]) + ' / (−1) = (−3)/(−1) = 3</span>.</p>' +
            '<p>Verificação: <span class="math">1 + 2 + 6 = 9</span>, <span class="math">2 + 8 − 9 = 1</span> e ' +
            '<span class="math">3 + 12 − 15 = 0</span>.</p>',
          fonte: "TALGA TP — cap. 3, ex. 10"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Determina a equação da parábola que passa em <span class="math">(1, 2)</span>, ' +
            '<span class="math">(−1, 6)</span> e <span class="math">(2, 3)</span>.</p>',
          solucao:
            '<p>Com <span class="math">y = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i></span> obtém-se o sistema ' +
            '<span class="math">a + b + c = 2</span>, <span class="math">a − b + c = 6</span>, ' +
            '<span class="math">4a + 2b + c = 3</span>.</p>' +
            '<p>Das duas primeiras: <span class="math">b = −2</span>. Depois <span class="math">a + c = 4</span> e ' +
            '<span class="math">4a + c = 7</span>, donde <span class="math">a = 1</span> e <span class="math">c = 3</span>.</p>' +
            '<p><span class="math">y = <i>x</i><sup>2</sup> − 2<i>x</i> + 3</span>. Confirmar nos três pontos.</p>',
          fonte: "TALGA TP — cap. 3, ex. 14"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Para <span class="math"><i>A</i> = ' +
            MAT([["1", "1", "0"], ["1", "0", "1"], ["0", "1", "1"]]) + '</span>: (a) calcula <i>A</i><sup>−1</sup>; ' +
            '(b) mostra que <span class="math"><i>Ax</i> = <i>b</i></span> é SPD para qualquer <i>b</i>; ' +
            '(c) resolve com <span class="math"><i>b</i> = (1, 2, 3)</span>.</p>',
          solucao:
            '<p><strong>(a)</strong> <span class="math">|<i>A</i>| = 1(0 − 1) − 1(1 − 0) = −2</span>; a adjunta é ' +
            MAT([["−1", "−1", "1"], ["−1", "1", "−1"], ["1", "−1", "−1"]]) + ', pelo que ' +
            '<span class="math"><i>A</i><sup>−1</sup> = ' + MAT([["1/2", "1/2", "−1/2"], ["1/2", "−1/2", "1/2"], ["−1/2", "1/2", "1/2"]]) + '</span>.</p>' +
            '<p><strong>(b)</strong> Como <span class="math">|<i>A</i>| ≠ 0</span>, Rouché-Capelli garante ' +
            '<span class="math">car(<i>A</i>) = car([<i>A</i>|<i>b</i>]) = 3 = <i>n</i></span> para qualquer <i>b</i>: ' +
            'é sempre SPD, com <span class="math"><i>x</i> = <i>A</i><sup>−1</sup><i>b</i></span>.</p>' +
            '<p><strong>(c)</strong> <span class="math"><i>x</i> = <i>A</i><sup>−1</sup>(1, 2, 3) = (0, 1, 2)</span>.</p>',
          fonte: "TALGA TP — cap. 3, ex. 16"
        }
      ]
    }
  ]
});
