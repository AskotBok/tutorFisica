window.CURSO = window.CURSO || [];
window.CURSO.push({
  id: "m6",
  numero: "6",
  titulo: "Sistemas de Partículas, Impulso e Colisões",
  subtitulo: "Quando o tempo de contacto é curto, a quantidade de movimento é a ferramenta certa.",
  icone: "💥",
  capitulos: [
    {
      id: "c6-1",
      numero: "6.1",
      titulo: "Centro de massa",
      resumo: "O ponto que se move como se toda a massa e todas as forças externas estivessem nele.",
      secoes: [
        {
          titulo: "Definição",
          html:
            "<p>Em qualquer sistema existe um ponto — o <strong>centro de massa (CM)</strong> — que se move como se toda a massa " +
            "estivesse concentrada nele e todas as forças exteriores atuassem exclusivamente nesse ponto.</p>" +
            "<p>Para um sistema de partículas discretas:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>x</i><sub>CM</sub> = <span class=\"frac\"><span class=\"num\">Σ<i>m</i><sub>i</sub><i>x</i><sub>i</sub></span><span class=\"den\">Σ<i>m</i><sub>i</sub></span></span> = <span class=\"frac\"><span class=\"num\">Σ<i>m</i><sub>i</sub><i>x</i><sub>i</sub></span><span class=\"den\">M</span></span></p>" +
            "<p>e de forma análoga para <i>y</i> e <i>z</i>. Em notação vetorial:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">M <span class=\"vec\">r</span><sub>CM</sub> = Σ <i>m</i><sub>i</sub> <span class=\"vec\">r</span><sub>i</sub></p>" +
            "<p>Para corpos com simetria (esfera homogénea, cilindro, barra uniforme), o CM está no centro geométrico.</p>"
        },
        {
          titulo: "Movimento do centro de massa",
          html:
            "<p>Derivando duas vezes em ordem ao tempo:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">M <span class=\"vec\">v</span><sub>CM</sub> = Σ <i>m</i><sub>i</sub><span class=\"vec\">v</span><sub>i</sub> = <span class=\"vec\">P</span><sub>sistema</sub></p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">M <span class=\"vec\">a</span><sub>CM</sub> = Σ<span class=\"vec\">F</span><sub>externas</sub></p>" +
            "<p>As <strong>forças internas cancelam-se</strong> duas a duas (3.ª lei) e não afetam o movimento do CM. " +
            "É por isso que um atleta pode mover o corpo no ar depois do salto <em>em relação ao seu CM</em>, mas a trajetória do " +
            "CM segue uma parábola.</p>" +
            "<p>Sem forças externas, o CM move-se com velocidade constante — mesmo que as partes do sistema se movam de forma " +
            "complicada.</p>"
        },
        {
          titulo: "Energia potencial de um sistema",
          html:
            "<p>A energia potencial gravítica de um sistema de partículas é a mesma que teria se toda a massa estivesse no CM:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>E</i><sub>p</sub> = Σ<i>m</i><sub>i</sub><i>g h</i><sub>i</sub> = <i>Mg h</i><sub>CM</sub></p>" +
            "<p>Este resultado simplifica muito problemas com corpos extensos.</p>"
        }
      ],
      formulas: [
        { nome: "Centro de massa (discreto)", expr: "<i>x</i><sub>CM</sub> = Σ<i>m</i><sub>i</sub><i>x</i><sub>i</sub> / M", onde: "M = Σm<sub>i</sub>" },
        { nome: "Forma vetorial", expr: "M<span class=\"vec\">r</span><sub>CM</sub> = Σ<i>m</i><sub>i</sub><span class=\"vec\">r</span><sub>i</sub>", onde: "" },
        { nome: "2.ª lei para o sistema", expr: "M<span class=\"vec\">a</span><sub>CM</sub> = Σ<span class=\"vec\">F</span><sub>ext</sub>", onde: "internas cancelam" },
        { nome: "Energia potencial", expr: "<i>E</i><sub>p</sub> = <i>Mg h</i><sub>CM</sub>", onde: "" }
      ],
      exemplos: [
        {
          titulo: "CM de três partículas",
          enunciado:
            "<p>Três partículas: 2,0 kg em (0, 0), 3,0 kg em (4,0; 0) e 5,0 kg em (4,0; 3,0) (metros). Determina o centro de massa.</p>",
          passos: [
            "Massa total: <span class=\"math\">M = 2 + 3 + 5 = 10 kg</span>.",
            "<span class=\"math\"><i>x</i><sub>CM</sub> = (2×0 + 3×4 + 5×4)/10 = 32/10 = 3,2 m</span>.",
            "<span class=\"math\"><i>y</i><sub>CM</sub> = (2×0 + 3×0 + 5×3)/10 = 15/10 = 1,5 m</span>."
          ],
          resultado: "<span class=\"math\">CM = (3,2; 1,5) m</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Duas massas, 8,0 kg e 12 kg, estão sobre o eixo Ox, respetivamente em <i>x</i> = 0 e <i>x</i> = 2,0 m. " +
            "Determina a posição do centro de massa.</p>",
          solucao:
            "<p><span class=\"math\"><i>x</i><sub>CM</sub> = (8,0 × 0 + 12 × 2,0)/(8,0 + 12) = 24/20 = 1,2 m</span>.</p>" +
            "<p>O CM está mais próximo da massa maior, como seria de esperar.</p>",
          fonte: "Elaborado a partir do diapositivo “Sistemas de Partículas”"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Uma barra uniforme de 2,0 kg e 1,0 m tem colada na extremidade uma esfera de 3,0 kg (tratada como partícula). " +
            "Determina a posição do CM em relação à extremidade livre da barra.</p>",
          solucao:
            "<p>CM da barra: <i>x</i> = 0,50 m. Esfera: <i>x</i> = 1,0 m.</p>" +
            "<p><span class=\"math\"><i>x</i><sub>CM</sub> = (2,0 × 0,50 + 3,0 × 1,0)/5,0 = 4,0/5,0 = 0,80 m</span>.</p>" +
            "<p>Fica mais perto da esfera porque ela tem maior massa.</p>",
          fonte: "Elaborado a partir do diapositivo “Sistemas de Partículas”"
        }
      ]
    },
    {
      id: "c6-2",
      numero: "6.2",
      titulo: "Quantidade de movimento",
      resumo: "p = mv: a grandeza que só muda se houver impulso de forças externas.",
      secoes: [
        {
          titulo: "Definição",
          html:
            "<p>A <strong>quantidade de movimento</strong> (ou momento linear) de uma partícula é:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:21px\"><span class=\"vec\">p</span> = <i>m</i><span class=\"vec\">v</span></p>" +
            "<p>É uma grandeza vetorial; unidade SI <span class=\"math\">kg·m·s<sup>-1</sup></span> (equivalente a N·s).</p>"
        },
        {
          titulo: "A 2.ª lei na forma de Newton",
          html:
            "<p>Newton enunciou a 2.ª lei como <span class=\"math\"><span class=\"vec\">F</span> = d<span class=\"vec\">p</span>/d<i>t</i></span>. " +
            "Para massa constante recupera-se <span class=\"math\"><span class=\"vec\">F</span> = <i>m</i><span class=\"vec\">a</span></span>, mas a forma " +
            "com <i>p</i> é mais geral (aplica-se também a massa variável, como um foguetão).</p>" +
            "<p>Consequência direta:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">Σ<span class=\"vec\">F</span><sub>ext</sub> = 0 ⇒ <span class=\"vec\">p</span> constante</p>"
        },
        {
          titulo: "Sistema de partículas",
          html:
            "<p>A quantidade de movimento total é a soma vetorial das quantidades de movimento de cada partícula:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">P</span><sub>sist</sub> = Σ<i>m</i><sub>i</sub><span class=\"vec\">v</span><sub>i</sub> = M<span class=\"vec\">v</span><sub>CM</sub></p>" +
            "<p>e</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"frac\"><span class=\"num\">d<span class=\"vec\">P</span><sub>sist</sub></span><span class=\"den\">d<i>t</i></span></span> = Σ<span class=\"vec\">F</span><sub>ext</sub></p>" +
            "<p><strong>Lei da conservação:</strong> se a resultante das forças externas for nula, a quantidade de movimento total " +
            "do sistema conserva-se — módulo, direção e sentido.</p>" +
            "<p>Isto é válido mesmo quando há forças internas intensas (explosões, colisões): elas cancelam-se aos pares.</p>"
        },
        {
          titulo: "Quando se aplica",
          html:
            "<ul>" +
            "<li><strong>Colisões e explosões</strong>: as forças internas são enormes e as externas (atrito, peso) desprezáveis " +
            "durante o contacto.</li>" +
            "<li><strong>Propulsão</strong>: foguetão, barco que se afasta do cais, pessoa que salta de um carrinho.</li>" +
            "<li><strong>Recuo de armas</strong>: a bala ganha momento para a frente, a arma para trás.</li>" +
            "</ul>" +
            "<div class=\"callout\"><span class=\"ci\">⚠</span><div><p>Conservação de <i>p</i> ≠ conservação de energia. " +
            "Numa colisão perfeitamente inelástica <i>p</i> conserva-se sempre, mas a energia cinética <em>não</em>.</p></div></div>"
        }
      ],
      formulas: [
        { nome: "Quantidade de movimento", expr: "<span class=\"vec\">p</span> = <i>m</i><span class=\"vec\">v</span>", onde: "kg·m/s" },
        { nome: "2.ª lei (forma geral)", expr: "<span class=\"vec\">F</span> = d<span class=\"vec\">p</span>/d<i>t</i>", onde: "" },
        { nome: "Sistema", expr: "<span class=\"vec\">P</span> = Σ<i>m</i><sub>i</sub><span class=\"vec\">v</span><sub>i</sub> = M<span class=\"vec\">v</span><sub>CM</sub>", onde: "" },
        { nome: "Conservação", expr: "Σ<span class=\"vec\">F</span><sub>ext</sub> = 0 ⇒ <span class=\"vec\">P</span><sub>i</sub> = <span class=\"vec\">P</span><sub>f</sub>", onde: "sempre vetorial" }
      ],
      exemplos: [
        {
          titulo: "Força necessária para variar a quantidade de movimento",
          enunciado:
            "<p>Que força constante é necessária para aumentar a quantidade de movimento de um corpo de 2300 para " +
            "3000 kg·m/s em 50 s?</p>",
          passos: [
            "<span class=\"math\"><i>F</i> = Δ<i>p</i>/Δ<i>t</i></span>.",
            "<span class=\"math\">Δ<i>p</i> = 3000 − 2300 = 700 kg·m/s</span>.",
            "<span class=\"math\"><i>F</i> = 700/50 = 14 N</span>."
          ],
          resultado: "<span class=\"math\"><i>F</i> = 14 N</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Qual é a força constante necessária para aumentar a quantidade de movimento de um corpo de 2300 para " +
            "3000 kg·m·s<sup>-1</sup> em 50 s?</p>",
          solucao:
            "<p><span class=\"math\"><i>F</i> = Δ<i>p</i>/Δ<i>t</i> = (3000 − 2300)/50 = 14 N</span>.</p>" +
            "<p>Note-se que não é preciso saber a massa: a variação de <i>p</i> já a inclui.</p>",
          fonte: "Ficha F4 — prob. 1"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Dois patinadores, de 60 kg e 40 kg, estão em repouso sobre gelo. Empurram-se mutuamente e o de 60 kg " +
            "afasta-se a 1,5 m/s. Determina a velocidade do outro e a energia cinética total após o empurrão.</p>",
          solucao:
            "<p>Sem forças externas horizontais, <span class=\"math\"><i>P</i></span> conserva-se: <span class=\"math\">0 = 60(1,5) + 40<i>v</i></span> ⇒ " +
            "<span class=\"math\"><i>v</i> = −2,25 m/s</span> (sentido oposto).</p>" +
            "<p><span class=\"math\"><i>E</i><sub>c</sub> = ½(60)(1,5<sup>2</sup>) + ½(40)(2,25<sup>2</sup>) = 67,5 + 101,3 = 169 J</span>.</p>" +
            "<p>Esta energia veio do trabalho muscular dos patinadores — não estava lá antes.</p>",
          fonte: "Elaborado a partir do diapositivo “Sistemas de Partículas”"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Bolas de 1,0 kg são lançadas horizontalmente com velocidade <i>v</i><sub>0</sub> para dentro de um carrinho de 9,0 kg " +
            "inicialmente em repouso (atrito e resistência do ar desprezáveis). " +
            "a) Quantas bolas conterá o carrinho quando a sua velocidade for <i>v</i><sub>0</sub>/2? " +
            "b) Determina <i>v</i><sub>0</sub> sabendo que a energia cinética do conjunto nessa situação é 9,0 J. " +
            "c) Se não se parasse de atirar bolas, qual seria a velocidade limite?</p>",
          solucao:
            "<p>a) Conservação de <i>p</i>: <span class=\"math\"><i>n</i>(1)<i>v</i><sub>0</sub> = (9 + <i>n</i>)(<i>v</i><sub>0</sub>/2)</span> ⇒ " +
            "<span class=\"math\">2<i>n</i> = 9 + <i>n</i> ⇒ <i>n</i> = 9</span> bolas.</p>" +
            "<p>b) <span class=\"math\"><i>E</i><sub>c</sub> = ½(18)(<i>v</i><sub>0</sub>/2)<sup>2</sup> = 2,25<i>v</i><sub>0</sub><sup>2</sup> = 9,0</span> ⇒ " +
            "<span class=\"math\"><i>v</i><sub>0</sub> = 2,0 m/s</span>.</p>" +
            "<p>c) Se <i>n</i> → ∞, o carrinho é cada vez mais pesado mas cada vez recebe menos velocidade: " +
            "<span class=\"math\"><i>v</i> = <i>n v</i><sub>0</sub>/(9+<i>n</i>) → <i>v</i><sub>0</sub> = 2,0 m/s</span>.</p>" +
            "<p>Curiosamente, o limite é <em>igual</em> à velocidade das bolas — o carrinho nunca as ultrapassa.</p>",
          fonte: "Ficha F4 — prob. 2"
        }
      ]
    },
    {
      id: "c6-3",
      numero: "6.3",
      titulo: "Impulso e teorema do impulso",
      resumo: "Força × tempo: porque é que um airbag salva vidas.",
      secoes: [
        {
          titulo: "Impulso",
          html:
            "<p>Durante uma colisão a força varia no tempo. O <strong>impulso</strong> é a integral da força nesse intervalo:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">I</span> = <span class=\"op\">∫</span><sub>t<sub>i</sub></sub><sup>t<sub>f</sub></sup> <span class=\"vec\">F</span> d<i>t</i> = <span class=\"vec\">F</span><sub>média</sub> Δ<i>t</i></p>" +
            "<p>Geometricamente, é a <strong>área sob o gráfico F(t)</strong>. Unidade SI: <span class=\"math\">N·s = kg·m/s</span> " +
            "(as mesmas unidades da quantidade de movimento).</p>"
        },
        {
          titulo: "Teorema do impulso-quantidade de movimento",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:21px\"><span class=\"vec\">I</span> = Δ<span class=\"vec\">p</span> = <span class=\"vec\">p</span><sub>f</sub> − <span class=\"vec\">p</span><sub>i</sub></p>" +
            "<p>O impulso da <strong>resultante</strong> das forças é igual à variação da quantidade de movimento. " +
            "Equivalente a <i>F</i> = Δ<i>p</i>/Δ<i>t</i>.</p>" +
            "<p><strong>Aplicação prática:</strong> para uma dada variação de <i>p</i> (por exemplo, parar um corpo), " +
            "aumentar Δ<i>t</i> reduz a força média. É o princípio do airbag, do capacete, do colchão, dos joelhos fletidos " +
            "ao saltar.</p>" +
            "<p>Um airbag aumenta o tempo de paragem de ~0,01 s para ~0,15 s: a força média cai 15 vezes.</p>"
        },
        {
          titulo: "Gráfico F(t)",
          html:
            "<p>O impulso é a área. Para uma força triangular (sobe e desce linearmente), a área é <span class=\"math\">½ F<sub>max</sub> Δ<i>t</i></span>. " +
            "Para um impulso constante durante Δ<i>t</i>, é <span class=\"math\"><i>F</i>Δ<i>t</i></span>.</p>" +
            "<p>A força média é a altura de um retângulo com a mesma área.</p>"
        },
        {
          titulo: "Impulso e colisões",
          html:
            "<p>Numa colisão, os impulsos que os dois corpos trocam são iguais e opostos (3.ª lei), logo a variação total de " +
            "quantidade de movimento é nula:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><span class=\"vec\">I</span><sub>A→B</sub> = −<span class=\"vec\">I</span><sub>B→A</sub></p>" +
            "<p>É esta simetria que garante a conservação de <i>p</i> durante o choque.</p>"
        }
      ],
      formulas: [
        { nome: "Impulso", expr: "<span class=\"vec\">I</span> = <span class=\"op\">∫</span><span class=\"vec\">F</span>d<i>t</i> = <span class=\"vec\">F</span><sub>média</sub>Δ<i>t</i>", onde: "área sob F(t)" },
        { nome: "Teorema", expr: "<span class=\"vec\">I</span> = Δ<span class=\"vec\">p</span>", onde: "I em N·s" },
        { nome: "Força média", expr: "<span class=\"vec\">F</span><sub>média</sub> = Δ<span class=\"vec\">p</span>/Δ<i>t</i>", onde: "para uma dada colisão" },
        { nome: "Unidade", expr: "1 N·s = 1 kg·m/s", onde: "" }
      ],
      exemplos: [
        {
          titulo: "Impulso de uma força variável",
          enunciado:
            "<p>Uma força cresce linearmente de 0 a 400 N em 0,05 s e volta a zero em mais 0,03 s. Qual o impulso e a força média?</p>",
          figura: FIG.impulsoTri(),
          passos: [
            "Área do triângulo: <span class=\"math\"><i>I</i> = ½ × base × altura = ½ × 0,08 × 400 = 16 N·s</span>.",
            "Força média: <span class=\"math\"><i>F</i><sub>média</sub> = 16/0,08 = 200 N</span> — metade do valor de pico.",
            "Se o corpo tiver 2,0 kg inicialmente em repouso, fica com <span class=\"math\"><i>v</i> = Δ<i>p</i>/<i>m</i> = 16/2,0 = 8,0 m/s</span>."
          ],
          resultado: "<span class=\"math\"><i>I</i> = 16 N·s</span>; <span class=\"math\"><i>F</i><sub>média</sub> = 200 N</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um homem de 800 N de peso lança-se de um cais com velocidade 2,7 m/s na direção que faz 30º com a horizontal. " +
            "Determina as componentes horizontal e vertical da força média exercida sobre o cais durante os 0,8 s que leva a iniciar o salto.</p>",
          solucao:
            "<p>Massa: <span class=\"math\"><i>m</i> = 800/9,8 = 81,6 kg</span>.</p>" +
            "<p>Componentes da velocidade: <span class=\"math\"><i>v</i><sub>x</sub> = 2,7 cos30º = 2,34 m/s</span>; " +
            "<span class=\"math\"><i>v</i><sub>y</sub> = 2,7 sen30º = 1,35 m/s</span>.</p>" +
            "<p>Força média = Δ<i>p</i>/Δ<i>t</i> em cada eixo:</p>" +
            "<ul><li>Horizontal: <span class=\"math\"><i>F</i><sub>x</sub> = 81,6 × 2,34/0,8 = 239 N</span></li>" +
            "<li>Vertical: <span class=\"math\"><i>F</i><sub>y</sub> = 81,6 × 1,35/0,8 = 138 N</span></li></ul>" +
            "<p>Pela 3.ª lei, o cais exerce sobre o homem forças iguais e opostas.</p>",
          fonte: "Ficha F4 — prob. 4"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma bala de 0,010 kg é disparada horizontalmente contra um bloco de 10 kg em repouso sobre uma mesa. " +
            "Após o choque o conjunto move-se 4,0 cm antes de parar; μ = 0,20. " +
            "a) Velocidade da bala imediatamente antes do choque. b) Se a bala demora 0,002 s a imobilizar-se, qual é a força média " +
            "exercida pelo bloco sobre a bala?</p>",
          solucao:
            "<p>a) Após o choque a energia cinética é dissipada pelo atrito: <span class=\"math\">½<i>M V</i><sup>2</sup> = μ<i>Mg d</i></span> ⇒</p>" +
            "<p><span class=\"math\"><i>V</i> = √(2μg<i>d</i>) = √(2 × 0,20 × 9,8 × 0,04) = 0,396 m/s</span>.</p>" +
            "<p>Conservação de <i>p</i> no choque: <span class=\"math\">0,010<i>v</i> = 10,01 × 0,396</span> ⇒ " +
            "<span class=\"math\"><i>v</i> = 396 m/s</span>.</p>" +
            "<p>b) <span class=\"math\"><i>F</i><sub>média</sub> = <i>m</i>|<i>v</i><sub>f</sub> − <i>v</i><sub>i</sub>|/Δ<i>t</i> = " +
            "0,010 × (396 − 0,4)/0,002 = 1980 N</span>.</p>" +
            "<p>É cerca de 200× o peso da bala, e é por isso que ela se deforma.</p>",
          fonte: "Ficha F4 — prob. 6"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um bloco A de 50 kg move-se a 5,0 m/s para a esquerda sobre uma mesa sem atrito. É puxado por um fio, " +
            "que passa numa roldana, com um corpo B de 20 kg suspenso (o fio exerce 98 N constantes sobre A). " +
            "Usando o teorema do impulso, determina o instante em que A: a) para; b) tem 5,0 m/s para a direita.</p>",
          solucao:
            "<p>Impulso da força de 98 N sobre A, no sentido do movimento pretendido (<i>t</i> em segundos): " +
            "<span class=\"math\"><i>I</i> = 98<i>t</i></span>.</p>" +
            "<p>a) Para A parar: <span class=\"math\">98<i>t</i> = <i>m</i>Δ<i>v</i> = 50 × 5,0 = 250</span> ⇒ <span class=\"math\"><i>t</i> = 2,55 s</span>.</p>" +
            "<p>b) Para inverter o sentido: <span class=\"math\">98<i>t</i> = 50 × (5,0 + 5,0) = 500</span> ⇒ <span class=\"math\"><i>t</i> = 5,10 s</span>.</p>" +
            "<p><em>Nota:</em> com o fio a exercer força constante, a aceleração é <span class=\"math\">98/50 = 1,96 m/s²</span>; " +
            "os mesmos resultados se obtêm por cinemática. O teorema do impulso apenas evita calcular a aceleração.</p>",
          fonte: "Ficha F4 — prob. 7 (enunciado adaptado)"
        }
      ]
    },
    {
      id: "c6-4",
      numero: "6.4",
      titulo: "Colisões: elásticas, inelásticas e coeficiente de restituição",
      resumo: "O que se conserva, o que se perde e como classificar um choque.",
      secoes: [
        {
          titulo: "Classificação",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Tipo</th><th>Quantidade de movimento</th><th>Energia cinética</th></tr></thead><tbody>" +
            "<tr><td><strong>Perfeitamente elástica</strong></td><td>conserva-se</td><td>conserva-se</td></tr>" +
            "<tr><td><strong>Inelástica</strong></td><td>conserva-se</td><td>parte perde-se</td></tr>" +
            "<tr><td><strong>Perfeitamente inelástica</strong></td><td>conserva-se</td><td>perde-se o máximo possível (seguem juntos)</td></tr>" +
            "</tbody></table></div>" +
            "<p>Em <strong>todas</strong> as colisões (sem forças externas impulsivas) a quantidade de movimento total conserva-se. " +
            "Em choques reais (carros, bolas), a energia cinética perdida transforma-se em deformação, calor e som.</p>",
          figura: FIG.choque()
        },
        {
          titulo: "Colisão perfeitamente inelástica",
          html:
            "<p>Os corpos ficam juntos, com velocidade comum <i>V</i>:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>m</i><sub>1</sub><i>v</i><sub>1</sub> + <i>m</i><sub>2</sub><i>v</i><sub>2</sub> = (<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>)<i>V</i></p>" +
            "<p>Energia cinética perdida:</p>" +
            "<p class=\"math\" style=\"text-align:center\">Δ<i>E</i><sub>c</sub> = −<span class=\"frac\"><span class=\"num\"><i>m</i><sub>1</sub><i>m</i><sub>2</sub></span><span class=\"den\">2(<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>)</span></span>(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>)<sup>2</sup></p>"
        },
        {
          titulo: "Colisão elástica a uma dimensão",
          html:
            "<p>Conservação de <i>p</i> e de <i>E</i><sub>c</sub> conduzem a uma relação simples entre as velocidades relativas:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>v</i><sub>2f</sub> − <i>v</i><sub>1f</sub> = −(<i>v</i><sub>2i</sub> − <i>v</i><sub>1i</sub>)</p>" +
            "<p>Ou seja: a velocidade relativa de aproximação é igual à de afastamento (em módulo).</p>" +
            "<p>Casos particulares úteis:</p>" +
            "<ul>" +
            "<li><strong>Massas iguais</strong>: trocam de velocidades.</li>" +
            "<li><strong>Alvo em repouso e massa muito maior</strong>: o projétil recua com a mesma rapidez.</li>" +
            "<li><strong>Alvo em repouso e massa muito menor</strong>: o projétil continua quase inalterado.</li>" +
            "</ul>"
        },
        {
          titulo: "Coeficiente de restituição",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>e</i> = −<span class=\"frac\"><span class=\"num\"><i>v</i><sub>2f</sub> − <i>v</i><sub>1f</sub></span><span class=\"den\"><i>v</i><sub>2i</sub> − <i>v</i><sub>1i</sub></span></span></p>" +
            "<div class=\"table-scroll\"><table><thead><tr><th>Valor</th><th>Tipo de choque</th></tr></thead><tbody>" +
            "<tr><td><i>e</i> = 1</td><td>perfeitamente elástico</td></tr>" +
            "<tr><td>0 &lt; <i>e</i> &lt; 1</td><td>parcialmente inelástico (real)</td></tr>" +
            "<tr><td><i>e</i> = 0</td><td>perfeitamente inelástico (seguem juntos)</td></tr>" +
            "</tbody></table></div>" +
            "<p>Numa bola que cai e ressalta de uma altura <i>h</i> para <i>h</i>′, verifica-se " +
            "<span class=\"math\"><i>e</i> = √(<i>h</i>′/<i>h</i>)</span>.</p>"
        },
        {
          titulo: "Estratégia para problemas de colisão",
          html:
            "<ol>" +
            "<li>Identifica o sistema e confirma que as forças externas impulsivas são desprezáveis.</li>" +
            "<li>Escreve a conservação de <i>p</i> (uma equação por dimensão).</li>" +
            "<li>Se o choque for elástico, junta a equação das velocidades relativas (ou a conservação de <i>E</i><sub>c</sub>).</li>" +
            "<li>Depois do choque, aplica cinemática/energia ao movimento seguinte (subida, travagem…).</li>" +
            "</ol>"
        }
      ],
      formulas: [
        { nome: "Conservação de p", expr: "<i>m</i><sub>1</sub><i>v</i><sub>1i</sub> + <i>m</i><sub>2</sub><i>v</i><sub>2i</sub> = <i>m</i><sub>1</sub><i>v</i><sub>1f</sub> + <i>m</i><sub>2</sub><i>v</i><sub>2f</sub>", onde: "1D, com sinais" },
        { nome: "Choque inelástico", expr: "(<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>)<i>V</i> = Σ<i>m</i><sub>i</sub><i>v</i><sub>i</sub>", onde: "seguem juntos" },
        { nome: "Choque elástico", expr: "<i>v</i><sub>2f</sub> − <i>v</i><sub>1f</sub> = −(<i>v</i><sub>2i</sub> − <i>v</i><sub>1i</sub>)", onde: "1D" },
        { nome: "Coeficiente de restituição", expr: "<i>e</i> = −(<i>v</i><sub>2f</sub>−<i>v</i><sub>1f</sub>)/(<i>v</i><sub>2i</sub>−<i>v</i><sub>1i</sub>)", onde: "0 ≤ e ≤ 1" },
        { nome: "Ressalto", expr: "<i>e</i> = √(<i>h</i>′/<i>h</i>)", onde: "bola que cai" },
        { nome: "Energia perdida (inelástico)", expr: "Δ<i>E</i><sub>c</sub> = −<span class=\"frac\"><span class=\"num\"><i>m</i><sub>1</sub><i>m</i><sub>2</sub></span><span class=\"den\">2(<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>)</span></span>(<i>v</i><sub>1</sub>−<i>v</i><sub>2</sub>)<sup>2</sup>", onde: "" }
      ],
      exemplos: [
        {
          titulo: "Projétil que fica alojado num bloco suspenso",
          enunciado:
            "<p>Um projétil de 30 g atinge horizontalmente um corpo de 30 kg suspenso por um fio de 1,0 m. O projétil penetra " +
            "e o conjunto sobe 3,0 cm. a) Velocidade do projétil. b) Há conservação de energia antes e depois da colisão?</p>",
          passos: [
            "Depois do choque, conservação de energia no movimento de subida: <span class=\"math\">½<i>MV</i><sup>2</sup> = <i>Mgh</i></span> ⇒ " +
            "<span class=\"math\"><i>V</i> = √(2 × 9,8 × 0,03) = 0,767 m/s</span>.",
            "Choque perfeitamente inelástico: <span class=\"math\">0,030<i>v</i> = (30 + 0,030)(0,767)</span> ⇒ " +
            "<span class=\"math\"><i>v</i> = 768 m/s</span>.",
            "b) <span class=\"math\"><i>E</i><sub>c</sub></span> antes = <span class=\"math\">½(0,030)(768)<sup>2</sup> ≈ 8,8 × 10<sup>3</sup> J</span>; " +
            "depois = <span class=\"math\">½(30,03)(0,767)<sup>2</sup> ≈ 8,8 J</span>.",
            "Perderam-se ~99,9 % da energia cinética na deformação e no calor. A quantidade de movimento, essa, conservou-se."
          ],
          resultado: "<span class=\"math\"><i>v</i> ≈ 768 m/s</span>; a energia cinética <strong>não</strong> se conserva no choque"
        }
      ],
      exercicios: [
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um projétil de 30 g atinge horizontalmente um corpo de 30 kg suspenso por um fio de 1,0 m, alojando-se nele. " +
            "O conjunto sobe até uma altura máxima de 3,0 cm. a) Calcula a velocidade do projétil. " +
            "b) Verifica se há conservação de energia antes e depois da colisão.</p>",
          solucao:
            "<p>a) Movimento após o choque (energia conservada): <span class=\"math\"><i>V</i> = √(2<i>gh</i>) = √(2 × 9,8 × 0,03) = 0,767 m/s</span>.</p>" +
            "<p>Choque (quantidade de movimento conservada): <span class=\"math\"><i>m</i><sub>1</sub><i>v</i> = (<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>)<i>V</i></span> ⇒</p>" +
            "<p><span class=\"math\"><i>v</i> = (30,03 × 0,767)/0,030 = 768 m/s</span>.</p>" +
            "<p>b) <span class=\"math\"><i>E</i><sub>c,i</sub> = ½(0,030)(768)<sup>2</sup> = 8,84 kJ</span>; " +
            "<span class=\"math\"><i>E</i><sub>c,f</sub> = ½(30,03)(0,767)<sup>2</sup> = 8,83 J</span>.</p>" +
            "<p>Há uma perda de 99,9 % — a colisão é completamente inelástica. Depois do choque, sim, a energia mecânica " +
            "conserva-se na subida.</p>",
          fonte: "Ficha F4 — prob. 5"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um barco de 136 kg com um homem (72,6 kg) e um menino (27 kg) está em repouso em águas paradas. " +
            "O menino mergulha da popa com velocidade horizontal 2,44 m/s em relação à água; depois o homem mergulha, também " +
            "da popa, com 2,12 m/s. a) Velocidade do barco e do homem após o salto do menino. b) Velocidade do barco após o salto do homem. " +
            "c) Se ambos saltassem simultaneamente a 2,44 m/s, qual seria a velocidade final do barco?</p>",
          solucao:
            "<p>a) Considerando positivo o sentido do salto: <span class=\"math\">0 = 27(2,44) + (136 + 72,6)<i>v</i></span> ⇒ " +
            "<span class=\"math\"><i>v</i> = −0,32 m/s</span>.</p>" +
            "<p>b) Agora o sistema é barco + homem, com velocidade inicial −0,32 m/s:</p>" +
            "<p><span class=\"math\">208,6(−0,32) = 136<i>v</i> + 72,6(2,12)</span> ⇒ " +
            "<span class=\"math\"><i>v</i> = (−66,8 − 153,9)/136 = −1,62 m/s</span>.</p>" +
            "<p>c) Simultaneamente: <span class=\"math\">0 = (27 + 72,6)(2,44) + 136<i>v</i></span> ⇒ " +
            "<span class=\"math\"><i>v</i> = −1,79 m/s</span>.</p>" +
            "<p>Os resultados diferem: a ordem dos saltos importa porque cada salto altera a velocidade inicial do seguinte.</p>",
          fonte: "Ficha F4 — prob. 3"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Duas bolas de 0,20 kg e 0,30 kg movem-se em sentidos opostos a 4,0 m/s e 2,0 m/s, respetivamente. " +
            "a) Se colidirem e ficarem juntas, qual a velocidade final e quanta energia se perde? " +
            "b) Se a colisão for elástica, quais as velocidades finais? (Usa <i>e</i> = 1.)</p>",
          solucao:
            "<p>Tomando positivo o sentido da bola de 0,20 kg: <span class=\"math\"><i>v</i><sub>1</sub> = +4,0</span>, <span class=\"math\"><i>v</i><sub>2</sub> = −2,0</span>.</p>" +
            "<p>a) <span class=\"math\">0,20(4,0) + 0,30(−2,0) = 0,50<i>V</i></span> ⇒ <span class=\"math\"><i>V</i> = (0,8 − 0,6)/0,5 = 0,40 m/s</span>.</p>" +
            "<p>Energia antes: <span class=\"math\">½(0,2)(16) + ½(0,3)(4) = 1,6 + 0,6 = 2,2 J</span>; depois: " +
            "<span class=\"math\">½(0,5)(0,16) = 0,04 J</span>. Perderam-se 2,16 J.</p>" +
            "<p>b) Sistema: <span class=\"math\">0,2<i>v</i><sub>1f</sub> + 0,3<i>v</i><sub>2f</sub> = 0,2</span> — e a condição de elasticidade " +
            "<span class=\"math\"><i>v</i><sub>2f</sub> − <i>v</i><sub>1f</sub> = −(−2,0 − 4,0) = 6,0</span>.</p>" +
            "<p>Resolvendo: <span class=\"math\"><i>v</i><sub>1f</sub> = (0,2 − 0,3×6,0)/0,5 = −3,2 m/s</span>; " +
            "<span class=\"math\"><i>v</i><sub>2f</sub> = 2,8 m/s</span> (as bolas invertem o sentido do movimento).</p>" +
            "<p>Verificação de energia: <span class=\"math\">½(0,2)(3,2<sup>2</sup>) + ½(0,3)(2,8<sup>2</sup>) = 1,024 + 1,176 = 2,2 J</span> ✓ " +
            "(igual à energia inicial, como exige um choque elástico).</p>",
          fonte: "Elaborado a partir do diapositivo “Impulso e Choques”"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Uma bola deixa cair de 1,80 m e ressalta até 1,15 m. Determina o coeficiente de restituição e a fração de energia perdida.</p>",
          solucao:
            "<p><span class=\"math\"><i>e</i> = √(<i>h</i>′/<i>h</i>) = √(1,15/1,80) = √0,639 = 0,80</span>.</p>" +
            "<p>Fração de energia cinética conservada = <span class=\"math\"><i>e</i><sup>2</sup> = 0,64</span>; perde-se 36 % " +
            "em cada ressalto (deformação da bola e do solo, som, calor).</p>",
          fonte: "Elaborado a partir do diapositivo “Impulso e Choques”"
        }
      ]
    }
  ]
});
