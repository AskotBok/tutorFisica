window.CURSO = window.CURSO || [];
window.CURSO.push({
  id: "m0",
  numero: "0",
  titulo: "Introdução à Física",
  subtitulo: "O que é a Física, como se constrói conhecimento e como se organiza esta ciência.",
  icone: "🧭",
  capitulos: [
    {
      id: "c0-1",
      numero: "0.1",
      titulo: "A natureza da Física e o método científico",
      resumo: "Da curiosidade à lei física: observar, medir, formular hipóteses, validar e prever.",
      secoes: [
        {
          titulo: "O objeto da Física",
          html:
            "<p>A palavra <em>Física</em> vem do grego <em>physis</em>, que significa <strong>natureza</strong>. " +
            "A Física é a ciência que estuda <strong>o comportamento da matéria e as suas interações</strong>, " +
            "com três objetivos práticos:</p>" +
            "<ul>" +
            "<li><strong>Descrever</strong> os fenómenos naturais;</li>" +
            "<li><strong>Explicar</strong> as suas causas através de relações entre grandezas;</li>" +
            "<li><strong>Prever</strong> o comportamento futuro de um sistema com base em dados experimentais.</li>" +
            "</ul>" +
            "<p>O mesmo conjunto de leis serve para escalas muito diferentes: as leis que descrevem o movimento " +
            "de uma estrela (medido pela sua luz) são as mesmas que descrevem o movimento de um automóvel (medido por radar).</p>"
        },
        {
          titulo: "Ciência como saber organizado",
          html:
            "<p><strong>Ciência</strong> é um conjunto de conhecimentos organizados de forma racional. " +
            "Como os problemas reais são muito complexos, a primeira estratégia é <strong>dividir o problema em partes " +
            "mais simples</strong> e estudar cada uma isoladamente. Foi essa abordagem que, no século XIX, levou à divisão " +
            "da ciência em campos (mecânica, termodinâmica, eletromagnetismo, ótica…).</p>" +
            "<blockquote><p>Um modelo é sempre uma simplificação: escolhemos o que é relevante e ignoramos o resto. " +
            "Saber <em>o que se pode ignorar</em> é metade do trabalho em Física.</p></blockquote>"
        },
        {
          titulo: "O método científico",
          html:
            "<p>O conhecimento físico constrói-se num ciclo. Nenhuma etapa é definitiva: uma lei vale enquanto " +
            "resistir à validação experimental.</p>" +
            "<ol>" +
            "<li><strong>Observação e medida</strong> de processos físicos.</li>" +
            "<li><strong>Formulação de hipóteses</strong> — princípios gerais e relações matemáticas entre grandezas.</li>" +
            "<li><strong>Validação experimental</strong> das hipóteses (novas medidas, experiências controladas).</li>" +
            "<li><strong>Formulação de leis</strong> — se a hipótese resiste à validação.</li>" +
            "<li><strong>Previsão de resultados</strong> — a lei faz previsões novas, que voltam a ser testadas.</li>" +
            "</ol>" +
            "<p>Se a validação falhar, a hipótese é reformulada e o ciclo recomeça. É este regresso permanente à " +
            "experiência que distingue a Física de uma simples coleção de opiniões.</p>"
        },
        {
          titulo: "Hipótese, lei, teoria e modelo",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Conceito</th><th>O que é</th></tr></thead><tbody>" +
            "<tr><td><strong>Hipótese</strong></td><td>Suposição testável, ainda não validada.</td></tr>" +
            "<tr><td><strong>Lei</strong></td><td>Relação entre grandezas confirmada experimentalmente (frequentemente quantitativa).</td></tr>" +
            "<tr><td><strong>Teoria</strong></td><td>Conjunto estruturado de leis e princípios que explica uma classe de fenómenos.</td></tr>" +
            "<tr><td><strong>Modelo</strong></td><td>Representação simplificada de um sistema, adequada a um objetivo.</td></tr>" +
            "</tbody></table></div>" +
            "<p>Exemplo: a <em>partícula material</em> é um modelo — ignoramos dimensões e rotação do corpo e " +
            "tratamos toda a massa como concentrada num ponto. Funciona muito bem para um automóvel a 100 km/h " +
            "numa autoestrada e falha para o estudo de um pião.</p>"
        }
      ],
      formulas: [],
      exemplos: [
        {
          titulo: "Identificar as etapas do método numa situação concreta",
          enunciado:
            "<p>Um estudante suspeita que o período de oscilação de um pêndulo depende apenas do comprimento do fio. " +
            "Classifica cada afirmação seguinte segundo as etapas do método científico.</p>" +
            "<p>(a) “O período não deve depender da massa do corpo.” (b) Medir o período para massas diferentes, " +
            "mantendo o comprimento fixo. (c) “A massa não influencia o período.”</p>",
          passos: [
            "(a) é uma <strong>hipótese</strong>: uma previsão testável, ainda não validada.",
            "(b) é <strong>observação e medida</strong> / validação experimental: mudamos uma variável (massa) e controlamos as restantes.",
            "(c) é a <strong>lei</strong> resultante (dentro do intervalo de validade testado): a afirmação sobreviveu ao teste."
          ],
          resultado: "Hipótese → validação experimental → lei (válida no intervalo testado)."
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Qual das afirmações seguintes é uma <strong>lei física</strong> e não apenas uma hipótese?</p>" +
            "<ol type=\"a\"><li>“Achei que a esfera chega ao solo em 2 s.”</li>" +
            "<li>“A aceleração de queda livre junto à superfície terrestre é 9,8 m/s², medido em múltiplas experiências.”</li>" +
            "<li>“A Física explica tudo.”</li></ol>",
          solucao:
            "<p>A alínea <strong>b)</strong> é uma lei: é uma relação quantitativa entre grandezas, confirmada " +
            "repetidamente por medidas independentes.</p>" +
            "<p>a) é um resultado pontual de uma medição (não generalizável). c) não é testável, logo não é uma " +
            "afirmação científica — nenhuma experiência a pode refutar.</p>",
          fonte: "Elaborado a partir do diapositivo “Introdução à Física”"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Um carro desloca-se numa estrada e um investigador quer prever o tempo de travagem. " +
            "Explica porque é que a Física começa por dividir o problema e indica duas simplificações razoáveis " +
            "e uma que seria abusiva.</p>",
          solucao:
            "<p><strong>Dividir para compreender.</strong> O problema real envolve o motor, os travões, os pneus, o asfalto, " +
            "o ar, o condutor. Isolamos o essencial: o movimento do centro de massa do carro ao longo da estrada.</p>" +
            "<p>Simplificações razoáveis:</p><ul>" +
            "<li>Tratar o carro como <em>partícula</em> (as dimensões não interessam para o tempo de travagem).</li>" +
            "<li>Considerar a aceleração de travagem constante (travagem uniforme).</li></ul>" +
            "<p>Simplificação abusiva: desprezar o atrito entre pneus e estrada — é exatamente a força que trava o carro; " +
            "sem ela o carro não para.</p>",
          fonte: "Elaborado a partir do diapositivo “Introdução à Física”"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>“As leis da Física são definitivas: uma vez descobertas, nunca mudam.” Concordas? Justifica com um exemplo histórico.</p>",
          solucao:
            "<p>Não. Uma lei é válida <strong>dentro do seu domínio de aplicação</strong>. A mecânica de Newton descreve " +
            "muito bem o movimento de planetas e automóveis, mas falha a velocidades próximas de <em>c</em> ou a escalas atómicas.</p>" +
            "<p>A relatividade (1905) e a mecânica quântica não “apagaram” Newton: mostraram que a sua lei é um caso limite " +
            "de teorias mais gerais. O progresso científico substitui domínios de validade, não verdades eternas.</p>",
          fonte: "Elaborado a partir do diapositivo “Introdução à Física”"
        }
      ]
    },
    {
      id: "c0-2",
      numero: "0.2",
      titulo: "Ramos da Física e fronteira clássico/moderno",
      resumo: "Como a Física se organiza e onde estão os limites da física clássica.",
      secoes: [
        {
          titulo: "A Física e as outras ciências",
          html:
            "<p>A Física é muitas vezes chamada a <strong>ciência mais fundamental</strong>, porque os seus princípios " +
            "sustentam a Química, a Biologia, a Geologia, a Astronomia e a Engenharia. No dia a dia, engenheiros, " +
            "médicos, músicos e arquitetos falam de transferência de calor, circulação de fluidos, corrente elétrica, " +
            "tensão, evaporação, luz e transmissão de informação — tudo isto é Física aplicada.</p>" +
            "<p>Perguntas aparentemente simples (“porque é que o som contorna obstáculos e a luz não?”) exigem modelos " +
            "de ondas e de ótica. É esse vaivém entre pergunta quotidiana e modelo abstrato que caracteriza a disciplina.</p>"
        },
        {
          titulo: "Dois grandes territórios",
          html:
            "<p>Se deixarmos de fora o interior do átomo e as grandes velocidades, podemos usar as leis da " +
            "<strong>física clássica</strong>. Se quisermos estudar partículas muito pequenas ou velocidades próximas " +
            "da da luz, entramos na <strong>física moderna</strong>.</p>" +
            "<div class=\"table-scroll\"><table><thead><tr><th>Física clássica</th><th>Física moderna</th></tr></thead><tbody>" +
            "<tr><td>Mecânica</td><td>Relatividade</td></tr>" +
            "<tr><td>Termodinâmica</td><td>Mecânica quântica</td></tr>" +
            "<tr><td>Eletricidade e magnetismo</td><td>Física atómica e nuclear</td></tr>" +
            "<tr><td>Ótica e acústica</td><td>Física de partículas</td></tr>" +
            "</tbody></table></div>" +
            "<p><strong>Critério prático:</strong> se as velocidades são muito menores que <span class=\"math\"><i>c</i> = 3,00 × 10<sup>8</sup> m/s</span> " +
            "e as dimensões muito maiores que o átomo, a física clássica é suficiente.</p>"
        },
        {
          titulo: "Uma cronologia curta",
          html:
            "<ul>" +
            "<li><strong>Aristóteles</strong> (384–322 a.C.): primeiras explicações sistemáticas do movimento (sem experiência controlada).</li>" +
            "<li><strong>Galileu</strong> (1564–1642): estudo experimental do movimento; a experiência passa a decidir.</li>" +
            "<li><strong>Newton</strong> (1642–1727): generaliza Galileu nas três leis da mecânica.</li>" +
            "<li><strong>Séculos XVIII–XIX</strong>: Euler, Laplace, Joule, Carnot, Maxwell — mecânica, calor, eletromagnetismo.</li>" +
            "<li><strong>1895–1896</strong>: raios X (Röntgen) e radioatividade (Becquerel) — fenómenos que as leis antigas não explicam.</li>" +
            "<li><strong>1905</strong>: Einstein revoluciona espaço e tempo e propõe a quantização da energia.</li>" +
            "</ul>"
        }
      ],
      formulas: [],
      exemplos: [
        {
          titulo: "Classificar um problema como clássico ou moderno",
          enunciado: "<p>Classifica: (a) a órbita de um satélite a 28 000 km/h; (b) o movimento de um eletrão num átomo; (c) a colisão de dois automóveis a 50 km/h.</p>",
          passos: [
            "Converter as velocidades: 28 000 km/h ≈ 7,8 × 10<sup>3</sup> m/s, que é cerca de 2,6 × 10<sup>-5</sup> de <i>c</i> → muito menor que <i>c</i>.",
            "Um satélite tem dimensões macroscópicas e velocidade << <i>c</i> → (a) é <strong>clássico</strong> (basta a gravitação de Newton).",
            "Um eletrão num átomo tem massa subatómica e comportamento ondulatório → (b) é <strong>moderno</strong> (mecânica quântica).",
            "Automóveis: velocidades e dimensões vulgares → (c) é <strong>clássico</strong>."
          ],
          resultado: "(a) clássico; (b) moderno; (c) clássico."
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado: "<p>Indica a que ramo da Física pertencem os estudos seguintes: (i) aquecimento de uma panela; (ii) funcionamento de um altifalante; (iii) movimento de um projétil; (iv) decaimento de um núcleo de urânio.</p>",
          solucao:
            "<p>(i) Termodinâmica (transferência de calor).</p>" +
            "<p>(ii) Eletromagnetismo e acústica (força sobre a membrana, produção de som).</p>" +
            "<p>(iii) Mecânica (cinemática e dinâmica).</p>" +
            "<p>(iv) Física nuclear (física moderna).</p>",
          fonte: "Elaborado a partir do diapositivo “Introdução à Física”"
        },
        {
          nivel: "Intermédio",
          enunciado: "<p>Porque é que a física clássica continua a ser ensinada e usada em engenharia, se existe física moderna mais completa?</p>",
          solucao:
            "<p>Porque a física clássica é o <strong>limite</strong> das teorias modernas para velocidades pequenas comparadas com <i>c</i> " +
            "e dimensões grandes comparadas com o átomo — precisamente o domínio da engenharia e do quotidiano.</p>" +
            "<p>Nesse domínio as correções relativistas e quânticas são desprezáveis (relativas da ordem de <i>v</i>²/<i>c</i>², " +
            "tipicamente 10<sup>-12</sup>), pelo que usar a formulação clássica é mais simples e igualmente preciso.</p>",
          fonte: "Elaborado a partir do diapositivo “Introdução à Física”"
        },
        {
          nivel: "Avançado",
          enunciado: "<p>Um satélite GPS move-se a 3,9 km/s a 20 200 km de altitude. Explica porque é necessário corrigir o seu relógio com relatividade, apesar de <i>v</i> << <i>c</i>.</p>",
          solucao:
            "<p>A correção relativista é <em>relativamente</em> pequena (efeitos da ordem de 10<sup>-10</sup>), mas o relógio funciona " +
            "durante anos e o GPS mede tempos com precisão de nanossegundos.</p>" +
            "<p>Os efeitos acumulam-se: um erro de ~38 μs por dia corresponde a um erro de posição de cerca de 11 km por dia. " +
            "Por isso o sistema GPS é um exemplo real em que a física moderna é indispensável — a “pequena” correção deixa de ser desprezável " +
            "quando a precisão exigida é enorme.</p>",
          fonte: "Elaborado a partir do diapositivo “Introdução à Física”"
        }
      ]
    }
  ]
});
