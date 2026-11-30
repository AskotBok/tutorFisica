window.CURSO = window.CURSO || [];
window.CURSO.push({
  id: "m1",
  numero: "1",
  titulo: "Grandezas, Unidades e Dimensões",
  subtitulo: "Medir, escolher unidades, converter e verificar equações pela análise dimensional.",
  icone: "📏",
  capitulos: [
    {
      id: "c1-1",
      numero: "1.1",
      titulo: "Medir: grandezas fundamentais e derivadas",
      resumo: "Nenhuma observação é completa sem um número e uma unidade.",
      secoes: [
        {
          titulo: "Medir é comparar",
          html:
            "<p>A observação de um fenómeno é <strong>incompleta</strong> quando dela não resulta informação quantitativa. " +
            "<strong>Medir</strong> é o processo que atribui um número a uma grandeza física, por comparação com outra " +
            "quantidade da mesma espécie, padronizada e adotada como <strong>unidade</strong>.</p>" +
            "<p>Resultado de uma medição:</p>" +
            "<p class=\"math\" style=\"font-size:20px;text-align:center\"><i>x</i> = {<i>x</i>} × <i>u</i></p>" +
            "<p>em que {<i>x</i>} é o <em>valor numérico</em> (adimensional) e <i>u</i> a <em>unidade</em>. " +
            "Escrever “a mesa mede 1,2” não significa nada; “1,2 m” significa tudo.</p>"
        },
        {
          titulo: "Grandezas fundamentais e derivadas",
          html:
            "<ul>" +
            "<li><strong>Fundamentais</strong>: não são definidas a partir de outras. São escolhidas por convenção.</li>" +
            "<li><strong>Derivadas</strong>: exprimem-se como produto ou quociente de fundamentais.</li>" +
            "</ul>" +
            "<p>No estudo da mecânica bastam <strong>três</strong> grandezas fundamentais. Historicamente fixaram-se duas escolhas:</p>" +
            "<ul>" +
            "<li><strong>Comprimento, massa e tempo</strong> → <em>sistemas absolutos</em> (MKS → SI; CGS).</li>" +
            "<li><strong>Comprimento, força e tempo</strong> → <em>sistemas gravitatórios</em> (a força é fundamental).</li>" +
            "</ul>" +
            "<p>A velocidade, por exemplo, é derivada: <span class=\"math\">[<i>v</i>] = L·T<sup>-1</sup></span>. " +
            "A força, no SI, é derivada: <span class=\"math\">[<i>F</i>] = M·L·T<sup>-2</sup></span>.</p>"
        },
        {
          titulo: "As sete grandezas de base do SI",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Grandeza</th><th>Unidade</th><th>Símbolo</th></tr></thead><tbody>" +
            "<tr><td>comprimento</td><td>metro</td><td class=\"num\">m</td></tr>" +
            "<tr><td>massa</td><td>quilograma</td><td class=\"num\">kg</td></tr>" +
            "<tr><td>tempo</td><td>segundo</td><td class=\"num\">s</td></tr>" +
            "<tr><td>intensidade de corrente elétrica</td><td>ampére</td><td class=\"num\">A</td></tr>" +
            "<tr><td>temperatura</td><td>kelvin</td><td class=\"num\">K</td></tr>" +
            "<tr><td>intensidade luminosa</td><td>candela</td><td class=\"num\">cd</td></tr>" +
            "<tr><td>quantidade de substância</td><td>mole</td><td class=\"num\">mol</td></tr>" +
            "</tbody></table></div>" +
            "<p>Em mecânica usamos apenas as três primeiras — por isso dizemos que a mecânica é tridimensional " +
            "em grandezas fundamentais.</p>"
        },
        {
          titulo: "Algarismos significativos (nota prática)",
          html:
            "<p>Ao apresentar resultados, o número de algarismos deve refletir a precisão dos dados. " +
            "Regra de bolso para este curso: <strong>3 algarismos significativos</strong> no resultado final, " +
            "e nunca mais do que o dado menos preciso.</p>" +
            "<p>Nos passos intermédios (e nas soluções deste tutor) aparecem por vezes 4 ou 5 algarismos: " +
            "é intencional, para conseguires seguir as contas e verificar o resultado. O arredondamento faz-se no fim.</p>" +
            "<p>Exemplo: <span class=\"math\">20 m ÷ 3,0 s = 6,666… m/s</span> → apresenta-se <span class=\"math\">6,7 m/s</span>.</p>"
        }
      ],
      formulas: [
        {
          nome: "Resultado de uma medição",
          expr: "<i>x</i> = {<i>x</i>} · <i>u</i>",
          onde: "{<i>x</i>} — valor numérico; <i>u</i> — unidade"
        },
        {
          nome: "Grandeza derivada (exemplo: velocidade)",
          expr: "[<i>v</i>] = L·T<sup>-1</sup>",
          onde: "produto/quociente de grandezas fundamentais"
        }
      ],
      exemplos: [
        {
          titulo: "Valor numérico e unidade",
          enunciado: "<p>Um fio tem 3,28 m. Escreve o mesmo comprimento em centímetros e identifica o valor numérico e a unidade.</p>",
          passos: [
            "1 m = 100 cm, logo <span class=\"math\">3,28 m = 3,28 × 100 cm = 328 cm</span>.",
            "Em “328 cm”: valor numérico {x} = 328 e unidade u = cm.",
            "Repara que a grandeza física (o comprimento do fio) não mudou — mudou apenas a unidade escolhida."
          ],
          resultado: "<span class=\"math\">3,28 m = 328 cm</span> ({<i>x</i>} = 328; <i>u</i> = cm)"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>Qual das grandezas seguintes <strong>não</strong> é fundamental no SI?</p>" +
            "<p>i) massa; ii) comprimento; iii) força; iv) tempo; v) todas são fundamentais.</p>",
          solucao:
            "<p>Resposta: <strong>iii) força</strong>.</p>" +
            "<p>No SI a força é uma grandeza <em>derivada</em>: exprime-se em newtons, e " +
            "<span class=\"math\">1 N = 1 kg·m·s<sup>-2</sup></span>. As grandezas fundamentais da mecânica são massa, " +
            "comprimento e tempo (a força só seria fundamental num sistema gravitatório).</p>",
          fonte: "Ficha F1 — prob. 1.2"
        },
        {
          nivel: "Intermédio",
          enunciado: "<p>Classifica como fundamental (F) ou derivada (D): (a) tempo; (b) velocidade; (c) massa; (d) densidade; (e) comprimento.</p>",
          solucao:
            "<p>(a) <strong>F</strong> — segundo. (b) <strong>D</strong> — L·T<sup>-1</sup>. (c) <strong>F</strong> — quilograma. " +
            "(d) <strong>D</strong> — M·L<sup>-3</sup>. (e) <strong>F</strong> — metro.</p>",
          fonte: "Elaborado a partir do diapositivo “Grandezas Físicas”"
        }
      ]
    },
    {
      id: "c1-2",
      numero: "1.2",
      titulo: "Sistemas de unidades: SI, CGS e prefixos",
      resumo: "As unidades de base, as derivadas com nome próprio e os prefixos que evitam potências de 10.",
      secoes: [
        {
          titulo: "Coerência de um sistema",
          html:
            "<p>Um sistema de unidades diz-se <strong>coerente</strong> quando qualquer unidade derivada se obtém das " +
            "fundamentais por simples produto ou quociente, <em>sem fatores numéricos</em>. É o caso do SI: " +
            "<span class=\"math\">1 N = 1 kg·m·s<sup>-2</sup></span>, sem qualquer constante extra.</p>" +
            "<p>Sistemas mais usados:</p>" +
            "<div class=\"table-scroll\"><table><thead><tr><th>Sistema</th><th>Comprimento</th><th>Massa</th><th>Tempo</th></tr></thead><tbody>" +
            "<tr><td>SI (MKS)</td><td>metro (m)</td><td>quilograma (kg)</td><td>segundo (s)</td></tr>" +
            "<tr><td>CGS</td><td>centímetro (cm)</td><td>grama (g)</td><td>segundo (s)</td></tr>" +
            "<tr><td>Britânico (fps)</td><td>pé (ft)</td><td>libra (lb)</td><td>segundo (s)</td></tr>" +
            "</tbody></table></div>"
        },
        {
          titulo: "Unidades derivadas com nome especial",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Grandeza</th><th>Unidade</th><th>Em unidades de base</th></tr></thead><tbody>" +
            "<tr><td>Frequência</td><td>hertz (Hz)</td><td class=\"num\">s<sup>-1</sup></td></tr>" +
            "<tr><td>Força</td><td>newton (N)</td><td class=\"num\">m·kg·s<sup>-2</sup></td></tr>" +
            "<tr><td>Pressão</td><td>pascal (Pa)</td><td class=\"num\">m<sup>-1</sup>·kg·s<sup>-2</sup></td></tr>" +
            "<tr><td>Trabalho / energia</td><td>joule (J)</td><td class=\"num\">m<sup>2</sup>·kg·s<sup>-2</sup></td></tr>" +
            "<tr><td>Potência</td><td>watt (W)</td><td class=\"num\">m<sup>2</sup>·kg·s<sup>-3</sup></td></tr>" +
            "</tbody></table></div>" +
            "<p>Repara na lógica: potência = energia/tempo, logo o expoente de T desce de −2 para −3.</p>"
        },
        {
          titulo: "Definição das unidades padrão",
          html:
            "<ul>" +
            "<li><strong>Segundo (s)</strong>: duração de 9 192 631 770 períodos da radiação de um certo estado do <sup>133</sup>Cs.</li>" +
            "<li><strong>Quilograma (kg)</strong>: historicamente a massa do cilindro de platina-irídio (90 % Pt, 10 % Ir) guardado em Sèvres; " +
            "hoje definido pela constante de Planck.</li>" +
            "<li><strong>Metro (m)</strong>: distância que a luz percorre no vácuo em 1/299 792 458 s.</li>" +
            "</ul>"
        },
        {
          titulo: "Prefixos SI",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Prefixo</th><th>Símbolo</th><th>Fator</th><th>Prefixo</th><th>Símbolo</th><th>Fator</th></tr></thead><tbody>" +
            "<tr><td>deca</td><td class=\"num\">da</td><td class=\"num\">10<sup>1</sup></td><td>deci</td><td class=\"num\">d</td><td class=\"num\">10<sup>-1</sup></td></tr>" +
            "<tr><td>hecto</td><td class=\"num\">h</td><td class=\"num\">10<sup>2</sup></td><td>centi</td><td class=\"num\">c</td><td class=\"num\">10<sup>-2</sup></td></tr>" +
            "<tr><td>quilo</td><td class=\"num\">k</td><td class=\"num\">10<sup>3</sup></td><td>mili</td><td class=\"num\">m</td><td class=\"num\">10<sup>-3</sup></td></tr>" +
            "<tr><td>mega</td><td class=\"num\">M</td><td class=\"num\">10<sup>6</sup></td><td>micro</td><td class=\"num\">μ</td><td class=\"num\">10<sup>-6</sup></td></tr>" +
            "<tr><td>giga</td><td class=\"num\">G</td><td class=\"num\">10<sup>9</sup></td><td>nano</td><td class=\"num\">n</td><td class=\"num\">10<sup>-9</sup></td></tr>" +
            "<tr><td>tera</td><td class=\"num\">T</td><td class=\"num\">10<sup>12</sup></td><td>pico</td><td class=\"num\">p</td><td class=\"num\">10<sup>-12</sup></td></tr>" +
            "<tr><td>peta</td><td class=\"num\">P</td><td class=\"num\">10<sup>15</sup></td><td>femto</td><td class=\"num\">f</td><td class=\"num\">10<sup>-15</sup></td></tr>" +
            "<tr><td>exa</td><td class=\"num\">E</td><td class=\"num\">10<sup>18</sup></td><td>atto</td><td class=\"num\">a</td><td class=\"num\">10<sup>-18</sup></td></tr>" +
            "</tbody></table></div>"
        }
      ],
      formulas: [
        { nome: "Newtons em unidades de base", expr: "1 N = 1 kg·m·s<sup>-2</sup>", onde: "força" },
        { nome: "Joule em unidades de base", expr: "1 J = 1 kg·m<sup>2</sup>·s<sup>-2</sup>", onde: "trabalho / energia" },
        { nome: "Watt em unidades de base", expr: "1 W = 1 kg·m<sup>2</sup>·s<sup>-3</sup>", onde: "potência = J/s" },
        { nome: "Pascal em unidades de base", expr: "1 Pa = 1 kg·m<sup>-1</sup>·s<sup>-2</sup>", onde: "pressão = N/m<sup>2</sup>" }
      ],
      exemplos: [
        {
          titulo: "Decompor uma unidade composta",
          enunciado: "<p>Escreve o watt em unidades de base do SI.</p>",
          passos: [
            "Potência é trabalho por unidade de tempo: <span class=\"math\">P = W/t</span>.",
            "Trabalho é força × distância: <span class=\"math\">[W] = (kg·m·s<sup>-2</sup>)(m) = kg·m<sup>2</sup>·s<sup>-2</sup></span>.",
            "Dividindo pelo tempo: <span class=\"math\">[P] = kg·m<sup>2</sup>·s<sup>-2</sup> / s = kg·m<sup>2</sup>·s<sup>-3</sup></span>."
          ],
          resultado: "<span class=\"math\">1 W = 1 kg·m<sup>2</sup>·s<sup>-3</sup></span>"
        }
      ],
      exercicios: [
        {
          nivel: "Básico",
          enunciado:
            "<p>O SI tem como unidades fundamentais o metro, o quilograma e o segundo; o sistema CGS tem o centímetro, " +
            "a grama e o segundo. Converte a velocidade <span class=\"math\"><i>v</i> = 20 m/s</span> para unidades CGS.</p>",
          solucao:
            "<p>Basta converter cada unidade de base:</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:18px\">v = 20 <span class=\"frac\"><span class=\"num\">m</span><span class=\"den\">s</span></span> × <span class=\"frac\"><span class=\"num\">100 cm</span><span class=\"den\">1 m</span></span> = 2000 <span class=\"frac\"><span class=\"num\">cm</span><span class=\"den\">s</span></span></p>" +
            "<p>Em notação científica: <span class=\"math\">2,0 × 10<sup>3</sup> cm·s<sup>-1</sup></span>.</p>" +
            "<p><em>Verificação:</em> em CGS as distâncias são 100× menores, pelo que o número que mede a mesma velocidade é 100× maior — coerente.</p>",
          fonte: "Ficha F1 — prob. 1.1"
        },
        {
          nivel: "Intermédio",
          enunciado: "<p>a) Converte <span class=\"math\">v = 50 km/h</span> para unidades SI. b) Converte a aceleração <span class=\"math\">980 cm/s²</span> para SI.</p>",
          solucao:
            "<p>a) <span class=\"math\">50 km/h = 50 × 1000 m / 3600 s = 13,9 m/s</span> (≈ 13,89 m/s).</p>" +
            "<p>b) <span class=\"math\">980 cm/s² = 980 × 10<sup>-2</sup> m/s² = 9,80 m/s²</span>.</p>" +
            "<p>Nota útil: para passar de km/h a m/s divide-se por 3,6; ao contrário multiplica-se por 3,6.</p>",
          fonte: "Ficha F1 — prob. 1.12"
        },
        {
          nivel: "Intermédio",
          enunciado:
            "<p>a) Um corpo tem peso de 20 N. Qual é o seu peso em dina (CGS)? " +
            "b) Sabendo que o quilograma-força (kgf) é o peso de 1 kg sujeito a <span class=\"math\">g = 9,8 m/s²</span>, " +
            "calcula o seu valor em unidades SI.</p>",
          solucao:
            "<p>a) <span class=\"math\">1 N = 10<sup>5</sup> dina</span>, logo <span class=\"math\">20 N = 2,0 × 10<sup>6</sup> dina</span>.</p>" +
            "<p>b) <span class=\"math\">P = mg = 1 × 9,8 = 9,8 N</span>, portanto <span class=\"math\">1 kgf = 9,8 N</span>.</p>" +
            "<p>Justificação do fator 10<sup>5</sup>: <span class=\"math\">1 N = 1 kg·m·s<sup>-2</sup> = 10<sup>3</sup> g × 10<sup>2</sup> cm·s<sup>-2</sup> = 10<sup>5</sup> g·cm·s<sup>-2</sup></span>.</p>",
          fonte: "Ficha F1 — prob. 1.13"
        }
      ]
    },
    {
      id: "c1-3",
      numero: "1.3",
      titulo: "Conversão de unidades",
      resumo: "Método dos fatores, conversões em cadeia e escalas de velocidade.",
      secoes: [
        {
          titulo: "Método dos fatores (análise de unidades)",
          html:
            "<p>Multiplica-se pela <strong>fração de conversão</strong> escolhida de modo que as unidades indesejadas " +
            "se cancelem. Como o numerador e o denominador representam a mesma quantidade, a fração vale 1 e o valor " +
            "físico não se altera.</p>" +
            "<p>Exemplo: <span class=\"math\">1 m = 100 cm</span> dá as frações <span class=\"math\">100 cm/1 m</span> e " +
            "<span class=\"math\">1 m/100 cm</span>. Escolhe-se a que cancela a unidade a eliminar.</p>" +
            "<p>Para conversões em <strong>cadeia</strong> (metros → polegadas → pés → milhas) multiplicam-se sucessivamente " +
            "os fatores, encadeando os cancelamentos.</p>"
        },
        {
          titulo: "Tabela de conversões",
          html:
            "<div class=\"table-scroll\"><table><thead><tr><th>Comprimento</th><th>Massa</th><th>Velocidade</th></tr></thead><tbody>" +
            "<tr><td>1 jarda (yd) = 0,9144 m</td><td>1 lb = 0,4536 kg</td><td>1 nó = 0,514444 m/s</td></tr>" +
            "<tr><td>1 milha marítima = 1852 m</td><td>1 kg = 2,205 lb</td><td>1 ft/s = 0,3048 m/s</td></tr>" +
            "<tr><td>1 milha terrestre (mi) = 1609,34 m</td><td>1 onça = 28,35 g</td><td>1 km/h = 0,2778 m/s</td></tr>" +
            "<tr><td>1 pé (ft) = 0,3048 m</td><td>1 uma = 1,6604 × 10<sup>-27</sup> kg</td><td>1 mi/h = 0,447 m/s</td></tr>" +
            "<tr><td>1 polegada (in) = 2,54 cm</td><td>—</td><td>—</td></tr>" +
            "</tbody></table></div>" +
            "<div class=\"callout\"><span class=\"ci\">⚠</span><div><p>Nos diapositivos, a conversão “1 onça = 28,4 kg” está " +
            "errada: <strong>1 onça = 28,35 g</strong>. Uma onça é menos de 30 gramas — nunca 28 quilogramas!</p></div></div>"
        },
        {
          titulo: "Escalas e proporcionalidades",
          html:
            "<p>Muitos problemas não pedem conversão direta, mas <strong>como varia</strong> uma grandeza quando outra muda. " +
            "Se <span class=\"math\"><i>F</i> = C·<i>v</i><sup>2</sup></span>, duplicar <i>F</i> exige multiplicar <i>v</i> por " +
            "<span class=\"math\">√2</span>, porque o expoente 2 “duplica” qualquer variação relativa.</p>"
        }
      ],
      formulas: [
        { nome: "Fator de conversão", expr: "x = {x} · <span class=\"frac\"><span class=\"num\">u<sub>1</sub></span><span class=\"den\">u<sub>2</sub></span></span> · <span class=\"frac\"><span class=\"num\">u<sub>2</sub></span><span class=\"den\">u<sub>3</sub></span></span> …", onde: "encadear fatores até obter a unidade pretendida" },
        { nome: "km/h ↔ m/s", expr: "1 m/s = 3,6 km/h", onde: "divide por 3,6 para km/h → m/s" },
        { nome: "Proporcionalidade quadrática", expr: "<i>F</i> = C <i>v</i><sup>2</sup> ⇒ <span class=\"frac\"><span class=\"num\"><i>F</i><sub>2</sub></span><span class=\"den\"><i>F</i><sub>1</sub></span></span> = <span class=\"frac\"><span class=\"num\"><i>v</i><sub>2</sub></span><span class=\"den\"><i>v</i><sub>1</sub></span></span><sup>2</sup>", onde: "variações relativas" }
      ],
      exemplos: [
        {
          titulo: "Converter km/h em m/s",
          enunciado: "<p>Converte 100 km/h em m/s.</p>",
          passos: [
            "Escreve a velocidade como fração: <span class=\"math\">100 km/h = 100 km / 1 h</span>.",
            "Converte o numerador e o denominador: <span class=\"math\">100 × 1000 m / 3600 s</span>.",
            "Calcula: <span class=\"math\">100 000 / 3600 = 27,8 m/s</span>."
          ],
          resultado: "<span class=\"math\">100 km/h = 27,8 m/s</span>"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Sabendo que uma milha tem 5280 pés, que um pé tem 12 polegadas e que uma polegada é igual a 2,54 cm, " +
            "calcula o número de quilómetros de uma milha.</p>",
          solucao:
            "<p>Conversão em cadeia:</p>" +
            "<p class=\"math\" style=\"text-align:center\">1 mi = 5280 ft × <span class=\"frac\"><span class=\"num\">12 in</span><span class=\"den\">1 ft</span></span> × <span class=\"frac\"><span class=\"num\">2,54 cm</span><span class=\"den\">1 in</span></span></p>" +
            "<p><span class=\"math\">= 5280 × 12 × 2,54 cm = 160 934,4 cm</span></p>" +
            "<p>Como <span class=\"math\">1 cm = 10<sup>-5</sup> km</span>: <span class=\"math\">160 934,4 cm = 1,609 km</span>.</p>" +
            "<div class=\"result-line\"><b>Resultado</b><span>1 milha ≈ 1,609 km</span></div>",
          fonte: "Ficha F1 — prob. 1.3"
        },
        {
          nivel: "Intermédio",
          enunciado: "<p>Converte: a) 60 mi/h em pés por segundo; b) 100 km/h em m/s.</p>",
          solucao:
            "<p>a) <span class=\"math\">60 mi/h = 60 × 5280 ft / 3600 s = 88 ft/s</span>.</p>" +
            "<p>b) <span class=\"math\">100 km/h = 100 / 3,6 = 27,8 m/s</span>.</p>",
          fonte: "Ficha F1 — prob. 1.5"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>A força de atrito do ar sobre um avião a jato varia com <span class=\"math\"><i>F</i><sub>a</sub> = −C·<i>v</i><sup>2</sup></span>. " +
            "De que fator deve ser alterada a velocidade para que a força de atrito duplique?</p>",
          solucao:
            "<p>Queremos <span class=\"math\"><i>F</i><sub>2</sub> = 2<i>F</i><sub>1</sub></span>. Da relação quadrática:</p>" +
            "<p class=\"math\" style=\"text-align:center\"><span class=\"frac\"><span class=\"num\"><i>F</i><sub>2</sub></span><span class=\"den\"><i>F</i><sub>1</sub></span></span> = <span class=\"frac\"><span class=\"num\"><i>v</i><sub>2</sub></span><span class=\"den\"><i>v</i><sub>1</sub></span></span><sup>2</sup> ⇒ 2 = <span class=\"frac\"><span class=\"num\"><i>v</i><sub>2</sub></span><span class=\"den\"><i>v</i><sub>1</sub></span></span><sup>2</sup> ⇒ <span class=\"frac\"><span class=\"num\"><i>v</i><sub>2</sub></span><span class=\"den\"><i>v</i><sub>1</sub></span></span> = √2 ≈ 1,41</p>" +
            "<p>A velocidade deve ser multiplicada por <strong>√2</strong> (aumentar ≈ 41 %).</p>" +
            "<p><em>Intuição:</em> a força cresce com o quadrado da velocidade, por isso não basta duplicar <i>v</i> — " +
            "bastam 1,41×.</p>",
          fonte: "Ficha F1 — prob. 1.4"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Sejam <span class=\"math\"><i>h</i> = 6,63 × 10<sup>-34</sup> J·s</span>, " +
            "<span class=\"math\"><i>m</i> = 9,11 × 10<sup>-31</sup> kg</span> e <span class=\"math\"><i>c</i> = 3,00 × 10<sup>8</sup> m/s</span>. " +
            "Calcula <span class=\"math\"><i>h</i>/(<i>mc</i>)</span> e indica as unidades SI.</p>",
          solucao:
            "<p>Unidades: <span class=\"math\">J·s = kg·m<sup>2</sup>·s<sup>-1</sup></span>, logo</p>" +
            "<p class=\"math\" style=\"text-align:center\">[h/(mc)] = <span class=\"frac\"><span class=\"num\">kg·m<sup>2</sup>·s<sup>-1</sup></span><span class=\"den\">kg · m·s<sup>-1</sup></span></span> = m</p>" +
            "<p>Cálculo numérico:</p>" +
            "<p class=\"math\" style=\"text-align:center\">h/(mc) = <span class=\"frac\"><span class=\"num\">6,63 × 10<sup>-34</sup></span><span class=\"den\">9,11 × 10<sup>-31</sup> × 3,00 × 10<sup>8</sup></span></span> = 2,43 × 10<sup>-12</sup> m</p>" +
            "<p>É o <em>comprimento de onda de Compton</em> do eletrão (2,4 × 10<sup>-12</sup> m), coerente com a solução da ficha.</p>",
          fonte: "Ficha F1 — prob. 1.6"
        }
      ]
    },
    {
      id: "c1-4",
      numero: "1.4",
      titulo: "Análise dimensional e homogeneidade",
      resumo: "A ferramenta que deteta equações erradas sem fazer contas e revela unidades desconhecidas.",
      secoes: [
        {
          titulo: "Dimensões",
          html:
            "<p>Analisar <strong>dimensões</strong> é olhar para a <em>natureza</em> da grandeza, independentemente da unidade " +
            "usada. Representa-se a dimensão de uma grandeza <i>Y</i> por <span class=\"math\">[<i>Y</i>]</span>.</p>" +
            "<div class=\"table-scroll\"><table><thead><tr><th>Grandeza</th><th>Dimensões</th></tr></thead><tbody>" +
            "<tr><td>Comprimento</td><td class=\"num\">L</td></tr>" +
            "<tr><td>Massa</td><td class=\"num\">M</td></tr>" +
            "<tr><td>Tempo</td><td class=\"num\">T</td></tr>" +
            "<tr><td>Velocidade</td><td class=\"num\">L T<sup>-1</sup></td></tr>" +
            "<tr><td>Aceleração</td><td class=\"num\">L T<sup>-2</sup></td></tr>" +
            "<tr><td>Força</td><td class=\"num\">M L T<sup>-2</sup></td></tr>" +
            "<tr><td>Trabalho / energia</td><td class=\"num\">M L<sup>2</sup> T<sup>-2</sup></td></tr>" +
            "<tr><td>Potência</td><td class=\"num\">M L<sup>2</sup> T<sup>-3</sup></td></tr>" +
            "<tr><td>Pressão</td><td class=\"num\">M L<sup>-1</sup> T<sup>-2</sup></td></tr>" +
            "<tr><td>Frequência</td><td class=\"num\">T<sup>-1</sup></td></tr>" +
            "</tbody></table></div>"
        },
        {
          titulo: "Equação dimensional",
          html:
            "<p>Qualquer grandeza <i>Y</i> se exprime em função das fundamentais (M, L, T):</p>" +
            "<p class=\"math\" style=\"text-align:center;font-size:20px\">[<i>Y</i>] = M<sup>α</sup> · L<sup>β</sup> · T<sup>γ</sup></p>" +
            "<p>Os expoentes α, β, γ são os <strong>expoentes dimensionais</strong>.</p>"
        },
        {
          titulo: "Princípio da homogeneidade dimensional",
          html:
            "<p>Uma condição <strong>necessária</strong> para que uma equação esteja correta é que os dois membros tenham " +
            "<em>as mesmas dimensões</em>. Além disso, só se podem somar grandezas com a mesma dimensão — tal como não se " +
            "somam metros com segundos.</p>" +
            "<p>Exemplo: <span class=\"math\"><i>x</i> = <i>v</i>·<i>t</i></span></p>" +
            "<p class=\"math\" style=\"text-align:center\">[<i>x</i>] = L &nbsp;&nbsp;e&nbsp;&nbsp; [<i>v</i>·<i>t</i>] = (L T<sup>-1</sup>)(T) = L ✓</p>" +
            "<p><strong>Atenção:</strong> a homogeneidade é necessária mas não suficiente — não deteta erros em coeficientes " +
            "adimensionais (ex.: <span class=\"math\"><i>x</i> = 2<i>v</i><i>t</i></span> é dimensionalmente correta mas errada se o 2 não existir).</p>"
        },
        {
          titulo: "Para que serve, na prática",
          html:
            "<ul>" +
            "<li><strong>Verificar</strong> uma equação obtida de memória.</li>" +
            "<li><strong>Descobrir</strong> as unidades de constantes desconhecidas.</li>" +
            "<li><strong>Determinar expoentes</strong> numa relação do tipo <span class=\"math\"><i>v</i><sup><i>n</i></sup> = 2<i>a</i><i>x</i></span>.</li>" +
            "<li><strong>Identificar grandezas adimensionais</strong> (ex.: coeficiente de atrito, coeficiente de restituição, ângulos).</li>" +
            "</ul>"
        }
      ],
      formulas: [
        { nome: "Equação dimensional", expr: "[<i>Y</i>] = M<sup>α</sup>·L<sup>β</sup>·T<sup>γ</sup>", onde: "α, β, γ — expoentes dimensionais" },
        { nome: "Homogeneidade", expr: "[A] = [B]", onde: "condição necessária para A = B" },
        { nome: "Grandeza adimensional", expr: "[<i>Y</i>] = M<sup>0</sup>L<sup>0</sup>T<sup>0</sup> = 1", onde: "ex.: coeficiente de atrito μ" }
      ],
      exemplos: [
        {
          titulo: "Unidades das constantes de uma equação do movimento",
          enunciado: "<p>Em <span class=\"math\"><i>x</i> = C<sub>1</sub> + C<sub>2</sub><i>t</i></span>, com <i>x</i> em metros e <i>t</i> em segundos, determina as unidades SI de C<sub>1</sub> e C<sub>2</sub>.</p>",
          passos: [
            "A equação é uma <em>soma</em>: todos os termos têm de ter dimensão de comprimento.",
            "Logo <span class=\"math\">[C<sub>1</sub>] = L</span>, ou seja, C<sub>1</sub> em metros (é a posição inicial).",
            "Para o termo <span class=\"math\">C<sub>2</sub><i>t</i></span>: <span class=\"math\">[C<sub>2</sub>]·T = L ⇒ [C<sub>2</sub>] = L·T<sup>-1</sup></span>.",
            "C<sub>2</sub> é uma velocidade: m/s."
          ],
          resultado: "C<sub>1</sub> em m (posição); C<sub>2</sub> em m/s (velocidade)"
        }
      ],
      exercicios: [
        {
          nivel: "Intermédio",
          enunciado:
            "<p>Determina as dimensões e as unidades SI de: a) <i>G</i>, sabendo que <span class=\"math\"><i>F</i> = <i>G</i> <i>m</i><sub>1</sub><i>m</i><sub>2</sub>/<i>r</i><sup>2</sup></span>; " +
            "b) da constante de estrutura fina <span class=\"math\">α = <i>e</i><sup>2</sup>/(4π<i>ε</i><sub>0</sub>ħ<i>c</i>)</span>, " +
            "usando <span class=\"math\"><i>F</i> = <i>e</i><sup>2</sup>/(4π<i>ε</i><sub>0</sub><i>r</i><sup>2</sup>)</span>.</p>",
          solucao:
            "<p><strong>a)</strong> Resolvendo para <i>G</i>: <span class=\"math\"><i>G</i> = <i>F</i> <i>r</i><sup>2</sup>/(<i>m</i><sub>1</sub><i>m</i><sub>2</sub>)</span>.</p>" +
            "<p class=\"math\" style=\"text-align:center\">[G] = <span class=\"frac\"><span class=\"num\">MLT<sup>-2</sup> · L<sup>2</sup></span><span class=\"den\">M<sup>2</sup></span></span> = L<sup>3</sup>M<sup>-1</sup>T<sup>-2</sup></p>" +
            "<p>Unidade SI: <span class=\"math\">m<sup>3</sup>·kg<sup>-1</sup>·s<sup>-2</sup></span>.</p>" +
            "<p><strong>b)</strong> De <span class=\"math\"><i>e</i><sup>2</sup>/(4π<i>ε</i><sub>0</sub>) = <i>F</i><i>r</i><sup>2</sup></span> " +
            "vem <span class=\"math\">[<i>e</i><sup>2</sup>/<i>ε</i><sub>0</sub>] = ML<sup>3</sup>T<sup>-2</sup></span>.</p>" +
            "<p>E <span class=\"math\">[ħ<i>c</i>] = (ML<sup>2</sup>T<sup>-1</sup>)(LT<sup>-1</sup>) = ML<sup>3</sup>T<sup>-2</sup></span>.</p>" +
            "<p>Logo <span class=\"math\">[α] = ML<sup>3</sup>T<sup>-2</sup> / ML<sup>3</sup>T<sup>-2</sup> = 1</span>: é <strong>adimensional</strong> " +
            "(de facto α ≈ 1/137).</p>",
          fonte: "Ficha F1 — prob. 1.7"
        },
        {
          nivel: "Básico",
          enunciado: "<p>Com <i>x</i> em metros, <i>t</i> em segundos e <i>v</i> em m/s, indica as unidades SI de C<sub>1</sub> e C<sub>2</sub> em: a) <span class=\"math\"><i>x</i> = C<sub>1</sub> + C<sub>2</sub><i>t</i></span>; b) <span class=\"math\"><i>x</i> = ½C<sub>1</sub><i>t</i><sup>2</sup></span>; c) <span class=\"math\"><i>v</i><sup>2</sup> = 2C<sub>1</sub><i>x</i></span>.</p>",
          solucao:
            "<p>a) [C<sub>1</sub>] = L → <strong>m</strong>; [C<sub>2</sub>] = L·T<sup>-1</sup> → <strong>m/s</strong>.</p>" +
            "<p>b) [C<sub>1</sub>]·T<sup>2</sup> = L → [C<sub>1</sub>] = L·T<sup>-2</sup> → <strong>m/s²</strong> (aceleração).</p>" +
            "<p>c) [C<sub>1</sub>]·L = L<sup>2</sup>T<sup>-2</sup> → [C<sub>1</sub>] = L·T<sup>-2</sup> → <strong>m/s²</strong> (aceleração).</p>",
          fonte: "Ficha F1 — prob. 1.8"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Uma esfera de raio <i>r</i> move-se num fluido de viscosidade η sob a força <span class=\"math\"><i>F</i> = 6π<i>r</i>η<i>v</i></span>. " +
            "a) Determina as dimensões de η. b) Relaciona a unidade SI de η com a do CGS.</p>",
          solucao:
            "<p>a) Resolvendo: <span class=\"math\">η = <i>F</i>/(6π<i>r</i><i>v</i>)</span>. Como 6π é adimensional:</p>" +
            "<p class=\"math\" style=\"text-align:center\">[η] = <span class=\"frac\"><span class=\"num\">MLT<sup>-2</sup></span><span class=\"den\">L · LT<sup>-1</sup></span></span> = M L<sup>-1</sup> T<sup>-1</sup></p>" +
            "<p>b) Unidade SI: <span class=\"math\">kg·m<sup>-1</sup>·s<sup>-1</sup> = Pa·s</span>.</p>" +
            "<p>Unidade CGS: <span class=\"math\">g·cm<sup>-1</sup>·s<sup>-1</sup></span> (o <em>poise</em>).</p>" +
            "<p>Conversão: <span class=\"math\">1 Pa·s = 10<sup>3</sup> g / (10<sup>2</sup> cm · s) = 10 g·cm<sup>-1</sup>·s<sup>-1</sup></span>, " +
            "ou seja <span class=\"math\">η(SI) = 10 η(CGS)</span>.</p>",
          fonte: "Ficha F1 — prob. 1.9"
        },
        {
          nivel: "Básico",
          enunciado: "<p>Indica as dimensões de <span class=\"math\"><i>mc</i><sup>2</sup></span> (<i>m</i> massa, <i>c</i> velocidade da luz) e a sua unidade SI.</p>",
          solucao:
            "<p><span class=\"math\">[<i>mc</i><sup>2</sup>] = M · (L T<sup>-1</sup>)<sup>2</sup> = M L<sup>2</sup> T<sup>-2</sup></span>.</p>" +
            "<p>São dimensões de <strong>energia</strong>, cuja unidade SI é o <strong>joule (J)</strong> — como era de esperar de <span class=\"math\"><i>E</i> = <i>mc</i><sup>2</sup></span>.</p>",
          fonte: "Ficha F1 — prob. 1.10"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>Com <i>x</i> e <i>t</i> em SI, determina as dimensões e unidades SI das restantes grandezas:</p>" +
            "<p>a) <span class=\"math\"><i>x</i> = C<sub>1</sub> + C<sub>2</sub><i>t</i> + C<sub>3</sub><i>t</i><sup>2</sup> + C<sub>4</sub> ln(C<sub>5</sub>)</span> " +
            "&nbsp; b) <span class=\"math\"><i>x</i> = C<sub>1</sub> e<sup>−C<sub>2</sub><i>t</i></sup></span></p>",
          solucao:
            "<p>a) Todos os termos têm dimensão L:</p>" +
            "<ul><li>[C<sub>1</sub>] = L → m</li>" +
            "<li>[C<sub>2</sub>]·T = L → m/s</li>" +
            "<li>[C<sub>3</sub>]·T<sup>2</sup> = L → m/s²</li>" +
            "<li>ln(C<sub>5</sub>) é adimensional (só se pode tirar logaritmo de um número), logo [C<sub>4</sub>] = L → m e C<sub>5</sub> é adimensional.</li></ul>" +
            "<p>b) O expoente tem de ser adimensional: <span class=\"math\">[C<sub>2</sub>]·T = 1 ⇒ [C<sub>2</sub>] = T<sup>-1</sup></span> → <strong>s<sup>-1</sup></strong>. " +
            "E como <span class=\"math\">e<sup>(...)</sup></span> é adimensional, <span class=\"math\">[C<sub>1</sub>] = L</span> → <strong>m</strong>.</p>",
          fonte: "Ficha F1 — prob. 1.11"
        },
        {
          nivel: "Avançado",
          enunciado:
            "<p>As variáveis <i>x</i> (m), <i>v</i> (m/s), <i>t</i> (s) e <i>a</i> (m/s²) relacionam-se por " +
            "<span class=\"math\"><i>v</i><sup><i>n</i></sup> = 2<i>a</i><i>x</i></span>, com <i>n</i> inteiro adimensional. Determina <i>n</i>.</p>",
          solucao:
            "<p>Membro esquerdo: <span class=\"math\">[<i>v</i><sup><i>n</i></sup>] = (LT<sup>-1</sup>)<sup><i>n</i></sup> = L<sup><i>n</i></sup>T<sup>-<i>n</i></sup></span>.</p>" +
            "<p>Membro direito: <span class=\"math\">[2<i>a</i><i>x</i>] = (LT<sup>-2</sup>)(L) = L<sup>2</sup>T<sup>-2</sup></span>.</p>" +
            "<p>Igualando expoentes: <span class=\"math\"><i>n</i> = 2</span> (e −<i>n</i> = −2, coerente).</p>" +
            "<div class=\"result-line\"><b>Resultado</b><span><i>n</i> = 2</span></div>" +
            "<p>É exatamente a equação de Torricelli, <span class=\"math\"><i>v</i><sup>2</sup> = <i>v</i><sub>0</sub><sup>2</sup> + 2<i>a</i>Δ<i>x</i></span>: " +
            "a análise dimensional “descobriu” o expoente sem resolver o problema.</p>",
          fonte: "Ficha F1 — prob. 1.14"
        }
      ]
    }
  ]
});
