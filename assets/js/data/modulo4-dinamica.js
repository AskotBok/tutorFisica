window.CURSO = window.CURSO || [];
window.CURSO.push({
  id: "m4",
  numero: "4",
  titulo: "Dinâmica da Partícula",
  subtitulo: "As leis de Newton: porque é que os corpos se movem como se movem.",
  icone: "🧲",
  capitulos: [
    {
      id: "c4-1",
      numero: "4.1",
      titulo: "Leis de Newton e diagrama de corpo livre",
      resumo: "Força resultante, inércia, ação-reação e o método infalível do diagrama de forças.",
      secoes: [
        {
          titulo: "1.ª lei — inércia",
          html:
            "<p>Um corpo mantém o seu estado de repouso ou de movimento retilíneo uniforme se a resultante das forças " +
            "que nele atuam for nula:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">Σ<span class=\"vec\">F</span> = 0 ⇔ <span class=\"vec\">v</span> constante (incluindo <span class=\"vec\">v</span> = 0)</p>" +
            "<p>Consequência prática: <strong>movimento não exige força</strong>. Exige força é <em>mudar</em> o movimento.</p>"
        },
        {
          titulo: "2.ª lei — a equação central da mecânica",
          html:
            "<p class=\"math\" style=\"text-align:center;font-size:21px\">Σ<span class=\"vec\">F</span> = <i>m</i><span class=\"vec\">a</span></p>" +
            "<p>A aceleração tem a direção e o sentido da <strong>resultante</strong> das forças, e é inversamente proporcional " +
            "à massa. Em componentes:</p>" +
            "<p class=\"math\" style=\"text-align:center\">ΣF<sub>x</sub> = <i>m a</i><sub>x</sub> &nbsp;·&nbsp; ΣF<sub>y</sub> = <i>m a</i><sub>y</sub> &nbsp;·&nbsp; ΣF<sub>z</sub> = <i>m a</i><sub>z</sub></p>" +
            "<div class=\"callout\"><span class=\"ci\">⚠</span><div><p>Erro clássico: escrever <i>F</i> = <i>ma</i> com <i>F</i> a ser " +
            "só <em>uma</em> das forças. É sempre a <strong>resultante</strong>.</p></div></div>" +
            "<p><strong>Massa</strong> é a medida da inércia (kg). <strong>Peso</strong> é uma força: <span class=\"math\"><span class=\"vec\">P</span> = <i>m</i><span class=\"vec\">g</span></span>. " +
            "Uma massa de 70 kg tem peso ≈ 686 N na Terra e ≈ 114 N na Lua — a massa é a mesma.</p>"
        },
        {
          titulo: "3.ª lei — ação e reação",
          html:
            "<p>Se A exerce força em B, B exerce em A uma força de igual módulo, mesma direção e sentido oposto:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\"><span class=\"vec\">F</span><sub>A→B</sub> = −<span class=\"vec\">F</span><sub>B→A</sub></p>" +
            "<p>As duas forças atuam em <strong>corpos diferentes</strong> — por isso nunca se cancelam mutuamente no " +
            "diagrama de um só corpo.</p>"
        },
        {
          titulo: "Diagrama de corpo livre (DCL)",
          html:
            "<p>É o passo que separa quem resolve problemas de quem se perde. Procedimento:</p>" +
            "<ol>" +
            "<li>Isola o corpo (ou o sistema) que vai ser estudado.</li>" +
            "<li>Representa <strong>todas</strong> as forças que atuam <em>nesse</em> corpo: peso, normal, tensão, atrito, forças aplicadas.</li>" +
            "<li>Escolhe eixos — frequentemente convém alinhar um eixo com a aceleração (ex.: plano inclinado).</li>" +
            "<li>Decompõe as forças nos eixos e aplica Σ<i>F</i> = <i>ma</i> em cada eixo.</li>" +
            "<li>Resolve o sistema de equações.</li>" +
            "</ol>" +
            "<p><strong>Forças que aparecem sempre:</strong></p>" +
            "<ul>" +
            "<li><strong>Peso</strong> <i>mg</i>, sempre vertical, para baixo.</li>" +
            "<li><strong>Normal</strong> <i>N</i>, perpendicular à superfície de contacto, sempre a “empurrar” o corpo.</li>" +
            "<li><strong>Tensão</strong> <i>T</i>, ao longo do fio, a puxar o corpo.</li>" +
            "<li><strong>Atrito</strong> <i>f</i>, tangente à superfície, oposto ao movimento (ou à tendência).</li>" +
            "</ul>"
        },
        {
          titulo: "Fios, roldanas e corpos ligados",
          html:
            "<p>Num fio ideal (massa desprezável, inextensível) e numa roldana ideal (massa e atrito desprezáveis), " +
            "a <strong>tensão é a mesma</strong> em todos os pontos do fio. Corpos ligados por um fio inextensível têm " +
            "o mesmo módulo de aceleração.</p>" +
            "<p>Duas estratégias válidas:<br>" +
            "• <em>Sistema</em>: tratar os corpos ligados como um só de massa total (só forças externas).<br>" +
            "• <em>Corpo a corpo</em>: escrever a 2.ª lei para cada corpo e resolver o sistema (necessário para obter tensões).</p>",
          figura: FIG.atwood()
        }
      ],
      formulas: [
        { nome: "2.ª lei de Newton", expr: "Σ<span class=\"vec\">F</span> = <i>m</i><span class=\"vec\">a</span>", onde: "resultante das forças" },
        { nome: "Equilíbrio", expr: "Σ<span class=\"vec\">F</span> = 0", onde: "repouso ou MRU" },
        { nome: "Peso", expr: "<span class=\"vec\">P</span> = <i>m</i><span class=\"vec\">g</span>", onde: "g ≈ 9,8 m/s²" },
        { nome: "3.ª lei", expr: "<span class=\"vec\">F</span><sub>A→B</sub> = −<span class=\"vec\">F</span><sub>B→A</sub>", onde: "corpos diferentes" }
      ],
      exemplos: [
        {
          titulo: "Duas forças perpendiculares",
          enunciado:
            "<p>Sobre um corpo de 8,0 kg atuam <span class=\"math\"><span class=\"vec\">F</span><sub>1</sub> = 4,0 N</span> segundo Oy e " +
            "<span class=\"math\"><span class=\"vec\">F</span><sub>2</sub> = 6,0 N</span> segundo Ox. Determina o vetor aceleração.</p>",
          passos: [
            "Resultante: <span class=\"math\">Σ<span class=\"vec\">F</span> = 6,0<span class=\"vec\">i</span> + 4,0<span class=\"vec\">j</span></span> N.",
            "Aplicar a 2.ª lei a cada componente: <span class=\"math\"><i>a</i><sub>x</sub> = 6,0/8,0 = 0,75 m/s²</span>; " +
            "<span class=\"math\"><i>a</i><sub>y</sub> = 4,0/8,0 = 0,50 m/s²</span>.",
            "Módulo (se pedido): <span class=\"math\"><i>a</i> = √(0,75² + 0,50²) = 0,90 m/s²</span>."
          ],
          resultado: "<span class=\"math\"><span class=\"vec\">a</span> = 0,75<span class=\"vec\">i</span> + 0,50<span class=\"vec\">j</span> m/s²</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Duas forças <span class=\"math\"><i>F</i><sub>1</sub> = 4,0 N</span> e <span class=\"math\"><i>F</i><sub>2</sub> = 6,0 N</span>, " +
            "perpendiculares entre si (a primeira segundo Oy, a segunda segundo Ox), atuam sobre um corpo de massa 8,0 kg. " +
            "Determina o vetor aceleração e o seu módulo.</p>",
          figura: FIG.forcasPerp(),
          solucao:
            "<p><span class=\"math\">Σ<span class=\"vec\">F</span> = 6,0<span class=\"vec\">i</span> + 4,0<span class=\"vec\">j</span></span> N.</p>" +
            "<p><span class=\"math\"><i>a</i><sub>x</sub> = 6,0/8,0 = 0,75</span>; <span class=\"math\"><i>a</i><sub>y</sub> = 4,0/8,0 = 0,50</span>.</p>" +
            "<p><span class=\"math\"><span class=\"vec\">a</span> = 0,75<span class=\"vec\">i</span> + 0,50<span class=\"vec\">j</span> m/s²</span>; " +
            "<span class=\"math\"><i>a</i> = 0,90 m/s²</span>.</p>" +
            "<p>A aceleração tem a direção da resultante — não a de nenhuma das forças isoladamente.</p>",
          fonte: "Ficha F3 — prob. 1 (enunciado adaptado: figura descrita)"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um bloco está em repouso sobre uma mesa horizontal. Identifica os pares ação-reação e explica porque é que " +
            "a normal não é o par da reação do peso.</p>",
          solucao:
            "<p>Forças no bloco: peso <span class=\"math\"><span class=\"vec\">P</span> = <i>m</i><span class=\"vec\">g</span></span> (Terra puxa o bloco) " +
            "e normal <span class=\"math\"><span class=\"vec\">N</span></span> (mesa empurra o bloco). Estão em <em>equilíbrio</em> — " +
            "somam zero — mas não são um par ação-reação.</p>" +
            "<p>Pares ação-reação verdadeiros:</p>" +
            "<ul><li>Peso do bloco (Terra→bloco) ↔ força do bloco sobre a Terra (bloco→Terra).</li>" +
            "<li>Normal (mesa→bloco) ↔ força do bloco sobre a mesa (bloco→mesa), vertical para baixo.</li></ul>" +
            "<p>Um par ação-reação nunca atua no mesmo corpo; <i>P</i> e <i>N</i> atuam ambos no bloco.</p>",
          fonte: "Elaborado a partir dos diapositivos de dinâmica"
        }
      ]
    },
    {
      id: "c4-2",
      numero: "4.2",
      titulo: "Aplicações: corpos ligados, elevadores e planos inclinados",
      resumo: "Receitas para os sistemas de corpos que aparecem em todos os exames.",
      secoes: [
        {
          titulo: "Plano inclinado sem atrito",
          html:
            "<p>Com o eixo Ox ao longo do plano (descendo) e Oy perpendicular:</p>" +
            "<p class=\"math\" style=\"text-align:center\">Ox: <i>mg</i> sen θ = <i>m a</i> &nbsp;·&nbsp; Oy: <i>N</i> − <i>mg</i> cos θ = 0</p>" +
            "<p>Logo <span class=\"math\"><i>a</i> = <i>g</i> sen θ</span> e <span class=\"math\"><i>N</i> = <i>mg</i> cos θ</span>. " +
            "A aceleração não depende da massa.</p>"
        },
        {
          titulo: "Elevador",
          html:
            "<p>Forças sobre o passageiro: peso <i>mg</i> (baixo) e normal <i>N</i> (cima). Tomando positivo para cima:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>N</i> − <i>mg</i> = <i>m a</i> ⇒ <i>N</i> = <i>m</i>(<i>g</i> + <i>a</i>)</p>" +
            "<ul>" +
            "<li>Velocidade constante (subindo <em>ou</em> descendo): <i>a</i> = 0 ⇒ <i>N</i> = <i>mg</i>.</li>" +
            "<li>Aceleração para cima: <i>N</i> = <i>m</i>(<i>g</i>+<i>a</i>) &gt; <i>mg</i> (sente-se “mais pesado”).</li>" +
            "<li>Aceleração para baixo: <i>N</i> = <i>m</i>(<i>g</i>−<i>a</i>) &lt; <i>mg</i>.</li>" +
            "<li>Queda livre: <i>a</i> = <i>g</i> ⇒ <i>N</i> = 0 (impressão de ausência de peso).</li>" +
            "</ul>" +
            "<p><strong>Não confundir</strong> “sobe” com “acelera para cima”: um elevador a subir com velocidade constante " +
            "tem <i>a</i> = 0.</p>",
          figura: FIG.elevador()
        },
        {
          titulo: "Sistema de corpos ligados",
          html:
            "<p><em>Exemplo: blocos em fila sobre mesa horizontal sem atrito, puxados por F.</em></p>" +
            "<p>Tratando o conjunto: <span class=\"math\"><i>a</i> = <i>F</i>/(<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>+<i>m</i><sub>3</sub>)</span>. " +
            "Depois, para cada tensão, aplica-se a 2.ª lei ao subsistema que fica “atrás” dessa corda.</p>" +
            "<p><em>Exemplo: máquina de Atwood</em> (duas massas suspensas):</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>a</i> = <span class=\"frac\"><span class=\"num\">(<i>m</i><sub>1</sub> − <i>m</i><sub>2</sub>)<i>g</i></span><span class=\"den\"><i>m</i><sub>1</sub> + <i>m</i><sub>2</sub></span></span> &nbsp;·&nbsp; <i>T</i> = <span class=\"frac\"><span class=\"num\">2<i>m</i><sub>1</sub><i>m</i><sub>2</sub><i>g</i></span><span class=\"den\"><i>m</i><sub>1</sub> + <i>m</i><sub>2</sub></span></span></p>"
        },
        {
          titulo: "Massa suspensa a puxar um bloco com atrito",
          html:
            "<p>Bloco <i>m</i><sub>A</sub> numa superfície com atrito, ligado a uma massa <i>m</i><sub>B</sub> suspensa:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>a</i> = <span class=\"frac\"><span class=\"num\"><i>m</i><sub>B</sub><i>g</i> − μ<i>m</i><sub>A</sub><i>g</i> cos θ − <i>m</i><sub>A</sub><i>g</i> sen θ</span><span class=\"den\"><i>m</i><sub>A</sub> + <i>m</i><sub>B</sub></span></span></p>" +
            "<p>(θ = 0 numa mesa horizontal; o termo do seno desaparece. Num plano inclinado, verifica o sinal do movimento.)</p>" +
            "<p>A tensão obtém-se depois da aceleração: <span class=\"math\"><i>T</i> = <i>m</i><sub>B</sub>(<i>g</i> − <i>a</i>)</span>.</p>"
        },
        {
          titulo: "Verificação de plausibilidade",
          html:
            "<ul>" +
            "<li>Se a massa suspensa for enorme, <span class=\"math\"><i>a</i> → <i>g</i></span>.</li>" +
            "<li>Sem massa suspensa e sem atrito, <span class=\"math\"><i>a</i> = 0</span>.</li>" +
            "<li>A tensão é sempre <em>menor</em> que o peso da massa suspensa enquanto o sistema acelera.</li>" +
            "<li>Numa colisão ou corda a puxar, a tensão não pode ser negativa.</li>" +
            "</ul>"
        }
      ],
      formulas: [
        { nome: "Plano inclinado (sem atrito)", expr: "<i>a</i> = <i>g</i> sen θ · <i>N</i> = <i>mg</i> cos θ", onde: "eixo ao longo do plano" },
        { nome: "Elevador", expr: "<i>N</i> = <i>m</i>(<i>g</i> ± <i>a</i>)", onde: "+ acelera para cima; − para baixo" },
        { nome: "Atwood", expr: "<i>a</i> = <span class=\"frac\"><span class=\"num\">(<i>m</i><sub>1</sub>−<i>m</i><sub>2</sub>)<i>g</i></span><span class=\"den\"><i>m</i><sub>1</sub>+<i>m</i><sub>2</sub></span></span>", onde: "<i>T</i> = 2<i>m</i><sub>1</sub><i>m</i><sub>2</sub><i>g</i>/(<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>)" },
        { nome: "Sistema de n corpos", expr: "<i>a</i> = <span class=\"frac\"><span class=\"num\">Σ<i>F</i><sub>ext</sub></span><span class=\"den\">Σ<i>m</i></span></span>", onde: "mesma aceleração em módulo" }
      ],
      exemplos: [
        {
          titulo: "Três blocos em fila",
          enunciado:
            "<p>Três blocos de massas 10 kg, 15 kg e 25 kg estão ligados por cordas, sobre uma mesa horizontal sem atrito, " +
            "e são puxados por uma força de 100 N aplicada ao último. Determina a aceleração e as tensões nas cordas.</p>",
          passos: [
            "Sistema completo: <span class=\"math\"><i>a</i> = 100/(10+15+25) = 100/50 = 2,0 m/s²</span>.",
            "Corda mais próxima do bloco de 10 kg (o que fica “atrás”): só move esse bloco ⇒ <span class=\"math\"><i>T</i><sub>1</sub> = 10 × 2,0 = 20 N</span>.",
            "Corda seguinte: puxa os blocos de 10 + 15 kg ⇒ <span class=\"math\"><i>T</i><sub>2</sub> = 25 × 2,0 = 50 N</span>.",
            "Verificação: a força aplicada puxa 50 kg ⇒ 100 N ✓"
          ],
          resultado: "<span class=\"math\"><i>a</i> = 2,0 m/s²</span>, <span class=\"math\"><i>T</i><sub>1</sub> = 20 N</span>, <span class=\"math\"><i>T</i><sub>2</sub> = 50 N</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Três blocos ligados, de massas <i>m</i><sub>1</sub> = 10 kg, <i>m</i><sub>2</sub> = 15 kg e <i>m</i><sub>3</sub> = 25 kg, " +
            "estão sobre uma mesa horizontal sem atrito e são puxados para a direita por <i>F</i> = 100 N aplicada a <i>m</i><sub>3</sub>. " +
            "Determina: a) a aceleração do sistema; b) os módulos das tensões nas cordas.</p>",
          solucao:
            "<p>a) <span class=\"math\"><i>a</i> = <i>F</i>/(<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>+<i>m</i><sub>3</sub>) = 100/50 = 2,0 m/s²</span>.</p>" +
            "<p>b) A corda entre <i>m</i><sub>1</sub> e <i>m</i><sub>2</sub> transmite a força necessária para acelerar apenas <i>m</i><sub>1</sub>: " +
            "<span class=\"math\"><i>T</i><sub>1</sub> = <i>m</i><sub>1</sub><i>a</i> = 20 N</span>.</p>" +
            "<p>A corda entre <i>m</i><sub>2</sub> e <i>m</i><sub>3</sub>: <span class=\"math\"><i>T</i><sub>2</sub> = (<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>)<i>a</i> = 25 × 2 = 50 N</span>.</p>" +
            "<p>A força aplicada é <i>T</i><sub>3</sub> = 100 N, coerente com (<i>m</i><sub>1</sub>+<i>m</i><sub>2</sub>+<i>m</i><sub>3</sub>)<i>a</i>.</p>",
          fonte: "Ficha F3 — prob. 2"
        },
        {
          nivel: "Básico",
          enunciado:
            "<p>Um homem de 90 kg está num elevador. Determina a força que o piso exerce sobre ele quando: " +
            "a) o elevador sobe com velocidade constante; b) desce com velocidade constante; c) sobe acelerando para cima a 3 m/s²; " +
            "d) desce acelerando para baixo a 3 m/s²; e) o cabo parte e o elevador cai livremente.</p>",
          solucao:
            "<p>Usar <span class=\"math\"><i>N</i> = <i>m</i>(<i>g</i> + <i>a</i>)</span>, com <i>a</i> positivo para cima e <i>g</i> = 9,8 m/s²:</p>" +
            "<p>a) <i>a</i> = 0 ⇒ <span class=\"math\"><i>N</i> = 90 × 9,8 = 882 N</span>.</p>" +
            "<p>b) <i>a</i> = 0 ⇒ <span class=\"math\"><i>N</i> = 882 N</span> (o sentido do movimento não conta).</p>" +
            "<p>c) <i>a</i> = +3 ⇒ <span class=\"math\"><i>N</i> = 90(12,8) = 1152 N</span>.</p>" +
            "<p>d) <i>a</i> = −3 ⇒ <span class=\"math\"><i>N</i> = 90(6,8) = 612 N</span>.</p>" +
            "<p>e) <i>a</i> = −<i>g</i> ⇒ <span class=\"math\"><i>N</i> = 0</span> (impressão de imponderabilidade).</p>",
          fonte: "Ficha F3 — prob. 3"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um bloco A de 10 kg está sobre um plano inclinado de 30º com coeficiente de atrito 0,20 e está ligado, por um fio " +
            "que passa numa roldana no topo, a um bloco B de 8,0 kg suspenso. O sistema parte do repouso. " +
            "(Admite que A sobe o plano.) Determina a aceleração e a tensão no fio.</p>",
          solucao:
            "<p>Se A sobe: as forças que se opõem são a componente do peso <span class=\"math\"><i>m</i><sub>A</sub><i>g</i> sen 30º = 49,0 N</span> " +
            "e o atrito <span class=\"math\">μ<i>m</i><sub>A</sub><i>g</i> cos 30º = 0,20 × 10 × 9,8 × 0,866 = 17,0 N</span>. " +
            "A força motriz é o peso de B: 78,4 N.</p>" +
            "<p><span class=\"math\"><i>a</i> = (78,4 − 49,0 − 17,0)/(10 + 8) = 12,4/18 = 0,69 m/s²</span>.</p>" +
            "<p>Como <i>a</i> &gt; 0, a hipótese (A sobe) está confirmada.</p>" +
            "<p>Para B: <span class=\"math\"><i>m</i><sub>B</sub><i>g</i> − <i>T</i> = <i>m</i><sub>B</sub><i>a</i> ⇒ " +
            "<i>T</i> = 8,0(9,8 − 0,69) = 72,9 N</span>.</p>" +
            "<p>A tensão é inferior ao peso de B, como tem de ser num sistema que acelera para baixo do lado de B.</p>",
          fonte: "Ficha F3 — prob. 7 (enunciado adaptado com massas explícitas)"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Um bloco A de 50 kg está sobre uma mesa horizontal sem atrito e é puxado por um fio que passa numa roldana na borda, " +
            "com um corpo B de 20 kg suspenso. A velocidade inicial de A é 5,0 m/s para a esquerda. " +
            "a) Em que instante A fica com velocidade nula? b) Em que instante tem 5,0 m/s para a direita?</p>",
          solucao:
            "<p>Aceleração do sistema: <span class=\"math\"><i>a</i> = <i>m</i><sub>B</sub><i>g</i>/(<i>m</i><sub>A</sub>+<i>m</i><sub>B</sub>) = 20 × 9,8/70 = 2,8 m/s²</span>, " +
            "dirigida para a direita (para A).</p>" +
            "<p>Tomando positivo para a direita: <span class=\"math\"><i>v</i><sub>0</sub> = −5,0 m/s</span> e <span class=\"math\"><i>a</i> = +2,8 m/s²</span>.</p>" +
            "<p>a) <span class=\"math\"><i>v</i> = 0 ⇒ <i>t</i> = 5,0/2,8 = 1,79 s</span>.</p>" +
            "<p>b) <span class=\"math\"><i>v</i> = +5,0 ⇒ <i>t</i> = (5,0 + 5,0)/2,8 = 3,57 s</span>.</p>",
          fonte: "Ficha F3 — prob. 6 (enunciado adaptado)"
        }
      ]
    },
    {
      id: "c4-3",
      numero: "4.3",
      titulo: "Força de atrito",
      resumo: "Estático, cinético, coeficiente de atrito e o ângulo crítico de deslizamento.",
      secoes: [
        {
          titulo: "Atrito estático e cinético",
          html:
            "<p>O atrito é uma força tangente à superfície de contacto que se opõe ao movimento (ou à sua tendência). " +
            "Tem duas formas:</p>" +
            "<ul>" +
            "<li><strong>Estático</strong> <i>f</i><sub>e</sub>: ajusta-se até um máximo <span class=\"math\"><i>f</i><sub>e,max</sub> = μ<sub>e</sub><i>N</i></span>, " +
            "de modo a manter o corpo parado.</li>" +
            "<li><strong>Cinético</strong> <i>f</i><sub>c</sub>: <span class=\"math\"><i>f</i><sub>c</sub> = μ<sub>c</sub><i>N</i></span>, " +
            "constante enquanto há escorregamento.</li>" +
            "</ul>" +
            "<p>Geralmente <span class=\"math\">μ<sub>e</sub> &gt; μ<sub>c</sub></span> — é mais difícil <em>começar</em> a mover do que manter o movimento.</p>" +
            "<p><strong>O atrito não depende da área de contacto</strong> (para superfícies usuais) nem da velocidade (modelo simples).</p>"
        },
        {
          titulo: "Direção e sentido do atrito",
          html:
            "<p>O atrito opõe-se ao <strong>movimento relativo</strong> entre as superfícies — não ao sentido do movimento " +
            "em relação ao solo.</p>" +
            "<p>Exemplo: numa caixa dentro de um camião que trava, o atrito da caixa com a caixa do camião aponta " +
            "<em>para a frente</em> se a caixa tende a deslizar para a frente? Não: se o camião trava, a caixa tende a continuar " +
            "para a frente, logo o atrito aponta para trás. É o que a desacelera.</p>"
        },
        {
          titulo: "Atrito em plano inclinado",
          html:
            "<p>Corpo em repouso num plano inclinado, na iminência de deslizar:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>mg</i> sen θ = μ<sub>e</sub> <i>mg</i> cos θ ⇒ <strong>tg θ = μ<sub>e</sub></strong></p>" +
            "<p>Este θ é o <strong>ângulo crítico</strong> (ou ângulo de repouso): mede μ<sub>e</sub> experimentalmente, " +
            "levantando o plano até o corpo começar a escorregar.</p>" +
            "<p>Se já está a deslizar e acelera: <span class=\"math\"><i>a</i> = <i>g</i>(sen θ − μ<sub>c</sub> cos θ)</span>.</p>",
          figura: FIG.inclinado()
        },
        {
          titulo: "Atrito e travagem",
          html:
            "<p>Numa travagem em que só o atrito atua: <span class=\"math\">μ<i>mg</i> = <i>m a</i> ⇒ <i>a</i> = μg</span>, " +
            "independente da massa! A distância de travagem é <span class=\"math\"><i>d</i> = <i>v</i><sup>2</sup>/(2μg)</span> — " +
            "cresce com o <em>quadrado</em> da velocidade: duplicar a velocidade quadruplica a distância.</p>"
        }
      ],
      formulas: [
        { nome: "Atrito estático máximo", expr: "<i>f</i><sub>e,max</sub> = μ<sub>e</sub><i>N</i>", onde: "corpo parado" },
        { nome: "Atrito cinético", expr: "<i>f</i><sub>c</sub> = μ<sub>c</sub><i>N</i>", onde: "com escorregamento" },
        { nome: "Ângulo crítico", expr: "tg θ = μ<sub>e</sub>", onde: "iminência de deslizar" },
        { nome: "Plano inclinado com atrito", expr: "<i>a</i> = <i>g</i>(sen θ − μ<sub>c</sub> cos θ)", onde: "descendo" },
        { nome: "Travagem", expr: "<i>a</i> = μg · <i>d</i> = <i>v</i><sup>2</sup>/(2μg)", onde: "só atrito" }
      ],
      exemplos: [
        {
          titulo: "Duas caixas em contacto num plano inclinado",
          enunciado:
            "<p>Duas caixas, A (4,0 kg, μ = 0,25) e B (6,0 kg, μ = 0,15), estão em contacto e são libertadas num plano inclinado de 20º. " +
            "A está à frente (mais abaixo) e B empurra-a. a) Aceleração de cada caixa. b) Força de A sobre B.</p>",
          passos: [
            "Sozinhas: <span class=\"math\"><i>a</i><sub>A</sub> = 9,8(0,342 − 0,25 × 0,940) = 1,05 m/s²</span>; " +
            "<span class=\"math\"><i>a</i><sub>B</sub> = 9,8(0,342 − 0,15 × 0,940) = 1,97 m/s²</span>.",
            "B “quer” acelerar mais depressa do que A ⇒ empurra-a ⇒ movem-se juntas com a mesma aceleração.",
            "Sistema (A+B): <span class=\"math\"><i>a</i> = <i>g</i> sen θ − <i>g</i> cos θ (μ<sub>A</sub><i>m</i><sub>A</sub> + μ<sub>B</sub><i>m</i><sub>B</sub>)/(<i>m</i><sub>A</sub>+<i>m</i><sub>B</sub>)</span>",
            "<span class=\"math\"><i>a</i> = 3,35 − 9,21 × (0,25×4 + 0,15×6)/10 = 3,35 − 1,75 = 1,60 m/s²</span>.",
            "Para A: <span class=\"math\"><i>m</i><sub>A</sub><i>g</i> sen θ − <i>f</i><sub>A</sub> + <i>F</i><sub>B→A</sub> = <i>m</i><sub>A</sub><i>a</i></span> ⇒ " +
            "<span class=\"math\"><i>F</i><sub>B→A</sub> = 4(1,60) − 4(3,35) + 4(2,30) = 2,2 N</span>."
          ],
          resultado: "<span class=\"math\"><i>a</i> = 1,60 m/s²</span>; <span class=\"math\"><i>F</i> = 2,2 N</span> (B empurra A)"
        }
      ],
      exercicios: [
        {
          nivel: "Avançado",
          enunciado:
            "<p>As caixas A (4,0 kg, μ = 0,25) e B (6,0 kg, μ = 0,15) estão em contacto, num plano inclinado de 20º, " +
            "com A mais abaixo. Determine a aceleração de cada caixa e a força exercida por A sobre B.</p>",
          solucao:
            "<p>Se estivessem separadas: <span class=\"math\"><i>a</i><sub>A</sub> = 1,05 m/s²</span> e <span class=\"math\"><i>a</i><sub>B</sub> = 1,97 m/s²</span>.</p>" +
            "<p>Como B acelera mais, mantém-se em contacto e empurra A. Movem-se juntas:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>a</i> = <span class=\"frac\"><span class=\"num\">(<i>m</i><sub>A</sub>+<i>m</i><sub>B</sub>)<i>g</i>senθ − μ<sub>A</sub><i>m</i><sub>A</sub><i>g</i>cosθ − μ<sub>B</sub><i>m</i><sub>B</sub><i>g</i>cosθ</span><span class=\"den\"><i>m</i><sub>A</sub>+<i>m</i><sub>B</sub></span></span> = 1,60 m/s²</p>" +
            "<p>Força de contacto (sobre A, no sentido do movimento): <span class=\"math\"><i>F</i><sub>BA</sub> ≈ 2,2 N</span>; " +
            "por ação-reação, A exerce 2,2 N sobre B em sentido contrário.</p>" +
            "<p><em>Nota:</em> a força de contacto é pequena porque as duas caixas têm acelerações “naturais” próximas.</p>",
          fonte: "Ficha F3 — prob. 4 (enunciado adaptado com massas explícitas)"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Resolve o problema anterior supondo que as posições das caixas são trocadas (A passa a estar atrás de B).</p>",
          solucao:
            "<p>Agora a caixa de maior atrito (A, μ = 0,25) está atrás. Como A acelera menos (1,05 m/s²) do que B (1,97 m/s²), " +
            "perdem o contacto imediatamente.</p>" +
            "<p>Cada uma fica com a sua aceleração:</p>" +
            "<ul><li><span class=\"math\"><i>a</i><sub>A</sub> = 1,05 m/s²</span></li>" +
            "<li><span class=\"math\"><i>a</i><sub>B</sub> = 1,97 m/s²</span></li></ul>" +
            "<p>A força de contacto é <strong>zero</strong>: um corpo não pode “puxar” o outro sem estar ligado.</p>" +
            "<p><em>Conclusão geral:</em> em contacto sem ligação, a força entre corpos só existe se o de trás tende a " +
            "apanhar o da frente.</p>",
          fonte: "Ficha F3 — prob. 5 (enunciado adaptado)"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um camião viaja a 100 km/h. O coeficiente de atrito entre a carga e a plataforma é 0,40. " +
            "a) Qual é a máxima desaceleração que o camião pode ter sem que a carga escorregue? " +
            "b) A que distância mínima consegue parar nessas condições?</p>",
          solucao:
            "<p>a) A única força horizontal sobre a carga é o atrito: <span class=\"math\">μ<i>mg</i> = <i>ma</i> ⇒ <i>a</i><sub>max</sub> = μg = 3,92 m/s²</span>. " +
            "Note-se que não depende da massa da carga.</p>" +
            "<p>b) <span class=\"math\"><i>v</i> = 100/3,6 = 27,78 m/s</span>; <span class=\"math\"><i>d</i> = <i>v</i><sup>2</sup>/(2μg) = 771,6/7,84 = 98,4 m</span>.</p>" +
            "<p>Se o camião travar mais bruscamente do que 3,92 m/s², a carga desliza para a frente.</p>",
          fonte: "Ficha F3 — prob. 9 (enunciado reformulado)"
        }
      ]
    },
    {
      id: "c4-4",
      numero: "4.4",
      titulo: "Dinâmica do movimento circular",
      resumo: "Força centrípeta, pêndulo cónico, curvas inclinadas e rotação vertical.",
      secoes: [
        {
          titulo: "A força centrípeta não é uma força nova",
          html:
            "<p>Para um corpo descrever uma circunferência é necessária uma <strong>resultante dirigida para o centro</strong>, " +
            "de módulo:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:19px\">Σ<i>F</i><sub>radial</sub> = <span class=\"frac\"><span class=\"num\"><i>m v</i><sup>2</sup></span><span class=\"den\"><i>r</i></span></span> = <i>m</i>ω<sup>2</sup><i>r</i></p>" +
            "<p>O que fornece essa resultante pode ser tensão, atrito, normal, gravidade… ou uma combinação. " +
            "“Força centrípeta” é o <em>papel</em> que a resultante desempenha, não uma força a mais no diagrama.</p>"
        },
        {
          titulo: "Curva plana com atrito",
          html:
            "<p>Carro a descrever uma curva horizontal de raio <i>r</i>: a força centrípeta é o atrito estático.</p>" +
            "<p class=\"math\" style=\"text-align:center\">μ<i>mg</i> ≥ <span class=\"frac\"><span class=\"num\"><i>mv</i><sup>2</sup></span><span class=\"den\"><i>r</i></span></span> ⇒ <i>v</i><sub>max</sub> = √(μ<i>gr</i>)</p>" +
            "<p>Repare que a massa cancela: um camião e um carro fazem a curva à mesma velocidade máxima (no modelo simples).</p>"
        },
        {
          titulo: "Curva inclinada (sem atrito)",
          html:
            "<p>Com inclinação θ, a normal tem componente horizontal que fornece a força centrípeta:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>N</i> sen θ = <i>mv</i><sup>2</sup>/<i>r</i> &nbsp;·&nbsp; <i>N</i> cos θ = <i>mg</i></p>" +
            "<p>Dividindo: <span class=\"math\">tg θ = <i>v</i><sup>2</sup>/(<i>gr</i>)</span> — o ângulo de inclinação ideal para a velocidade <i>v</i>.</p>" +
            "<p>Com atrito disponível (μ), a condição de segurança alarga-se:</p>" +
            "<p class=\"math\" style=\"text-align:center\">tg θ = <span class=\"frac\"><span class=\"num\"><i>v</i><sup>2</sup>/(<i>gr</i>) − μ</span><span class=\"den\">1 + μ<i>v</i><sup>2</sup>/(<i>gr</i>)</span></span></p>"
        },
        {
          titulo: "Pêndulo cónico",
          html:
            "<p>Corpo preso a um fio de comprimento <i>l</i>, a girar num círculo horizontal. Sendo θ o ângulo do fio com a " +
            "<strong>vertical</strong>:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>T</i> cos θ = <i>mg</i> &nbsp;·&nbsp; <i>T</i> sen θ = <i>mv</i><sup>2</sup>/<i>r</i> &nbsp;·&nbsp; <i>r</i> = <i>l</i> sen θ</p>" +
            "<p>Logo <span class=\"math\">cos θ = <i>mg</i>/<i>T</i></span> e <span class=\"math\"><i>v</i> = √(<i>T l</i> sen²θ/<i>m</i>)</span>.</p>"
        },
        {
          titulo: "Rotação num plano vertical",
          html:
            "<p>No ponto mais alto de um «loop» ou de um balde a girar, as forças são o peso e a normal (ou tensão), ambas " +
            "para baixo (para o centro):</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>N</i> + <i>mg</i> = <i>mv</i><sup>2</sup>/<i>r</i></p>" +
            "<p>A condição de <strong>não perder contacto</strong> (a água não cai do balde) é <i>N</i> ≥ 0, o que dá:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>v</i><sub>min</sub> = √(<i>gr</i>)</p>" +
            "<p>No ponto mais baixo: <span class=\"math\"><i>N</i> − <i>mg</i> = <i>mv</i><sup>2</sup>/<i>r</i></span> — a normal é máxima aí.</p>"
        }
      ],
      formulas: [
        { nome: "Força centrípeta", expr: "Σ<i>F</i><sub>r</sub> = <i>mv</i><sup>2</sup>/<i>r</i> = <i>m</i>ω<sup>2</sup><i>r</i>", onde: "dirigida ao centro" },
        { nome: "Curva plana", expr: "<i>v</i><sub>max</sub> = √(μ<i>gr</i>)", onde: "atrito estático" },
        { nome: "Curva inclinada ideal", expr: "tg θ = <i>v</i><sup>2</sup>/(<i>gr</i>)", onde: "sem atrito" },
        { nome: "Curva inclinada com atrito", expr: "tg θ = <span class=\"frac\"><span class=\"num\"><i>v</i><sup>2</sup>/(<i>gr</i>) − μ</span><span class=\"den\">1 + μ<i>v</i><sup>2</sup>/(<i>gr</i>)</span></span>", onde: "" },
        { nome: "Pêndulo cónico", expr: "cos θ = <i>mg</i>/<i>T</i>", onde: "θ com a vertical; r = l sen θ" },
        { nome: "Topo de um loop", expr: "<i>v</i><sub>min</sub> = √(<i>gr</i>)", onde: "não perder contacto" }
      ],
      exemplos: [
        {
          titulo: "Curva inclinada com atrito",
          enunciado:
            "<p>Uma curva circular de 100 m de raio está projetada para 80 km/h. a) Se a estrada for plana, que coeficiente de " +
            "atrito é necessário? b) Se μ = 0,25, qual deveria ser a inclinação?</p>",
          passos: [
            "<span class=\"math\"><i>v</i> = 80/3,6 = 22,22 m/s</span>; <span class=\"math\"><i>v</i><sup>2</sup>/(<i>gr</i>) = 493,8/980 = 0,504</span>.",
            "a) Estrada plana: <span class=\"math\">μ = <i>v</i><sup>2</sup>/(<i>gr</i>) = 0,50</span> (atrito elevado, tipicamente pneus em asfalto seco).",
            "b) <span class=\"math\">tg θ = (0,504 − 0,25)/(1 + 0,25 × 0,504) = 0,254/1,126 = 0,2256</span>.",
            "<span class=\"math\">θ = arctg(0,2256) = 12,7º</span>."
          ],
          resultado: "a) μ = 0,50; b) θ ≈ 12,7º"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Um homem faz oscilar um balde cheio de água num plano vertical, numa circunferência de 0,75 m de raio. " +
            "Qual é a menor velocidade que o balde pode ter no topo para que a água não derrame?</p>",
          solucao:
            "<p>No topo, peso e normal apontam ambos para o centro: <span class=\"math\"><i>N</i> + <i>mg</i> = <i>mv</i><sup>2</sup>/<i>r</i></span>.</p>" +
            "<p>O limite é <i>N</i> = 0 (a água fica “sem tocar” no fundo do balde):</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>v</i><sub>min</sub> = √(<i>gr</i>) = √(9,8 × 0,75) = 2,71 m/s</p>" +
            "<p>Acima desta velocidade a água é empurrada contra o fundo do balde; abaixo, cai.</p>",
          fonte: "Ficha F3 — prob. 10"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma curva circular de 100 m de raio deve ser percorrida a 80 km/h. " +
            "a) Sem inclinação, que coeficiente de atrito é necessário? b) Com μ = 0,25, qual a inclinação necessária?</p>",
          solucao:
            "<p>a) <span class=\"math\">μ = <i>v</i><sup>2</sup>/(<i>gr</i>) = (22,22)<sup>2</sup>/(9,8 × 100) = 0,50</span>.</p>" +
            "<p>b) Com inclinação θ e atrito μ:</p>" +
            "<p class=\"math\" style=\"text-align:center\">tg θ = <span class=\"frac\"><span class=\"num\"><i>v</i><sup>2</sup>/(<i>gr</i>) − μ</span><span class=\"den\">1 + μ <i>v</i><sup>2</sup>/(<i>gr</i>)</span></span> = <span class=\"frac\"><span class=\"num\">0,504 − 0,25</span><span class=\"den\">1 + 0,126</span></span> = 0,226</p>" +
            "<p><span class=\"math\">θ = 12,7º</span>.</p>" +
            "<p>Interpretação: o atrito já fornece parte da força centrípeta, pelo que a inclinação necessária é menor do que " +
            "os 26,7º que seriam precisos sem atrito.</p>",
          fonte: "Ficha F3 — prob. 11"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma partícula de poeira está sobre um disco que roda a 45 rpm, a 10 cm do eixo. " +
            "a) Velocidade linear. b) Módulo da aceleração. c) Força de atrito sobre a partícula (m = 1,0 g). " +
            "d) Coeficiente de atrito, sabendo que só escorrega além de 15 cm do eixo.</p>",
          solucao:
            "<p><span class=\"math\">ω = 45 × 2π/60 = 4,712 rad/s</span>.</p>" +
            "<p>a) <span class=\"math\"><i>v</i> = ω<i>r</i> = 4,712 × 0,10 = 0,47 m/s</span>.</p>" +
            "<p>b) <span class=\"math\"><i>a</i> = ω<sup>2</sup><i>r</i> = 22,21 × 0,10 = 2,2 m/s²</span>.</p>" +
            "<p>c) <span class=\"math\"><i>f</i> = <i>ma</i> = 1,0 × 10<sup>-3</sup> × 2,22 = 2,2 × 10<sup>-3</sup> N</span>.</p>" +
            "<p>d) No limite <i>r</i> = 0,15 m: <span class=\"math\"><i>f</i> = <i>m</i>ω<sup>2</sup><i>r</i> = 3,33 × 10<sup>-3</sup> N</span>; " +
            "como <span class=\"math\">μ = <i>f</i>/(<i>mg</i>)</span>, vem <span class=\"math\">μ = 3,33 × 10<sup>-3</sup>/(9,8 × 10<sup>-3</sup>) = 0,34</span>.</p>",
          fonte: "Ficha F3 — prob. 12"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma bola de 5,0 kg gira num círculo horizontal presa a uma corda de 2,0 m, formando um pêndulo cónico. " +
            "A tensão máxima admissível é 100 N. Determina: a) a velocidade máxima; b) o ângulo que a corda faz com a vertical.</p>",
          solucao:
            "<p>No pêndulo cónico, com θ medido a partir da vertical:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><i>T</i> cos θ = <i>mg</i> ⇒ cos θ = 49/100 = 0,49 ⇒ θ = 60,7º</p>" +
            "<p>Raio da circunferência: <span class=\"math\"><i>r</i> = <i>l</i> sen θ = 2,0 × 0,872 = 1,74 m</span>.</p>" +
            "<p><span class=\"math\"><i>T</i> sen θ = <i>mv</i><sup>2</sup>/<i>r</i> ⇒ <i>v</i><sup>2</sup> = <i>T</i> sen θ · <i>r</i>/<i>m</i> = 100 × 0,872 × 1,74/5 = 30,4</span></p>" +
            "<p><span class=\"math\"><i>v</i> = 5,5 m/s</span>.</p>" +
            "<p>Aumentar a velocidade obriga a aumentar θ (corda mais horizontal) e, com isso, a tensão.</p>",
          fonte: "Ficha F3 — prob. 13"
        }
      ]
    }
  ]
});
