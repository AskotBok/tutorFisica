window.CURSO = window.CURSO || [];
window.CURSO.push({
  id: "m7",
  numero: "7",
  titulo: "Dinâmica do Corpo Rígido",
  subtitulo: "Rotação: momento de inércia, binário e momento angular.",
  icone: "🌀",
  capitulos: [
    {
      id: "c7-1",
      numero: "7.1",
      titulo: "Cinemática de rotação",
      resumo: "Ângulo, velocidade angular e aceleração angular — as mesmas equações, outras letras.",
      secoes: [
        {
          titulo: "Corpo rígido",
          html:
            "<p>Um <strong>corpo rígido</strong> é aquele em que a distância entre dois pontos quaisquer se mantém constante. " +
            "Quando roda em torno de um eixo fixo, todos os pontos descrevem circunferências centradas nesse eixo e, " +
            "no mesmo intervalo de tempo, varrem o <strong>mesmo ângulo</strong>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">ω<sub>a</sub> = ω<sub>b</sub> &nbsp;mas&nbsp; <i>v</i><sub>a</sub> ≠ <i>v</i><sub>b</sub> &nbsp;(<i>v</i> = ω<i>r</i>)</p>"
        },
        {
          titulo: "Grandezas angulares",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">θ = <span class=\"frac\"><span class=\"num\"><i>s</i></span><span class=\"den\"><i>r</i></span></span> (rad) &nbsp;·&nbsp; ω = <span class=\"frac\"><span class=\"num\">dθ</span><span class=\"den\">d<i>t</i></span></span> (rad/s) &nbsp;·&nbsp; α = <span class=\"frac\"><span class=\"num\">dω</span><span class=\"den\">d<i>t</i></span></span> (rad/s²)</p>" +
            "<p>Relações com as grandezas lineares de um ponto à distância <i>r</i> do eixo:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>s</i> = <i>r</i>θ &nbsp;·&nbsp; <i>v</i> = ω<i>r</i> &nbsp;·&nbsp; <i>a</i><sub>t</sub> = α<i>r</i> &nbsp;·&nbsp; <i>a</i><sub>n</sub> = ω<sup>2</sup><i>r</i></p>"
        },
        {
          titulo: "Representação vetorial de ω",
          html:
            "<p>O vetor <span class=\"math\"><span class=\"vec\">ω</span></span> tem:</p>" +
            "<ul>" +
            "<li><strong>direção</strong> perpendicular ao plano do movimento (ao longo do eixo de rotação);</li>" +
            "<li><strong>sentido</strong> dado pela regra da mão direita (dedos no sentido da rotação, polegar no sentido de <span class=\"math\"><span class=\"vec\">ω</span></span>);</li>" +
            "<li><strong>módulo</strong> ω.</li></ul>" +
            "<p>Atenção: o movimento não se dá na direção do vetor, mas <em>em torno</em> dele. O deslocamento angular " +
            "não é um vetor verdadeiro (a adição não é comutativa para grandes rotações), mas ω e α são.</p>"
        },
        {
          titulo: "Rotação uniformemente variada",
          html:
            "<p>Com α constante, as equações são formalmente idênticas às da translação:</p>" +
            "<div class=\"table-scroll\"><table><thead><tr><th>Translação</th><th>Rotação</th></tr></thead><tbody>" +
            "<tr><td class=\"math\"><i>v</i> = <i>v</i><sub>0</sub> + <i>a</i><i>t</i></td><td class=\"math\">ω = ω<sub>0</sub> + α<i>t</i></td></tr>" +
            "<tr><td class=\"math\"><i>x</i> = <i>x</i><sub>0</sub> + <i>v</i><sub>0</sub><i>t</i> + ½<i>a</i><i>t</i><sup>2</sup></td><td class=\"math\">θ = θ<sub>0</sub> + ω<sub>0</sub><i>t</i> + ½α<i>t</i><sup>2</sup></td></tr>" +
            "<tr><td class=\"math\"><i>v</i><sup>2</sup> = <i>v</i><sub>0</sub><sup>2</sup> + 2<i>a</i>Δ<i>x</i></td><td class=\"math\">ω<sup>2</sup> = ω<sub>0</sub><sup>2</sup> + 2αΔθ</td></tr>" +
            "</tbody></table></div>" +
            "<p>Se a aceleração angular for constante, o deslocamento também se calcula por " +
            "<span class=\"math\">Δθ = ½(ω<sub>0</sub> + ω)<i>t</i></span>.</p>"
        },
        {
          titulo: "Unidades angulares na prática",
          html:
            "<p><span class=\"math\">1 volta = 2π rad = 360º</span>; <span class=\"math\">1 rpm = 2π/60 rad/s ≈ 0,1047 rad/s</span>; " +
            "<span class=\"math\">1 rps = 2π rad/s ≈ 6,283 rad/s</span>.</p>" +
            "<p>Numa transmissão por correia, os pontos da periferia têm a mesma velocidade linear; " +
            "em rodas solidárias no mesmo eixo, a mesma velocidade angular.</p>"
        }
      ],
      formulas: [
        { nome: "Ângulo", expr: "θ = <i>s</i>/<i>r</i>", onde: "radianos" },
        { nome: "Velocidade angular", expr: "ω = dθ/d<i>t</i> = 2π<i>f</i>", onde: "rad/s" },
        { nome: "Aceleração angular", expr: "α = dω/d<i>t</i>", onde: "rad/s²" },
        { nome: "Relações lineares", expr: "<i>v</i> = ω<i>r</i> · <i>a</i><sub>t</sub> = α<i>r</i> · <i>a</i><sub>n</sub> = ω²<i>r</i>", onde: "" },
        { nome: "Rotação uniformemente variada", expr: "ω = ω<sub>0</sub> + α<i>t</i>", onde: "θ = ω<sub>0</sub><i>t</i> + ½α<i>t</i>²" },
        { nome: "Conversão", expr: "ω = rpm × 2π/60", onde: "" }
      ],
      exemplos: [
        {
          titulo: "De rpm a deslocamento angular",
          enunciado: "<p>Um disco roda a 1200 rpm constante. Que ângulo descreve em 5,0 s? Quantas voltas dá?</p>",
          passos: [
            "<span class=\"math\">ω = 1200 × 2π/60 = 125,7 rad/s</span>.",
            "<span class=\"math\">Δθ = ω<i>t</i> = 125,7 × 5,0 = 628 rad</span>.",
            "Em voltas: <span class=\"math\">628/(2π) = 100 voltas</span> (o que se confirma: 20 voltas/s × 5 s)."
          ],
          resultado: "<span class=\"math\">Δθ = 628 rad = 100 voltas</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Um volante parte de 20 rad/s e, sob aceleração angular constante, reduz para 5,0 rad/s em 6,0 s. " +
            "Determina α e o número de voltas efetuadas.</p>",
          solucao:
            "<p><span class=\"math\">α = (5,0 − 20)/6,0 = −2,5 rad/s²</span>.</p>" +
            "<p><span class=\"math\">Δθ = ½(20 + 5) × 6,0 = 75 rad</span>.</p>" +
            "<p>Em voltas: <span class=\"math\">75/(2π) = 11,9 voltas</span>.</p>",
          fonte: "Elaborado a partir do diapositivo “Dinâmica do Corpo Rígido”"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um ponto da periferia de um disco de 0,25 m de raio move-se a 3,0 m/s quando o disco acelera a 2,0 rad/s². " +
            "Determina a velocidade angular, a aceleração tangencial e a aceleração centrípeta nesse instante.</p>",
          solucao:
            "<p><span class=\"math\">ω = <i>v</i>/<i>r</i> = 3,0/0,25 = 12 rad/s</span>.</p>" +
            "<p><span class=\"math\"><i>a</i><sub>t</sub> = α<i>r</i> = 2,0 × 0,25 = 0,50 m/s²</span>.</p>" +
            "<p><span class=\"math\"><i>a</i><sub>n</sub> = ω<sup>2</sup><i>r</i> = 144 × 0,25 = 36 m/s²</span>.</p>" +
            "<p>A aceleração centrípeta é muito maior: é ela que “segura” o ponto na circunferência.</p>",
          fonte: "Elaborado a partir do diapositivo “Dinâmica do Corpo Rígido”"
        }
      ]
    },
    {
      id: "c7-2",
      numero: "7.2",
      titulo: "Momento de inércia e teoremas",
      resumo: "A “massa da rotação”: depende da massa e de como está distribuída em relação ao eixo.",
      secoes: [
        {
          titulo: "Energia cinética de rotação",
          html:
            "<p>Somando ½<i>m</i><sub>i</sub><i>v</i><sub>i</sub><sup>2</sup> para todas as partículas, com <i>v</i><sub>i</sub> = ω<i>r</i><sub>i</sub>:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>E</i><sub>rot</sub> = ½(Σ<i>m</i><sub>i</sub><i>r</i><sub>i</sub><sup>2</sup>)ω<sup>2</sup> = ½<i>I</i>ω<sup>2</sup></p>" +
            "<p>O <strong>momento de inércia</strong> <i>I</i> = Σ<i>m</i><sub>i</sub><i>r</i><sub>i</sub><sup>2</sup> desempenha na rotação " +
            "o papel que a massa desempenha na translação. Unidade SI: <span class=\"math\">kg·m<sup>2</sup></span>.</p>" +
            "<p>Para um corpo contínuo: <span class=\"math\"><i>I</i> = ∫<i>r</i><sup>2</sup> d<i>m</i></span>.</p>"
        },
        {
          titulo: "Momentos de inércia usuais",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Corpo (eixo pelo centro de massa)</th><th>Momento de inércia</th></tr></thead><tbody>" +
            "<tr><td>Partícula a distância R</td><td class=\"math\"><i>mR</i><sup>2</sup></td></tr>" +
            "<tr><td>Aro / anel fino</td><td class=\"math\"><i>MR</i><sup>2</sup></td></tr>" +
            "<tr><td>Disco / cilindro maciço</td><td class=\"math\">½<i>MR</i><sup>2</sup></td></tr>" +
            "<tr><td>Esfera maciça</td><td class=\"math\">(2/5)<i>MR</i><sup>2</sup></td></tr>" +
            "<tr><td>Casca esférica</td><td class=\"math\">(2/3)<i>MR</i><sup>2</sup></td></tr>" +
            "<tr><td>Barra fina (centro, perpendicular)</td><td class=\"math\">(1/12)<i>ML</i><sup>2</sup></td></tr>" +
            "<tr><td>Barra fina (extremidade)</td><td class=\"math\">(1/3)<i>ML</i><sup>2</sup></td></tr>" +
            "</tbody></table></div>" +
            "<p>Um mesmo corpo tem <em>infinitos</em> momentos de inércia — um por cada eixo possível.</p>"
        },
        {
          titulo: "Raio de giração",
          html:
            "<p>É a distância a que se poderia concentrar toda a massa sem alterar o momento de inércia:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>I</i> = <i>Mk</i><sup>2</sup> ⇒ <i>k</i> = √(<i>I</i>/<i>M</i>)</p>"
        },
        {
          titulo: "Teorema da decomposição",
          html:
            "<p>Se um corpo é composto por várias partes, o momento de inércia total é a soma dos momentos de inércia das partes " +
            "<em>relativamente ao mesmo eixo</em>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">[<i>I</i><sub>zz</sub>]<sub>total</sub> = Σ[<i>I</i><sub>zz</sub>]<sub>i</sub></p>" +
            "<p>Útil para peças em forma de disco empilhado, barras soldadas, etc.</p>"
        },
        {
          titulo: "Teorema dos eixos paralelos (Steiner)",
          html:
            "<p>Conhecendo <i>I</i><sub>CM</sub> (eixo pelo centro de massa) e a distância <i>d</i> entre os eixos paralelos:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>I</i> = <i>I</i><sub>CM</sub> + <i>Md</i><sup>2</sup></p>" +
            "<p>O momento de inércia é sempre mínimo em relação a um eixo que passa pelo centro de massa — por isso o " +
            "termo <i>Md</i><sup>2</sup> só pode aumentar o valor.</p>" +
            "<p>Exemplo: barra de comprimento <i>L</i> e massa <i>M</i> em relação à extremidade: " +
            "<span class=\"math\">(1/12)<i>ML</i><sup>2</sup> + <i>M</i>(<i>L</i>/2)<sup>2</sup> = (1/3)<i>ML</i><sup>2</sup></span>.</p>"
        },
        {
          titulo: "Energia cinética total de um corpo em movimento geral",
          html:
            "<p>Um corpo que roda <em>e</em> se desloca tem energia cinética de rotação em torno do CM mais energia de translação do CM:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>E</i><sub>c</sub> = ½<i>M v</i><sub>CM</sub><sup>2</sup> + ½<i>I</i><sub>CM</sub>ω<sup>2</sup></p>"
        }
      ],
      formulas: [
        { nome: "Momento de inércia", expr: "<i>I</i> = Σ<i>m</i><sub>i</sub><i>r</i><sub>i</sub><sup>2</sup> = ∫<i>r</i><sup>2</sup>d<i>m</i>", onde: "kg·m²" },
        { nome: "Energia de rotação", expr: "<i>E</i><sub>rot</sub> = ½<i>I</i>ω<sup>2</sup>", onde: "" },
        { nome: "Raio de giração", expr: "<i>k</i> = √(<i>I</i>/<i>M</i>)", onde: "" },
        { nome: "Steiner", expr: "<i>I</i> = <i>I</i><sub>CM</sub> + <i>Md</i><sup>2</sup>", onde: "eixos paralelos" },
        { nome: "Decomposição", expr: "<i>I</i><sub>total</sub> = Σ<i>I</i><sub>i</sub>", onde: "mesmo eixo" },
        { nome: "Energia cinética total", expr: "½<i>Mv</i><sub>CM</sub><sup>2</sup> + ½<i>I</i><sub>CM</sub>ω<sup>2</sup>", onde: "translação + rotação" }
      ],
      exemplos: [
        {
          titulo: "Dois discos coaxiais",
          enunciado:
            "<p>Dois discos coaxiais: <i>r</i><sub>1</sub> = 0,10 m, <i>m</i><sub>1</sub> = 1,0 kg; <i>r</i><sub>2</sub> = 0,30 m, <i>m</i><sub>2</sub> = 4,0 kg. " +
            "Determina o momento de inércia em relação ao eixo comum.</p>",
          passos: [
            "Disco 1: <span class=\"math\">½<i>m</i><sub>1</sub><i>r</i><sub>1</sub><sup>2</sup> = ½(1,0)(0,10)<sup>2</sup> = 0,005 kg·m²</span>.",
            "Disco 2: <span class=\"math\">½(4,0)(0,30)<sup>2</sup> = 0,180 kg·m²</span>.",
            "Decomposição: <span class=\"math\"><i>I</i><sub>total</sub> = 0,005 + 0,180 = 0,185 kg·m²</span>."
          ],
          resultado: "<span class=\"math\"><i>I</i> = 0,185 kg·m²</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Calcule o momento de inércia do corpo formado por dois discos coaxiais, com <i>r</i><sub>1</sub> = 0,10 m, " +
            "<i>m</i><sub>1</sub> = 1,0 kg e <i>r</i><sub>2</sub> = 0,30 m, <i>m</i><sub>2</sub> = 4,0 kg, em relação ao eixo XX′.</p>",
          solucao:
            "<p>Ambos os discos têm o eixo de rotação a passar pelo centro, logo usa-se ½<i>MR</i>² para cada um:</p>" +
            "<p><span class=\"math\"><i>I</i><sub>1</sub> = ½(1,0)(0,1)<sup>2</sup> = 5,0 × 10<sup>-3</sup> kg·m²</span>; " +
            "<span class=\"math\"><i>I</i><sub>2</sub> = ½(4,0)(0,3)<sup>2</sup> = 0,180 kg·m²</span>.</p>" +
            "<p><span class=\"math\"><i>I</i><sub>total</sub> = 0,185 kg·m²</span>.</p>" +
            "<p>Steiner não é necessário: os centros dos dois discos estão sobre o eixo.</p>",
          fonte: "Diapositivo “Dinâmica do Corpo Rígido” (exemplo de decomposição)"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Uma barra uniforme de 2,0 kg e 0,80 m pode rodar em torno de um eixo perpendicular que passa numa das extremidades. " +
            "Determina o momento de inércia, diretamente e pelo teorema de Steiner. Calcula também o raio de giração.</p>",
          solucao:
            "<p>Diretamente (eixo na extremidade): <span class=\"math\"><i>I</i> = (1/3)<i>ML</i><sup>2</sup> = (1/3)(2)(0,64) = 0,427 kg·m²</span>.</p>" +
            "<p>Por Steiner: <span class=\"math\"><i>I</i><sub>CM</sub> = (1/12)(2)(0,64) = 0,1067</span>; " +
            "<span class=\"math\">Md<sup>2</sup> = 2(0,40)<sup>2</sup> = 0,320</span>; soma <span class=\"math\">= 0,427 kg·m²</span> ✓</p>" +
            "<p>Raio de giração: <span class=\"math\"><i>k</i> = √(0,427/2,0) = 0,462 m</span> — maior que a distância ao centro (0,40 m), " +
            "como tem de ser.</p>",
          fonte: "Elaborado a partir do diapositivo “Dinâmica do Corpo Rígido”"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Quatro esferas de 10 g (A e C) e 20 g (B e D) estão fixas nas extremidades de dois tubos leves perpendiculares " +
            "que rodam em torno de O. Sendo as distâncias AO = CO = 0,40 m e BO = DO = 0,20 m, " +
            "determina o momento de inércia do sistema em relação ao eixo que passa em O. " +
            "Se for aplicado um binário de 0,16 N·m, qual a aceleração angular?</p>",
          solucao:
            "<p>Somando <i>mr</i>² de cada esfera (A e C a 0,40 m; B e D a 0,20 m):</p>" +
            "<p><span class=\"math\"><i>I</i> = 2(0,010)(0,40<sup>2</sup>) + 2(0,020)(0,20<sup>2</sup>) = 0,0032 + 0,0016 = 4,8 × 10<sup>-3</sup> kg·m²</span></p>" +
            "<p>Os tubos são leves, logo não contribuem. Note-se que as esferas mais leves, por estarem mais longe, " +
            "contribuem duas vezes mais do que as pesadas.</p>" +
            "<p>Aceleração angular: <span class=\"math\">α = τ/<i>I</i> = 0,16/(4,8 × 10<sup>-3</sup>) = 33 rad/s²</span>.</p>" +
            "<p>Após 2,0 s a partir do repouso: <span class=\"math\">ω = α<i>t</i> = 67 rad/s</span>.</p>",
          resultado: "<span class=\"math\"><i>I</i> = 4,8 × 10<sup>-3</sup> kg·m²</span>; <span class=\"math\">α = 33 rad/s²</span>",
          fonte: "Ficha F6 — prob. 2 (enunciado adaptado: figura descrita em texto)"
        }
      ]
    },
    {
      id: "c7-3",
      numero: "7.3",
      titulo: "Momento de uma força e 2.ª lei da rotação",
      resumo: "τ = r × F: por que razão a maçaneta está longe das dobradiças.",
      secoes: [
        {
          titulo: "Momento de uma força (binário)",
          html:
            "<p>O efeito rotativo de uma força depende da intensidade, da direção, do sentido e do <strong>ponto de aplicação</strong>:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><span class=\"vec\">τ</span> = <span class=\"vec\">r</span> × <span class=\"vec\">F</span> &nbsp;⇒&nbsp; τ = <i>r F</i> sen θ</p>" +
            "<p>onde <i>r</i> é a distância ao eixo e θ o ângulo entre <span class=\"math\"><span class=\"vec\">r</span></span> e " +
            "<span class=\"math\"><span class=\"vec\">F</span></span>. Unidade SI: <span class=\"math\">N·m</span>.</p>" +
            "<p>O <strong>braço da força</strong> é <span class=\"math\"><i>d</i> = <i>r</i> sen θ</span> — a distância perpendicular " +
            "da linha de ação da força ao eixo. Uma força aplicada na direção do eixo (ou a passar por ele) tem momento nulo.</p>" +
            "<p>Sentido: regra da mão direita; convenciona-se positivo o sentido anti-horário.</p>"
        },
        {
          titulo: "2.ª lei de Newton para a rotação",
          html:
            "<p>Para um corpo rígido com momento de inércia <i>I</i> em torno de um eixo fixo:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:21px\">Σ<span class=\"vec\">τ</span><sub>ext</sub> = <i>I</i><span class=\"vec\">α</span></p>" +
            "<p>É a equação gémea de <span class=\"math\">Σ<span class=\"vec\">F</span> = <i>m</i><span class=\"vec\">a</span></span>: " +
            "o momento faz o papel de força, <i>I</i> de massa e α de aceleração.</p>"
        },
        {
          titulo: "Roldana com massa (caso clássico)",
          html:
            "<p>Um bloco de massa <i>m</i> suspenso por um fio que passa numa roldana de momento de inércia <i>I</i> e raio <i>R</i>:</p>" +
            "<p class=\"math\" style=\"text-align:center\">Bloco: <i>mg</i> − <i>T</i> = <i>ma</i> &nbsp;·&nbsp; Roldana: <i>TR</i> = <i>I</i>α &nbsp;·&nbsp; <i>a</i> = α<i>R</i></p>" +
            "<p>Resolvendo:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>a</i> = <span class=\"frac\"><span class=\"num\"><i>g</i></span><span class=\"den\">1 + <i>I</i>/(<i>mR</i><sup>2</sup>)</span></span> &nbsp;·&nbsp; <i>T</i> = <span class=\"frac\"><span class=\"num\"><i>mg</i></span><span class=\"den\">1 + <i>mR</i><sup>2</sup>/<i>I</i></span></span></p>" +
            "<p>Se a roldana for ideal (<i>I</i> = 0), recupera-se <span class=\"math\"><i>a</i> = <i>g</i></span> e <span class=\"math\"><i>T</i> = 0</span> " +
            "— resultado que mostra porque é que desprezar a massa da roldana é uma aproximação forte.</p>"
        },
        {
          titulo: "Corpo a rolar num plano inclinado",
          html:
            "<p>Sem deslizar, a aceleração do centro de massa é:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>a</i><sub>CM</sub> = <span class=\"frac\"><span class=\"num\"><i>g</i> sen θ</span><span class=\"den\">1 + <i>I</i><sub>CM</sub>/(<i>MR</i><sup>2</sup>)</span></span></p>" +
            "<p>Quanto maior for <i>I</i>/(<i>MR</i>²), mais lenta é a descida: o anel (1) desce mais devagar que o cilindro (½), " +
            "que desce mais devagar que a esfera (2/5).</p>" +
            "<p>Força de atrito necessária: <span class=\"math\"><i>f</i> = <i>I</i>α/<i>R</i></span>. Sem atrito, o corpo deslizaria " +
            "e não rolaria.</p>"
        },
        {
          titulo: "Passos para resolver",
          html:
            "<ol>" +
            "<li>Diagrama de forças e identificação do eixo de rotação.</li>" +
            "<li>Escrever Στ = Iα para o corpo que roda (só as forças que produzem momento).</li>" +
            "<li>Escrever ΣF = ma para os corpos que transladam.</li>" +
            "<li>Relacionar <i>a</i> e α pela condição de fio/corpo rígido (<i>a</i> = α<i>R</i>).</li>" +
            "<li>Resolver o sistema — e nunca esquecer que a tensão dos dois lados da roldana é diferente quando ela tem massa.</li>" +
            "</ol>"
        }
      ],
      formulas: [
        { nome: "Momento de uma força", expr: "τ = <i>rF</i> sen θ", onde: "N·m; positivo anti-horário" },
        { nome: "2.ª lei da rotação", expr: "Στ = <i>I</i>α", onde: "eixo fixo" },
        { nome: "Roldana com bloco", expr: "<i>a</i> = <i>g</i>/(1 + <i>I</i>/<i>mR</i><sup>2</sup>)", onde: "" },
        { nome: "Rolamento em plano inclinado", expr: "<i>a</i> = <i>g</i> sen θ/(1 + <i>I</i>/<i>MR</i><sup>2</sup>)", onde: "sem deslizar" }
      ],
      exemplos: [
        {
          titulo: "Barra libertada na horizontal",
          enunciado:
            "<p>Uma barra de massa desprezável, fixa numa extremidade, tem massas <i>m</i> a uma distância <i>b</i> e 2<i>m</i> a 3<i>b</i> do ponto fixo. " +
            "É levada à horizontal e libertada. Determina a aceleração angular inicial.</p>",
          figura: FIG.barra(),
          passos: [
            "Momentos: <span class=\"math\">τ = <i>mg b</i> + 2<i>mg</i>(3<i>b</i>) = 7<i>mgb</i></span>.",
            "Momento de inércia: <span class=\"math\"><i>I</i> = <i>m b</i><sup>2</sup> + 2<i>m</i>(3<i>b</i>)<sup>2</sup> = 19<i>m b</i><sup>2</sup></span>.",
            "<span class=\"math\">α = τ/<i>I</i> = 7<i>mgb</i>/(19<i>mb</i><sup>2</sup>) = 7<i>g</i>/(19<i>b</i>)</span>."
          ],
          resultado: "<span class=\"math\">α = 7<i>g</i>/(19<i>b</i>)</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma barra de massa desprezável, fixa numa extremidade, pode oscilar como um pêndulo. Duas massas <i>m</i> e 2<i>m</i> " +
            "estão fixas a <i>b</i> e 3<i>b</i> do ponto fixo. A barra é levada à horizontal e libertada. Calcula a aceleração angular " +
            "no instante em que é solta.</p>",
          solucao:
            "<p>Só o peso produz momento (a reação no apoio passa pelo eixo).</p>" +
            "<p><span class=\"math\">Στ = <i>mg</i>(<i>b</i>) + 2<i>mg</i>(3<i>b</i>) = 7<i>mgb</i></span>.</p>" +
            "<p><span class=\"math\"><i>I</i> = <i>m</i>(<i>b</i>)<sup>2</sup> + 2<i>m</i>(3<i>b</i>)<sup>2</sup> = 19<i>mb</i><sup>2</sup></span>.</p>" +
            "<p><span class=\"math\">α = 7<i>mgb</i>/19<i>mb</i><sup>2</sup> = <span class=\"frac\"><span class=\"num\">7<i>g</i></span><span class=\"den\">19<i>b</i></span></span></span>.</p>" +
            "<p>Note-se que α não depende de <i>m</i> (todas as massas aparecem em numerador e denominador).</p>",
          fonte: "Ficha F6 — prob. 1"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>O momento de inércia de uma roldana é 8,0 kg·m² e o raio 0,40 m. Um bloco de 10 kg está num plano inclinado de 37º " +
            "(ligado ao fio que passa na roldana) e a força de atrito entre o bloco e o plano é 30 N. Calcula a aceleração angular da roldana.</p>",
          solucao:
            "<p>Bloco (ao longo do plano): <span class=\"math\"><i>mg</i> sen 37º − <i>f</i> − <i>T</i> = <i>ma</i></span></p>" +
            "<p><span class=\"math\">10(9,8)(0,602) − 30 − <i>T</i> = 10<i>a</i> ⇒ 28,98 − <i>T</i> = 10<i>a</i></span></p>" +
            "<p>Roldana: <span class=\"math\"><i>TR</i> = <i>I</i>α ⇒ <i>T</i> = 8α/0,40 = 20α</span>. Com <span class=\"math\"><i>a</i> = α<i>R</i> = 0,40α</span>:</p>" +
            "<p><span class=\"math\">28,98 − 20α = 10(0,40α) ⇒ 28,98 = 24α ⇒ α = 1,21 rad/s²</span>.</p>",
          fonte: "Ficha F6 — prob. 3"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Numa mesa horizontal, o atrito entre o bloco de 5,0 kg e a mesa é 20 N. O bloco está ligado por um fio, que passa numa roldana " +
            "com momento de inércia 4,0 kg·m² e raio 0,30 m, a um corpo de 2,5 kg suspenso. Que tempo demora o bloco a percorrer 60 cm " +
            "a partir do repouso?</p>",
          solucao:
            "<p>Equações: <span class=\"math\">2,5<i>g</i> − <i>T</i><sub>2</sub> = 2,5<i>a</i></span>; " +
            "<span class=\"math\"><i>T</i><sub>1</sub> − 20 = 5,0<i>a</i></span>; " +
            "<span class=\"math\">(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>)<i>r</i> = <i>I</i>α</span>.</p>" +
            "<p>Com <span class=\"math\"><i>a</i> = α(0,30)</span>: <span class=\"math\"><i>T</i><sub>2</sub> − <i>T</i><sub>1</sub> = 4,0<i>a</i>/0,09 = 44,4<i>a</i></span>.</p>" +
            "<p>Somando: <span class=\"math\">24,5 − 20 = (2,5 + 5,0 + 44,4)<i>a</i> ⇒ <i>a</i> = 0,0866 m/s²</span>.</p>" +
            "<p><span class=\"math\">0,60 = ½(0,0866)<i>t</i><sup>2</sup> ⇒ <i>t</i> = 3,72 s</span>.</p>" +
            "<p>A roldana “come” a maior parte da força: 44,4 dos 51,9 kg equivalentes.</p>",
          fonte: "Ficha F6 — prob. 4 (enunciado adaptado com o corpo suspenso explícito)"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um disco de 0,50 m de raio e 20 kg de massa (<i>I</i> = ½<i>MR</i>²) é puxado por uma força de 65 N aplicada " +
            "tangencialmente na periferia. Determina: a) a aceleração angular; b) a aceleração tangencial de um ponto da periferia.</p>",
          figura: FIG.discoForca(),
          solucao:
            "<p><span class=\"math\"><i>I</i> = ½(20)(0,5)<sup>2</sup> = 2,50 kg·m²</span>.</p>" +
            "<p>a) <span class=\"math\">τ = <i>FR</i> = 65 × 0,5 = 32,5 N·m</span>; <span class=\"math\">α = 32,5/2,50 = 13,0 rad/s²</span>.</p>" +
            "<p>b) <span class=\"math\"><i>a</i><sub>t</sub> = α<i>R</i> = 13,0 × 0,5 = 6,5 m/s²</span>.</p>" +
            "<p>Se a força fosse aplicada a meia distância do centro, o momento (e a aceleração) seria metade.</p>",
          fonte: "Ficha F6 — prob. 5"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>O momento de inércia de um sistema de duas roldanas solidárias é 1,70 kg·m², com <i>r</i><sub>1</sub> = 0,50 m e " +
            "<i>r</i><sub>2</sub> = 0,20 m. Do lado do raio maior pende 2,0 kg e do lado do menor 1,8 kg. " +
            "Calcula a aceleração angular e as tensões.</p>",
          figura: FIG.roldanaDupla(),
          solucao:
            "<p>Equações: <span class=\"math\">2,0<i>g</i> − <i>T</i><sub>1</sub> = 2,0(α<i>r</i><sub>1</sub>)</span>; " +
            "<span class=\"math\"><i>T</i><sub>2</sub> − 1,8<i>g</i> = 1,8(α<i>r</i><sub>2</sub>)</span>; " +
            "<span class=\"math\"><i>T</i><sub>1</sub><i>r</i><sub>1</sub> − <i>T</i><sub>2</sub><i>r</i><sub>2</sub> = <i>I</i>α</span>.</p>" +
            "<p>Substituindo as tensões:</p>" +
            "<p><span class=\"math\">(19,6 − 1,0α)(0,50) − (17,64 + 0,36α)(0,20) = 1,70α</span></p>" +
            "<p><span class=\"math\">9,80 − 0,50α − 3,528 − 0,072α = 1,70α ⇒ 6,272 = 2,272α ⇒ α = 2,76 rad/s²</span>.</p>" +
            "<p><span class=\"math\"><i>T</i><sub>1</sub> = 19,6 − 1,0(2,76) = 16,8 N</span>; " +
            "<span class=\"math\"><i>T</i><sub>2</sub> = 17,64 + 0,36(2,76) = 18,6 N</span>.</p>",
          fonte: "Ficha F6 — prob. 8"
        }
      ]
    },
    {
      id: "c7-4",
      numero: "7.4",
      titulo: "Trabalho, energia e rolamento",
      resumo: "O mesmo balanço de energia, agora com o termo ½Iω².",
      secoes: [
        {
          titulo: "Trabalho e potência na rotação",
          html:
            "<p>O trabalho realizado por um momento constante ao longo de um deslocamento angular Δθ:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>W</i> = τ Δθ &nbsp;·&nbsp; <i>P</i> = τω</p>" +
            "<p>É a tradução exata de <span class=\"math\"><i>W</i> = <i>F</i>Δ<i>s</i></span> e <span class=\"math\"><i>P</i> = <i>Fv</i></span>.</p>" +
            "<p>Teorema trabalho-energia para a rotação:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>W</i><sub>total</sub> = Δ<i>E</i><sub>rot</sub> = ½<i>I</i>ω<sub>f</sub><sup>2</sup> − ½<i>I</i>ω<sub>i</sub><sup>2</sup></p>"
        },
        {
          titulo: "Rolamento sem deslizar",
          html:
            "<p>Num corpo que rola sem escorregar, a velocidade do ponto de contacto é nula. Daí:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>v</i><sub>CM</sub> = ω<i>R</i> &nbsp;·&nbsp; <i>a</i><sub>CM</sub> = α<i>R</i></p>" +
            "<p>O ponto mais alto do corpo move-se ao dobro da velocidade do centro; o ponto de contacto está instantaneamente parado.</p>" +
            "<p>Energia cinética total:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>E</i><sub>c</sub> = ½<i>Mv</i><sub>CM</sub><sup>2</sup> + ½<i>I</i><sub>CM</sub>ω<sup>2</sup> = ½<i>Mv</i><sub>CM</sub><sup>2</sup>(1 + <i>I</i>/<i>MR</i><sup>2</sup>)</p>",
          figura: FIG.rolamento()
        },
        {
          titulo: "Descida de um corpo que rola",
          html:
            "<p>Por conservação de energia, descendo uma altura <i>h</i>:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><i>Mgh</i> = ½<i>Mv</i><sup>2</sup>(1 + <i>I</i>/<i>MR</i><sup>2</sup>) ⇒ <i>v</i> = √<span style=\"border-top:1px solid\">(2<i>gh</i>/(1+<i>I</i>/<i>MR</i><sup>2</sup>))</span></p>" +
            "<div class=\"table-scroll\"><table><thead><tr><th>Corpo</th><th><i>I</i>/<i>MR</i>²</th><th><i>v</i></th></tr></thead><tbody>" +
            "<tr><td>Esfera maciça</td><td class=\"num\">0,400</td><td class=\"math\">√(10<i>gh</i>/7) ≈ 1,195√(<i>gh</i>)</td></tr>" +
            "<tr><td>Cilindro / disco</td><td class=\"num\">0,500</td><td class=\"math\">√(4<i>gh</i>/3) ≈ 1,155√(<i>gh</i>)</td></tr>" +
            "<tr><td>Anel / aro</td><td class=\"num\">1,000</td><td class=\"math\">√(<i>gh</i>)</td></tr>" +
            "</tbody></table></div>" +
            "<p>A esfera chega primeiro, o anel por último — independentemente da massa e do raio, desde que a distribuição " +
            "de massa seja a mesma.</p>"
        },
        {
          titulo: "Corpo que rola e sobe",
          html:
            "<p>Uma esfera que rola sem deslizar com velocidade <i>v</i><sub>0</sub> sobe um plano inclinado até uma altura " +
            "máxima <i>h</i>. Toda a energia cinética (translação + rotação) se transforma em potencial:</p>" +
            "<p class=\"math\" style=\"text-align:center\">½<i>Mv</i><sub>0</sub><sup>2</sup>(1 + <i>I</i>/<i>MR</i><sup>2</sup>) = <i>Mgh</i> ⇒ <i>h</i> = <span class=\"frac\"><span class=\"num\"><i>v</i><sub>0</sub><sup>2</sup></span><span class=\"den\">2<i>g</i></span></span>(1 + <i>I</i>/<i>MR</i><sup>2</sup>)</p>" +
            "<p>Para uma esfera maciça: <span class=\"math\"><i>h</i> = 0,700 <i>v</i><sub>0</sub><sup>2</sup>/<i>g</i></span> — " +
            "mais alto do que o previsto só com translação (0,5 <i>v</i>²/<i>g</i>), porque a rotação “leva” energia consigo.</p>"
        },
        {
          titulo: "Atrito no rolamento",
          html:
            "<p>No rolamento sem deslizar o atrito estático <strong>não realiza trabalho</strong> (o ponto de contacto está parado), " +
            "mas é indispensável para que exista rotação. Sem atrito, o corpo desliza sem rodar e chega mais depressa.</p>"
        }
      ],
      formulas: [
        { nome: "Trabalho na rotação", expr: "<i>W</i> = τ Δθ", onde: "τ constante" },
        { nome: "Potência", expr: "<i>P</i> = τω", onde: "W" },
        { nome: "Rolamento", expr: "<i>v</i><sub>CM</sub> = ω<i>R</i>", onde: "sem deslizar" },
        { nome: "Energia cinética total", expr: "<i>E</i><sub>c</sub> = ½<i>Mv</i><sup>2</sup> + ½<i>I</i>ω<sup>2</sup>", onde: "translação + rotação" },
        { nome: "Velocidade ao descer", expr: "<i>v</i> = √(2<i>gh</i>/(1 + <i>I</i>/<i>MR</i><sup>2</sup>))", onde: "rolando sem deslizar" },
        { nome: "Altura máxima ao subir", expr: "<i>h</i> = <span class=\"frac\"><span class=\"num\"><i>v</i><sub>0</sub><sup>2</sup></span><span class=\"den\">2<i>g</i></span></span>(1 + <i>I</i>/<i>MR</i><sup>2</sup>)", onde: "" }
      ],
      exemplos: [
        {
          titulo: "Roda que desacelera por atrito",
          enunciado:
            "<p>Uma roda de 0,60 m de raio e 100 kg gira a 175 rad/s. O atrito no eixo produz um momento de 10 N·m. " +
            "Quanto tempo demora a parar e quantas voltas dá?</p>",
          passos: [
            "<span class=\"math\"><i>I</i> = ½<i>MR</i><sup>2</sup> = ½(100)(0,36) = 18 kg·m²</span>.",
            "<span class=\"math\">α = τ/<i>I</i> = 10/18 = 0,556 rad/s²</span> (desaceleração).",
            "<span class=\"math\"><i>t</i> = ω/α = 175/0,556 = 315 s</span>.",
            "<span class=\"math\">Δθ = ω<sup>2</sup>/(2α) = 30 625/1,111 = 27 562 rad</span> → <span class=\"math\">27 562/(2π) = 4387 voltas</span>."
          ],
          resultado: "<span class=\"math\"><i>t</i> ≈ 315 s</span>; <span class=\"math\">≈ 4,4 × 10<sup>3</sup> voltas</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Uma roda de raio 0,60 m e massa 100 kg (<i>I</i> = ½<i>MR</i>²) gira a 175 rad/s. Devido ao atrito, está sujeita a um " +
            "momento de 10 N·m no eixo. a) Tempo até parar. b) Número de voltas antes de parar.</p>",
          solucao:
            "<p><span class=\"math\"><i>I</i> = ½(100)(0,60)<sup>2</sup> = 18 kg·m²</span>.</p>" +
            "<p><span class=\"math\">α = 10/18 = 0,556 rad/s²</span>; a) <span class=\"math\"><i>t</i> = 175/0,556 = 315 s</span>.</p>" +
            "<p>b) <span class=\"math\">Δθ = ω<sup>2</sup>/(2α) = 175<sup>2</sup>/1,111 = 2,76 × 10<sup>4</sup> rad</span>; " +
            "<span class=\"math\">N = 2,76 × 10<sup>4</sup>/(2π) = 4387 voltas</span>.</p>",
          fonte: "Ficha F6 — prob. 6"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma esfera maciça e uniforme rola sem deslizar sobre uma superfície horizontal a 20 m/s e sobe um plano inclinado. " +
            "Calcula a altura máxima atingida (o atrito não é desprezável).</p>",
          solucao:
            "<p>Energia cinética inicial: <span class=\"math\">½<i>Mv</i><sup>2</sup> + ½<i>I</i>ω<sup>2</sup></span> com " +
            "<span class=\"math\"><i>I</i> = (2/5)<i>MR</i><sup>2</sup></span> e <span class=\"math\">ω = <i>v</i>/<i>R</i></span>:</p>" +
            "<p><span class=\"math\"><i>E</i><sub>c</sub> = ½<i>Mv</i><sup>2</sup> + ½(2/5)<i>Mv</i><sup>2</sup> = 0,700<i>Mv</i><sup>2</sup></span>.</p>" +
            "<p>Na altura máxima: <span class=\"math\">0,700<i>Mv</i><sup>2</sup> = <i>Mgh</i></span> ⇒</p>" +
            "<p><span class=\"math\"><i>h</i> = 0,700(20)<sup>2</sup>/9,8 = 28,6 m</span>.</p>" +
            "<p>Sem rotação seria apenas 20,4 m: a energia de rotação acrescenta 40 %.</p>",
          fonte: "Ficha F6 — prob. 7"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma esfera, um cilindro e um anel (mesma massa, mesmo raio) descem rolando, partindo do repouso, de uma altura <i>h</i>. " +
            "Determina a velocidade de chegada de cada um e ordena-os.</p>",
          solucao:
            "<p>Energia: <span class=\"math\"><i>Mgh</i> = ½<i>Mv</i><sup>2</sup>(1 + <i>I</i>/<i>MR</i><sup>2</sup>)</span></p>" +
            "<ul>" +
            "<li>Esfera (2/5): <span class=\"math\"><i>v</i> = √(10<i>gh</i>/7) ≈ 1,195√(<i>gh</i>)</span></li>" +
            "<li>Cilindro (½): <span class=\"math\"><i>v</i> = √(4<i>gh</i>/3) ≈ 1,155√(<i>gh</i>)</span></li>" +
            "<li>Anel (1): <span class=\"math\"><i>v</i> = √(<i>gh</i>)</span></li>" +
            "</ul>" +
            "<p>Ordem de chegada: <strong>esfera, cilindro, anel</strong>. Para <i>h</i> = 2,0 m: 5,29 m/s; 5,11 m/s; 4,43 m/s.</p>" +
            "<p>A explicação é a fração de energia “presa” na rotação: no anel é 50 %, na esfera 28,6 %.</p>",
          fonte: "Ficha F6 — prob. 9"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um motor aplica um momento constante de 25 N·m a um volante de <i>I</i> = 0,80 kg·m², inicialmente em repouso. " +
            "a) Aceleração angular. b) Trabalho realizado em 10 s. c) Potência média.</p>",
          solucao:
            "<p>a) <span class=\"math\">α = τ/<i>I</i> = 25/0,80 = 31,3 rad/s²</span>.</p>" +
            "<p>b) <span class=\"math\">Δθ = ½α<i>t</i><sup>2</sup> = ½(31,3)(100) = 1565 rad</span>; " +
            "<span class=\"math\"><i>W</i> = τΔθ = 25 × 1565 = 3,9 × 10<sup>4</sup> J</span>.</p>" +
            "<p>c) <span class=\"math\"><i>P</i><sub>m</sub> = <i>W</i>/<i>t</i> = 3,9 × 10<sup>4</sup>/10 = 3,9 kW</span>.</p>" +
            "<p>Verificação: <span class=\"math\">Δ<i>E</i><sub>rot</sub> = ½(0,80)(31,3 × 10)<sup>2</sup> = ½(0,80)(313)<sup>2</sup> = 3,9 × 10<sup>4</sup> J</span> ✓</p>",
          fonte: "Elaborado a partir do diapositivo “Dinâmica do Corpo Rígido”"
        }
      ]
    },
    {
      id: "c7-5",
      numero: "7.5",
      titulo: "Momento angular e sua conservação",
      resumo: "Porque é que a bailarina acelera ao fechar os braços.",
      secoes: [
        {
          titulo: "Definição",
          html:
            "<p>Para uma partícula: <span class=\"math\"><span class=\"vec\">L</span> = <span class=\"vec\">r</span> × <span class=\"vec\">p</span></span> " +
            "(produto vetorial da posição pela quantidade de movimento).</p>" +
            "<p>Para um corpo rígido a rodar em torno de um eixo fixo:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>L</i> = <i>I</i>ω</p>" +
            "<p>Unidade SI: <span class=\"math\">kg·m<sup>2</sup>·s<sup>-1</sup></span>. O vetor <span class=\"math\"><span class=\"vec\">L</span></span> " +
            "é paralelo ao eixo de rotação.</p>"
        },
        {
          titulo: "Relação com o momento das forças",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:20px\">Σ<span class=\"vec\">τ</span><sub>ext</sub> = <span class=\"frac\"><span class=\"num\">d<span class=\"vec\">L</span></span><span class=\"den\">d<i>t</i></span></span></p>" +
            "<p>É o análogo rotacional de <span class=\"math\"><span class=\"vec\">F</span> = d<span class=\"vec\">p</span>/d<i>t</i></span>. " +
            "Se o momento resultante das forças externas for nulo, o momento angular <strong>conserva-se</strong>:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">Σ<span class=\"vec\">τ</span><sub>ext</sub> = 0 ⇒ <span class=\"vec\">L</span><sub>i</sub> = <span class=\"vec\">L</span><sub>f</sub></p>" +
            "<p>O momento angular conserva-se em módulo, direção e sentido — é um princípio mais forte do que a conservação de energia.</p>"
        },
        {
          titulo: "Consequência prática",
          html:
            "<p>Como <span class=\"math\"><i>L</i> = <i>I</i>ω</span> é constante:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\"><i>I</i><sub>i</sub>ω<sub>i</sub> = <i>I</i><sub>f</sub>ω<sub>f</sub> ⇒ ω<sub>f</sub> = ω<sub>i</sub> <span class=\"frac\"><span class=\"num\"><i>I</i><sub>i</sub></span><span class=\"den\"><i>I</i><sub>f</sub></span></span></p>" +
            "<p>Reduzir o momento de inércia (fechar os braços, encolher as pernas) <strong>aumenta</strong> a velocidade angular. " +
            "É o que fazem bailarinas, patinadores e mergulhadores.</p>" +
            "<p>Note que a energia cinética de rotação <em>aumenta</em> nesse processo: o trabalho é feito pelos músculos ao " +
            "puxar os braços para dentro, contra a força centrífuga.</p>"
        },
        {
          titulo: "Exemplos de aplicação",
          html:
            "<ul>" +
            "<li><strong>Bailarina / patinador</strong>: braços abertos → fechados, ω aumenta.</li>" +
            "<li><strong>Mergulhador</strong>: encolhe-se para dar mais voltas no ar.</li>" +
            "<li><strong>Planetas</strong>: a órbita é elíptica, mas <i>L</i> conserva-se (segunda lei de Kepler).</li>" +
            "<li><strong>Girabola / pião</strong>: mantém o eixo de rotação estável.</li>" +
            "</ul>"
        },
        {
          titulo: "Cuidados",
          html:
            "<p>A conservação exige que o momento das forças externas em relação ao eixo seja nulo. O peso e a normal, " +
            "quando aplicados no eixo (ou com braço nulo), não produzem momento — é o caso de um carrossel horizontal " +
            "ou de um patinador no gelo.</p>" +
            "<p>Se houver atrito no eixo, há momento externo: o sistema desacelera e <i>L</i> não se conserva.</p>"
        }
      ],
      formulas: [
        { nome: "Momento angular (partícula)", expr: "<span class=\"vec\">L</span> = <span class=\"vec\">r</span> × <span class=\"vec\">p</span>", onde: "<i>L</i> = <i>rmv</i> sen θ" },
        { nome: "Corpo rígido", expr: "<i>L</i> = <i>I</i>ω", onde: "eixo fixo" },
        { nome: "2.ª lei angular", expr: "Στ<sub>ext</sub> = d<i>L</i>/d<i>t</i>", onde: "" },
        { nome: "Conservação", expr: "<i>I</i><sub>i</sub>ω<sub>i</sub> = <i>I</i><sub>f</sub>ω<sub>f</sub>", onde: "Στ<sub>ext</sub> = 0" }
      ],
      exemplos: [
        {
          titulo: "Bailarina que fecha os braços",
          enunciado:
            "<p>Uma patinadora gira a 0,25 rot/s com os braços estendidos e a 0,80 rot/s com os braços junto ao corpo. " +
            "Qual é a razão entre os momentos de inércia?</p>",
          passos: [
            "Conservação de <i>L</i>: <span class=\"math\"><i>I</i><sub>1</sub>ω<sub>1</sub> = <i>I</i><sub>2</sub>ω<sub>2</sub></span>.",
            "<span class=\"math\"><i>I</i><sub>1</sub>/<i>I</i><sub>2</sub> = ω<sub>2</sub>/ω<sub>1</sub> = 0,80/0,25 = 3,2</span>.",
            "As unidades de ω cancelam-se, pelo que não é preciso converter para rad/s."
          ],
          resultado: "<span class=\"math\"><i>I</i><sub>1</sub>/<i>I</i><sub>2</sub> = 3,2</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Um menino está de pé sobre uma plataforma giratória. Com os braços estendidos tem 0,25 rot/s; com os braços dobrados, " +
            "0,80 rot/s. Calcula a razão entre os seus momentos de inércia nas duas situações.</p>",
          solucao:
            "<p>Sem momento externo em relação ao eixo vertical, <i>L</i> conserva-se:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>I</i><sub>1</sub>ω<sub>1</sub> = <i>I</i><sub>2</sub>ω<sub>2</sub> ⇒ <span class=\"frac\"><span class=\"num\"><i>I</i><sub>1</sub></span><span class=\"den\"><i>I</i><sub>2</sub></span></span> = <span class=\"frac\"><span class=\"num\">0,80</span><span class=\"den\">0,25</span></span> = 3,2</p>" +
            "<p>O momento de inércia diminuiu 3,2 vezes, e a velocidade angular aumentou no mesmo fator.</p>",
          fonte: "Ficha F6 — prob. 10"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um carrossel é essencialmente um disco uniforme de 200 kg e 6,0 m de raio, que roda em torno do eixo vertical a 0,20 rot/s. " +
            "Um homem de 100 kg está de pé na borda. a) Qual a velocidade do carrossel se o homem caminhar para 3,0 m do centro? " +
            "b) O que acontece se o homem saltar para fora?</p>",
          solucao:
            "<p><span class=\"math\"><i>I</i><sub>disco</sub> = ½(200)(6,0)<sup>2</sup> = 3600 kg·m²</span>.</p>" +
            "<p>a) Inicialmente: <span class=\"math\"><i>I</i><sub>homem,i</sub> = 100(6,0)<sup>2</sup> = 3600</span> ⇒ " +
            "<span class=\"math\"><i>I</i><sub>i</sub> = 7200 kg·m²</span>.</p>" +
            "<p>Depois: <span class=\"math\"><i>I</i><sub>homem,f</sub> = 100(3,0)<sup>2</sup> = 900</span> ⇒ " +
            "<span class=\"math\"><i>I</i><sub>f</sub> = 4500 kg·m²</span>.</p>" +
            "<p><span class=\"math\">ω<sub>f</sub> = (7200/4500)(0,20) = 0,32 rot/s</span>.</p>" +
            "<p>b) Ao saltar para fora, o homem leva consigo o seu próprio momento angular " +
            "(<span class=\"math\"><i>L</i><sub>homem</sub> = <i>m r</i><sup>2</sup>ω = 3600ω</span>): o salto é radial, pelo que a sua " +
            "velocidade tangencial — e o seu <i>L</i> — não se alteram. O carrossel fica com o seu próprio momento angular " +
            "<span class=\"math\">3600ω<sub>i</sub></span>, logo <span class=\"math\">ω = 0,20 rot/s</span>: a velocidade " +
            "<strong>não muda</strong>.</p>" +
            "<p>Se, em vez de saltar radialmente, o homem se empurrasse tangencialmente para trás, o carrossel receberia momento " +
            "angular extra e aceleraria (ou travava, se o empurrão fosse no sentido do movimento).</p>",
          fonte: "Ficha F6 — prob. 11"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um disco de 2,0 kg e 0,30 m de raio gira a 20 rad/s. Deixa-se cair suavemente sobre ele um segundo disco, " +
            "idêntico, inicialmente parado, que fica solidário. Determina a velocidade angular final e a energia perdida.</p>",
          solucao:
            "<p>Conservação de <i>L</i>: <span class=\"math\"><i>I</i>ω<sub>i</sub> = 2<i>I</i>ω<sub>f</sub></span> ⇒ " +
            "<span class=\"math\">ω<sub>f</sub> = 10 rad/s</span>.</p>" +
            "<p><span class=\"math\"><i>I</i> = ½(2,0)(0,30)<sup>2</sup> = 0,090 kg·m²</span>.</p>" +
            "<p><span class=\"math\"><i>E</i><sub>i</sub> = ½(0,090)(400) = 18 J</span>; <span class=\"math\"><i>E</i><sub>f</sub> = ½(0,180)(100) = 9,0 J</span>.</p>" +
            "<p>Perderam-se 9,0 J no atrito entre os discos durante o acoplamento — análogo inelástico de uma colisão.</p>",
          fonte: "Elaborado a partir do diapositivo “Dinâmica do Corpo Rígido”"
        }
      ]
    }
  ]
});
