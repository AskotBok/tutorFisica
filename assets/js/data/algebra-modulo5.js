/* Álgebra Linear — módulo 5: Valores e Vetores Próprios. */

window.ALGEBRA.modulos.push({
  id: "am5",
  numero: "5",
  titulo: "Valores e Vetores Próprios",
  subtitulo: "Polinómio característico, espaços próprios, diagonalização e propriedades do espetro.",
  icone: "λ",
  capitulos: [
    {
      id: "a5-1",
      numero: "5.1",
      titulo: "Definição e cálculo dos valores próprios",
      resumo: "Av = λv, polinómio característico e espetro de uma matriz.",
      secoes: [
        {
          titulo: "Valor próprio e vetor próprio",
          html:
            '<p>Um escalar <span class="math">λ ∈ ℝ</span> é <strong>valor próprio</strong> de uma matriz quadrada <i>A</i> ' +
            'se existir um vetor <strong>não nulo</strong> <i>v</i> tal que <span class="math"><i>Av</i> = λ<i>v</i></span>. ' +
            'Esse <i>v</i> é um <strong>vetor próprio</strong> associado a λ.</p>' +
            '<p>Reparar no que a equação diz: multiplicar por <i>A</i> «estica» o vetor sem mudar de direção. O vetor nulo ' +
            'nunca conta (daria <span class="math">0 = 0</span> para qualquer λ).</p>' +
            '<p>O conjunto dos valores próprios chama-se <strong>espetro</strong> e representa-se por ' +
            '<span class="math">λ(<i>A</i>)</span> — a convenção do curso. Uma matriz de ordem <i>n</i> tem no máximo ' +
            '<i>n</i> valores próprios reais distintos.</p>'
        },
        {
          titulo: "Polinómio característico",
          html:
            '<p>De <span class="math"><i>Av</i> = λ<i>v</i></span> com <span class="math"><i>v</i> ≠ 0</span> vem ' +
            '<span class="math">(<i>A</i> − λ<i>I</i>)<i>v</i> = 0</span>, um sistema homogéneo com solução não nula. ' +
            'Isso só acontece quando a matriz é singular:</p>' +
            '<p><span class="math">Π<sub><i>A</i></sub>(λ) = |<i>A</i> − λ<i>I<sub>n</sub></i>| = 0</span>.</p>' +
            '<p><span class="math">Π<sub><i>A</i></sub>(λ)</span> é o <strong>polinómio característico</strong> (grau <i>n</i>). ' +
            'Os valores próprios são as suas <strong>raízes reais</strong>.</p>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>Para ordem 2 há um atalho que evita calcular o ' +
            'determinante: <span class="math">Π<sub><i>A</i></sub>(λ) = λ<sup>2</sup> − tr(<i>A</i>)λ + |<i>A</i>|</span>. ' +
            'E há matrizes reais <strong>sem valores próprios reais</strong> (por exemplo as rotações): o polinómio ' +
            'não tem raízes reais.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Equação de valores próprios", expr: "<i>Av</i> = λ<i>v</i>, <i>v</i> ≠ 0", onde: "λ real; <i>v</i> nunca é o vetor nulo" },
        { nome: "Polinómio característico", expr: "Π<sub><i>A</i></sub>(λ) = |<i>A</i> − λ<i>I<sub>n</sub></i>|", onde: "os valores próprios são as raízes" },
        { nome: "Atalho 2×2", expr: "Π<sub><i>A</i></sub>(λ) = λ<sup>2</sup> − tr(<i>A</i>)λ + |<i>A</i>|", onde: "só para ordem 2" }
      ],
      exemplos: [
        {
          titulo: "Valores próprios de uma matriz 2×2",
          enunciado: '<p>Determina o espetro de <span class="math"><i>A</i> = ' + MAT([["1", "4"], ["2", "3"]]) + '</span>.</p>',
          passos: [
            '<span class="math">Π<sub><i>A</i></sub>(λ) = (1 − λ)(3 − λ) − 8 = λ<sup>2</sup> − 4λ − 5</span>.',
            'Pela fórmula resolvente: <span class="math">λ = (4 ± √(16 + 20))/2 = (4 ± 6)/2</span>.',
            'Raízes: <span class="math">λ = 5</span> e <span class="math">λ = −1</span>.',
            'Confirmação pelo atalho: <span class="math">tr(<i>A</i>) = 4</span> e <span class="math">|<i>A</i>| = 3 − 8 = −5</span>; ' +
            'soma das raízes <span class="math">= 4</span> e produto <span class="math">= −5</span>.'
          ],
          resultado: '<span class="math">λ(<i>A</i>) = {−1, 5}</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Para <span class="math"><i>E</i> = ' +
            MAT([["4", "0", "1"], ["−2", "1", "0"], ["−2", "0", "1"]]) +
            '</span>, determina o espetro e os espaços próprios.</p>',
          solucao:
            '<p>Desenvolvendo pela 1.ª linha: <span class="math">Π<sub><i>E</i></sub>(λ) = (4 − λ)(1 − λ)<sup>2</sup> + ' +
            '2(1 − λ) = (1 − λ)[(4 − λ)(1 − λ) + 2]</span> ' +
            '<span class="math">= (1 − λ)(λ<sup>2</sup> − 5λ + 6) = −(λ − 1)(λ − 2)(λ − 3)</span>.</p>' +
            '<p>Três valores próprios distintos: <span class="math">λ(<i>E</i>) = {1, 2, 3}</span>. ' +
            'Coerente: <span class="math">tr(<i>E</i>) = 6 = 1+2+3</span>.</p>' +
            '<p><b>λ = 1:</b> <span class="math"><i>E</i> − <i>I</i> = ' +
            MAT([["3", "0", "1"], ["−2", "0", "0"], ["−2", "0", "0"]]) + '</span> dá <span class="math">x = 0</span> e ' +
            '<span class="math">z = 0</span>, com <i>y</i> livre: <span class="math"><i>E</i>(1) = 〈(0,1,0)〉</span>.</p>' +
            '<p><b>λ = 2:</b> <span class="math"><i>E</i> − 2<i>I</i> = ' +
            MAT([["2", "0", "1"], ["−2", "−1", "0"], ["−2", "0", "−1"]]) + '</span> dá ' +
            '<span class="math">z = −2x</span> e <span class="math">y = −2x</span>: ' +
            '<span class="math"><i>E</i>(2) = 〈(1,−2,−2)〉</span>.</p>' +
            '<p><b>λ = 3:</b> <span class="math"><i>E</i> − 3<i>I</i> = ' +
            MAT([["1", "0", "1"], ["−2", "−2", "0"], ["−2", "0", "−2"]]) + '</span> dá ' +
            '<span class="math">z = −x</span> e <span class="math">y = −x</span>: ' +
            '<span class="math"><i>E</i>(3) = 〈(1,−1,−1)〉</span>.</p>',
          fonte: "TALGA TP — cap. 5, ex. 1 (e)"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Para <span class="math"><i>C</i> = ' +
            MAT([["3", "0", "−1"], ["0", "2", "0"], ["−1", "0", "3"]]) + '</span>, determina o espetro e os espaços próprios.</p>',
          solucao:
            '<p>Desenvolvendo pela 2.ª linha: <span class="math">Π<sub><i>C</i></sub>(λ) = (2 − λ)[(3 − λ)<sup>2</sup> − 1]</span> ' +
            '<span class="math">= (2 − λ)(λ<sup>2</sup> − 6λ + 8) = −(λ − 2)<sup>2</sup>(λ − 4)</span>.</p>' +
            '<p>Espetro <span class="math">λ(<i>C</i>) = {2, 4}</span>, com <span class="math">λ = 2</span> duplo.</p>' +
            '<p><b>λ = 2:</b> <span class="math"><i>C</i> − 2<i>I</i> = ' +
            MAT([["1", "0", "−1"], ["0", "0", "0"], ["−1", "0", "1"]]) + '</span> dá <span class="math">x = z</span> e ' +
            '<i>y</i> livre: <span class="math"><i>E</i>(2) = 〈(1,0,1), (0,1,0)〉</span>, dimensão 2.</p>' +
            '<p><b>λ = 4:</b> <span class="math"><i>C</i> − 4<i>I</i> = ' +
            MAT([["−1", "0", "−1"], ["0", "−2", "0"], ["−1", "0", "−1"]]) + '</span> dá <span class="math">y = 0</span> e ' +
            '<span class="math">x = −z</span>: <span class="math"><i>E</i>(4) = 〈(1,0,−1)〉</span>.</p>',
          fonte: "TALGA TP — cap. 5, ex. 1 (c)"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Se <span class="math">tr(<i>A</i>) = 8</span> e <span class="math">|<i>A</i>| = 12</span> para <i>A</i> ' +
            'de ordem 2, determina o espetro de <i>A</i>.</p>',
          solucao:
            '<p><span class="math">Π<sub><i>A</i></sub>(λ) = λ<sup>2</sup> − 8λ + 12</span>.</p>' +
            '<p>Raízes: <span class="math">λ = (8 ± √(64 − 48))/2 = (8 ± 4)/2</span>, ou seja ' +
            '<span class="math">λ = 6</span> e <span class="math">λ = 2</span>.</p>' +
            '<p>Coerente: <span class="math">6 + 2 = 8 = tr(<i>A</i>)</span> e <span class="math">6·2 = 12 = |<i>A</i>|</span>.</p>',
          fonte: "TALGA TP — cap. 5, ex. 8 (b)"
        }
      ]
    },
    {
      id: "a5-2",
      numero: "5.2",
      titulo: "Espaços próprios e multiplicidades",
      resumo: "E(λ) é o conjunto-solução de (A − λI)x = 0; a sua dimensão conta para a diagonalização.",
      secoes: [
        {
          titulo: "Espaço próprio",
          html:
            '<p>Para cada valor próprio λ, o <strong>espaço próprio</strong> é o conjunto de todos os vetores próprios ' +
            'associados a λ, mais o vetor nulo:</p>' +
            '<p><span class="math"><i>E</i>(λ) = CS((<i>A</i> − λ<i>I</i>)<i>x</i> = 0)</span>.</p>' +
            '<p>É sempre um subespaço, nunca é <span class="math">{0}</span> (por definição de valor próprio) e ' +
            '<span class="math">dim <i>E</i>(λ) = <i>n</i> − car(<i>A</i> − λ<i>I</i>)</span>.</p>' +
            '<p>O polinómio característico dá a <strong>multiplicidade algébrica</strong> de cada raiz (o expoente do fator). ' +
            'A dimensão de <span class="math"><i>E</i>(λ)</span> é a <strong>multiplicidade geométrica</strong>, e verifica-se sempre</p>' +
            '<p><span class="math">1 ≤ dim <i>E</i>(λ) ≤ multiplicidade algébrica de λ</span>.</p>',
          figura: FIG.autovetores()
        },
        {
          titulo: "Leitura rápida dos casos",
          html:
            '<ul>' +
            '<li>Se todos os valores próprios são <strong>simples</strong>, cada <span class="math"><i>E</i>(λ)</span> tem dimensão 1.</li>' +
            '<li>Se λ é <strong>duplo</strong> e <span class="math">dim <i>E</i>(λ) = 1</span>, «falta» um vetor próprio — ' +
            'a matriz não vai ser diagonalizável.</li>' +
            '<li>Se λ é duplo e <span class="math">dim <i>E</i>(λ) = 2</span>, há dois vetores próprios independentes.</li>' +
            '</ul>'
        }
      ],
      formulas: [
        { nome: "Espaço próprio", expr: "<i>E</i>(λ) = CS((<i>A</i> − λ<i>I<sub>n</sub></i>)<i>x</i> = 0)", onde: "inclui o vetor nulo" },
        { nome: "Dimensão", expr: "dim <i>E</i>(λ) = <i>n</i> − car(<i>A</i> − λ<i>I<sub>n</sub></i>)", onde: "multiplicidade geométrica" },
        { nome: "Desigualdade", expr: "1 ≤ dim <i>E</i>(λ) ≤ <i>m</i><sub>a</sub>(λ)", onde: "<i>m</i><sub>a</sub> = expoente no polinómio" }
      ],
      exemplos: [
        {
          titulo: "Espaço próprio quando λ é duplo",
          enunciado: '<p>Para <span class="math"><i>A</i> = ' + MAT([["1", "0"], ["1", "1"]]) + '</span>, determina o espetro e ' +
            '<span class="math"><i>E</i>(1)</span>.</p>',
          passos: [
            '<span class="math">Π<sub><i>A</i></sub>(λ) = (1 − λ)<sup>2</sup></span>: só <span class="math">λ = 1</span>, duplo.',
            '<span class="math"><i>A</i> − <i>I</i><sub>2</sub> = ' + MAT([["0", "0"], ["1", "0"]]) + '</span> tem característica 1.',
            'O sistema é <span class="math">x = 0</span>, com <i>y</i> livre: <span class="math"><i>E</i>(1) = 〈(0,1)〉</span>.',
            '<span class="math">dim <i>E</i>(1) = 2 − 1 = 1 &lt; 2</span> (multiplicidade algébrica) — falta um vetor próprio.'
          ],
          resultado: '<span class="math">λ(<i>A</i>) = {1}</span>, <span class="math"><i>E</i>(1) = 〈(0,1)〉</span>, dimensão 1'
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: '<p>Determina as multiplicidades algébricas dos valores próprios de ' +
            '<span class="math"><i>A</i> = ' + MAT([["0", "3"], ["3", "0"]]) + '</span>.</p>',
          solucao:
            '<p><span class="math">Π<sub><i>A</i></sub>(λ) = (0 − λ)(0 − λ) − 9 = λ<sup>2</sup> − 9 = (λ − 3)(λ + 3)</span>.</p>' +
            '<p>Os valores próprios <span class="math">λ = 3</span> e <span class="math">λ = −3</span> são simples: ' +
            'multiplicidade algébrica <strong>1</strong> cada. (A soma, 2, é a ordem da matriz.)</p>',
          fonte: "TALGA TP — cap. 5, ex. 4"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Para <span class="math"><i>A</i> = ' + MAT([["2", "−1"], ["−1", "2"]]) + '</span>: (a) determina ' +
            'o espetro e os espaços próprios; (b) indica os valores próprios de <span class="math"><i>A</i><sup>2</sup></span>.</p>',
          solucao:
            '<p><strong>(a)</strong> <span class="math">tr(<i>A</i>) = 4</span>, <span class="math">|<i>A</i>| = 4 − 1 = 3</span>, ' +
            'logo <span class="math">λ<sup>2</sup> − 4λ + 3 = 0 → λ = 1, 3</span>.</p>' +
            '<p><span class="math"><i>E</i>(1) = 〈(1,1)〉</span> (de <span class="math">x − y = 0</span>) e ' +
            '<span class="math"><i>E</i>(3) = 〈(1,−1)〉</span> (de <span class="math">−x − y = 0</span>).</p>' +
            '<p><strong>(b)</strong> <span class="math">λ(<i>A</i><sup>2</sup>) = {1<sup>2</sup>, 3<sup>2</sup>} = {1, 9}</span>, ' +
            'com os <strong>mesmos</strong> vetores próprios: se <span class="math"><i>Av</i> = λ<i>v</i></span> então ' +
            '<span class="math"><i>A</i><sup>2</sup><i>v</i> = λ<sup>2</sup><i>v</i></span>.</p>',
          fonte: "TALGA TP — cap. 5, ex. 6"
        }
      ]
    },
    {
      id: "a5-3",
      numero: "5.3",
      titulo: "Diagonalização",
      resumo: "Quando existe P invertível com P⁻¹AP diagonal e como construí-la.",
      secoes: [
        {
          titulo: "Definição e critério",
          html:
            '<p><i>A</i> é <strong>diagonalizável</strong> se existir uma matriz <i>P</i> invertível tal que</p>' +
            '<p><span class="math"><i>P</i><sup>−1</sup><i>AP</i> = <i>D</i></span>, com <i>D</i> diagonal.</p>' +
            '<p>As colunas de <i>P</i> são <strong>vetores próprios</strong> de <i>A</i>, e os elementos da diagonal de ' +
            '<i>D</i> são os <strong>valores próprios correspondentes, na mesma ordem</strong>. Trocar a ordem das colunas ' +
            'de <i>P</i> obriga a trocar a ordem em <i>D</i>.</p>' +
            '<p>Critério: <i>A</i> de ordem <i>n</i> é diagonalizável se e só se existirem <i>n</i> vetores próprios ' +
            'linearmente independentes, isto é, se a soma das dimensões dos espaços próprios for <i>n</i>. Em particular:</p>' +
            '<ul>' +
            '<li><i>n</i> valores próprios <strong>distintos</strong> ⇒ diagonalizável;</li>' +
            '<li>se algum λ é múltiplo, compara-se <span class="math">dim <i>E</i>(λ)</span> com a sua multiplicidade algébrica.</li>' +
            '</ul>'
        },
        {
          titulo: "Como escrever a resposta",
          html:
            '<p>Ordem natural da resolução: espetro → espaços próprios → contagem de vetores independentes → ' +
            'matriz <i>P</i> (vetores em colunas) e <i>D</i> (valores próprios na diagonal, pela mesma ordem) → ' +
            'verificação de <span class="math"><i>P</i><sup>−1</sup><i>AP</i> = <i>D</i></span>.</p>' +
            '<div class="callout"><span class="ci">⚠</span><div><p>Se só houver <i>k</i> &lt; <i>n</i> vetores próprios ' +
            'independentes, <em>não existe</em> <i>P</i>: a matriz não é diagonalizável, e dizer «P não existe» é a resposta ' +
            'correta — não se inventam vetores próprios.</p></div></div>'
        }
      ],
      formulas: [
        { nome: "Diagonalização", expr: "<i>P</i><sup>−1</sup><i>AP</i> = <i>D</i> = diag(λ<sub>1</sub>,…,λ<sub><i>n</i></sub>)", onde: "colunas de <i>P</i> = vetores próprios, pela mesma ordem" },
        { nome: "Critério", expr: "diagonalizável ⇔ Σ dim <i>E</i>(λ<sub><i>i</i></sub>) = <i>n</i>", onde: "é suficiente ter <i>n</i> valores próprios distintos" }
      ],
      exemplos: [
        {
          titulo: "Diagonalizar uma matriz 2×2",
          enunciado: '<p>Diagonaliza <span class="math"><i>A</i> = ' + MAT([["−14", "12"], ["−20", "17"]]) + '</span>.</p>',
          passos: [
            '<span class="math">tr(<i>A</i>) = 3</span> e <span class="math">|<i>A</i>| = −238 + 240 = 2</span>, logo ' +
            '<span class="math">λ<sup>2</sup> − 3λ + 2 = 0 → λ = 1, 2</span>.',
            '<span class="math"><i>E</i>(1)</span>: <span class="math"><i>A</i> − <i>I</i> = ' +
            MAT([["−15", "12"], ["−20", "16"]]) + '</span>, com a equação <span class="math">−15x + 12y = 0</span>, ' +
            'ou seja <span class="math">5x = 4y</span>: vetor próprio <span class="math">(4,5)</span>.',
            '<span class="math"><i>E</i>(2)</span>: <span class="math">−16x + 12y = 0 → y = 4x/3</span>: vetor ' +
            '<span class="math">(3,4)</span>.',
            'Os dois valores próprios são distintos, logo há dois vetores independentes; ' +
            '<span class="math"><i>P</i> = ' + MAT([["4", "3"], ["5", "4"]]) + '</span> e <span class="math"><i>D</i> = diag(1, 2)</span>.'
          ],
          resultado: '<span class="math"><i>P</i><sup>−1</sup><i>AP</i> = ' + MAT([["1", "0"], ["0", "2"]]) + '</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado: '<p>Indica, justificando, quais destas matrizes são diagonalizáveis:</p>' +
            '<p>(a) <span class="math">' + MAT([["1", "0"], ["1", "1"]]) + '</span> ' +
            '(b) <span class="math">' + MAT([["3", "0", "−1"], ["0", "2", "0"], ["−1", "0", "3"]]) + '</span></p>',
          solucao:
            '<p><strong>(a) Não é diagonalizável.</strong> <span class="math">Π(λ) = (1 − λ)<sup>2</sup></span>: ' +
            '<span class="math">λ = 1</span> duplo. Mas <span class="math">dim <i>E</i>(1) = 1</span> (calculado em 5.2), ' +
            'logo só há um vetor próprio independente em <span class="math">ℝ<sup>2</sup></span>.</p>' +
            '<p><strong>(b) É diagonalizável.</strong> <span class="math">Π(λ) = −(λ − 2)<sup>2</sup>(λ − 4)</span> e ' +
            '<span class="math">dim <i>E</i>(2) = 2</span>, <span class="math">dim <i>E</i>(4) = 1</span>; a soma é 3, ' +
            'igual à ordem. Por exemplo <span class="math"><i>P</i> = ' +
            MAT([["1", "0", "0"], ["0", "1", "0"], ["1", "0", "−1"]]) + '</span>.</p>',
          fonte: "TALGA TP — cap. 5, ex. 13"
        },
        {
          nivel: "Avançado",
          enunciado: '<p>Mostra que <span class="math"><i>A</i> = ' +
            MAT([["1", "0", "0"], ["0", "1", "1"], ["0", "1", "1"]]) + '</span> é diagonalizável e determina <i>P</i> e <i>D</i>.</p>',
          solucao:
            '<p><span class="math">Π(λ) = (1 − λ)[(1 − λ)<sup>2</sup> − 1] = (1 − λ)(λ<sup>2</sup> − 2λ) = ' +
            '−λ(λ − 1)(λ − 2)</span>: espetro <span class="math">{0, 1, 2}</span>, três valores distintos.</p>' +
            '<p><span class="math"><i>E</i>(0) = 〈(0,1,−1)〉</span>, <span class="math"><i>E</i>(1) = 〈(1,0,0)〉</span> e ' +
            '<span class="math"><i>E</i>(2) = 〈(0,1,1)〉</span>.</p>' +
            '<p>Como são três e independentes, <i>A</i> é diagonalizável com ' +
            '<span class="math"><i>P</i> = ' + MAT([["0", "1", "0"], ["1", "0", "1"], ["−1", "0", "1"]]) + '</span> e ' +
            '<span class="math"><i>D</i> = diag(0, 1, 2)</span> (na ordem das colunas).</p>',
          fonte: "TALGA TP — cap. 5, ex. 15"
        }
      ]
    },
    {
      id: "a5-4",
      numero: "5.4",
      titulo: "Propriedades do espetro",
      resumo: "Traço, determinante, potências e inversa em função dos valores próprios.",
      secoes: [
        {
          titulo: "Relações com traço e determinante",
          html:
            '<p>Para qualquer matriz quadrada, a soma dos valores próprios (contando multiplicidades) é o <strong>traço</strong> ' +
            'e o produto é o <strong>determinante</strong>:</p>' +
            '<p><span class="math">Σλ<sub><i>i</i></sub> = tr(<i>A</i>)</span> e ' +
            '<span class="math">Πλ<sub><i>i</i></sub> = |<i>A</i>|</span>.</p>' +
            '<p>Daqui saem duas conclusões muito usadas em testes: <span class="math"><i>A</i></span> é invertível ⇔ ' +
            '<span class="math">0 ∉ λ(<i>A</i>)</span>; e o espetro da transposta é igual ao de <i>A</i> ' +
            '(<span class="math">|<i>A</i> − λ<i>I</i>| = |(<i>A</i> − λ<i>I</i>)<sup>T</sup>|</span>).</p>'
        },
        {
          titulo: "Potências, inversa e polinómios",
          html:
            '<p>Se <span class="math"><i>Av</i> = λ<i>v</i></span>, então o mesmo <i>v</i> é vetor próprio de ' +
            '<span class="math"><i>A</i><sup><i>k</i></sup></span> com valor próprio <span class="math">λ<sup><i>k</i></sup></span> ' +
            'e, se λ ≠ 0, de <span class="math"><i>A</i><sup>−1</sup></span> com valor próprio ' +
            '<span class="math">1/λ</span>.</p>' +
            '<p>Mais geralmente, para um polinómio <i>p</i>, os valores próprios de <span class="math"><i>p</i>(<i>A</i>)</span> ' +
            'são <span class="math"><i>p</i>(λ)</span>. É o que permite calcular potências altas quando a matriz é ' +
            'diagonalizável: <span class="math"><i>A</i><sup><i>k</i></sup> = <i>PD</i><sup><i>k</i></sup><i>P</i><sup>−1</sup></span>.</p>'
        }
      ],
      formulas: [
        { nome: "Traço e determinante", expr: "Σλ<sub><i>i</i></sub> = tr(<i>A</i>) e Πλ<sub><i>i</i></sub> = |<i>A</i>|", onde: "contando multiplicidades" },
        { nome: "Potências", expr: "λ(<i>A</i><sup><i>k</i></sup>) = {λ<sup><i>k</i></sup>}", onde: "mesmos vetores próprios" },
        { nome: "Inversa", expr: "λ(<i>A</i><sup>−1</sup>) = {1/λ}", onde: "só se 0 ∉ λ(<i>A</i>)" },
        { nome: "Invertibilidade", expr: "<i>A</i> invertível ⇔ 0 ∉ λ(<i>A</i>)", onde: "porque |<i>A</i>| = Πλ" }
      ],
      exemplos: [
        {
          titulo: "Usar o traço e o determinante",
          enunciado: '<p>Sem calcular o polinómio, justifica que <span class="math"><i>A</i> = ' +
            MAT([["1", "2"], ["0", "3"]]) + '</span> tem valores próprios 1 e 3.</p>',
          passos: [
            '<i>A</i> é triangular, logo o espetro é a diagonal: <span class="math">{1, 3}</span>.',
            'Confirmação pelas relações: <span class="math">tr(<i>A</i>) = 4 = 1 + 3</span> e ' +
            '<span class="math">|<i>A</i>| = 3 = 1·3</span>.',
            'Consequência imediata: <span class="math">λ(<i>A</i><sup>2</sup>) = {1, 9}</span> e ' +
            '<span class="math">λ(<i>A</i><sup>−1</sup>) = {1, 1/3}</span>.'
          ],
          resultado: '<span class="math">λ(<i>A</i>) = {1, 3}</span>, <span class="math">λ(<i>A</i><sup>2</sup>) = {1, 9}</span>'
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            '<p>Indica, justificando, o valor lógico de:</p>' +
            '<p><strong>P<sub>1</sub></strong>: os valores próprios de uma matriz quadrada são iguais aos da sua transposta. ' +
            '<strong>P<sub>2</sub></strong>: uma matriz quadrada é invertível se e só se 0 não pertence ao seu espetro.</p>',
          solucao:
            '<p><strong>P<sub>1</sub> — verdadeira.</strong> <span class="math">Π<sub><i>A</i><sup>T</sup></sub>(λ) = ' +
            '|<i>A</i><sup>T</sup> − λ<i>I</i>| = |(<i>A</i> − λ<i>I</i>)<sup>T</sup>| = |<i>A</i> − λ<i>I</i>| = ' +
            'Π<sub><i>A</i></sub>(λ)</span>: o polinómio é o mesmo, logo as raízes também. ' +
            '(Os <em>vetores</em> próprios podem ser diferentes.)</p>' +
            '<p><strong>P<sub>2</sub> — verdadeira.</strong> <span class="math">|<i>A</i>| = Πλ<sub><i>i</i></sub></span>, ' +
            'e um produto é nulo exatamente quando um dos fatores é 0. Assim <span class="math">|<i>A</i>| ≠ 0 ⇔ ' +
            '0 ∉ λ(<i>A</i>)</span>, que é o critério de invertibilidade.</p>',
          fonte: "TALGA TP — cap. 5, ex. 7"
        },
        {
          nivel: "Intermédio",
          enunciado: '<p>Para <span class="math"><i>A</i> = ' + MAT([["1", "2"], ["0", "3"]]) + '</span>, qual das ' +
            'afirmações é verdadeira?</p>' +
            '<p>(A) <span class="math">|<i>A</i><sup>2</sup> − 3<i>I</i>| = 0</span> ' +
            '(B) <span class="math">|<i>A</i> − 4<i>I</i>| = 0</span> ' +
            '(C) <span class="math">|<i>A</i><sup>−1</sup> + <i>I</i>| = 0</span> ' +
            '(D) <span class="math">|<i>A</i><sup>2</sup> − 9<i>I</i>| = 0</span></p>',
          solucao:
            '<p>Espetro de <i>A</i>: <span class="math">{1, 3}</span> (triangular). Então:</p>' +
            '<p><span class="math">λ(<i>A</i><sup>2</sup>) = {1, 9}</span>, logo <span class="math">|<i>A</i><sup>2</sup> − ' +
            '9<i>I</i>| = (1 − 9)(9 − 9) = 0</span> → <strong>(D)</strong> é verdadeira.</p>' +
            '<p>(A) falha porque <span class="math">1 − 3 ≠ 0</span>; (B) porque 4 não é valor próprio; ' +
            '(C) porque <span class="math">λ(<i>A</i><sup>−1</sup> + <i>I</i>) = {2, 4/3}</span>, nenhum nulo.</p>',
          fonte: "TALGA TP — cap. 5, ex. 17"
        },
        {
          nivel: "Básico",
          enunciado: '<p>Seja <i>A</i> de ordem 3 com <span class="math">Π<sub><i>A</i></sub>(λ) = (1 − λ)(λ<sup>2</sup> − 9)</span>. ' +
            'Qual é o espetro de <i>A</i>?</p>',
          solucao:
            '<p>Resolvem-se os fatores: <span class="math">1 − λ = 0 → λ = 1</span>; ' +
            '<span class="math">λ<sup>2</sup> − 9 = 0 → λ = ±3</span>.</p>' +
            '<p><span class="math">λ(<i>A</i>) = {−3, 1, 3}</span>. Confirmar com as relações: ' +
            'soma <span class="math">= 1</span> (traço) e produto <span class="math">= −9</span> (determinante).</p>',
          fonte: "TALGA TP — cap. 5, ex. 18"
        }
      ]
    }
  ]
});
