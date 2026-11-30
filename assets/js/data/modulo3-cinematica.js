window.CURSO = window.CURSO || [];
window.CURSO.push({
  id: "m3",
  numero: "3",
  titulo: "Cinemática da Partícula",
  subtitulo: "Descrever o movimento sem perguntar pelas causas: posição, velocidade, aceleração.",
  icone: "🏃",
  capitulos: [
    {
      id: "c3-1",
      numero: "3.1",
      titulo: "Posição, deslocamento e velocidade",
      resumo: "A diferença entre o espaço percorrido e o deslocamento — e entre velocidade média e instantânea.",
      secoes: [
        {
          titulo: "Referencial e posição",
          html:
            "<p>Todo o movimento é relativo: para descrever a posição de uma partícula é preciso um <strong>referencial</strong> " +
            "(um sistema de eixos com origem e um relógio). A <strong>posição</strong> <span class=\"math\"><i>x</i>(<i>t</i>)</span> é a coordenada " +
            "medida nesse referencial, e pode ser positiva ou negativa.</p>" +
            "<p>A <strong>trajetória</strong> é o conjunto de posições ocupadas. Neste capítulo tratamos sobretudo de " +
            "movimento <em>retilíneo</em>, em que a trajetória é uma reta.</p>"
        },
        {
          titulo: "Deslocamento ≠ distância percorrida",
          html:
            "<ul>" +
            "<li><strong>Deslocamento</strong> <span class=\"math\">Δ<i>x</i> = <i>x</i><sub>f</sub> − <i>x</i><sub>i</sub></span>: " +
            "variação da posição. Pode ser negativo.</li>" +
            "<li><strong>Distância percorrida</strong> <i>d</i>: comprimento total do caminho. É sempre ≥ 0 e " +
            "nunca diminui.</li>" +
            "</ul>" +
            "<p>Se vais de casa à escola (1 km) e voltas, o deslocamento é <strong>zero</strong>, mas a distância percorrida " +
            "é <strong>2 km</strong>. Num movimento sem inversão de sentido, coincidem.</p>" +
            "<div class=\"callout tip\"><span class=\"ci\">💡</span><div><p>Para calcular a distância percorrida quando há " +
            "inversão de sentido: (1) encontrar os instantes em que <i>v</i> = 0; (2) somar os <strong>módulos</strong> dos " +
            "deslocamentos de cada troço.</p></div></div>"
        },
        {
          titulo: "Velocidade média e velocidade instantânea",
          html:
            "<p><strong>Velocidade média</strong> num intervalo:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>v</i><sub>m</sub> = <span class=\"frac\"><span class=\"num\">Δ<i>x</i></span><span class=\"den\">Δ<i>t</i></span></span> = <span class=\"frac\"><span class=\"num\"><i>x</i><sub>2</sub> − <i>x</i><sub>1</sub></span><span class=\"den\"><i>t</i><sub>2</sub> − <i>t</i><sub>1</sub></span></span></p>" +
            "<p><strong>Velocidade instantânea</strong> é o limite quando o intervalo tende para zero — a <em>derivada</em> da posição:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>v</i>(<i>t</i>) = <span class=\"frac\"><span class=\"num\">d<i>x</i></span><span class=\"den\">d<i>t</i></span></span></p>" +
            "<p>Geometricamente, é o <strong>declive da tangente</strong> ao gráfico <span class=\"math\"><i>x</i>(<i>t</i>)</span> " +
            "no instante considerado. A velocidade média é o declive da <em>corda</em> entre dois pontos.</p>"
        },
        {
          titulo: "Sinal da velocidade = sentido do movimento",
          html:
            "<p>Em movimento retilíneo: <i>v</i> &gt; 0 → movimento no sentido positivo do eixo; <i>v</i> &lt; 0 → sentido negativo. " +
            "O <strong>módulo</strong> da velocidade (rapidez) é sempre positivo e não indica sentido.</p>" +
            "<p>Unidade SI: <span class=\"math\">m·s<sup>-1</sup></span> (m/s).</p>"
        }
      ],
      formulas: [
        { nome: "Deslocamento", expr: "Δ<i>x</i> = <i>x</i><sub>f</sub> − <i>x</i><sub>i</sub>", onde: "pode ser negativo" },
        { nome: "Velocidade média", expr: "<i>v</i><sub>m</sub> = <span class=\"frac\"><span class=\"num\">Δ<i>x</i></span><span class=\"den\">Δ<i>t</i></span></span>", onde: "m/s" },
        { nome: "Velocidade instantânea", expr: "<i>v</i> = <span class=\"frac\"><span class=\"num\">d<i>x</i></span><span class=\"den\">d<i>t</i></span></span>", onde: "declive da tangente a x(t)" },
        { nome: "Distância percorrida", expr: "d = Σ |Δ<i>x</i><sub>i</sub>|", onde: "somar troços entre inversões de sentido" }
      ],
      exemplos: [
        {
          titulo: "Velocidade média com uma paragem",
          enunciado:
            "<p>Um ciclista percorre 3,0 km em 10 min, para 2,0 min e percorre mais 1,0 km em 4,0 min. " +
            "Determina a velocidade média do percurso total e a distância percorrida.</p>",
          passos: [
            "Distância total: <span class=\"math\">d = 3,0 + 1,0 = 4,0 km = 4000 m</span>.",
            "Tempo total: <span class=\"math\">10 + 2 + 4 = 16 min = 960 s</span>.",
            "<span class=\"math\"><i>v</i><sub>m</sub> = 4000/960 = 4,17 m/s</span> (≈ 15 km/h).",
            "Note-se que a paragem conta para o tempo, mas não para a distância — é isso que baixa a velocidade média."
          ],
          resultado: "<span class=\"math\"><i>v</i><sub>m</sub> ≈ 4,2 m/s</span> (15 km/h); <i>d</i> = 4,0 km"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Uma partícula move-se ao longo de Ox segundo <span class=\"math\"><i>x</i> = 5<i>t</i><sup>2</sup> + 1</span> (SI). Calcula: " +
            "a) a velocidade média no intervalo [2, 3] s; b) a velocidade instantânea em <i>t</i> = 2 s.</p>",
          solucao:
            "<p>a) <span class=\"math\"><i>x</i>(2) = 5(4) + 1 = 21 m</span>; <span class=\"math\"><i>x</i>(3) = 5(9) + 1 = 46 m</span>.</p>" +
            "<p><span class=\"math\"><i>v</i><sub>m</sub> = (46 − 21)/(3 − 2) = 25 m/s</span>.</p>" +
            "<p>b) Derivando: <span class=\"math\"><i>v</i>(<i>t</i>) = d<i>x</i>/d<i>t</i> = 10<i>t</i></span>, logo " +
            "<span class=\"math\"><i>v</i>(2) = 20 m/s</span>.</p>" +
            "<p><em>Interpretação:</em> a velocidade instantânea em <i>t</i> = 2 s (20 m/s) é menor que a média no intervalo " +
            "seguinte (25 m/s) porque o movimento está a acelerar.</p>",
          fonte: "Ficha F2 — prob. 3"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Uma partícula tem <span class=\"math\"><i>x</i>(<i>t</i>) = <i>t</i><sup>3</sup> − 6<i>t</i><sup>2</sup> + 9<i>t</i></span> (SI). " +
            "Calcula a velocidade média em [0, 4] s e a distância percorrida nesse intervalo.</p>",
          solucao:
            "<p><span class=\"math\"><i>x</i>(0) = 0</span>; <span class=\"math\"><i>x</i>(4) = 64 − 96 + 36 = 4 m</span>. " +
            "Logo <span class=\"math\"><i>v</i><sub>m</sub> = 4/4 = 1,0 m/s</span>.</p>" +
            "<p>Derivada: <span class=\"math\"><i>v</i> = 3<i>t</i><sup>2</sup> − 12<i>t</i> + 9 = 3(<i>t</i>−1)(<i>t</i>−3)</span> — " +
            "anula-se em <i>t</i> = 1 s e <i>t</i> = 3 s (há inversão de sentido).</p>" +
            "<p>Posições: <span class=\"math\"><i>x</i>(1) = 4 m</span>; <span class=\"math\"><i>x</i>(3) = 0 m</span>; <span class=\"math\"><i>x</i>(4) = 4 m</span>.</p>" +
            "<p>Distância: <span class=\"math\">|4 − 0| + |0 − 4| + |4 − 0| = 4 + 4 + 4 = 12 m</span>.</p>" +
            "<p>O deslocamento foi apenas 4 m, mas o corpo andou 12 m — porque foi e voltou.</p>",
          fonte: "Elaborado a partir das fichas de cinemática"
        }
      ]
    },
    {
      id: "c3-2",
      numero: "3.2",
      titulo: "Aceleração; MRU e MRUV",
      resumo: "As quatro equações que resolvem quase todos os problemas de movimento retilíneo.",
      secoes: [
        {
          titulo: "Aceleração",
          html:
            "<p>A aceleração mede a rapidez com que a velocidade muda:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>a</i><sub>m</sub> = <span class=\"frac\"><span class=\"num\">Δ<i>v</i></span><span class=\"den\">Δ<i>t</i></span></span>, &nbsp; <i>a</i>(<i>t</i>) = <span class=\"frac\"><span class=\"num\">d<i>v</i></span><span class=\"den\">d<i>t</i></span></span> = <span class=\"frac\"><span class=\"num\">d<sup>2</sup><i>x</i></span><span class=\"den\">d<i>t</i><sup>2</sup></span></span></p>" +
            "<p>Unidade SI: m/s². O sinal de <i>a</i> indica o sentido da variação de velocidade, não o sentido do movimento.</p>" +
            "<div class=\"table-scroll\"><table><thead><tr><th><i>v</i></th><th><i>a</i></th><th>Efeito</th></tr></thead><tbody>" +
            "<tr><td>+</td><td>+</td><td>acelera no sentido positivo</td></tr>" +
            "<tr><td>+</td><td>−</td><td><strong>retarda</strong> (travagem)</td></tr>" +
            "<tr><td>−</td><td>−</td><td>acelera no sentido negativo</td></tr>" +
            "<tr><td>−</td><td>+</td><td><strong>retarda</strong></td></tr>" +
            "</tbody></table></div>"
        },
        {
          titulo: "Movimento retilíneo uniforme (MRU)",
          html:
            "<p><i>a</i> = 0 e <i>v</i> constante:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>x</i>(<i>t</i>) = <i>x</i><sub>0</sub> + <i>v</i><i>t</i></p>" +
            "<p>O gráfico <i>x</i>(<i>t</i>) é uma reta cujo declive é a velocidade.</p>"
        },
        {
          titulo: "Movimento retilíneo uniformemente variado (MRUV)",
          html:
            "<p><i>a</i> constante e ≠ 0:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>v</i>(<i>t</i>) = <i>v</i><sub>0</sub> + <i>a</i><i>t</i></p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>x</i>(<i>t</i>) = <i>x</i><sub>0</sub> + <i>v</i><sub>0</sub><i>t</i> + ½<i>a</i><i>t</i><sup>2</sup></p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>v</i><sup>2</sup> = <i>v</i><sub>0</sub><sup>2</sup> + 2<i>a</i>Δ<i>x</i> &nbsp; (Torricelli)</p>" +
            "<p class=\"math\" style=\"text-align:center\">Δ<i>x</i> = <span class=\"frac\"><span class=\"num\"><i>v</i><sub>0</sub> + <i>v</i></span><span class=\"den\">2</span></span> <i>t</i></p>" +
            "<p>A equação de Torricelli é útil quando <em>não se conhece o tempo</em>.</p>"
        },
        {
          titulo: "Queda livre",
          html:
            "<p>Perto da superfície terrestre, desprezando a resistência do ar, todos os corpos caem com a mesma " +
            "aceleração <span class=\"math\"><i>g</i> ≈ 9,8 m/s²</span> dirigida para baixo. É um MRUV; escolhendo Oy para cima, " +
            "<span class=\"math\"><i>a</i> = −<i>g</i></span>.</p>" +
            "<p>Um corpo largado (v<sub>0</sub> = 0) percorre <span class=\"math\">h = ½<i>g</i><i>t</i><sup>2</sup></span> e atinge " +
            "<span class=\"math\"><i>v</i> = <i>g</i><i>t</i> = √(2<i>g</i><i>h</i>)</span>.</p>"
        }
      ],
      formulas: [
        { nome: "Velocidade (MRUV)", expr: "<i>v</i> = <i>v</i><sub>0</sub> + <i>a</i><i>t</i>", onde: "a constante" },
        { nome: "Posição (MRUV)", expr: "<i>x</i> = <i>x</i><sub>0</sub> + <i>v</i><sub>0</sub><i>t</i> + ½<i>a</i><i>t</i><sup>2</sup>", onde: "" },
        { nome: "Torricelli", expr: "<i>v</i><sup>2</sup> = <i>v</i><sub>0</sub><sup>2</sup> + 2<i>a</i>Δ<i>x</i>", onde: "sem tempo" },
        { nome: "Deslocamento médio", expr: "Δ<i>x</i> = <span class=\"frac\"><span class=\"num\"><i>v</i><sub>0</sub> + <i>v</i></span><span class=\"den\">2</span></span><i>t</i>", onde: "aceleração constante" },
        { nome: "Queda livre", expr: "<i>v</i> = <i>g</i><i>t</i> · <i>h</i> = ½<i>g</i><i>t</i><sup>2</sup>", onde: "largado do repouso, g ≈ 9,8 m/s²" }
      ],
      exemplos: [
        {
          titulo: "Aceleração constante a partir de duas condições",
          enunciado:
            "<p>A aceleração de uma partícula é 6 m/s². Sabe-se que <i>x</i> = −32 m quando <i>t</i> = 0 e que <i>v</i> = −6 m/s quando <i>t</i> = 2 s. " +
            "Determina a velocidade, a posição e a distância total percorrida em <i>t</i> = 5 s.</p>",
          passos: [
            "De <span class=\"math\"><i>v</i> = <i>v</i><sub>0</sub> + <i>a</i><i>t</i></span> em <i>t</i> = 2: <span class=\"math\">−6 = <i>v</i><sub>0</sub> + 6(2) ⇒ <i>v</i><sub>0</sub> = −18 m/s</span>.",
            "Em <i>t</i> = 5: <span class=\"math\"><i>v</i> = −18 + 30 = 12 m/s</span>.",
            "Posição: <span class=\"math\"><i>x</i>(5) = −32 + (−18)(5) + ½(6)(25) = −32 − 90 + 75 = −47 m</span>.",
            "A velocidade anula-se em <span class=\"math\">−18 + 6<i>t</i> = 0 ⇒ <i>t</i> = 3 s</span>. Posição em <i>t</i> = 3: <span class=\"math\">−32 − 54 + 27 = −59 m</span>.",
            "Troço 0→3 s: 27 m (de −32 a −59). Troço 3→5 s: 12 m (de −59 a −47).",
            "Distância total: <span class=\"math\">27 + 12 = 39 m</span>."
          ],
          resultado: "<span class=\"math\"><i>v</i>(5) = 12 m/s</span>; <span class=\"math\"><i>x</i>(5) = −47 m</span>; <span class=\"math\">d = 39 m</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>A aceleração é −2 m/s². Sabendo que <i>v</i> = 8 m/s e <i>x</i> = 0 quando <i>t</i> = 0, determina a velocidade " +
            "e a posição em <i>t</i> = 6 s, e a distância total percorrida desde o instante inicial até <i>t</i> = 6 s.</p>",
          solucao:
            "<p><span class=\"math\"><i>v</i>(6) = 8 − 2(6) = −4 m/s</span>.</p>" +
            "<p><span class=\"math\"><i>x</i>(6) = 0 + 8(6) − ½(2)(36) = 48 − 36 = 12 m</span>.</p>" +
            "<p>A velocidade anula-se em <span class=\"math\"><i>t</i> = 4 s</span>; nesse instante <span class=\"math\"><i>x</i>(4) = 32 − 16 = 16 m</span>.</p>" +
            "<p>Distância: <span class=\"math\">|16 − 0| + |12 − 16| = 16 + 4 = 20 m</span>.</p>" +
            "<p>O corpo afastou-se até 16 m e depois recuou 4 m.</p>",
          fonte: "Ficha F2 — prob. 2"
        },
        {
          nivel: "Básico",
          enunciado:
            "<p>O movimento de um ponto material é <span class=\"math\"><i>x</i> = 2<i>t</i><sup>2</sup> − 8<i>t</i> − 1</span> (SI). " +
            "a) Qual a forma da trajetória? b) Posição inicial? c) Posição quando <i>v</i> = 0? d) Aceleração? e) Caracteriza o movimento.</p>",
          solucao:
            "<p>a) Movimento retilíneo ao longo de Ox (a equação descreve a coordenada; o gráfico <i>x</i>(<i>t</i>) é uma parábola, " +
            "mas a trajetória é uma reta).</p>" +
            "<p>b) <span class=\"math\"><i>x</i>(0) = −1 m</span>.</p>" +
            "<p>c) <span class=\"math\"><i>v</i> = 4<i>t</i> − 8 = 0 ⇒ <i>t</i> = 2 s</span>; <span class=\"math\"><i>x</i>(2) = 8 − 16 − 1 = −9 m</span>.</p>" +
            "<p>d) <span class=\"math\"><i>a</i> = d<i>v</i>/d<i>t</i> = 4 m/s²</span> (constante).</p>" +
            "<p>e) MRUV. Para <i>t</i> &lt; 2 s: <i>v</i> &lt; 0 e <i>a</i> &gt; 0 → movimento <strong>retardado</strong> no sentido negativo. " +
            "Em <i>t</i> = 2 s inverte o sentido. Para <i>t</i> &gt; 2 s: <i>v</i> &gt; 0 e <i>a</i> &gt; 0 → <strong>acelerado</strong> no sentido positivo.</p>",
          fonte: "Ficha F2 — prob. 6"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Uma partícula move-se segundo <span class=\"math\"><i>x</i> = 16<i>t</i> − 6<i>t</i><sup>2</sup></span> (SI). " +
            "a) Classifica o movimento. b) Posição em <i>t</i> = 1 s. c) Instantes em que passa na origem. d) Velocidade média em [0, 2] s. " +
            "e) Velocidade inicial. f) Instante e posição em que para. g) Aceleração. h) Intervalos acelerado/retardado.</p>",
          solucao:
            "<p>a) MRUV com <span class=\"math\"><i>a</i> = −12 m/s²</span> (constante).</p>" +
            "<p>b) <span class=\"math\"><i>x</i>(1) = 16 − 6 = 10 m</span>.</p>" +
            "<p>c) <span class=\"math\">16<i>t</i> − 6<i>t</i><sup>2</sup> = <i>t</i>(16 − 6<i>t</i>) = 0 ⇒ <i>t</i> = 0</span> e " +
            "<span class=\"math\"><i>t</i> = 16/6 = 2,67 s</span>.</p>" +
            "<p>d) <span class=\"math\"><i>x</i>(2) = 32 − 24 = 8 m</span>; <span class=\"math\"><i>v</i><sub>m</sub> = (8 − 0)/2 = 4 m/s</span>.</p>" +
            "<p>e) <span class=\"math\"><i>v</i><sub>0</sub> = 16 m/s</span>.</p>" +
            "<p>f) <span class=\"math\"><i>v</i> = 16 − 12<i>t</i> = 0 ⇒ <i>t</i> = 1,33 s</span>; " +
            "<span class=\"math\"><i>x</i> = 16(1,333) − 6(1,778) = 10,7 m</span>.</p>" +
            "<p>g) <span class=\"math\"><i>a</i> = −12 m/s²</span>.</p>" +
            "<p>h) <i>v</i> &gt; 0 até 1,33 s e <i>a</i> &lt; 0 → retardado em 0 &lt; <i>t</i> &lt; 1,33 s; " +
            "depois <i>v</i> &lt; 0 e <i>a</i> &lt; 0 → acelerado para <i>t</i> &gt; 1,33 s.</p>",
          fonte: "Ficha F2 — prob. 7"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>O movimento é <span class=\"math\"><i>x</i> = <i>t</i><sup>3</sup> − 9<i>t</i><sup>2</sup> + 24<i>t</i> − 8</span> (SI). " +
            "a) Instantes em que a velocidade se anula. b) Posição e distância total percorrida até ao instante em que a aceleração se anula.</p>",
          solucao:
            "<p>a) <span class=\"math\"><i>v</i> = 3<i>t</i><sup>2</sup> − 18<i>t</i> + 24 = 3(<i>t</i><sup>2</sup> − 6<i>t</i> + 8) = 3(<i>t</i>−2)(<i>t</i>−4)</span> ⇒ " +
            "<span class=\"math\"><i>t</i> = 2 s</span> e <span class=\"math\"><i>t</i> = 4 s</span>.</p>" +
            "<p>b) <span class=\"math\"><i>a</i> = 6<i>t</i> − 18 = 0 ⇒ <i>t</i> = 3 s</span>.</p>" +
            "<p>Posições: <span class=\"math\"><i>x</i>(0) = −8 m</span>; <span class=\"math\"><i>x</i>(2) = 8 − 36 + 48 − 8 = 12 m</span>; " +
            "<span class=\"math\"><i>x</i>(3) = 27 − 81 + 72 − 8 = 10 m</span>.</p>" +
            "<p>Distância até <i>t</i> = 3 s: <span class=\"math\">|12 − (−8)| + |10 − 12| = 20 + 2 = 22 m</span>.</p>" +
            "<p>Solução: <i>x</i>(3) = 10 m; <i>d</i> = 22 m. <em>(As soluções da ficha indicam 8,0 m e 7,3 m — valores " +
            "incompatíveis com a equação dada; o cálculo aqui apresentado segue a equação do enunciado.)</em></p>",
          fonte: "Ficha F2 — prob. 5"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um corpo é largado do repouso de uma altura de 45 m (despreza a resistência do ar). " +
            "a) Quanto tempo demora a chegar ao solo? b) Com que velocidade embate?</p>",
          solucao:
            "<p>a) <span class=\"math\">45 = ½(9,8)<i>t</i><sup>2</sup> ⇒ <i>t</i><sup>2</sup> = 9,18 ⇒ <i>t</i> = 3,0 s</span>.</p>" +
            "<p>b) <span class=\"math\"><i>v</i> = <i>g</i><i>t</i> = 9,8 × 3,03 = 29,7 m/s</span> (≈ 107 km/h).</p>" +
            "<p>Alternativa sem tempo: <span class=\"math\"><i>v</i> = √(2<i>g</i><i>h</i>) = √(2 × 9,8 × 45) = 29,7 m/s</span>.</p>",
          fonte: "Elaborado a partir das fichas de cinemática"
        }
      ]
    },
    {
      id: "c3-3",
      numero: "3.3",
      titulo: "Leitura de gráficos x(t), v(t) e a(t)",
      resumo: "Declive, área e curvatura: três gestos que resolvem qualquer gráfico de movimento.",
      secoes: [
        {
          titulo: "As três ligações fundamentais",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Gráfico</th><th>Declive dá</th><th>Área (com sinal) dá</th></tr></thead><tbody>" +
            "<tr><td><i>x</i> vs <i>t</i></td><td>velocidade <i>v</i></td><td>—</td></tr>" +
            "<tr><td><i>v</i> vs <i>t</i></td><td>aceleração <i>a</i></td><td>deslocamento Δ<i>x</i></td></tr>" +
            "<tr><td><i>a</i> vs <i>t</i></td><td>—</td><td>variação de velocidade Δ<i>v</i></td></tr>" +
            "</tbody></table></div>"
        },
        {
          titulo: "Curvatura de x(t)",
          html:
            "<ul><li>Reta → velocidade constante (MRU).</li>" +
            "<li>Concavidade para cima → aceleração positiva.</li>" +
            "<li>Concavidade para baixo → aceleração negativa.</li>" +
            "<li>Máximo ou mínimo → <i>v</i> = 0 (inversão de sentido).</li></ul>"
        },
        {
          titulo: "Áreas com sinal",
          html:
            "<p>A área entre o gráfico <i>v</i>(<i>t</i>) e o eixo dos tempos, contada <strong>com sinal</strong> (positiva acima do eixo, " +
            "negativa abaixo), é o <strong>deslocamento</strong>. A soma das áreas em <strong>módulo</strong> é a <strong>distância percorrida</strong>.</p>" +
            "<div class=\"callout\"><span class=\"ci\">⚠</span><div><p>Erro típico: usar a área para dizer onde está a partícula. " +
            "A área dá a <em>variação</em> de posição (Δ<i>x</i>); para saber a posição é preciso somar à posição inicial.</p></div></div>"
        },
        {
          titulo: "Estratégia de resolução",
          html:
            "<ol>" +
            "<li>Identifica o que cada eixo representa e as unidades.</li>" +
            "<li>Divide o movimento em troços onde o gráfico é retilíneo.</li>" +
            "<li>Em cada troço calcula declive (para <i>v</i> ou <i>a</i>) e/ou área (para Δ<i>x</i> ou Δ<i>v</i>).</li>" +
            "<li>Constrói o gráfico seguinte troço a troço, garantindo continuidade.</li>" +
            "</ol>"
        }
      ],
      formulas: [
        { nome: "Do gráfico x(t)", expr: "<i>v</i> = declive", onde: "tangente ou corda" },
        { nome: "Do gráfico v(t)", expr: "<i>a</i> = declive; Δ<i>x</i> = área", onde: "área com sinal" },
        { nome: "Do gráfico a(t)", expr: "Δ<i>v</i> = área", onde: "" }
      ],
      exemplos: [
        {
          titulo: "Ler um gráfico v(t) por troços",
          enunciado:
            "<p>Um ponto move-se numa reta; inicialmente desloca-se de sul para norte (sentido positivo). " +
            "A velocidade varia assim: cresce linearmente de 0 a 10 m/s entre <i>t</i> = 0 e 2 s; decresce linearmente até 0 entre 2 s e 4 s; " +
            "torna-se negativa, atingindo −10 m/s em 6 s; volta a 0 em 8 s. Determina a aceleração em <i>t</i> = 3 s.</p>",
          figura: FIG.vtGrafico(),
          passos: [
            "Em <i>t</i> = 3 s estamos no troço [2, 4] s, onde o gráfico é retilíneo.",
            "Declive: <span class=\"math\">(0 − 10)/(4 − 2) = −5 m/s²</span>.",
            "Logo <span class=\"math\"><i>a</i>(3) = −5 m/s²</span>: o movimento está a travar (v &gt; 0, a &lt; 0)."
          ],
          resultado: "<span class=\"math\"><i>a</i>(3) = −5 m/s²</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Avançado",
          enunciado:
            "<p>Com o gráfico <i>v</i>(<i>t</i>) descrito no exemplo (0→10 m/s em 2 s; 10→0 entre 2 e 4 s; 0→−10 m/s entre 4 e 6 s; −10→0 entre 6 e 8 s):</p>" +
            "<p>a) Indica em que intervalo a distância percorrida é mínima entre [2,3], [4,5] e [6,7] s. " +
            "b) Determina o espaço percorrido e o deslocamento em [2, 5] s. c) Em que instante esteve mais longe do ponto de partida e a que distância?</p>",
          figura: FIG.vtGrafico(),
          solucao:
            "<p>a) Entre 4 e 5 s a velocidade é pequena (0 a −5 m/s), pelo que a área — e portanto a distância — é mínima: " +
            "<span class=\"math\">½ × 1 × 5 = 2,5 m</span>.</p>" +
            "<p>b) Área positiva em [2,4]: <span class=\"math\">½ × 2 × 10 = 10 m</span>. Área negativa em [4,5]: " +
            "<span class=\"math\">−½ × 1 × 5 = −2,5 m</span>.</p>" +
            "<ul><li>Deslocamento: <span class=\"math\">10 − 2,5 = +7,5 m</span> (para norte).</li>" +
            "<li>Distância percorrida: <span class=\"math\">10 + 2,5 = 12,5 m</span>.</li></ul>" +
            "<p>c) O afastamento máximo ocorre quando <i>v</i> muda de sinal, isto é, em <i>t</i> = 4 s. " +
            "O deslocamento acumulado até aí é <span class=\"math\">½×2×10 + ½×2×10 = 20 m</span>.</p>" +
            "<p>Resposta: mais longe em <i>t</i> = 4 s, à distância de 20 m (para norte).</p>",
          fonte: "Ficha F2 — prob. 10 (gráfico descrito em texto)"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>O gráfico <i>x</i>(<i>t</i>) de um corpo é uma parábola com máximo em <i>t</i> = 2 s e <i>x</i> = 8 m, passando por <i>x</i> = 0 em <i>t</i> = 0 e <i>t</i> = 4 s. " +
            "a) Onde o movimento tem sentido positivo e negativo? b) Quando é acelerado e retardado? " +
            "c) Quando passa na origem e quando <i>v</i> = 0? d) Velocidade média em [1, 3] s.</p>",
          figura: FIG.xtGrafico(),
          solucao:
            "<p>A parábola é <span class=\"math\"><i>x</i> = 8<i>t</i> − 2<i>t</i><sup>2</sup></span>, com <span class=\"math\"><i>v</i> = 8 − 4<i>t</i></span> e " +
            "<span class=\"math\"><i>a</i> = −4 m/s²</span>.</p>" +
            "<p>a) <i>v</i> &gt; 0 em 0 &lt; <i>t</i> &lt; 2 s (sentido positivo); <i>v</i> &lt; 0 para 2 &lt; <i>t</i> &lt; 4 s (sentido negativo).</p>" +
            "<p>b) <i>a</i> &lt; 0 sempre. Assim: retardado em 0 &lt; <i>t</i> &lt; 2 s (v &gt; 0, a &lt; 0); " +
            "acelerado em 2 &lt; <i>t</i> &lt; 4 s (v &lt; 0, a &lt; 0).</p>" +
            "<p>c) Origem em <i>t</i> = 0 e <i>t</i> = 4 s; <span class=\"math\"><i>v</i> = 0</span> em <i>t</i> = 2 s.</p>" +
            "<p>d) <span class=\"math\"><i>x</i>(1) = 6 m</span>, <span class=\"math\"><i>x</i>(3) = 24 − 18 = 6 m</span> ⇒ " +
            "<span class=\"math\"><i>v</i><sub>m</sub> = 0</span>. A partícula voltou ao mesmo ponto.</p>",
          fonte: "Ficha F2 — prob. 11 (gráfico descrito em texto)"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma partícula tem <span class=\"math\"><i>x</i> = <i>t</i><sup>3</sup> − 3<i>t</i><sup>2</sup> − 9<i>t</i> + 5</span> (SI). " +
            "Determina os intervalos em que se move no sentido positivo e no negativo, e os intervalos em que o movimento é acelerado e retardado.</p>",
          solucao:
            "<p><span class=\"math\"><i>v</i> = 3<i>t</i><sup>2</sup> − 6<i>t</i> − 9 = 3(<i>t</i>−3)(<i>t</i>+1)</span>: anula-se em <i>t</i> = 3 s (e em <i>t</i> = −1 s, fora do domínio físico).</p>" +
            "<p>Como o coeficiente de <i>t</i><sup>2</sup> é positivo, <i>v</i> &lt; 0 para <i>t</i> &lt; 3 s e <i>v</i> &gt; 0 para <i>t</i> &gt; 3 s.</p>" +
            "<p><span class=\"math\"><i>a</i> = 6<i>t</i> − 6 = 6(<i>t</i>−1)</span>: <i>a</i> &lt; 0 para <i>t</i> &lt; 1 s e <i>a</i> &gt; 0 para <i>t</i> &gt; 1 s.</p>" +
            "<ul>" +
            "<li>Sentido negativo: 0 &lt; <i>t</i> &lt; 3 s; sentido positivo: <i>t</i> &gt; 3 s.</li>" +
            "<li>Acelerado (v e a com o mesmo sinal): 0 &lt; <i>t</i> &lt; 1 s (ambos negativos) e <i>t</i> &gt; 3 s (ambos positivos).</li>" +
            "<li>Retardado: 1 &lt; <i>t</i> &lt; 3 s (v &lt; 0, a &gt; 0).</li>" +
            "</ul>",
          fonte: "Ficha F2 — prob. 4"
        }
      ]
    },
    {
      id: "c3-4",
      numero: "3.4",
      titulo: "Movimento em 2D e 3D: vetor posição, velocidade e aceleração",
      resumo: "Derivar vetores: cada componente move-se independentemente.",
      secoes: [
        {
          titulo: "Posição, velocidade e aceleração como vetores",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">r</span>(<i>t</i>) = <i>x</i>(<i>t</i>)<span class=\"vec\">i</span> + <i>y</i>(<i>t</i>)<span class=\"vec\">j</span> + <i>z</i>(<i>t</i>)<span class=\"vec\">k</span></p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">v</span> = <span class=\"frac\"><span class=\"num\">d<span class=\"vec\">r</span></span><span class=\"den\">d<i>t</i></span></span> = <i>v</i><sub>x</sub><span class=\"vec\">i</span> + <i>v</i><sub>y</sub><span class=\"vec\">j</span> + <i>v</i><sub>z</sub><span class=\"vec\">k</span></p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">a</span> = <span class=\"frac\"><span class=\"num\">d<span class=\"vec\">v</span></span><span class=\"den\">d<i>t</i></span></span> = <span class=\"frac\"><span class=\"num\">d<sup>2</sup><span class=\"vec\">r</span></span><span class=\"den\">d<i>t</i><sup>2</sup></span></span></p>" +
            "<p>Cada componente deriva-se independentemente, como um movimento unidimensional.</p>" +
            "<p>O <strong>módulo</strong> da velocidade é <span class=\"math\">|<span class=\"vec\">v</span>| = √(<i>v</i><sub>x</sub><sup>2</sup> + <i>v</i><sub>y</sub><sup>2</sup> + <i>v</i><sub>z</sub><sup>2</sup>)</span> — " +
            "cuidado: isto <em>não</em> é a taxa de variação do módulo da velocidade.</p>"
        },
        {
          titulo: "Equação da trajetória",
          html:
            "<p>Para obter a trajetória elimina-se o <strong>tempo</strong> entre <i>x</i>(<i>t</i>) e <i>y</i>(<i>t</i>) e obtém-se " +
            "<span class=\"math\"><i>y</i> = <i>f</i>(<i>x</i>)</span>. É a curva descrita no espaço, independentemente do ritmo " +
            "com que é percorrida.</p>"
        },
        {
          titulo: "Ângulo entre velocidade e aceleração",
          html:
            "<p>Usa-se o produto escalar: <span class=\"math\">cos θ = (<span class=\"vec\">v</span>·<span class=\"vec\">a</span>)/(<i>v</i><i>a</i>)</span>. " +
            "Se θ = 90º o movimento é <em>curvilíneo uniforme</em> (só muda a direção); se θ = 0º ou 180º é retilíneo.</p>" +
            "<p>Decomposição útil: <span class=\"math\"><i>a</i><sub>t</sub> = <i>a</i> cos θ</span> (muda o módulo de <i>v</i>) e " +
            "<span class=\"math\"><i>a</i><sub>n</sub> = <i>a</i> sen θ</span> (muda a direção de <i>v</i>).</p>"
        }
      ],
      formulas: [
        { nome: "Velocidade vetorial", expr: "<span class=\"vec\">v</span> = d<span class=\"vec\">r</span>/d<i>t</i>", onde: "derivar componente a componente" },
        { nome: "Aceleração vetorial", expr: "<span class=\"vec\">a</span> = d<span class=\"vec\">v</span>/d<i>t</i>", onde: "" },
        { nome: "Módulo da velocidade", expr: "|<span class=\"vec\">v</span>| = √(<i>v</i><sub>x</sub><sup>2</sup> + <i>v</i><sub>y</sub><sup>2</sup>)", onde: "2D" },
        { nome: "Ângulo v–a", expr: "cos θ = <span class=\"frac\"><span class=\"num\"><span class=\"vec\">v</span>·<span class=\"vec\">a</span></span><span class=\"den\"><i>v a</i></span></span>", onde: "" }
      ],
      exemplos: [
        {
          titulo: "Derivar um vetor posição",
          enunciado:
            "<p><span class=\"math\"><span class=\"vec\">r</span> = (3<i>t</i> + 5)<span class=\"vec\">i</span> + (0,5<i>t</i><sup>2</sup> + 3<i>t</i> − 4)<span class=\"vec\">j</span></span> (SI). " +
            "Determina o vetor velocidade e a sua grandeza em <i>t</i> = 4 s.</p>",
          passos: [
            "Derivar cada componente: <span class=\"math\"><i>v</i><sub>x</sub> = 3</span>; <span class=\"math\"><i>v</i><sub>y</sub> = <i>t</i> + 3</span>.",
            "<span class=\"math\"><span class=\"vec\">v</span> = 3<span class=\"vec\">i</span> + (<i>t</i>+3)<span class=\"vec\">j</span></span>.",
            "Em <i>t</i> = 4: <span class=\"math\"><span class=\"vec\">v</span> = 3<span class=\"vec\">i</span> + 7<span class=\"vec\">j</span></span>.",
            "<span class=\"math\">v = √(9 + 49) = 7,6 m/s</span>."
          ],
          resultado: "<span class=\"math\"><span class=\"vec\">v</span> = 3<span class=\"vec\">i</span> + 7<span class=\"vec\">j</span> m/s</span>; <span class=\"math\">v = 7,6 m/s</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>As coordenadas de uma partícula são <span class=\"math\"><i>x</i> = 3<i>t</i> + 5</span> e <span class=\"math\"><i>y</i> = 0,5<i>t</i><sup>2</sup> + 3<i>t</i> − 4</span> (SI). " +
            "a) Escreve o vetor posição. b) Grandeza da velocidade em <i>t</i> = 4 s. c) Ângulo entre os vetores velocidade e aceleração em <i>t</i> = 4 s.</p>",
          solucao:
            "<p>a) <span class=\"math\"><span class=\"vec\">r</span> = (3<i>t</i>+5)<span class=\"vec\">i</span> + (0,5<i>t</i><sup>2</sup>+3<i>t</i>−4)<span class=\"vec\">j</span></span>.</p>" +
            "<p>b) <span class=\"math\"><span class=\"vec\">v</span> = 3<span class=\"vec\">i</span> + (<i>t</i>+3)<span class=\"vec\">j</span></span> ⇒ em <i>t</i> = 4: " +
            "<span class=\"math\"><span class=\"vec\">v</span> = (3; 7)</span>, <span class=\"math\">v = 7,6 m/s</span>.</p>" +
            "<p>c) <span class=\"math\"><span class=\"vec\">a</span> = <span class=\"vec\">j</span></span> (constante, 1 m/s²). " +
            "<span class=\"math\"><span class=\"vec\">v</span>·<span class=\"vec\">a</span> = 7</span>; " +
            "<span class=\"math\">cos θ = 7/(7,616 × 1) = 0,919 ⇒ θ = 23,2º</span>.</p>" +
            "<p>Como 0 &lt; θ &lt; 90º, a aceleração tem componente tangencial positiva: a velocidade está a aumentar.</p>",
          fonte: "Ficha F2 — prob. 8"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>O vetor posição é <span class=\"math\"><span class=\"vec\">r</span> = (8<i>t</i> − 5)<span class=\"vec\">i</span> + (8<i>t</i> − 5<i>t</i><sup>2</sup>)<span class=\"vec\">j</span></span> (SI). " +
            "a) Posição inicial. b) Instante em que atravessa o eixo dos yy. c) Vetor velocidade. d) Vetor aceleração. e) Equação cartesiana da trajetória.</p>",
          solucao:
            "<p>a) <span class=\"math\"><span class=\"vec\">r</span>(0) = −5<span class=\"vec\">i</span></span> m (sobre o eixo dos yy, em y = 0).</p>" +
            "<p>b) Atravessa o eixo dos yy quando <span class=\"math\"><i>x</i> = 0</span>: <span class=\"math\">8<i>t</i> − 5 = 0 ⇒ <i>t</i> = 5/8 = 0,625 s</span>.</p>" +
            "<p>c) <span class=\"math\"><span class=\"vec\">v</span> = 8<span class=\"vec\">i</span> + (8 − 10<i>t</i>)<span class=\"vec\">j</span></span> m/s.</p>" +
            "<p>d) <span class=\"math\"><span class=\"vec\">a</span> = −10<span class=\"vec\">j</span></span> m/s² (constante, tipo projétil).</p>" +
            "<p>e) De <span class=\"math\"><i>x</i> = 8<i>t</i> − 5</span> vem <span class=\"math\"><i>t</i> = (<i>x</i>+5)/8</span>. " +
            "Substituindo em <i>y</i>:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>y</i> = 8<span class=\"frac\"><span class=\"num\"><i>x</i>+5</span><span class=\"den\">8</span></span> − 5<span class=\"frac\"><span class=\"num\">(<i>x</i>+5)<sup>2</sup></span><span class=\"den\">64</span></span> = <span class=\"frac\"><span class=\"num\">−5<i>x</i><sup>2</sup> + 14<i>x</i> + 195</span><span class=\"den\">64</span></span></p>" +
            "<p>É uma parábola — como se espera de um movimento com aceleração vertical constante.</p>",
          fonte: "Ficha F2 — prob. 9"
        }
      ]
    },
    {
      id: "c3-5",
      numero: "3.5",
      titulo: "Movimento circular",
      resumo: "Graus, radianos, rpm, aceleração centrípeta e transmissão por correias.",
      secoes: [
        {
          titulo: "Grandezas angulares",
          html:
            "<p>Num movimento circular todos os pontos descrevem ângulos iguais no mesmo tempo, mas percorrem arcos " +
            "diferentes. Define-se:</p>" +
            "<ul>" +
            "<li><strong>posição angular</strong> θ (rad);</li>" +
            "<li><strong>velocidade angular</strong> <span class=\"math\">ω = dθ/d<i>t</i></span> (rad/s);</li>" +
            "<li><strong>aceleração angular</strong> <span class=\"math\">α = dω/d<i>t</i></span> (rad/s²).</li>" +
            "</ul>" +
            "<p>Relações com as grandezas lineares (raio <i>r</i>):</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>s</i> = <i>r</i>θ &nbsp;·&nbsp; <i>v</i> = ω<i>r</i> &nbsp;·&nbsp; <i>a</i><sub>t</sub> = α<i>r</i></p>"
        },
        {
          titulo: "Período, frequência e rpm",
          html:
            "<p><strong>Período</strong> <i>T</i>: tempo de uma volta. <strong>Frequência</strong> <i>f</i> = 1/<i>T</i> (Hz = voltas/s).</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">ω = 2π<i>f</i> = <span class=\"frac\"><span class=\"num\">2π</span><span class=\"den\"><i>T</i></span></span> &nbsp;·&nbsp; <i>v</i> = <span class=\"frac\"><span class=\"num\">2π<i>r</i></span><span class=\"den\"><i>T</i></span></span></p>" +
            "<p><strong>rpm</strong> = rotações por minuto: <span class=\"math\">1 rpm = 2π/60 rad/s ≈ 0,1047 rad/s</span>. " +
            "Por isso <span class=\"math\">ω(rad/s) = rpm × 2π/60</span>.</p>" +
            "<p>Uma volta completa = 2π rad = 360º. Se o enunciado dá “65 rotações”, o deslocamento é <span class=\"math\">65 × 2π</span> rad.</p>"
        },
        {
          titulo: "Aceleração centrípeta",
          html:
            "<p>Mesmo com rapidez constante, a direção da velocidade muda — logo há aceleração. Essa componente, dirigida " +
            "para o centro, é a <strong>aceleração normal</strong> (ou centrípeta):</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>a</i><sub>n</sub> = <span class=\"frac\"><span class=\"num\"><i>v</i><sup>2</sup></span><span class=\"den\"><i>r</i></span></span> = ω<sup>2</sup><i>r</i></p>" +
            "<p>A aceleração total, no caso geral, é a soma vetorial:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>a</i> = √(<i>a</i><sub>t</sub><sup>2</sup> + <i>a</i><sub>n</sub><sup>2</sup>)</p>" +
            "<p>Esta fórmula é essencial para problemas do tipo “até a aceleração total atingir 1,8 m/s²”.</p>",
          figura: FIG.circular()
        },
        {
          titulo: "Equações do movimento circular uniformemente variado",
          html:
            "<p>São as mesmas do MRUV, com θ, ω, α no lugar de <i>x</i>, <i>v</i>, <i>a</i>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">ω = ω<sub>0</sub> + α<i>t</i> &nbsp;·&nbsp; θ = ω<sub>0</sub><i>t</i> + ½α<i>t</i><sup>2</sup> &nbsp;·&nbsp; ω<sup>2</sup> = ω<sub>0</sub><sup>2</sup> + 2αθ</p>"
        },
        {
          titulo: "Transmissão de movimento",
          html:
            "<p>Quando duas rodas estão ligadas por uma <strong>correia</strong> (ou em contacto), os pontos da periferia têm " +
            "a mesma rapidez linear (a correia não desliza):</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">ω<sub>A</sub><i>r</i><sub>A</sub> = ω<sub>C</sub><i>r</i><sub>C</sub> &nbsp;⇒&nbsp; α<sub>A</sub><i>r</i><sub>A</sub> = α<sub>C</sub><i>r</i><sub>C</sub></p>" +
            "<p>Se estão no <strong>mesmo eixo</strong> (rodas solidárias), é a velocidade angular que é igual: ω<sub>A</sub> = ω<sub>B</sub>.</p>"
        }
      ],
      formulas: [
        { nome: "Velocidade angular", expr: "ω = Δθ/Δ<i>t</i> = 2π<i>f</i>", onde: "rad/s" },
        { nome: "Relação linear", expr: "<i>v</i> = ω<i>r</i>", onde: "m/s" },
        { nome: "Aceleração centrípeta", expr: "<i>a</i><sub>n</sub> = <i>v</i><sup>2</sup>/<i>r</i> = ω<sup>2</sup><i>r</i>", onde: "dirigida ao centro" },
        { nome: "Aceleração total", expr: "<i>a</i> = √(<i>a</i><sub>t</sub><sup>2</sup> + <i>a</i><sub>n</sub><sup>2</sup>)", onde: "movimento circular variado" },
        { nome: "MCUV", expr: "ω = ω<sub>0</sub> + α<i>t</i>", onde: "θ = ω<sub>0</sub><i>t</i> + ½α<i>t</i><sup>2</sup>" },
        { nome: "rpm → rad/s", expr: "ω = rpm × <span class=\"frac\"><span class=\"num\">2π</span><span class=\"den\">60</span></span>", onde: "" },
        { nome: "Transmissão", expr: "ω<sub>A</sub><i>r</i><sub>A</sub> = ω<sub>C</sub><i>r</i><sub>C</sub>", onde: "correia sem deslizar" }
      ],
      exemplos: [
        {
          titulo: "Da frequência à aceleração centrípeta",
          enunciado:
            "<p>Uma partícula de poeira roda com um disco a 45 rpm, a 10 cm do eixo. Determina a velocidade linear " +
            "e o módulo da aceleração.</p>",
          passos: [
            "<span class=\"math\">ω = 45 × 2π/60 = 4,712 rad/s</span>.",
            "<span class=\"math\"><i>v</i> = ω<i>r</i> = 4,712 × 0,10 = 0,47 m/s</span>.",
            "<span class=\"math\"><i>a</i><sub>n</sub> = ω<sup>2</sup><i>r</i> = (4,712)<sup>2</sup> × 0,10 = 2,22 m/s²</span>.",
            "Verificação: <span class=\"math\"><i>v</i><sup>2</sup>/<i>r</i> = 0,222/0,10 = 2,22</span> ✓"
          ],
          resultado: "<span class=\"math\"><i>v</i> = 0,47 m/s</span>; <span class=\"math\"><i>a</i><sub>n</sub> = 2,2 m/s²</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>A frequência angular do motor de um automóvel aumenta de 1000 rpm para 3500 rpm em 18 s. " +
            "a) Calcula a aceleração angular (supondo uniforme). b) Quantas rotações completas efetua nesse período?</p>",
          solucao:
            "<p>Converter: <span class=\"math\">ω<sub>0</sub> = 1000 × 2π/60 = 104,7 rad/s</span>; " +
            "<span class=\"math\">ω = 3500 × 2π/60 = 366,5 rad/s</span>.</p>" +
            "<p>a) <span class=\"math\">α = (366,5 − 104,7)/18 = 14,5 rad/s²</span>.</p>" +
            "<p>b) <span class=\"math\">θ = ½(ω<sub>0</sub> + ω)<i>t</i> = ½(471,2)(18) = 4241 rad</span>.</p>" +
            "<p>Em rotações: <span class=\"math\">4241/(2π) = 675 rot</span>.</p>",
          fonte: "Ficha F2 — prob. 16"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um disco parte do repouso com aceleração angular constante. Num dado instante tem 10 rps e, após mais 65 rotações, " +
            "tem 18 rps. Determina: a) α; b) o tempo das 65 rotações; c) o tempo para atingir 10 rps; d) as rotações até aí.</p>",
          solucao:
            "<p><span class=\"math\">ω<sub>1</sub> = 2π(10) = 62,83 rad/s</span>; <span class=\"math\">ω<sub>2</sub> = 2π(18) = 113,1 rad/s</span>; " +
            "<span class=\"math\">θ = 65 × 2π = 408,4 rad</span>.</p>" +
            "<p>a) De <span class=\"math\">ω<sub>2</sub><sup>2</sup> = ω<sub>1</sub><sup>2</sup> + 2αθ</span>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">α = <span class=\"frac\"><span class=\"num\">113,1<sup>2</sup> − 62,83<sup>2</sup></span><span class=\"den\">2 × 408,4</span></span> = <span class=\"frac\"><span class=\"num\">8844</span><span class=\"den\">816,8</span></span> = 10,8 rad/s²</p>" +
            "<p>b) <span class=\"math\"><i>t</i> = (113,1 − 62,83)/10,83 = 4,64 s</span>.</p>" +
            "<p>c) Partindo do repouso: <span class=\"math\"><i>t</i> = 62,83/10,83 = 5,80 s</span>.</p>" +
            "<p>d) <span class=\"math\">θ = ω<sup>2</sup>/(2α) = 3948/21,66 = 182,3 rad ⇒ 29,0 rotações</span>.</p>",
          fonte: "Ficha F2 — prob. 17"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>A roda A (<i>r</i><sub>A</sub> = 10 cm) está acoplada por uma correia a uma roda C (<i>r</i><sub>C</sub> = 25 cm). " +
            "A roda A desenvolve, a partir do repouso, uma aceleração angular de π/2 rad/s². Determina o tempo para C atingir 100 rpm, " +
            "supondo que a correia não desliza.</p>",
          solucao:
            "<p>A correia obriga a que as acelerações tangenciais sejam iguais: <span class=\"math\">α<sub>A</sub><i>r</i><sub>A</sub> = α<sub>C</sub><i>r</i><sub>C</sub></span>.</p>" +
            "<p><span class=\"math\">α<sub>C</sub> = (1,571)(0,10)/0,25 = 0,628 rad/s²</span>.</p>" +
            "<p>Alvo: <span class=\"math\">ω<sub>C</sub> = 100 × 2π/60 = 10,47 rad/s</span>.</p>" +
            "<p><span class=\"math\"><i>t</i> = ω<sub>C</sub>/α<sub>C</sub> = 10,47/0,628 = 16,7 s</span>.</p>",
          fonte: "Ficha F2 — prob. 18"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um automóvel parte do repouso numa curva de 120 m de raio com aceleração tangencial constante de 0,9 m/s². " +
            "Que distância percorreu até que o módulo da sua aceleração total seja 1,8 m/s²?</p>",
          solucao:
            "<p><span class=\"math\"><i>a</i> = √(<i>a</i><sub>t</sub><sup>2</sup> + <i>a</i><sub>n</sub><sup>2</sup>) ⇒ <i>a</i><sub>n</sub> = √(1,8<sup>2</sup> − 0,9<sup>2</sup>) = 1,559 m/s²</span>.</p>" +
            "<p><span class=\"math\"><i>a</i><sub>n</sub> = <i>v</i><sup>2</sup>/<i>r</i> ⇒ <i>v</i><sup>2</sup> = 1,559 × 120 = 187,1 ⇒ <i>v</i> = 13,68 m/s</span>.</p>" +
            "<p>Com Torricelli: <span class=\"math\"><i>v</i><sup>2</sup> = 2<i>a</i><sub>t</sub><i>s</i> ⇒ <i>s</i> = 187,1/1,8 = 104 m</span>.</p>",
          fonte: "Ficha F2 — prob. 19"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>A órbita da Terra em torno do Sol é aproximadamente circular, com <i>R</i> = 1,5 × 10<sup>11</sup> m e período de 365,25 dias. " +
            "Determina a velocidade angular e a velocidade linear.</p>",
          solucao:
            "<p><span class=\"math\"><i>T</i> = 365,25 × 86400 = 3,156 × 10<sup>7</sup> s</span>.</p>" +
            "<p><span class=\"math\">ω = 2π/<i>T</i> = 1,99 × 10<sup>-7</sup> rad/s</span>.</p>" +
            "<p><span class=\"math\"><i>v</i> = ω<i>R</i> = 1,99 × 10<sup>-7</sup> × 1,5 × 10<sup>11</sup> = 2,99 × 10<sup>4</sup> m/s</span> " +
            "(≈ 30 km/s, cerca de 108 000 km/h).</p>",
          fonte: "Ficha F2 — prob. 20"
        },
        {
          nivel: "Básico",
          enunciado:
            "<p>Uma pedra atada a um fio de 1,0 m descreve uma circunferência horizontal. Quantas voltas por minuto deve executar " +
            "para que a sua aceleração normal iguale a aceleração da gravidade?</p>",
          solucao:
            "<p><span class=\"math\">ω<sup>2</sup><i>r</i> = <i>g</i> ⇒ ω = √(9,8/1,0) = 3,13 rad/s</span>.</p>" +
            "<p><span class=\"math\"><i>f</i> = ω/(2π) = 0,498 Voltas/s</span>; em rpm: <span class=\"math\">0,498 × 60 = 29,9 ≈ 30 rpm</span>.</p>",
          fonte: "Ficha F2 — prob. 21"
        }
      ]
    },
    {
      id: "c3-6",
      numero: "3.6",
      titulo: "Lançamento de projéteis",
      resumo: "Dois movimentos independentes: MRU na horizontal, queda livre na vertical.",
      secoes: [
        {
          titulo: "O princípio",
          html:
            "<p>Desprezando a resistência do ar, um projétil tem aceleração vertical constante <span class=\"math\"><i>a</i> = −<i>g</i></span> " +
            "e aceleração horizontal nula. Os dois movimentos são <strong>independentes</strong>:</p>" +
            "<ul>" +
            "<li><strong>Horizontal (MRU)</strong>: <span class=\"math\"><i>v</i><sub>x</sub> = <i>v</i><sub>0</sub> cos θ</span> (constante).</li>" +
            "<li><strong>Vertical (MRUV)</strong>: <span class=\"math\"><i>v</i><sub>y</sub> = <i>v</i><sub>0</sub> sen θ − <i>g</i><i>t</i></span>.</li>" +
            "</ul>" +
            "<p>É por isso que uma bala disparada horizontalmente e outra largada da mesma altura chegam ao solo <em>no mesmo instante</em>.</p>",
          figura: FIG.projetil()
        },
        {
          titulo: "Equações do movimento",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>x</i>(<i>t</i>) = <i>x</i><sub>0</sub> + <i>v</i><sub>0</sub> cos θ · <i>t</i></p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>y</i>(<i>t</i>) = <i>y</i><sub>0</sub> + <i>v</i><sub>0</sub> sen θ · <i>t</i> − ½<i>g</i><i>t</i><sup>2</sup></p>" +
            "<p>Eliminando <i>t</i> obtém-se a <strong>equação da trajetória</strong> (parábola):</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:18px\"><i>y</i> = <i>y</i><sub>0</sub> + <i>x</i> tg θ − <span class=\"frac\"><span class=\"num\"><i>g</i><i>x</i><sup>2</sup></span><span class=\"den\">2<i>v</i><sub>0</sub><sup>2</sup>cos<sup>2</sup>θ</span></span></p>"
        },
        {
          titulo: "Casos clássicos",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Situação</th><th>Resultado</th></tr></thead><tbody>" +
            "<tr><td>Tempo para atingir a altura máxima</td><td class=\"math\"><i>t</i> = <i>v</i><sub>0</sub> sen θ / <i>g</i></td></tr>" +
            "<tr><td>Altura máxima</td><td class=\"math\"><i>h</i> = <i>v</i><sub>0</sub><sup>2</sup> sen<sup>2</sup>θ / (2<i>g</i>)</td></tr>" +
            "<tr><td>Alcance no plano horizontal (mesma altura)</td><td class=\"math\"><i>R</i> = <i>v</i><sub>0</sub><sup>2</sup> sen 2θ / <i>g</i></td></tr>" +
            "<tr><td>Alcance máximo</td><td class=\"math\">θ = 45º</td></tr>" +
            "</tbody></table></div>" +
            "<p><strong>Se o ponto de chegada não está à mesma altura</strong> (basket, golfe num declive, poço), não uses a fórmula " +
            "do alcance: usa <i>y</i>(<i>t</i>) = altura de chegada e resolve para <i>t</i>.</p>"
        },
        {
          titulo: "Estratégia geral",
          html:
            "<ol>" +
            "<li>Escolhe origem e eixos; escreve <i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>v</i><sub>0</sub>, θ.</li>" +
            "<li>Escreve <i>x</i>(<i>t</i>) e <i>y</i>(<i>t</i>).</li>" +
            "<li>Identifica a condição do problema (passar num ponto, tocar no solo, atingir altura <i>h</i>).</li>" +
            "<li>Resolve para o tempo na equação mais simples (geralmente a vertical) e substitui na outra.</li>" +
            "</ol>"
        }
      ],
      formulas: [
        { nome: "Componentes iniciais", expr: "<i>v</i><sub>0x</sub> = <i>v</i><sub>0</sub> cos θ · <i>v</i><sub>0y</sub> = <i>v</i><sub>0</sub> sen θ", onde: "" },
        { nome: "Movimento horizontal", expr: "<i>x</i> = <i>v</i><sub>0</sub> cos θ · <i>t</i>", onde: "MRU" },
        { nome: "Movimento vertical", expr: "<i>y</i> = <i>y</i><sub>0</sub> + <i>v</i><sub>0</sub> sen θ · <i>t</i> − ½<i>g</i><i>t</i><sup>2</sup>", onde: "MRUV" },
        { nome: "Trajetória", expr: "<i>y</i> = <i>x</i> tg θ − <span class=\"frac\"><span class=\"num\"><i>g</i><i>x</i><sup>2</sup></span><span class=\"den\">2<i>v</i><sub>0</sub><sup>2</sup>cos<sup>2</sup>θ</span></span>", onde: "origem no lançamento" },
        { nome: "Altura máxima", expr: "<i>h</i> = <span class=\"frac\"><span class=\"num\"><i>v</i><sub>0</sub><sup>2</sup>sen<sup>2</sup>θ</span><span class=\"den\">2<i>g</i></span></span>", onde: "" },
        { nome: "Alcance (mesma altura)", expr: "<i>R</i> = <span class=\"frac\"><span class=\"num\"><i>v</i><sub>0</sub><sup>2</sup>sen 2θ</span><span class=\"den\"><i>g</i></span></span>", onde: "máximo a 45º" }
      ],
      exemplos: [
        {
          titulo: "Alcance num plano inclinado",
          enunciado:
            "<p>Um jogador de golfe dá uma tacada com <i>v</i><sub>0</sub> = 48,8 m/s a 25º com a horizontal. O campo desce com um declive de 5º. " +
            "Determina a distância <i>d</i> entre o jogador e o primeiro impacto.</p>",
          passos: [
            "Escolher origem no ponto de partida, Ox horizontal e Oy vertical. O solo é a reta <span class=\"math\"><i>y</i> = −<i>x</i> tg 5º</span>.",
            "Equações: <span class=\"math\"><i>x</i> = 48,8 cos25º <i>t</i> = 44,23<i>t</i></span>; <span class=\"math\"><i>y</i> = 48,8 sen25º <i>t</i> − 4,9<i>t</i><sup>2</sup> = 20,62<i>t</i> − 4,9<i>t</i><sup>2</sup></span>.",
            "Condição de impacto: <span class=\"math\">20,62<i>t</i> − 4,9<i>t</i><sup>2</sup> = −(44,23<i>t</i>)(0,0875)</span>.",
            "Dividindo por <i>t</i> ≠ 0: <span class=\"math\">20,62 − 4,9<i>t</i> = −3,87 ⇒ <i>t</i> = 4,998 s</span>.",
            "Distância sobre o declive: <span class=\"math\">d = <i>x</i>/cos 5º = 44,23 × 4,998 / 0,9962 = 221,9 m</span>."
          ],
          resultado: "<span class=\"math\">d ≈ 222 m</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Avançado",
          enunciado:
            "<p>Para medir a profundidade de um poço, um rapaz deixa cair uma pedra e cronometra 3,0 s desde que a larga até ouvir o som. " +
            "A velocidade do som é 340 m/s. Determina a profundidade do poço e a velocidade com que a pedra embate no fundo.</p>",
          solucao:
            "<p>O tempo total é a soma do tempo de queda <i>t</i><sub>1</sub> e do tempo de subida do som <i>t</i><sub>2</sub>:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>h</i> = ½<i>g</i><i>t</i><sub>1</sub><sup>2</sup> &nbsp;·&nbsp; <i>t</i><sub>2</sub> = <i>h</i>/340 &nbsp;·&nbsp; <i>t</i><sub>1</sub> + <i>t</i><sub>2</sub> = 3,0</p>" +
            "<p>Substituindo <i>t</i><sub>1</sub> = √(2<i>h</i>/9,8):</p>" +
            "<p class=\"math\" style=\"text-align:center\">√(2<i>h</i>/9,8) + <i>h</i>/340 = 3,0</p>" +
            "<p>Resolvendo (por tentativas ou isolando a raiz e elevando ao quadrado): <span class=\"math\"><i>h</i> ≈ 40,7 m</span>.</p>" +
            "<p><span class=\"math\"><i>t</i><sub>1</sub> = √(2 × 40,7/9,8) = 2,88 s</span>; <span class=\"math\"><i>v</i> = <i>g</i><i>t</i><sub>1</sub> = 28,2 m/s</span>.</p>" +
            "<p>Verificação: <span class=\"math\">2,88 + 40,7/340 = 2,88 + 0,120 = 3,00 s</span> ✓</p>",
          fonte: "Ficha F2 — prob. 22"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um jogador de voleibol serve com <i>v</i><sub>0</sub> = 13,4 m/s a 20º com a horizontal, de uma altura de 2,2 m. " +
            "A rede está a 9,0 m de distância e tem 2,43 m de altura. a) A bola passa a rede? b) A que distância da rede toca no solo?</p>",
          solucao:
            "<p>Componentes: <span class=\"math\"><i>v</i><sub>x</sub> = 12,59 m/s</span>, <span class=\"math\"><i>v</i><sub>0y</sub> = 4,58 m/s</span>.</p>" +
            "<p>a) Tempo até à rede: <span class=\"math\"><i>t</i> = 9,0/12,59 = 0,715 s</span>. " +
            "Altura: <span class=\"math\"><i>y</i> = 2,2 + 4,58(0,715) − 4,9(0,715)<sup>2</sup> = 2,2 + 3,27 − 2,50 = 2,97 m</span>.</p>" +
            "<p>Como 2,97 m &gt; 2,43 m, <strong>a bola passa a rede</strong> com 54 cm de folga.</p>" +
            "<p>b) Chegada ao solo: <span class=\"math\">0 = 2,2 + 4,58<i>t</i> − 4,9<i>t</i><sup>2</sup></span> ⇒ " +
            "<span class=\"math\"><i>t</i> = 1,285 s</span>.</p>" +
            "<p><span class=\"math\"><i>x</i> = 12,59 × 1,285 = 16,2 m</span>, ou seja, <span class=\"math\">16,2 − 9,0 = 7,2 m</span> para lá da rede.</p>",
          fonte: "Ficha F2 — prob. 23 (enunciado adaptado com geometria explícita)"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um jogador de basquete lança a bola a 2,0 m do solo, a 4,6 m do cesto, com ângulo de 50º. O cesto está a 3,05 m de altura. " +
            "Determina a velocidade inicial <i>v</i><sub>0</sub> necessária.</p>",
          solucao:
            "<p>Usar a equação da trajetória com <span class=\"math\"><i>y</i> − <i>y</i><sub>0</sub> = 1,05 m</span> e <span class=\"math\"><i>x</i> = 4,6 m</span>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">1,05 = 4,6 tg50º − <span class=\"frac\"><span class=\"num\">9,8 × 4,6<sup>2</sup></span><span class=\"den\">2<i>v</i><sub>0</sub><sup>2</sup>cos<sup>2</sup>50º</span></span></p>" +
            "<p><span class=\"math\">1,05 = 5,482 − <span class=\"frac\"><span class=\"num\">207,4</span><span class=\"den\">0,8264 <i>v</i><sub>0</sub><sup>2</sup></span></span></span></p>" +
            "<p><span class=\"math\"><span class=\"frac\"><span class=\"num\">250,9</span><span class=\"den\"><i>v</i><sub>0</sub><sup>2</sup></span></span> = 4,432 ⇒ <i>v</i><sub>0</sub><sup>2</sup> = 56,6 ⇒ <i>v</i><sub>0</sub> = 7,5 m/s</span></p>" +
            "<p>A bola entra no cesto a descer — é o que acontece naturalmente com ângulos de lançamento elevados.</p>",
          fonte: "Ficha F2 — prob. 27 (enunciado adaptado com dados explícitos)"
        }
      ]
    }
  ]
});
