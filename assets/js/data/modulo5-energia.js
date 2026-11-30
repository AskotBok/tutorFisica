window.CURSO = window.CURSO || [];
window.CURSO.push({
  id: "m5",
  numero: "5",
  titulo: "Trabalho e Energia",
  subtitulo: "A forma mais poderosa de resolver problemas de mecânica sem olhar para o tempo.",
  icone: "⚡",
  capitulos: [
    {
      id: "c5-1",
      numero: "5.1",
      titulo: "Trabalho de uma força",
      resumo: "Trabalho é força vezes deslocamento na direção da força — e pode ser negativo.",
      secoes: [
        {
          titulo: "Definição",
          html:
            "<p>Quando uma força <span class=\"math\"><span class=\"vec\">F</span></span> atua num corpo que sofre um deslocamento " +
            "infinitesimal <span class=\"math\">d<span class=\"vec\">r</span></span>, o trabalho é o <strong>produto escalar</strong>:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">d<i>W</i> = <span class=\"vec\">F</span> · d<span class=\"vec\">r</span> = <i>F</i> cos θ · d<i>s</i></p>" +
            "<p>onde θ é o ângulo entre a força e o deslocamento. O trabalho total ao longo de um percurso é a soma " +
            "(integral) dos trabalhos infinitesimais:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>W</i> = <span class=\"op\">∫</span><sub>A</sub><sup>B</sup> <span class=\"vec\">F</span>·d<span class=\"vec\">s</span></p>" +
            "<p>Unidade SI: <strong>joule (J)</strong> = N·m = kg·m²·s⁻².</p>"
        },
        {
          titulo: "Força constante",
          html:
            "<p>Se <span class=\"math\"><span class=\"vec\">F</span></span> é constante em módulo, direção e sentido:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>W</i> = <i>F</i> Δ<i>s</i> cos θ</p>" +
            "<ul>" +
            "<li>θ = 0º → trabalho máximo positivo (<i>W</i> = <i>F</i>Δ<i>s</i>).</li>" +
            "<li>θ = 90º → <strong>trabalho nulo</strong> (a força não contribui para o deslocamento).</li>" +
            "<li>θ = 180º → trabalho negativo (força a travar o movimento).</li>" +
            "</ul>" +
            "<p>Exemplos de trabalho nulo: a normal num corpo que desliza sobre superfície horizontal; a tensão num corpo " +
            "que se move em círculo em torno do centro (o fio é perpendicular à velocidade).</p>"
        },
        {
          titulo: "Soma de trabalhos",
          html:
            "<p>Se atuam várias forças, o <strong>trabalho total</strong> é a soma algébrica dos trabalhos de cada uma — " +
            "que é igual ao trabalho da resultante:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>W</i><sub>total</sub> = <i>W</i><sub>1</sub> + <i>W</i><sub>2</sub> + … = <i>W</i><sub>resultante</sub></p>" +
            "<p>Esta propriedade é a base do teorema da energia cinética (capítulo 5.2).</p>"
        },
        {
          titulo: "Força variável: a área do gráfico",
          html:
            "<p>Quando <i>F</i> varia com a posição, o trabalho é a <strong>área sob o gráfico</strong> <i>F</i><sub>x</sub> vs <i>x</i> " +
            "(com sinal: negativa abaixo do eixo).</p>" +
            "<p>Caso mais importante — a <strong>mola</strong>, que obedece à lei de Hooke <span class=\"math\"><i>F</i> = <i>k</i><i>x</i></span>:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>W</i><sub>mola</sub> = <span class=\"op\">∫</span><sub>x<sub>0</sub></sub><sup>x<sub>1</sub></sup> (−<i>k</i><i>x</i>)d<i>x</i> = −(½<i>k</i><i>x</i><sub>1</sub><sup>2</sup> − ½<i>k</i><i>x</i><sub>0</sub><sup>2</sup>)</p>" +
            "<p>O sinal negativo significa que a mola <em>se opõe</em> à deformação: quando a comprimimos, a mola realiza " +
            "trabalho negativo; quem a comprime realiza trabalho positivo.</p>"
        },
        {
          titulo: "Potência (antecipação)",
          html:
            "<p>O trabalho por unidade de tempo é a potência; para uma força constante, " +
            "<span class=\"math\"><i>P</i> = <i>W</i>/Δ<i>t</i> = <span class=\"vec\">F</span>·<span class=\"vec\">v</span></span>. " +
            "Retomamos em 5.3.</p>"
        }
      ],
      formulas: [
        { nome: "Trabalho (força constante)", expr: "<i>W</i> = <i>F</i> Δ<i>s</i> cos θ", onde: "θ entre F e o deslocamento" },
        { nome: "Trabalho (geral)", expr: "<i>W</i> = <span class=\"op\">∫</span> <span class=\"vec\">F</span>·d<span class=\"vec\">s</span>", onde: "área sob F(x)" },
        { nome: "Trabalho da mola", expr: "<i>W</i> = −½<i>k</i>(<i>x</i><sub>1</sub><sup>2</sup> − <i>x</i><sub>0</sub><sup>2</sup>)", onde: "lei de Hooke" },
        { nome: "Unidade", expr: "1 J = 1 N·m = 1 kg·m<sup>2</sup>·s<sup>-2</sup>", onde: "" }
      ],
      exemplos: [
        {
          titulo: "Força que puxa com ângulo",
          enunciado: "<p>Uma força de 60 N puxa um caixote ao longo de 5,0 m, fazendo 30º com a horizontal. Qual o trabalho realizado?</p>",
          passos: [
            "<span class=\"math\"><i>W</i> = <i>F</i>Δ<i>s</i> cos θ = 60 × 5,0 × cos 30º</span>.",
            "<span class=\"math\"><i>W</i> = 300 × 0,866 = 260 J</span>.",
            "Se a força fosse horizontal (θ = 0), o trabalho seria 300 J: a componente vertical não realiza trabalho."
          ],
          resultado: "<span class=\"math\"><i>W</i> ≈ 2,6 × 10<sup>2</sup> J</span>"
        },
        {
          titulo: "Trabalho a partir do gráfico F(x)",
          enunciado:
            "<p>Uma força horizontal vale 8,0 N entre <i>x</i> = 0 e <i>x</i> = 0,20 m, e depois diminui linearmente até zero em <i>x</i> = 0,30 m. " +
            "Calcula o trabalho total de <i>x</i> = 0 a <i>x</i> = 0,30 m.</p>",
          figura: FIG.fxGrafico(),
          passos: [
            "Troço retangular (0 a 0,20 m): <span class=\"math\"><i>W</i><sub>1</sub> = 8,0 × 0,20 = 1,6 J</span>.",
            "Troço triangular (0,20 a 0,30 m): <span class=\"math\"><i>W</i><sub>2</sub> = ½ × 0,10 × 8,0 = 0,40 J</span>.",
            "Total: <span class=\"math\"><i>W</i> = 1,6 + 0,40 = 2,0 J</span>."
          ],
          resultado: "<span class=\"math\"><i>W</i> = 2,0 J</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Um caixote é arrastado 4,0 m sobre uma superfície horizontal por uma força de 50 N que faz 25º com a horizontal. " +
            "O atrito é de 12 N. Determina o trabalho de cada força e o trabalho total.</p>",
          solucao:
            "<p>Força aplicada: <span class=\"math\"><i>W</i><sub>F</sub> = 50 × 4,0 × cos 25º = 181,3 J</span>.</p>" +
            "<p>Atrito (oposto ao movimento, θ = 180º): <span class=\"math\"><i>W</i><sub>at</sub> = −12 × 4,0 = −48,0 J</span>.</p>" +
            "<p>Peso e normal são perpendiculares ao deslocamento: <span class=\"math\"><i>W</i><sub>P</sub> = <i>W</i><sub>N</sub> = 0</span>.</p>" +
            "<p>Total: <span class=\"math\"><i>W</i><sub>total</sub> = 181,3 − 48,0 = 133 J</span>.</p>" +
            "<p>Este trabalho total vai traduzir-se num aumento da energia cinética do caixote.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Uma mola de constante <i>k</i> = 400 N/m é comprimida 5,0 cm a partir da posição de equilíbrio. " +
            "a) Trabalho realizado pela mola. b) Trabalho realizado pelo agente que a comprime. c) Trabalho da mola no regresso ao equilíbrio.</p>",
          solucao:
            "<p>a) <span class=\"math\"><i>W</i><sub>mola</sub> = −½<i>k</i>(<i>x</i><sup>2</sup> − 0) = −½(400)(0,05)<sup>2</sup> = −0,50 J</span>. " +
            "Negativo: a mola opõe-se à compressão.</p>" +
            "<p>b) O agente aplica uma força igual e oposta em cada instante, logo <span class=\"math\"><i>W</i><sub>agente</sub> = +0,50 J</span>. " +
            "Essa energia fica armazenada como energia potencial elástica.</p>" +
            "<p>c) No regresso, o deslocamento inverte-se e a força da mola acompanha-o: <span class=\"math\"><i>W</i> = +0,50 J</span>. " +
            "A mola devolve exatamente a energia armazenada.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        }
      ]
    },
    {
      id: "c5-2",
      numero: "5.2",
      titulo: "Energia cinética e teorema trabalho-energia",
      resumo: "O trabalho total é igual à variação da energia cinética — sempre.",
      secoes: [
        {
          titulo: "Energia cinética",
          html:
            "<p>Energia associada ao movimento:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:21px\"><i>E</i><sub>c</sub> = ½<i>m</i><i>v</i><sup>2</sup></p>" +
            "<p>É sempre ≥ 0 e depende do <em>quadrado</em> da velocidade: duplicar a velocidade quadruplica a energia cinética. " +
            "Por isso travar de 100 km/h é muito pior do que travar de 50 km/h.</p>"
        },
        {
          titulo: "Dedução do teorema",
          html:
            "<p>Para uma força resultante ao longo de Ox:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>W</i> = ∫<i>F</i> d<i>x</i> = ∫<i>m</i>(d<i>v</i>/d<i>t</i>)d<i>x</i> = <i>m</i>∫<i>v</i> d<i>v</i> = ½<i>m</i><i>v</i><sub>2</sub><sup>2</sup> − ½<i>m</i><i>v</i><sub>1</sub><sup>2</sup></p>" +
            "<p>Generalizando:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>W</i><sub>total</sub> = Δ<i>E</i><sub>c</sub> = ½<i>m</i><i>v</i><sub>f</sub><sup>2</sup> − ½<i>m</i><i>v</i><sub>i</sub><sup>2</sup></p>" +
            "<p>Este teorema vale para <strong>qualquer</strong> força — conservativa ou não. É a ferramenta ideal quando se " +
            "conhecem deslocamentos e velocidades mas não os tempos.</p>"
        },
        {
          titulo: "Como usar",
          html:
            "<ol>" +
            "<li>Identifica todas as forças e calcula os seus trabalhos (ou o trabalho total).</li>" +
            "<li>Escreve <span class=\"math\"><i>W</i><sub>total</sub> = ½<i>m</i>(<i>v</i><sub>f</sub><sup>2</sup> − <i>v</i><sub>i</sub><sup>2</sup>)</span>.</li>" +
            "<li>Resolve para o que falta.</li>" +
            "</ol>" +
            "<p><strong>Bónus:</strong> combinando com <span class=\"math\"><i>W</i><sub>at</sub> = −<i>f</i><sub>at</sub>Δ<i>s</i></span> obtém-se " +
            "a distância de travagem sem calcular acelerações:</p>" +
            "<p class=\"math\" style=\"text-align:center\">μ<i>mg</i>Δ<i>s</i> = ½<i>mv</i><sup>2</sup> ⇒ Δ<i>s</i> = <span class=\"frac\"><span class=\"num\"><i>v</i><sup>2</sup></span><span class=\"den\">2μ<i>g</i></span></span></p>"
        },
        {
          titulo: "Cuidado com a interpretação",
          html:
            "<p>Trabalho positivo aumenta a energia cinética; trabalho negativo diminui-a; trabalho nulo mantém-na " +
            "(mesmo que a direção mude, como no movimento circular uniforme).</p>" +
            "<p>Se a resultante é perpendicular à velocidade, a rapidez não muda — é o caso da força centrípeta.</p>"
        }
      ],
      formulas: [
        { nome: "Energia cinética", expr: "<i>E</i><sub>c</sub> = ½<i>m</i><i>v</i><sup>2</sup>", onde: "J" },
        { nome: "Teorema trabalho-energia", expr: "<i>W</i><sub>total</sub> = Δ<i>E</i><sub>c</sub>", onde: "vale para qualquer força" },
        { nome: "Forma expandida", expr: "½<i>m</i><i>v</i><sub>f</sub><sup>2</sup> = ½<i>m</i><i>v</i><sub>i</sub><sup>2</sup> + <i>W</i>", onde: "" },
        { nome: "Distância de travagem", expr: "Δ<i>s</i> = <i>v</i><sup>2</sup>/(2μ<i>g</i>)", onde: "só atrito como força horizontal" }
      ],
      exemplos: [
        {
          titulo: "Travagem: energia em vez de cinemática",
          enunciado:
            "<p>Um automóvel de 1200 kg circula a 108 km/h e trava até parar. O coeficiente de atrito entre pneus e estrada é 0,60. " +
            "Determina a distância de travagem e o trabalho da força de atrito.</p>",
          passos: [
            "Converter: <span class=\"math\"><i>v</i> = 30 m/s</span>.",
            "Energia cinética inicial: <span class=\"math\">½ × 1200 × 900 = 5,4 × 10<sup>5</sup> J</span>.",
            "O atrito é a única força horizontal: <span class=\"math\"><i>f</i> = μ<i>mg</i> = 0,60 × 1200 × 9,8 = 7056 N</span>.",
            "<span class=\"math\">7056 × Δ<i>s</i> = 5,4 × 10<sup>5</sup> ⇒ Δ<i>s</i> = 76,5 m</span>.",
            "Trabalho do atrito: <span class=\"math\">−7056 × 76,5 = −5,4 × 10<sup>5</sup> J</span> — exatamente a energia cinética que desapareceu."
          ],
          resultado: "<span class=\"math\">Δ<i>s</i> = 76,5 m</span>; <span class=\"math\"><i>W</i><sub>at</sub> = −5,4 × 10<sup>5</sup> J</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um bloco de 2,0 kg desliza numa superfície horizontal com <i>v</i><sub>0</sub> = 6,0 m/s e para ao fim de 4,5 m. " +
            "Determina o módulo da força de atrito e o coeficiente de atrito.</p>",
          solucao:
            "<p>Teorema: <span class=\"math\"><i>W</i><sub>at</sub> = 0 − ½ × 2,0 × 36 = −36 J</span>.</p>" +
            "<p><span class=\"math\"><i>f</i> = 36/4,5 = 8,0 N</span>.</p>" +
            "<p><span class=\"math\">μ = <i>f</i>/(<i>mg</i>) = 8,0/(2,0 × 9,8) = 0,41</span>.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um caixote de 10 kg é empurrado 3,0 m ao longo de um plano inclinado de 25º, partindo do repouso, por uma força " +
            "paralela ao plano de 100 N. O atrito vale 15 N. Determina a velocidade final.</p>",
          solucao:
            "<p>Trabalhos:</p>" +
            "<ul>" +
            "<li>Força aplicada: <span class=\"math\">100 × 3,0 = 300 J</span></li>" +
            "<li>Peso: <span class=\"math\">−<i>mg</i> sen θ Δ<i>s</i> = −10 × 9,8 × 0,423 × 3,0 = −124 J</span></li>" +
            "<li>Atrito: <span class=\"math\">−15 × 3,0 = −45 J</span></li>" +
            "<li>Normal: 0</li>" +
            "</ul>" +
            "<p><span class=\"math\"><i>W</i><sub>total</sub> = 300 − 124 − 45 = 131 J</span>.</p>" +
            "<p><span class=\"math\">½ × 10 × <i>v</i><sup>2</sup> = 131 ⇒ <i>v</i> = 5,1 m/s</span>.</p>" +
            "<p>Resolução por energias: não foi preciso conhecer o tempo nem a aceleração.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        }
      ]
    },
    {
      id: "c5-3",
      numero: "5.3",
      titulo: "Potência e rendimento",
      resumo: "Quão depressa se realiza trabalho — e quanto se perde pelo caminho.",
      secoes: [
        {
          titulo: "Potência média e instantânea",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>P</i><sub>m</sub> = <span class=\"frac\"><span class=\"num\">Δ<i>W</i></span><span class=\"den\">Δ<i>t</i></span></span> &nbsp;·&nbsp; <i>P</i> = <span class=\"frac\"><span class=\"num\">d<i>W</i></span><span class=\"den\">d<i>t</i></span></span> = <span class=\"vec\">F</span>·<span class=\"vec\">v</span></p>" +
            "<p>Unidade SI: <strong>watt (W)</strong> = J/s. Potências do dia a dia: lâmpada 10 W, micro-ondas 1000 W, " +
            "carro 100 kW, central elétrica 1 GW.</p>" +
            "<p>Em unidades antigas: <span class=\"math\">1 CV ≈ 735 W</span> (cavalo-vapor), <span class=\"math\">1 hp ≈ 746 W</span>.</p>" +
            "<p><strong>Interpretação de <i>P</i> = <i>F v</i>:</strong> a mesma potência permite força grande a velocidade " +
            "pequena ou força pequena a velocidade grande. É por isso que um carro em subida muda para mudança baixa.</p>"
        },
        {
          titulo: "Potência e energia cinética",
          html:
            "<p>Se toda a potência for usada para acelerar:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>P</i> = <span class=\"frac\"><span class=\"num\">Δ<i>E</i><sub>c</sub></span><span class=\"den\">Δ<i>t</i></span></span> = <span class=\"frac\"><span class=\"num\">½<i>m</i>(<i>v</i><sub>f</sub><sup>2</sup> − <i>v</i><sub>i</sub><sup>2</sup>)</span><span class=\"den\">Δ<i>t</i></span></span></p>" +
            "<p>Note que o tempo para subir de 0 a 100 km/h é proporcional a <i>v</i>² — acelerar nos últimos km/h custa " +
            "muito mais do que no início.</p>"
        },
        {
          titulo: "Rendimento",
          html:
            "<p>Nenhuma máquina converte toda a energia que recebe em trabalho útil: há sempre dissipação por atrito, calor ou som.</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\">η = <span class=\"frac\"><span class=\"num\">Trabalho útil</span><span class=\"den\">Energia fornecida</span></span></p>" +
            "<p>η é <strong>adimensional</strong> e <strong>menor que 1</strong> (em percentagem, &lt; 100 %). " +
            "Um motor com η = 0,25 aproveita um quarto da energia; o resto aquece o ambiente.</p>"
        },
        {
          titulo: "Eficiência e conservação de energia",
          html:
            "<p>A energia não desaparece: a parte “perdida” transforma-se noutra forma. Por isso a energia total do universo " +
            "se mantém constante — só a energia <em>útil</em> é que diminui.</p>"
        }
      ],
      formulas: [
        { nome: "Potência média", expr: "<i>P</i> = Δ<i>W</i>/Δ<i>t</i>", onde: "W = watt" },
        { nome: "Potência instantânea", expr: "<i>P</i> = <span class=\"vec\">F</span>·<span class=\"vec\">v</span> = <i>Fv</i> cos θ", onde: "força constante" },
        { nome: "Aceleração com potência", expr: "<i>P</i> = ½<i>m</i>(<i>v</i><sub>f</sub><sup>2</sup> − <i>v</i><sub>i</sub><sup>2</sup>)/Δ<i>t</i>", onde: "" },
        { nome: "Rendimento", expr: "η = <i>W</i><sub>útil</sub>/<i>E</i><sub>fornecida</sub>", onde: "0 < η < 1" }
      ],
      exemplos: [
        {
          titulo: "Potência de um automóvel",
          enunciado:
            "<p>Um automóvel de 1500 kg acelera de 0 a 96 km/h em 6,5 s. a) Qual é a potência média? b) Quanto tempo demorará " +
            "a acelerar de 80 km/h para 112 km/h (supondo a mesma potência)?</p>",
          passos: [
            "Converter: <span class=\"math\">0 → 26,67 m/s</span>; <span class=\"math\">80 km/h = 22,22 m/s</span>; <span class=\"math\">112 km/h = 31,11 m/s</span>.",
            "Trabalho (variação de <i>E</i><sub>c</sub>): <span class=\"math\"><i>W</i> = ½ × 1500 × 26,67<sup>2</sup> = 5,33 × 10<sup>5</sup> J</span>.",
            "a) <span class=\"math\"><i>P</i> = 5,33 × 10<sup>5</sup>/6,5 = 8,21 × 10<sup>4</sup> W ≈ 82 kW</span> (≈ 110 CV).",
            "b) <span class=\"math\">Δ<i>E</i><sub>c</sub> = ½ × 1500 × (31,11<sup>2</sup> − 22,22<sup>2</sup>) = ½ × 1500 × 473,8 = 3,55 × 10<sup>5</sup> J</span>.",
            "<span class=\"math\">Δ<i>t</i> = 3,55 × 10<sup>5</sup>/8,21 × 10<sup>4</sup> = 4,3 s</span>."
          ],
          resultado: "a) <span class=\"math\"><i>P</i> ≈ 82 kW</span>; b) <span class=\"math\">Δ<i>t</i> ≈ 4,3 s</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um automóvel de 1500 kg acelera de 0 a 96 km/h em 6,5 s. a) Determina a potência média desenvolvida. " +
            "b) Quanto tempo demoraria a acelerar de 80 km/h a 112 km/h com a mesma potência?</p>",
          solucao:
            "<p>a) <span class=\"math\"><i>v</i><sub>f</sub> = 96/3,6 = 26,67 m/s</span>; " +
            "<span class=\"math\"><i>W</i> = ½(1500)(26,67)<sup>2</sup> = 5,33 × 10<sup>5</sup> J</span>; " +
            "<span class=\"math\"><i>P</i> = 5,33 × 10<sup>5</sup>/6,5 = 82 kW</span> (110 CV).</p>" +
            "<p>b) <span class=\"math\"><i>v</i><sub>i</sub> = 22,22 m/s</span>, <span class=\"math\"><i>v</i><sub>f</sub> = 31,11 m/s</span>:</p>" +
            "<p><span class=\"math\">Δ<i>t</i> = <span class=\"frac\"><span class=\"num\">½(1500)(31,11<sup>2</sup> − 22,22<sup>2</sup>)</span><span class=\"den\">8,21 × 10<sup>4</sup></span></span> = 4,3 s</span>.</p>" +
            "<p>É mais rápido subir 32 km/h “a meio” do que 96 km/h desde o repouso — coerente com <i>E</i><sub>c</sub> ∝ <i>v</i>².</p>",
          fonte: "Diapositivos “Trabalho e Energia” (exemplo) / Ficha F5"
        },
        {
          nivel: "Básico",
          enunciado:
            "<p>Um motor elétrico eleva um corpo de 200 kg a 1,0 m/s com velocidade constante. A potência elétrica consumida é 3,0 kW. " +
            "Determina a potência útil e o rendimento.</p>",
          solucao:
            "<p>Potência útil (vencer o peso): <span class=\"math\"><i>P</i><sub>útil</sub> = <i>mgv</i> = 200 × 9,8 × 1,0 = 1960 W</span>.</p>" +
            "<p><span class=\"math\">η = 1960/3000 = 0,65 = 65 %</span>.</p>" +
            "<p>Os 1040 W restantes dissipam-se em calor nas resistências e nos rolamentos.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um carro sobe uma rampa a 72 km/h com uma força de tração de 3,0 kN. Determina a potência do motor " +
            "e a energia consumida em 10 min.</p>",
          solucao:
            "<p><span class=\"math\"><i>v</i> = 20 m/s</span>; <span class=\"math\"><i>P</i> = <i>Fv</i> = 3000 × 20 = 60 kW</span>.</p>" +
            "<p><span class=\"math\">Δ<i>E</i> = <i>P</i>Δ<i>t</i> = 60 000 × 600 = 3,6 × 10<sup>7</sup> J = 36 MJ</span> (10 kWh).</p>" +
            "<p>Se o rendimento for 30 %, o combustível forneceu <span class=\"math\">36/0,30 = 120 MJ</span>.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        }
      ]
    },
    {
      id: "c5-4",
      numero: "5.4",
      titulo: "Forças conservativas e energia potencial",
      resumo: "Quando o trabalho não depende do caminho, pode guardar-se em energia potencial.",
      secoes: [
        {
          titulo: "Forças conservativas",
          html:
            "<p>Uma força é <strong>conservativa</strong> se o trabalho entre dois pontos <em>não depende da trajetória</em>. " +
            "Equivalentemente: o trabalho ao longo de qualquer percurso fechado é nulo.</p>" +
            "<ul><li><strong>Conservativas:</strong> gravítica, elástica, elétrica.</li>" +
            "<li><strong>Não conservativas:</strong> atrito, resistência do ar, tensão aplicada de fora.</li></ul>" +
            "<p>Para forças conservativas define-se <strong>energia potencial</strong> <i>E</i><sub>p</sub> tal que:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>W</i><sub>conservativa</sub> = −Δ<i>E</i><sub>p</sub> = <i>E</i><sub>p,i</sub> − <i>E</i><sub>p,f</sub></p>"
        },
        {
          titulo: "Energia potencial gravítica",
          html:
            "<p>Perto da superfície terrestre:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>E</i><sub>p</sub> = <i>mgh</i></p>" +
            "<p>onde <i>h</i> é medido a partir de uma <strong>referência escolhida arbitrariamente</strong> (onde <i>E</i><sub>p</sub> = 0). " +
            "Só variações de energia potencial têm significado físico.</p>" +
            "<p>Ao subir, a gravidade realiza trabalho negativo e o sistema ganha energia potencial; ao descer, devolve-a " +
            "como energia cinética.</p>" +
            "<p><strong>Longe da Terra</strong> (campo gravítico newtoniano): <span class=\"math\"><i>E</i><sub>p</sub> = −<i>GMm</i>/<i>r</i></span>.</p>"
        },
        {
          titulo: "Energia potencial elástica",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>E</i><sub>pe</sub> = ½<i>k</i><i>x</i><sup>2</sup></p>" +
            "<p>com <i>x</i> a deformação medida a partir do comprimento natural. É igual ao trabalho que a mola realizaria " +
            "ao regressar ao equilíbrio.</p>"
        },
        {
          titulo: "Força e energia potencial",
          html:
            "<p>Numa dimensão:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>F</i><sub>x</sub> = −<span class=\"frac\"><span class=\"num\">d<i>E</i><sub>p</sub></span><span class=\"den\">d<i>x</i></span></span></p>" +
            "<p>A força aponta sempre no sentido em que a energia potencial <em>diminui</em> — é o significado físico da " +
            "inclinação negativa.</p>" +
            "<p>Equilíbrio: <i>F</i> = 0 ⇔ d<i>E</i><sub>p</sub>/d<i>x</i> = 0 (mínimo, máximo ou patamar).</p>" +
            "<div class=\"table-scroll\"><table><thead><tr><th>Forma de <i>E</i><sub>p</sub>(x)</th><th>Equilíbrio</th></tr></thead><tbody>" +
            "<tr><td>Mínimo (curva em U)</td><td><strong>estável</strong> — pequeno deslocamento gera força restauradora</td></tr>" +
            "<tr><td>Máximo</td><td><strong>instável</strong> — pequeno deslocamento afasta o corpo</td></tr>" +
            "<tr><td>Patamar horizontal</td><td><strong>neutro</strong></td></tr>" +
            "</tbody></table></div>"
        }
      ],
      formulas: [
        { nome: "Trabalho de força conservativa", expr: "<i>W</i><sub>c</sub> = −Δ<i>E</i><sub>p</sub>", onde: "independente do caminho" },
        { nome: "Energia potencial gravítica", expr: "<i>E</i><sub>p</sub> = <i>mgh</i>", onde: "h a partir de referência" },
        { nome: "Energia potencial elástica", expr: "<i>E</i><sub>pe</sub> = ½<i>k</i><i>x</i><sup>2</sup>", onde: "x = deformação" },
        { nome: "Força a partir de Ep", expr: "<i>F</i><sub>x</sub> = −d<i>E</i><sub>p</sub>/d<i>x</i>", onde: "" },
        { nome: "Longe da Terra", expr: "<i>E</i><sub>p</sub> = −<i>GMm</i>/<i>r</i>", onde: "referência no infinito" }
      ],
      exemplos: [
        {
          titulo: "Trabalho da gravidade em três percursos",
          enunciado:
            "<p>Um corpo de massa <i>m</i> é levado de uma altura <i>h</i><sub>0</sub> até <i>h</i><sub>f</sub> por três caminhos diferentes " +
            "(direto, em degraus, em ziguezague). Compara o trabalho realizado pela gravidade.</p>",
          passos: [
            "A gravidade é conservativa: o trabalho só depende das alturas inicial e final.",
            "<span class=\"math\"><i>W</i><sub>P</sub> = −<i>mg</i>(<i>h</i><sub>f</sub> − <i>h</i><sub>0</sub>) = −Δ<i>E</i><sub>p</sub></span>.",
            "Nos três percursos o resultado é o mesmo. Se <i>h</i><sub>f</sub> &gt; <i>h</i><sub>0</sub>, o trabalho é negativo."
          ],
          resultado: "<span class=\"math\"><i>W</i><sub>P</sub> = −<i>mg</i>Δ<i>h</i></span>, igual nos três percursos"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Uma mola de constante 200 N/m é distendida 15 cm. a) Qual a energia potencial elástica armazenada? " +
            "b) Que trabalho realizou o agente que a distendeu?</p>",
          solucao:
            "<p>a) <span class=\"math\"><i>E</i><sub>pe</sub> = ½ × 200 × (0,15)<sup>2</sup> = 2,25 J</span>.</p>" +
            "<p>b) O agente realizou <span class=\"math\">+2,25 J</span> (a mola realizou −2,25 J). Essa energia fica armazenada.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um corpo de 3,0 kg é elevado de 1,0 m para 5,0 m. a) Variação de energia potencial. b) Trabalho do peso. " +
            "c) Trabalho da força que o eleva (a velocidade constante).</p>",
          solucao:
            "<p>a) <span class=\"math\">Δ<i>E</i><sub>p</sub> = <i>mg</i>Δ<i>h</i> = 3,0 × 9,8 × 4,0 = 117,6 J</span>.</p>" +
            "<p>b) <span class=\"math\"><i>W</i><sub>P</sub> = −Δ<i>E</i><sub>p</sub> = −118 J</span>.</p>" +
            "<p>c) A velocidade é constante ⇒ <span class=\"math\">Δ<i>E</i><sub>c</sub> = 0</span> ⇒ <span class=\"math\"><i>W</i><sub>total</sub> = 0</span> ⇒ " +
            "<span class=\"math\"><i>W</i><sub>força</sub> = +118 J</span>.</p>" +
            "<p>Note bem: o corpo não ganhou energia cinética, mas o <em>sistema Terra-corpo</em> ganhou energia potencial.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Determina a força associada a <span class=\"math\"><i>E</i><sub>p</sub>(<i>x</i>) = ½<i>k</i><i>x</i><sup>2</sup></span> e " +
            "classifica o equilíbrio em <i>x</i> = 0.</p>",
          solucao:
            "<p><span class=\"math\"><i>F</i><sub>x</sub> = −d<i>E</i><sub>p</sub>/d<i>x</i> = −<i>k</i><i>x</i></span> — a lei de Hooke, " +
            "com sinal que restaura o equilíbrio.</p>" +
            "<p>Em <i>x</i> = 0 a derivada anula-se: é um ponto de equilíbrio. Como <i>E</i><sub>p</sub> tem um mínimo, " +
            "o equilíbrio é <strong>estável</strong>.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        }
      ]
    },
    {
      id: "c5-5",
      numero: "5.5",
      titulo: "Conservação da energia mecânica",
      resumo: "Quando só a gravidade e as molas trabalham, a soma da energia cinética com a potencial mantém-se constante.",
      secoes: [
        {
          titulo: "Energia mecânica",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>E</i><sub>m</sub> = <i>E</i><sub>c</sub> + <i>E</i><sub>p</sub></p>" +
            "<p>Se atuarem apenas forças conservativas (peso, mola):</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>E</i><sub>m,i</sub> = <i>E</i><sub>m,f</sub></p>" +
            "<p>Se atuarem forças não conservativas (ex.: atrito), a variação da energia mecânica é igual ao trabalho delas:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>W</i><sub>não cons.</sub> = Δ<i>E</i><sub>m</sub></p>" +
            "<p>Como o atrito realiza trabalho negativo, a energia mecânica <strong>diminui</strong> — mas a energia total " +
            "conserva-se (transforma-se em calor).</p>"
        },
        {
          titulo: "Receita de aplicação",
          html:
            "<ol>" +
            "<li>Escolhe dois estados (inicial e final) e a referência de <i>E</i><sub>p</sub>.</li>" +
            "<li>Escreve <i>E</i><sub>c</sub> + <i>E</i><sub>pg</sub> + <i>E</i><sub>pe</sub> em cada estado.</li>" +
            "<li>Iguala, acrescentando <i>W</i><sub>atrito</sub> = −<i>f</i>Δ<i>s</i> se houver atrito.</li>" +
            "<li>Resolve para a incógnita (normalmente uma velocidade).</li>" +
            "</ol>" +
            "<p>Vantagem enorme: não é preciso saber a forma da trajetória nem o tempo. É o método preferido para " +
            "loops, montanhas-russas, molas e pêndulos.</p>"
        },
        {
          titulo: "Condições de “chegar ao topo”",
          html:
            "<p>Numa circunferência vertical de raio <i>r</i>, para o corpo não perder contacto no ponto mais alto " +
            "precisa de <span class=\"math\"><i>v</i><sub>topo</sub> ≥ √(<i>gr</i>)</span>.</p>" +
            "<p>Com conservação de energia, a velocidade mínima no ponto mais baixo é:</p>" +
            "<p class=\"math\" style=\"text-align:center\">½<i>mv</i><sub>0</sub><sup>2</sup> = ½<i>m</i>(<i>gr</i>) + <i>mg</i>(2<i>r</i>) ⇒ <i>v</i><sub>0</sub> = √(5<i>gr</i>)</p>" +
            "<p>Se for apenas para <em>atingir</em> o topo sem a condição de contacto (ex.: um aro em que o corpo desliza " +
            "por dentro de uma calha), basta <span class=\"math\"><i>v</i><sub>0</sub> = √(4<i>gr</i>)</span>.</p>"
        },
        {
          titulo: "Energia e movimento de um sistema",
          html:
            "<p>Num sistema de várias partículas, a energia potencial gravítica total pode calcular-se como se toda a massa " +
            "estivesse no centro de massa: <span class=\"math\"><i>E</i><sub>p</sub> = <i>Mgh</i><sub>CM</sub></span>. " +
            "Este resultado é retomado no módulo dos sistemas de partículas.</p>"
        }
      ],
      formulas: [
        { nome: "Energia mecânica", expr: "<i>E</i><sub>m</sub> = ½<i>mv</i><sup>2</sup> + <i>mgh</i> + ½<i>kx</i><sup>2</sup>", onde: "soma das formas presentes" },
        { nome: "Conservação", expr: "<i>E</i><sub>m,i</sub> = <i>E</i><sub>m,f</sub>", onde: "só forças conservativas" },
        { nome: "Com atrito", expr: "<i>E</i><sub>m,f</sub> − <i>E</i><sub>m,i</sub> = −<i>f</i>Δ<i>s</i>", onde: "trabalho do atrito" },
        { nome: "Loop completo", expr: "<i>v</i><sub>0,min</sub> = √(5<i>gr</i>)", onde: "não perder contacto no topo" }
      ],
      exemplos: [
        {
          titulo: "Dois blocos sobre uma mola",
          enunciado:
            "<p>Um bloco de 2,0 kg está em repouso sobre uma mola vertical de <i>k</i> = 400 N/m. Coloca-se em cima um bloco de 4,0 kg, " +
            "que toca a superfície e é libertado. a) Velocidade máxima dos blocos. b) Força máxima exercida sobre a mola.</p>",
          figura: FIG.mola(),
          passos: [
            "Compressão inicial (equilíbrio do bloco de 2 kg): <span class=\"math\"><i>x</i><sub>0</sub> = 2(9,8)/400 = 0,049 m</span>.",
            "Nova posição de equilíbrio (6 kg): <span class=\"math\"><i>x</i><sub>e</sub> = 6(9,8)/400 = 0,147 m</span>. A velocidade é máxima aí.",
            "Energia entre o início e o equilíbrio: <span class=\"math\">Δ<i>E</i><sub>pg</sub> = 6 × 9,8 × 0,098 = 5,76 J</span> (desce); " +
            "<span class=\"math\">Δ<i>E</i><sub>pe</sub> = ½(400)(0,147<sup>2</sup> − 0,049<sup>2</sup>) = 3,84 J</span> (aumenta).",
            "<span class=\"math\">½(6)<i>v</i><sup>2</sup> = 5,76 − 3,84 = 1,92 J ⇒ <i>v</i> = 0,80 m/s</span>.",
            "Amplitude da oscilação em torno de <i>x</i><sub>e</sub>: <span class=\"math\">½<i>kA</i><sup>2</sup> = 1,92 ⇒ <i>A</i> = 0,098 m</span>.",
            "Compressão máxima: <span class=\"math\"><i>x</i><sub>max</sub> = 0,147 + 0,098 = 0,245 m</span>; força máxima: " +
            "<span class=\"math\"><i>F</i> = 400 × 0,245 = 98 N</span>."
          ],
          resultado: "<span class=\"math\"><i>v</i><sub>max</sub> = 0,80 m/s</span>; <span class=\"math\"><i>F</i><sub>max</sub> = 98 N</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um bloco de 2,0 kg está em repouso sobre uma mola de <i>k</i> = 400 N/m. Coloca-se em cima um bloco de 4,0 kg, " +
            "que é libertado. Determina: a) a velocidade máxima dos blocos; b) a força máxima exercida sobre os blocos.</p>",
          solucao:
            "<p>Compressões de equilíbrio: <span class=\"math\"><i>x</i><sub>0</sub> = 0,049 m</span> (2 kg) e " +
            "<span class=\"math\"><i>x</i><sub>e</sub> = 0,147 m</span> (6 kg).</p>" +
            "<p>Balanço de energia entre o instante da libertação e o equilíbrio:</p>" +
            "<p class=\"math\" style=\"text-align:center\">½(6)<i>v</i><sup>2</sup> = <i>mg</i>(<i>x</i><sub>e</sub> − <i>x</i><sub>0</sub>) − ½<i>k</i>(<i>x</i><sub>e</sub><sup>2</sup> − <i>x</i><sub>0</sub><sup>2</sup>)</p>" +
            "<p><span class=\"math\">= 5,76 − 3,84 = 1,92 J ⇒ <i>v</i> = 0,80 m/s</span>.</p>" +
            "<p>b) A amplitude é <span class=\"math\"><i>A</i> = 0,098 m</span>, logo <span class=\"math\"><i>x</i><sub>max</sub> = 0,245 m</span> " +
            "e <span class=\"math\"><i>F</i> = <i>kx</i><sub>max</sub> = 98 N</span>.</p>",
          fonte: "Ficha F5 — prob. 1"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>O cabo de um elevador de 3000 kg parte-se quando este está parado com o piso 7,5 m acima de uma mola de " +
            "<i>k</i> = 2,0 × 10<sup>6</sup> N/m. Um dispositivo de segurança cria uma força de atrito de 6,0 × 10<sup>3</sup> N. " +
            "a) Compressão máxima da mola. b) Velocidade do elevador quando a mola regressa à posição de equilíbrio.</p>",
          solucao:
            "<p>a) Desce <i>d</i> + <i>x</i> contra o atrito; a mola comprime <i>x</i>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">(<i>mg</i> − <i>f</i>)(<i>d</i> + <i>x</i>) = ½<i>kx</i><sup>2</sup></p>" +
            "<p><span class=\"math\">(29 400 − 6000)(7,5 + <i>x</i>) = 10<sup>6</sup><i>x</i><sup>2</sup></span> → " +
            "<span class=\"math\">10<sup>6</sup><i>x</i><sup>2</sup> − 23 400<i>x</i> − 175 500 = 0</span>.</p>" +
            "<p><span class=\"math\"><i>x</i> = 0,43 m</span> (a outra raiz é negativa).</p>" +
            "<p>b) No regresso à posição natural da mola, o percurso total é <span class=\"math\"><i>d</i> + 2<i>x</i> = 8,36 m</span>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">½<i>mv</i><sup>2</sup> = <i>mgd</i> − <i>f</i>(<i>d</i> + 2<i>x</i>) " +
            "= 220 500 − 50 172 = 170 328 J</p>" +
            "<p><span class=\"math\"><i>v</i> = √(2 × 170 328/3000) = 10,7 m/s</span>.</p>",
          fonte: "Ficha F5 — prob. 2"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um corpo de 0,10 kg é impulsionado por uma mola de <i>k</i> = 600 N/m e entra numa calha que termina numa " +
            "circunferência vertical de raio 0,50 m. Determina a deformação mínima da mola para que o corpo complete a volta " +
            "sem perder contacto.</p>",
          figura: FIG.loop(),
          solucao:
            "<p>No topo, a condição de contacto é <span class=\"math\"><i>v</i><sub>t</sub><sup>2</sup> ≥ <i>gr</i> = 4,9</span>.</p>" +
            "<p>Conservação de energia entre a mola comprimida (<i>x</i>) e o topo:</p>" +
            "<p class=\"math\" style=\"text-align:center\">½<i>kx</i><sup>2</sup> = ½<i>mv</i><sub>t</sub><sup>2</sup> + <i>mg</i>(2<i>r</i>)</p>" +
            "<p><span class=\"math\">½(600)<i>x</i><sup>2</sup> = ½(0,10)(4,9) + 0,10 × 9,8 × 1,0 = 0,245 + 0,98 = 1,225 J</span></p>" +
            "<p><span class=\"math\"><i>x</i> = √(2 × 1,225/600) = 0,064 m</span> (6,4 cm).</p>",
          fonte: "Ficha F5 — prob. 7"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>A mola 1 (<i>k</i> = 200 N/m) é comprimida 0,20 m e impulsiona um corpo de 1,0 kg, que depois comprime a mola 2 " +
            "(<i>k</i> = 300 N/m) situada 0,60 m mais abaixo. Desprezando o atrito, determina a deformação máxima da mola 2.</p>",
          solucao:
            "<p>Energia inicial: <span class=\"math\">½ × 200 × 0,20<sup>2</sup> = 4,0 J</span>.</p>" +
            "<p>Ao comprimir a mola 2, o corpo desceu 0,60 m e ganhou energia cinética convertida em potencial elástica e gravítica " +
            "(referência no ponto mais baixo):</p>" +
            "<p class=\"math\" style=\"text-align:center\">4,0 + <i>mgh</i> = ½<i>k</i><sub>2</sub><i>x</i><sup>2</sup></p>" +
            "<p><span class=\"math\">4,0 + 1,0 × 9,8 × 0,60 = 4,0 + 5,88 = 9,88 J = 150<i>x</i><sup>2</sup></span></p>" +
            "<p><span class=\"math\"><i>x</i> = √(9,88/150) = 0,26 m</span>.</p>",
          fonte: "Ficha F5 — prob. 8"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um esquiador de 70 kg parte do repouso de uma altura de 20 m e chega à base com 15 m/s. Que fração da energia " +
            "mecânica inicial foi dissipada pelo atrito?</p>",
          solucao:
            "<p><span class=\"math\"><i>E</i><sub>i</sub> = <i>mgh</i> = 70 × 9,8 × 20 = 13 720 J</span>.</p>" +
            "<p><span class=\"math\"><i>E</i><sub>f</sub> = ½<i>mv</i><sup>2</sup> = ½ × 70 × 225 = 7875 J</span>.</p>" +
            "<p>Energia dissipada: <span class=\"math\">13 720 − 7875 = 5845 J</span>, ou seja <span class=\"math\">5845/13 720 = 0,43</span> (43 %).</p>" +
            "<p>O trabalho do atrito foi <span class=\"math\">−5845 J</span>, igual à variação de energia mecânica.</p>",
          fonte: "Elaborado a partir dos diapositivos “Trabalho e Energia”"
        }
      ]
    }
  ]
});
