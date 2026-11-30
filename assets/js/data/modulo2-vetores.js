window.CURSO = window.CURSO || [];
window.CURSO.push({
  id: "m2",
  numero: "2",
  titulo: "Introdução Matemática: Cálculo Vetorial",
  subtitulo: "Trigonometria e vetores — a linguagem em que toda a mecânica é escrita.",
  icone: "➹",
  capitulos: [
    {
      id: "c2-1",
      numero: "2.1",
      titulo: "Trigonometria essencial",
      resumo: "Seno, cosseno, tangente, funções inversas, lei dos senos e lei dos cosenos.",
      secoes: [
        {
          titulo: "Triângulo retângulo",
          html:
            "<p>Num triângulo retângulo, com hipotenusa <i>h</i>, cateto oposto <i>c</i> e cateto adjacente <i>a</i> ao ângulo θ:</p>" +
            "<ul>" +
            "<li><span class=\"math\">sen θ = <i>c</i>/<i>h</i></span></li>" +
            "<li><span class=\"math\">cos θ = <i>a</i>/<i>h</i></span></li>" +
            "<li><span class=\"math\">tg θ = <i>c</i>/<i>a</i> = sen θ / cos θ</span></li>" +
            "</ul>" +
            "<p>As funções inversas recuperam o ângulo a partir da razão: " +
            "<span class=\"math\">θ = arcsen(<i>c</i>/<i>h</i>)</span>, <span class=\"math\">θ = arccos(<i>a</i>/<i>h</i>)</span>, " +
            "<span class=\"math\">θ = arctg(<i>c</i>/<i>a</i>)</span>.</p>" +
            "<p><strong>Teorema de Pitágoras:</strong> <span class=\"math\"><i>h</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>c</i><sup>2</sup></span>.</p>"
        },
        {
          titulo: "Triângulos quaisquer",
          html:
            "<p>Para triângulos não retângulos usam-se duas leis fundamentais (lados <i>a</i>, <i>b</i>, <i>c</i> opostos aos ângulos α, β, γ):</p>" +
            "<p><strong>Lei dos senos:</strong></p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"frac\"><span class=\"num\"><i>a</i></span><span class=\"den\">sen α</span></span> = <span class=\"frac\"><span class=\"num\"><i>b</i></span><span class=\"den\">sen β</span></span> = <span class=\"frac\"><span class=\"num\"><i>c</i></span><span class=\"den\">sen γ</span></span></p>" +
            "<p><strong>Lei dos cosenos:</strong></p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>c</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> − 2<i>a</i><i>b</i> cos γ</p>" +
            "<p>Se γ = 90º, cos γ = 0 e recuperamos Pitágoras. A lei dos cosenos é a generalização do teorema de Pitágoras " +
            "a qualquer triângulo.</p>"
        },
        {
          titulo: "Relações que aparecem sempre",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Relação</th><th>Forma</th></tr></thead><tbody>" +
            "<tr><td>Identidade fundamental</td><td class=\"math\">sen²θ + cos²θ = 1</td></tr>" +
            "<tr><td>Com a tangente</td><td class=\"math\">1 + tg²θ = sec²θ</td></tr>" +
            "<tr><td>Arco duplo (seno)</td><td class=\"math\">sen 2θ = 2 sen θ cos θ</td></tr>" +
            "<tr><td>Arco duplo (cosseno)</td><td class=\"math\">cos 2θ = cos²θ − sen²θ</td></tr>" +
            "<tr><td>Soma de ângulos</td><td class=\"math\">sen(α ± β) = sen α cos β ± cos α sen β</td></tr>" +
            "<tr><td>Soma de ângulos</td><td class=\"math\">cos(α ± β) = cos α cos β ∓ sen α sen β</td></tr>" +
            "</tbody></table></div>" +
            "<p>Em problemas de física, os ângulos “bonitos” são 30º, 45º e 60º — memoriza " +
            "<span class=\"math\">sen 30º = ½</span>, <span class=\"math\">cos 60º = ½</span>, " +
            "<span class=\"math\">sen 45º = cos 45º = √2/2 ≈ 0,707</span>.</p>"
        }
      ],
      formulas: [
        { nome: "Funções no triângulo retângulo", expr: "sen θ = <span class=\"frac\"><span class=\"num\">oposto</span><span class=\"den\">hipotenusa</span></span>", onde: "cos θ = adjacente/hipotenusa" },
        { nome: "Pitágoras", expr: "<i>h</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>c</i><sup>2</sup>", onde: "triângulo retângulo" },
        { nome: "Lei dos senos", expr: "<span class=\"frac\"><span class=\"num\"><i>a</i></span><span class=\"den\">sen α</span></span> = <span class=\"frac\"><span class=\"num\"><i>b</i></span><span class=\"den\">sen β</span></span> = <span class=\"frac\"><span class=\"num\"><i>c</i></span><span class=\"den\">sen γ</span></span>", onde: "qualquer triângulo" },
        { nome: "Lei dos cosenos", expr: "<i>c</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> − 2<i>a</i><i>b</i> cos γ", onde: "γ é o ângulo entre <i>a</i> e <i>b</i>" },
        { nome: "Identidade fundamental", expr: "sen²θ + cos²θ = 1", onde: "qualquer θ" }
      ],
      exemplos: [
        {
          titulo: "Decompor uma força de 200 N a 35º",
          enunciado: "<p>Uma força de 200 N faz 35º com o eixo Ox. Determina as suas componentes segundo x e y.</p>",
          passos: [
            "<span class=\"math\"><i>F</i><sub>x</sub> = <i>F</i> cos 35º = 200 × 0,819 = 163,8 N</span>.",
            "<span class=\"math\"><i>F</i><sub>y</sub> = <i>F</i> sen 35º = 200 × 0,574 = 114,7 N</span>.",
            "Verificação: <span class=\"math\">√(163,8² + 114,7²) = √(26 831 + 13 156) = 200 N</span> ✓"
          ],
          resultado: "<span class=\"math\"><span class=\"vec\">F</span> = (163,8 <span class=\"vec\">i</span> + 114,7 <span class=\"vec\">j</span>) N</span>"
        },
        {
          titulo: "Lei dos cosenos",
          enunciado: "<p>Dois deslocamentos de 5 m e 7 m formam entre si um ângulo de 60º. Qual é o módulo do deslocamento resultante?</p>",
          passos: [
            "A resultante é a diagonal do paralelogramo; o ângulo oposto a ela é 180º − 60º = 120º.",
            "<span class=\"math\">R<sup>2</sup> = 5<sup>2</sup> + 7<sup>2</sup> − 2·5·7·cos 120º</span>",
            "<span class=\"math\">R<sup>2</sup> = 25 + 49 + 35 = 109</span>",
            "<span class=\"math\">R = √109 = 10,4 m</span>"
          ],
          resultado: "<span class=\"math\">R = 10,4 m</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: "<p>Num triângulo retângulo a hipotenusa mede 10 cm e um dos ângulos agudos é 30º. Determina os dois catetos.</p>",
          solucao:
            "<p>Cateto oposto: <span class=\"math\">c = h sen 30º = 10 × 0,5 = 5,0 cm</span>.</p>" +
            "<p>Cateto adjacente: <span class=\"math\">a = h cos 30º = 10 × 0,866 = 8,66 cm</span>.</p>" +
            "<p>Verificação: <span class=\"math\">5² + 8,66² = 25 + 75 = 100 = 10²</span> ✓</p>",
          fonte: "Elaborado a partir do diapositivo “Revisão de Cálculo Vetorial”"
        },
        {
          nivel: "Intermédio",
          enunciado: "<p>Um triângulo tem lados <i>a</i> = 6 m e <i>b</i> = 8 m, com ângulo entre eles γ = 50º. Determina o lado <i>c</i> e o ângulo α oposto a <i>a</i>.</p>",
          solucao:
            "<p><span class=\"math\">c<sup>2</sup> = 6<sup>2</sup> + 8<sup>2</sup> − 2·6·8·cos 50º = 36 + 64 − 96 × 0,643 = 100 − 61,7 = 38,3</span></p>" +
            "<p><span class=\"math\">c = 6,19 m</span></p>" +
            "<p>Lei dos senos: <span class=\"math\">a/sen α = c/sen γ ⇒ sen α = 6 sen 50º / 6,19 = 0,742 ⇒ α = 47,9º</span>.</p>" +
            "<p>Verificação: <span class=\"math\">α + β + γ = 47,9 + 82,1 + 50 = 180º</span> ✓</p>",
          fonte: "Elaborado a partir do diapositivo “Revisão de Cálculo Vetorial”"
        }
      ]
    },
    {
      id: "c2-2",
      numero: "2.2",
      titulo: "Vetores: componentes, versores e ângulos diretores",
      resumo: "Módulo, direção e sentido; decomposição 2D e 3D e o vetor unitário.",
      secoes: [
        {
          titulo: "O que caracteriza um vetor",
          html:
            "<p>Uma grandeza <strong>escalar</strong> (massa, tempo, energia) fica definida por um número e uma unidade. " +
            "Uma grandeza <strong>vetorial</strong> (força, velocidade, aceleração) exige três informações:</p>" +
            "<ul><li><strong>módulo</strong> (intensidade, sempre ≥ 0),</li>" +
            "<li><strong>direção</strong> (a reta suporte),</li>" +
            "<li><strong>sentido</strong> (para onde aponta sobre essa reta).</li></ul>" +
            "<p>Graficamente representa-se por um segmento orientado, cujo comprimento é proporcional ao módulo. " +
            "Notação: <span class=\"math\"><span class=\"vec\">F</span></span> em texto, ou <i>F</i> em negrito.</p>"
        },
        {
          titulo: "Componentes ortogonais em 2D",
          html:
            "<p>Qualquer vetor se pode escrever como soma de dois vetores perpendiculares (as suas <em>componentes</em>):</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">P</span> = <span class=\"vec\">P</span><sub>x</sub> + <span class=\"vec\">P</span><sub>y</sub></p>" +
            "<p class=\"math\" style=\"text-align:center\">P<sub>x</sub> = P cos θ &nbsp;&nbsp;·&nbsp;&nbsp; P<sub>y</sub> = P sen θ &nbsp;&nbsp;·&nbsp;&nbsp; P = √(P<sub>x</sub><sup>2</sup> + P<sub>y</sub><sup>2</sup>) &nbsp;&nbsp;·&nbsp;&nbsp; tg θ = P<sub>y</sub>/P<sub>x</sub></p>" +
            "<p><strong>Cuidado com o quadrante:</strong> a função <span class=\"math\">arctg</span> da calculadora devolve valores entre −90º e 90º. " +
            "Se o vetor estiver no 2.º ou 3.º quadrante, soma-se 180º ao resultado.</p>",
          figura: FIG.componentes()
        },
        {
          titulo: "Componentes em 3D e cosenos diretores",
          html:
            "<p>A três dimensões são necessários dois ângulos além do módulo:</p>" +
            "<p class=\"math\" style=\"text-align:center\">F<sub>x</sub> = F sen θ cos φ &nbsp;·&nbsp; F<sub>y</sub> = F sen θ sen φ &nbsp;·&nbsp; F<sub>z</sub> = F cos θ</p>" +
            "<p>onde θ é o ângulo com o eixo Oz (colatitude) e φ o ângulo azimutal no plano Oxy.</p>" +
            "<p>Alternativamente usam-se os <strong>cosenos diretores</strong>:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">F<sub>x</sub> = F cos θ<sub>x</sub> &nbsp;·&nbsp; F<sub>y</sub> = F cos θ<sub>y</sub> &nbsp;·&nbsp; F<sub>z</sub> = F cos θ<sub>z</sub></p>" +
            "<p>e verifica-se sempre <span class=\"math\">cos²θ<sub>x</sub> + cos²θ<sub>y</sub> + cos²θ<sub>z</sub> = 1</span>.</p>" +
            "<p>Módulo em 3D: <span class=\"math\">F = √(F<sub>x</sub><sup>2</sup> + F<sub>y</sub><sup>2</sup> + F<sub>z</sub><sup>2</sup>)</span>.</p>"
        },
        {
          titulo: "Versores",
          html:
            "<p>Definem-se três versores (vetores unitários) paralelos aos eixos: <span class=\"math\"><span class=\"vec\">i</span>, <span class=\"vec\">j</span>, <span class=\"vec\">k</span></span>. " +
            "Qualquer vetor se escreve:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">F</span> = F<sub>x</sub><span class=\"vec\">i</span> + F<sub>y</sub><span class=\"vec\">j</span> + F<sub>z</sub><span class=\"vec\">k</span></p>" +
            "<p>O <strong>versor</strong> de <span class=\"math\"><span class=\"vec\">F</span></span> tem a mesma direção e sentido, mas módulo 1:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">u</span> = <span class=\"frac\"><span class=\"num\"><span class=\"vec\">F</span></span><span class=\"den\">F</span></span></p>"
        }
      ],
      formulas: [
        { nome: "Componentes 2D", expr: "P<sub>x</sub> = P cos θ · P<sub>y</sub> = P sen θ", onde: "θ medido a partir de Ox" },
        { nome: "Módulo 2D", expr: "P = √(P<sub>x</sub><sup>2</sup> + P<sub>y</sub><sup>2</sup>)", onde: "sempre positivo" },
        { nome: "Módulo 3D", expr: "F = √(F<sub>x</sub><sup>2</sup> + F<sub>y</sub><sup>2</sup> + F<sub>z</sub><sup>2</sup>)", onde: "" },
        { nome: "Cosenos diretores", expr: "cos²θ<sub>x</sub> + cos²θ<sub>y</sub> + cos²θ<sub>z</sub> = 1", onde: "θ são ângulos com os eixos" },
        { nome: "Versor", expr: "<span class=\"vec\">u</span> = <span class=\"vec\">F</span>/F", onde: "|u| = 1" }
      ],
      exemplos: [
        {
          titulo: "Do módulo e ângulo às componentes",
          enunciado: "<p>Um vetor tem módulo 5 e faz 60º com o semieixo positivo dos xx. Determina as componentes.</p>",
          passos: [
            "<span class=\"math\"><i>a</i><sub>x</sub> = 5 cos 60º = 5 × 0,5 = 2,5</span>",
            "<span class=\"math\"><i>a</i><sub>y</sub> = 5 sen 60º = 5 × 0,866 = 4,33</span>",
            "Verificação: <span class=\"math\">√(2,5² + 4,33²) = √(6,25 + 18,75) = 5</span> ✓"
          ],
          resultado: "<span class=\"math\"><span class=\"vec\">a</span> = 2,5<span class=\"vec\">i</span> + 4,33<span class=\"vec\">j</span></span>"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Um vetor <span class=\"math\"><span class=\"vec\">a</span></span> tem módulo 5 e faz 60º com o semieixo positivo dos xx. " +
            "a) Determina as componentes de <span class=\"math\"><span class=\"vec\">a</span></span>. " +
            "b) Sendo <span class=\"math\"><span class=\"vec\">b</span> = 2<span class=\"vec\">i</span> − 5<span class=\"vec\">j</span></span>, " +
            "determina as componentes e o módulo de <span class=\"math\"><span class=\"vec\">a</span> − <span class=\"vec\">b</span></span>.</p>",
          solucao:
            "<p>a) <span class=\"math\"><i>a</i><sub>x</sub> = 2,5</span> e <span class=\"math\"><i>a</i><sub>y</sub> = 4,33</span>.</p>" +
            "<p>b) <span class=\"math\"><span class=\"vec\">a</span> − <span class=\"vec\">b</span> = (2,5 − 2)<span class=\"vec\">i</span> + (4,33 + 5)<span class=\"vec\">j</span> = 0,5<span class=\"vec\">i</span> + 9,33<span class=\"vec\">j</span></span></p>" +
            "<p><span class=\"math\">|<span class=\"vec\">a</span> − <span class=\"vec\">b</span>| = √(0,5² + 9,33²) = √87,3 = 9,3</span></p>" +
            "<p>O resultado é quase vertical porque <span class=\"math\"><span class=\"vec\">b</span></span> aponta para baixo: " +
            "subtrair <span class=\"math\"><span class=\"vec\">b</span></span> é somar <span class=\"math\">−<span class=\"vec\">b</span></span>, que aponta para cima.</p>",
          fonte: "Ficha F1 — prob. 2.5"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>O vetor <span class=\"math\"><span class=\"vec\">A</span></span> tem 2 cm e faz 60º com Ox (1.º quadrante). " +
            "O vetor <span class=\"math\"><span class=\"vec\">B</span></span> tem 2 cm e faz 60º com Ox (4.º quadrante). " +
            "Pelo método das componentes, determina <span class=\"math\"><span class=\"vec\">A</span> + <span class=\"vec\">B</span></span>, " +
            "<span class=\"math\"><span class=\"vec\">A</span> − <span class=\"vec\">B</span></span> e " +
            "<span class=\"math\"><span class=\"vec\">B</span> − <span class=\"vec\">A</span></span>.</p>",
          solucao:
            "<p>Componentes: <span class=\"math\"><span class=\"vec\">A</span> = (2cos60º)<span class=\"vec\">i</span> + (2sen60º)<span class=\"vec\">j</span> = 1<span class=\"vec\">i</span> + 1,73<span class=\"vec\">j</span></span>; " +
            "<span class=\"math\"><span class=\"vec\">B</span> = 1<span class=\"vec\">i</span> − 1,73<span class=\"vec\">j</span></span>.</p>" +
            "<p><span class=\"math\"><span class=\"vec\">A</span> + <span class=\"vec\">B</span> = 2<span class=\"vec\">i</span></span> — as componentes verticais cancelam-se.</p>" +
            "<p><span class=\"math\"><span class=\"vec\">A</span> − <span class=\"vec\">B</span> = 3,46<span class=\"vec\">j</span></span> (para cima) e " +
            "<span class=\"math\"><span class=\"vec\">B</span> − <span class=\"vec\">A</span> = −3,46<span class=\"vec\">j</span></span> (para baixo).</p>" +
            "<p>Confirma-se que <span class=\"math\"><span class=\"vec\">B</span> − <span class=\"vec\">A</span> = −(<span class=\"vec\">A</span> − <span class=\"vec\">B</span>)</span>: " +
            "mesmo módulo, sentido oposto.</p>",
          fonte: "Ficha F1 — prob. 2.4"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma força de 250 N faz 30º com o eixo Oz; a sua projeção no plano Oxy faz 115º com Ox. " +
            "a) Determina as componentes. b) Determina os ângulos θ<sub>x</sub>, θ<sub>y</sub>, θ<sub>z</sub> que a força faz com os eixos. " +
            "c) Repete para uma força de 300 N com θ<sub>z</sub> = 40º e azimute 20º.</p>",
          solucao:
            "<p><b>Força de 250 N.</b> <span class=\"math\">F<sub>z</sub> = 250 cos 30º = 216,5 N</span>. " +
            "A projeção no plano é <span class=\"math\">F<sub>xy</sub> = 250 sen 30º = 125 N</span>.</p>" +
            "<p><span class=\"math\">F<sub>x</sub> = 125 cos 115º = −52,8 N</span>; <span class=\"math\">F<sub>y</sub> = 125 sen 115º = 113,3 N</span>.</p>" +
            "<p>Ângulos: <span class=\"math\">θ<sub>x</sub> = arccos(−52,8/250) = 102,2º</span>; " +
            "<span class=\"math\">θ<sub>y</sub> = arccos(113,3/250) = 63,1º</span>; " +
            "<span class=\"math\">θ<sub>z</sub> = 30,0º</span>.</p>" +
            "<p><b>Força de 300 N.</b> <span class=\"math\">F<sub>z</sub> = 300 cos 40º = 229,8 N</span>; " +
            "<span class=\"math\">F<sub>xy</sub> = 300 sen 40º = 192,8 N</span>.</p>" +
            "<p><span class=\"math\">F<sub>x</sub> = 192,8 cos 20º = 181,2 N</span>; <span class=\"math\">F<sub>y</sub> = 192,8 sen 20º = 66,0 N</span>.</p>" +
            "<p>Ângulos: <span class=\"math\">θ<sub>x</sub> = 52,8º</span>, <span class=\"math\">θ<sub>y</sub> = 77,3º</span>, <span class=\"math\">θ<sub>z</sub> = 40º</span>.</p>" +
            "<p><em>Verificação:</em> para a 1.ª força, <span class=\"math\">cos²102,2º + cos²63,1º + cos²30º = 0,044 + 0,205 + 0,750 = 0,999 ✓</span></p>",
          fonte: "Ficha F1 — prob. 2.10 (enunciado adaptado: figura descrita em texto)"
        }
      ]
    },
    {
      id: "c2-3",
      numero: "2.3",
      titulo: "Soma e subtração de vetores",
      resumo: "Regra do polígono, método das componentes e distância entre pontos.",
      secoes: [
        {
          titulo: "Soma gráfica",
          html:
            "<p>Para somar <span class=\"math\"><span class=\"vec\">A</span></span> e <span class=\"math\"><span class=\"vec\">B</span></span> " +
            "coloca-se a origem de um na extremidade do outro (regra do polígono); a resultante vai da origem do primeiro " +
            "à extremidade do último. Equivalentemente, pela regra do paralelogramo.</p>" +
            "<p>A <strong>subtracção</strong> <span class=\"math\"><span class=\"vec\">A</span> − <span class=\"vec\">B</span></span> " +
            "é a soma de <span class=\"math\"><span class=\"vec\">A</span></span> com <span class=\"math\">−<span class=\"vec\">B</span></span> " +
            "(o vetor de sentido contrário).</p>" +
            "<div class=\"callout tip\"><span class=\"ci\">💡</span><div><p>A soma de vetores é <strong>comutativa</strong> " +
            "(<span class=\"math\"><span class=\"vec\">A</span>+<span class=\"vec\">B</span> = <span class=\"vec\">B</span>+<span class=\"vec\">A</span></span>) " +
            "mas o módulo da soma <em>não</em> é a soma dos módulos: <span class=\"math\">|<span class=\"vec\">A</span>+<span class=\"vec\">B</span>| ≤ |<span class=\"vec\">A</span>| + |<span class=\"vec\">B</span>|</span> " +
            "(desigualdade triangular).</p></div></div>",
          figura: FIG.soma()
        },
        {
          titulo: "Método das componentes",
          html:
            "<p>É o método à prova de erros: decompõe-se tudo em <span class=\"math\"><span class=\"vec\">i</span>, <span class=\"vec\">j</span>, <span class=\"vec\">k</span></span> " +
            "e somam-se as componentes homólogas.</p>" +
            "<p>Se <span class=\"math\"><span class=\"vec\">D</span> = <span class=\"vec\">A</span> + <span class=\"vec\">B</span> + <span class=\"vec\">C</span></span>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">D<sub>x</sub> = A<sub>x</sub> + B<sub>x</sub> + C<sub>x</sub>, &nbsp; D<sub>y</sub> = A<sub>y</sub> + B<sub>y</sub> + C<sub>y</sub>, &nbsp; D<sub>z</sub> = A<sub>z</sub> + B<sub>z</sub> + C<sub>z</sub></p>"
        },
        {
          titulo: "Dois vetores são iguais se…",
          html:
            "<p><span class=\"math\"><span class=\"vec\">A</span> = <span class=\"vec\">B</span></span> se e só se " +
            "<span class=\"math\">A<sub>x</sub> = B<sub>x</sub></span>, <span class=\"math\">A<sub>y</sub> = B<sub>y</sub></span> e " +
            "<span class=\"math\">A<sub>z</sub> = B<sub>z</sub></span>. Um vetor é <strong>nulo</strong> quando todas as componente são nulas.</p>" +
            "<p>A <strong>distância</strong> entre dois pontos P(x₁, y₁, z₁) e Q(x₂, y₂, z₂) é o módulo do vetor <span class=\"math\"><span class=\"vec\">PQ</span></span>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">d = √((x₂−x₁)<sup>2</sup> + (y₂−y₁)<sup>2</sup> + (z₂−z₁)<sup>2</sup>)</p>"
        },
        {
          titulo: "Multiplicação por um escalar",
          html:
            "<p><span class=\"math\"><span class=\"vec\">A</span> = a<span class=\"vec\">F</span></span> tem:</p>" +
            "<ul><li>módulo <span class=\"math\">|a|·F</span>;</li>" +
            "<li>a direção de <span class=\"math\"><span class=\"vec\">F</span></span>;</li>" +
            "<li>o sentido de <span class=\"math\"><span class=\"vec\">F</span></span> se <i>a</i> &gt; 0, ou o oposto se <i>a</i> &lt; 0.</li></ul>"
        }
      ],
      formulas: [
        { nome: "Soma por componentes", expr: "D<sub>x</sub> = Σ A<sub>i,x</sub>", onde: "idem para y e z" },
        { nome: "Distância entre pontos", expr: "d = √((x₂−x₁)<sup>2</sup> + (y₂−y₁)<sup>2</sup> + (z₂−z₁)<sup>2</sup>)", onde: "espaço 3D" },
        { nome: "Desigualdade triangular", expr: "|<span class=\"vec\">A</span>+<span class=\"vec\">B</span>| ≤ A + B", onde: "igualdade só se paralelos" },
        { nome: "Vetor por escalar", expr: "<span class=\"vec\">A</span> = a <span class=\"vec\">F</span> ⇒ A = |a| F", onde: "sentido invertido se a < 0" }
      ],
      exemplos: [
        {
          titulo: "Percurso em três etapas",
          enunciado:
            "<p>Um caçador anda 6,0 km para norte, 3,0 km para leste e 2,0 km para sul. " +
            "a) Qual a direção do rio que o leva em linha reta ao acampamento? b) A que distância está do acampamento?</p>",
          passos: [
            "Tomar Ox = leste, Oy = norte. Deslocamentos: <span class=\"math\">(0; 6)</span>, <span class=\"math\">(3; 0)</span>, <span class=\"math\">(0; −2)</span>.",
            "Somar: <span class=\"math\"><span class=\"vec\">r</span> = (3; 4) km</span>.",
            "Para voltar ao acampamento precisa do vetor oposto: <span class=\"math\">(−3; −4)</span>, ou seja, 3 km para oeste e 4 km para sul.",
            "Ângulo: <span class=\"math\">tg θ = 3/4 ⇒ θ = 36,9º</span> a oeste do sul: direção <strong>S 36,9º O</strong>.",
            "Distância: <span class=\"math\">d = √(3² + 4²) = 5,0 km</span>."
          ],
          resultado: "<span class=\"math\">d = 5,0 km</span>; direção S 36,9º O"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Um explorador anda 100 m para este, depois 50 m na direção N 30º O e por fim 150 m na direção S 45º O. " +
            "Após um quarto movimento não descrito encontra-se no ponto de partida. Caracteriza esse último deslocamento.</p>",
          solucao:
            "<p>Componentes (x = este, y = norte):</p>" +
            "<ul><li><span class=\"math\"><span class=\"vec\">d</span><sub>1</sub> = (100; 0)</span></li>" +
            "<li><span class=\"math\"><span class=\"vec\">d</span><sub>2</sub> = (−50 sen30º; 50 cos30º) = (−25; 43,3)</span></li>" +
            "<li><span class=\"math\"><span class=\"vec\">d</span><sub>3</sub> = (−150 cos45º; −150 sen45º) = (−106,1; −106,1)</span></li></ul>" +
            "<p>Soma dos três: <span class=\"math\">(−31,1; −62,8)</span> m.</p>" +
            "<p>Para regressar à origem, o quarto deslocamento é o oposto: " +
            "<span class=\"math\"><span class=\"vec\">d</span><sub>4</sub> = (31,1; 62,8) m = 31,1<span class=\"vec\">i</span> + 62,8<span class=\"vec\">j</span></span>.</p>" +
            "<p>Módulo: <span class=\"math\">√(31,1² + 62,8²) = 70,0 m</span>. " +
            "Ângulo com o norte: <span class=\"math\">arctg(31,1/62,8) = 26,3º</span> ⇒ <strong>N 26,3º E</strong> " +
            "(equivalente a 63,7º a contar do eixo +x, que é a convenção usada na ficha).</p>",
          fonte: "Ficha F1 — prob. 2.2"
        },
        {
          nivel: "Básico",
          enunciado:
            "<p>Três vetores fecham um triângulo, dando soma nula. Se invertermos o sentido de um deles, a soma vectorial dos três vetores:</p>" +
            "<p>A — será sempre diferente de zero. B — será sempre nula. C — pode ser zero se os módulos forem convenientes. " +
            "D — pode ser zero se os módulos e ângulos forem convenientes. E — nenhuma das respostas.</p>",
          solucao:
            "<p>Se <span class=\"math\"><span class=\"vec\">A</span> + <span class=\"vec\">B</span> + <span class=\"vec\">C</span> = 0</span>, então " +
            "<span class=\"math\"><span class=\"vec\">C</span> = −(<span class=\"vec\">A</span> + <span class=\"vec\">B</span>)</span>. " +
            "Invertendo <span class=\"math\"><span class=\"vec\">C</span></span> a nova soma é " +
            "<span class=\"math\"><span class=\"vec\">A</span> + <span class=\"vec\">B</span> − <span class=\"vec\">C</span> = <span class=\"vec\">A</span> + <span class=\"vec\">B</span> + (<span class=\"vec\">A</span> + <span class=\"vec\">B</span>) = 2(<span class=\"vec\">A</span>+<span class=\"vec\">B</span>) = −2<span class=\"vec\">C</span></span>.</p>" +
            "<p>Como o triângulo é fechado, nenhum vetor é nulo (senão não haveria triângulo), logo o módulo é " +
            "<span class=\"math\">2C ≠ 0</span>. A soma é <strong>sempre diferente de zero</strong>.</p>" +
            "<div class=\"result-line\"><b>Resposta</b><span>A</span></div>",
          fonte: "Ficha F1 — prob. 2.3"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Dados <span class=\"math\"><span class=\"vec\">A</span> = 3<span class=\"vec\">i</span> − 2<span class=\"vec\">j</span> − <span class=\"vec\">k</span></span> e " +
            "<span class=\"math\"><span class=\"vec\">B</span> = <span class=\"vec\">i</span> + 2<span class=\"vec\">j</span> − 3<span class=\"vec\">k</span></span>, determina: " +
            "a) <span class=\"math\">−<span class=\"vec\">B</span></span> e <span class=\"math\">2<span class=\"vec\">B</span></span> com os módulos; " +
            "b) <span class=\"math\"><span class=\"vec\">A</span> − <span class=\"vec\">B</span></span> e " +
            "<span class=\"math\"><span class=\"vec\">A</span> + <span class=\"vec\">B</span></span> com os módulos; compara com <span class=\"math\">||A|−|B||</span> e <span class=\"math\">|A|+|B|</span>.</p>",
          solucao:
            "<p><span class=\"math\">|<span class=\"vec\">A</span>| = √(9+4+1) = 3,74</span>; <span class=\"math\">|<span class=\"vec\">B</span>| = √(1+4+9) = 3,74</span>.</p>" +
            "<p>a) <span class=\"math\">−<span class=\"vec\">B</span> = −<span class=\"vec\">i</span> − 2<span class=\"vec\">j</span> + 3<span class=\"vec\">k</span></span>, módulo 3,74. " +
            "<span class=\"math\">2<span class=\"vec\">B</span> = 2<span class=\"vec\">i</span> + 4<span class=\"vec\">j</span> − 6<span class=\"vec\">k</span></span>, módulo 7,48.</p>" +
            "<p>b) <span class=\"math\"><span class=\"vec\">A</span> − <span class=\"vec\">B</span> = 2<span class=\"vec\">i</span> − 4<span class=\"vec\">j</span> + 2<span class=\"vec\">k</span></span>, " +
            "módulo <span class=\"math\">√(4+16+4) = 4,90</span>.</p>" +
            "<p><span class=\"math\"><span class=\"vec\">A</span> + <span class=\"vec\">B</span> = 4<span class=\"vec\">i</span> − 4<span class=\"vec\">k</span></span>, " +
            "módulo <span class=\"math\">√(16+16) = 5,66</span>.</p>" +
            "<p>Comparação: <span class=\"math\">|<span class=\"vec\">A</span>| − |<span class=\"vec\">B</span>| = 0</span> mas " +
            "<span class=\"math\">|<span class=\"vec\">A</span>−<span class=\"vec\">B</span>| = 4,90</span>; " +
            "<span class=\"math\">|<span class=\"vec\">A</span>| + |<span class=\"vec\">B</span>| = 7,48</span> mas " +
            "<span class=\"math\">|<span class=\"vec\">A</span>+<span class=\"vec\">B</span>| = 5,66</span>.</p>" +
            "<p><strong>Comentário:</strong> o módulo da soma só iguala a soma dos módulos quando os vetores são paralelos; " +
            "aqui os módulos são iguais e os vetores não são paralelos, pelo que a diferença não é nula.</p>",
          fonte: "Ficha F1 — prob. 2.6 a) b)"
        },
        {
          nivel: "Básico",
          enunciado: "<p>Calcula a distância entre os pontos de coordenadas (6, 8, 10) e (−4, 4, 10).</p>",
          solucao:
            "<p><span class=\"math\">d = √((−4−6)² + (4−8)² + (10−10)²) = √(100 + 16 + 0) = √116 = 10,8</span></p>" +
            "<p>As unidades são as das coordenadas (metros, se assim forem dadas).</p>",
          fonte: "Ficha F1 — prob. 2.7"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Três forças concorrentes atuam sobre um ponto: <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub> = 20 N</span> segundo Ox, " +
            "<span class=\"math\"><span class=\"vec\">F</span><sub>2</sub> = 25 N</span> a 120º de Ox e " +
            "<span class=\"math\"><span class=\"vec\">F</span><sub>3</sub> = 15 N</span> a 250º de Ox. " +
            "Determina o módulo e a direção da resultante.</p>",
          solucao:
            "<p>Componentes:</p>" +
            "<ul><li><span class=\"math\"><span class=\"vec\">F</span><sub>1</sub> = (20,00; 0)</span></li>" +
            "<li><span class=\"math\"><span class=\"vec\">F</span><sub>2</sub> = (25cos120º; 25sen120º) = (−12,50; 21,65)</span></li>" +
            "<li><span class=\"math\"><span class=\"vec\">F</span><sub>3</sub> = (15cos250º; 15sen250º) = (−5,13; −14,10)</span></li></ul>" +
            "<p>Soma: <span class=\"math\">R<sub>x</sub> = 2,37 N</span>, <span class=\"math\">R<sub>y</sub> = 7,55 N</span>.</p>" +
            "<p><span class=\"math\">R = √(2,37² + 7,55²) = 7,91 N</span>; " +
            "<span class=\"math\">θ = arctg(7,55/2,37) = 72,6º</span> (1.º quadrante).</p>" +
            "<div class=\"result-line\"><b>Resultado</b><span>R ≈ 7,9 N a 72,6º de Ox</span></div>" +
            "<p>Nota que a resultante é muito menor que a soma dos módulos (60 N): as forças cancelam-se quase totalmente.</p>",
          fonte: "Ficha F1 — prob. 2.9 (enunciado adaptado: figura descrita em texto)"
        }
      ]
    },
    {
      id: "c2-4",
      numero: "2.4",
      titulo: "Produto escalar e produto vetorial",
      resumo: "Trabalho, ângulos e momentos: as duas multiplicações entre vetores.",
      secoes: [
        {
          titulo: "Produto escalar",
          html:
            "<p>O produto escalar de <span class=\"math\"><span class=\"vec\">A</span></span> e <span class=\"math\"><span class=\"vec\">B</span></span> " +
            "é o escalar obtido multiplicando o módulo de um pela projeção do outro sobre ele:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">A</span> · <span class=\"vec\">B</span> = A B cos θ = A<sub>x</sub>B<sub>x</sub> + A<sub>y</sub>B<sub>y</sub> + A<sub>z</sub>B<sub>z</sub></p>" +
            "<p>Propriedades: comutativo; distributivo; <span class=\"math\"><span class=\"vec\">A</span>·<span class=\"vec\">A</span> = A<sup>2</sup></span>. " +
            "Se <span class=\"math\"><span class=\"vec\">A</span> ⊥ <span class=\"vec\">B</span></span> então o produto escalar é zero.</p>" +
            "<p><strong>Interpretação:</strong> o produto escalar mede “quanto de um vetor está na direção do outro”. " +
            "É por isso que o trabalho é <span class=\"math\">W = <span class=\"vec\">F</span>·<span class=\"vec\">d</span></span>.</p>"
        },
        {
          titulo: "Produto vetorial",
          html:
            "<p>O produto vetorial é um <em>vetor</em>:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">C</span> = <span class=\"vec\">A</span> × <span class=\"vec\">B</span>, &nbsp; C = A B sen θ</p>" +
            "<ul>" +
            "<li><strong>Direção</strong>: perpendicular ao plano de <span class=\"math\"><span class=\"vec\">A</span></span> e <span class=\"math\"><span class=\"vec\">B</span></span>;</li>" +
            "<li><strong>Sentido</strong>: regra da mão direita;</li>" +
            "<li><strong>Módulo</strong>: área do paralelogramo definido pelos dois vetores.</li>" +
            "</ul>" +
            "<p>Por determinante:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:18px\"><span class=\"vec\">A</span> × <span class=\"vec\">B</span> = (A<sub>y</sub>B<sub>z</sub> − A<sub>z</sub>B<sub>y</sub>)<span class=\"vec\">i</span> − (A<sub>x</sub>B<sub>z</sub> − A<sub>z</sub>B<sub>x</sub>)<span class=\"vec\">j</span> + (A<sub>x</sub>B<sub>y</sub> − A<sub>y</sub>B<sub>x</sub>)<span class=\"vec\">k</span></p>" +
            "<p>Propriedades: <strong>anticomutativo</strong> (<span class=\"math\"><span class=\"vec\">A</span>×<span class=\"vec\">B</span> = −<span class=\"vec\">B</span>×<span class=\"vec\">A</span></span>); " +
            "distributivo; <span class=\"math\"><span class=\"vec\">A</span>×<span class=\"vec\">A</span> = 0</span>; paralelos ⇒ produto nulo.</p>"
        },
        {
          titulo: "Produtos dos versores",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Produto escalar</th><th>Produto vetorial</th></tr></thead><tbody>" +
            "<tr><td class=\"math\">i·i = j·j = k·k = 1</td><td class=\"math\">i×i = j×j = k×k = 0</td></tr>" +
            "<tr><td class=\"math\">i·j = i·k = j·k = 0</td><td class=\"math\">i×j = k, j×k = i, k×i = j</td></tr>" +
            "<tr><td>—</td><td class=\"math\">j×i = −k, k×j = −i, i×k = −j</td></tr>" +
            "</tbody></table></div>"
        },
        {
          titulo: "Para que servem em mecânica",
          html:
            "<ul>" +
            "<li><strong>Ângulo entre vetores:</strong> <span class=\"math\">cos θ = (<span class=\"vec\">A</span>·<span class=\"vec\">B</span>)/(AB)</span>.</li>" +
            "<li><strong>Projeção</strong> de <span class=\"math\"><span class=\"vec\">B</span></span> sobre <span class=\"math\"><span class=\"vec\">A</span></span>: " +
            "<span class=\"math\">(<span class=\"vec\">A</span>·<span class=\"vec\">B</span>/A<sup>2</sup>)<span class=\"vec\">A</span></span>.</li>" +
            "<li><strong>Momento de uma força</strong>: <span class=\"math\"><span class=\"vec\">τ</span> = <span class=\"vec\">r</span> × <span class=\"vec\">F</span></span>.</li>" +
            "<li><strong>Momento angular</strong>: <span class=\"math\"><span class=\"vec\">L</span> = <span class=\"vec\">r</span> × <span class=\"vec\">p</span></span>.</li>" +
            "</ul>"
        }
      ],
      formulas: [
        { nome: "Produto escalar", expr: "<span class=\"vec\">A</span>·<span class=\"vec\">B</span> = AB cos θ", onde: "resultado escalar (J, se força × deslocamento)" },
        { nome: "Produto escalar por componentes", expr: "A<sub>x</sub>B<sub>x</sub> + A<sub>y</sub>B<sub>y</sub> + A<sub>z</sub>B<sub>z</sub>", onde: "" },
        { nome: "Ângulo entre vetores", expr: "cos θ = <span class=\"frac\"><span class=\"num\"><span class=\"vec\">A</span>·<span class=\"vec\">B</span></span><span class=\"den\">AB</span></span>", onde: "" },
        { nome: "Produto vetorial", expr: "|<span class=\"vec\">A</span>×<span class=\"vec\">B</span>| = AB sen θ", onde: "direção ⊥ ao plano, regra da mão direita" },
        { nome: "Projeção de B sobre A", expr: "<span class=\"vec\">P</span> = <span class=\"frac\"><span class=\"num\"><span class=\"vec\">A</span>·<span class=\"vec\">B</span></span><span class=\"den\">A<sup>2</sup></span></span> <span class=\"vec\">A</span>", onde: "componente vetorial" }
      ],
      exemplos: [
        {
          titulo: "Ângulo entre dois vetores",
          enunciado: "<p>Determina o ângulo entre <span class=\"math\"><span class=\"vec\">A</span> = 3<span class=\"vec\">i</span> + 4<span class=\"vec\">j</span> + 5<span class=\"vec\">k</span></span> e <span class=\"math\"><span class=\"vec\">B</span> = 3<span class=\"vec\">i</span> + 4<span class=\"vec\">j</span> − 5<span class=\"vec\">k</span></span> pelo produto escalar.</p>",
          passos: [
            "<span class=\"math\"><span class=\"vec\">A</span>·<span class=\"vec\">B</span> = 9 + 16 − 25 = 0</span>.",
            "Como o produto escalar é nulo e nenhum dos vetores é nulo, <span class=\"math\">cos θ = 0</span>.",
            "<span class=\"math\">θ = 90º</span>."
          ],
          resultado: "<span class=\"math\">θ = 90º</span> (vetores perpendiculares)"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Com <span class=\"math\"><span class=\"vec\">A</span> = 3<span class=\"vec\">i</span> − 2<span class=\"vec\">j</span> − <span class=\"vec\">k</span></span> e " +
            "<span class=\"math\"><span class=\"vec\">B</span> = <span class=\"vec\">i</span> + 2<span class=\"vec\">j</span> − 3<span class=\"vec\">k</span></span>, determina: " +
            "a) os versores <span class=\"math\">Â</span> e <span class=\"math\">B̂</span>, e o versor de " +
            "<span class=\"math\"><span class=\"vec\">A</span> − <span class=\"vec\">B</span></span>; b) <span class=\"math\"><span class=\"vec\">A</span>·<span class=\"vec\">B</span></span>, " +
            "<span class=\"math\">(2<span class=\"vec\">A</span>)·<span class=\"vec\">B</span></span> e o ângulo entre os vetores.</p>",
          solucao:
            "<p>Módulos: <span class=\"math\">|<span class=\"vec\">A</span>| = |<span class=\"vec\">B</span>| = √14 = 3,742</span>.</p>" +
            "<p>a) <span class=\"math\">Â = (3<span class=\"vec\">i</span> − 2<span class=\"vec\">j</span> − <span class=\"vec\">k</span>)/√14</span>; " +
            "<span class=\"math\">B̂ = (<span class=\"vec\">i</span> + 2<span class=\"vec\">j</span> − 3<span class=\"vec\">k</span>)/√14</span>.</p>" +
            "<p><span class=\"math\"><span class=\"vec\">A</span> − <span class=\"vec\">B</span> = 2<span class=\"vec\">i</span> − 4<span class=\"vec\">j</span> + 2<span class=\"vec\">k</span></span>, " +
            "módulo <span class=\"math\">2√6 = 4,899</span>, logo o versor é <span class=\"math\">(2<span class=\"vec\">i</span> − 4<span class=\"vec\">j</span> + 2<span class=\"vec\">k</span>)/4,899</span>.</p>" +
            "<p>b) <span class=\"math\"><span class=\"vec\">A</span>·<span class=\"vec\">B</span> = 3 − 4 + 3 = 2</span>; " +
            "<span class=\"math\">(2<span class=\"vec\">A</span>)·<span class=\"vec\">B</span> = 2(<span class=\"vec\">A</span>·<span class=\"vec\">B</span>) = 4</span>.</p>" +
            "<p><span class=\"math\">cos θ = 2/14 = 0,1429 ⇒ θ = 81,8º</span>.</p>",
          fonte: "Ficha F1 — prob. 2.6 c) d)"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Determina o vetor projeção de <span class=\"math\"><span class=\"vec\">B</span></span> sobre a direção de " +
            "<span class=\"math\"><span class=\"vec\">A</span></span> e o de <span class=\"math\"><span class=\"vec\">A</span></span> " +
            "sobre a direção de <span class=\"math\"><span class=\"vec\">B</span></span>, para os vetores do exercício anterior.</p>",
          solucao:
            "<p>Projeção de <span class=\"math\"><span class=\"vec\">B</span></span> sobre <span class=\"math\"><span class=\"vec\">A</span></span>:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><span class=\"vec\">P</span><sub>B→A</sub> = <span class=\"frac\"><span class=\"num\">2</span><span class=\"den\">14</span></span>(3<span class=\"vec\">i</span> − 2<span class=\"vec\">j</span> − <span class=\"vec\">k</span>) = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">7</span></span>(3<span class=\"vec\">i</span> − 2<span class=\"vec\">j</span> − <span class=\"vec\">k</span>)</p>" +
            "<p>Projeção de <span class=\"math\"><span class=\"vec\">A</span></span> sobre <span class=\"math\"><span class=\"vec\">B</span></span>:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><span class=\"vec\">P</span><sub>A→B</sub> = <span class=\"frac\"><span class=\"num\">2</span><span class=\"den\">14</span></span>(<span class=\"vec\">i</span> + 2<span class=\"vec\">j</span> − 3<span class=\"vec\">k</span>) = <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">7</span></span>(<span class=\"vec\">i</span> + 2<span class=\"vec\">j</span> − 3<span class=\"vec\">k</span>)</p>" +
            "<p>Ambas têm módulo <span class=\"math\">2/√14 = 0,535</span>, como esperado: é a mesma projeção escalar vista dos dois lados.</p>",
          fonte: "Ficha F1 — prob. 2.6 e)"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Para os mesmos vetores, calcula <span class=\"math\"><span class=\"vec\">A</span>×<span class=\"vec\">B</span></span> e " +
            "<span class=\"math\"><span class=\"vec\">B</span>×<span class=\"vec\">A</span></span>. Compara e comenta.</p>",
          solucao:
            "<p>Por determinante:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><span class=\"vec\">A</span>×<span class=\"vec\">B</span> = [(−2)(−3) − (−1)(2)]<span class=\"vec\">i</span> − [(3)(−3) − (−1)(1)]<span class=\"vec\">j</span> + [(3)(2) − (−2)(1)]<span class=\"vec\">k</span></p>" +
            "<p><span class=\"math\">= (6 + 2)<span class=\"vec\">i</span> − (−9 + 1)<span class=\"vec\">j</span> + (6 + 2)<span class=\"vec\">k</span> = 8<span class=\"vec\">i</span> + 8<span class=\"vec\">j</span> + 8<span class=\"vec\">k</span></span></p>" +
            "<p><span class=\"math\"><span class=\"vec\">B</span>×<span class=\"vec\">A</span> = −8<span class=\"vec\">i</span> − 8<span class=\"vec\">j</span> − 8<span class=\"vec\">k</span></span></p>" +
            "<p><strong>Comentário:</strong> os dois produtos têm o mesmo módulo <span class=\"math\">8√3 = 13,86</span> (área do paralelogramo) " +
            "e sentidos opostos — evidencia da propriedade anticomutativa.</p>" +
            "<p>Verificação do módulo: <span class=\"math\">AB sen θ = 3,742 × 3,742 × sen 81,8º = 14 × 0,990 = 13,86 ✓</span></p>",
          fonte: "Ficha F1 — prob. 2.6 f)"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Calcula o ângulo entre <span class=\"math\"><span class=\"vec\">A</span> = 3<span class=\"vec\">i</span> + 4<span class=\"vec\">j</span> + 5<span class=\"vec\">k</span></span> e " +
            "<span class=\"math\"><span class=\"vec\">B</span> = 3<span class=\"vec\">i</span> + 4<span class=\"vec\">j</span> − 5<span class=\"vec\">k</span></span>, " +
            "a) pelo produto escalar; b) pelo produto vetorial.</p>",
          solucao:
            "<p>a) <span class=\"math\"><span class=\"vec\">A</span>·<span class=\"vec\">B</span> = 9 + 16 − 25 = 0 ⇒ cos θ = 0 ⇒ θ = 90º</span>.</p>" +
            "<p>b) <span class=\"math\"><span class=\"vec\">A</span>×<span class=\"vec\">B</span> = (4(−5) − 5(4))<span class=\"vec\">i</span> − (3(−5) − 5(3))<span class=\"vec\">j</span> + (3(4) − 4(3))<span class=\"vec\">k</span> = −40<span class=\"vec\">i</span> + 30<span class=\"vec\">j</span></span></p>" +
            "<p>Módulo: <span class=\"math\">√(1600 + 900) = 50</span>. Também <span class=\"math\">A = B = √50 = 7,07</span>. " +
            "Logo <span class=\"math\">sen θ = 50/(7,07 × 7,07) = 1 ⇒ θ = 90º</span>.</p>" +
            "<p>Os dois métodos concordam: os vetores são perpendiculares.</p>",
          fonte: "Ficha F1 — prob. 2.8"
        }
      ]
    }
  ]
});
