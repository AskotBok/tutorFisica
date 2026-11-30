/* Checkpoints de leitura — uma pergunta curta por secção (módulos 2, 4 e 5).
   Chave: "<id do capítulo>::<índice da secção>" (índice começa em 0).
   Item: { q, opts: [...], a: índice correto, fb: explicação mostrada quando acerta } */
window.CHECKPOINTS = Object.assign(window.CHECKPOINTS || {}, {
  /* ---- Módulo 2 ---- */
  "c2-1::0": {
    q: "Num triângulo retângulo com hipotenusa 10 cm e um ângulo de 30º, quanto mede o cateto oposto a esse ângulo?",
    opts: ["8,7 cm", "5,0 cm", "5,7 cm"],
    a: 1,
    fb: "sen 30º = 0,5, logo oposto = 10 × 0,5 = 5,0 cm. O cateto adjacente é que mede 8,7 cm."
  },
  "c2-1::1": {
    q: "Conheces dois lados de um triângulo (6 m e 8 m) e o ângulo entre eles (50º). Que relação usas para o terceiro lado?",
    opts: ["Lei dos cosenos", "Lei dos senos", "Teorema de Pitágoras"],
    a: 0,
    fb: "c² = a² + b² − 2ab cos γ. Pitágoras só serve se o ângulo entre os lados for 90º."
  },
  "c2-1::2": {
    q: "Quanto vale sen²θ + cos²θ?",
    opts: ["0", "tg θ", "1"],
    a: 2,
    fb: "É a identidade fundamental: vale 1 para qualquer θ (em radianos ou graus)."
  },

  "c2-2::0": {
    q: "Duas grandezas vetoriais têm o mesmo módulo e a mesma direção, mas sentidos opostos. São o mesmo vetor?",
    opts: ["Não, diferem no sentido", "Sim, o módulo é igual", "Só se tiverem a mesma unidade"],
    a: 0,
    fb: "Um vetor exige módulo, direção e sentido. Inverter o sentido dá −F."
  },
  "c2-2::1": {
    q: "Um vetor de módulo 10 faz 120º com o semieixo positivo dos xx. A sua componente x é…",
    opts: ["positiva", "negativa", "nula"],
    a: 1,
    fb: "cos 120º = −0,5, logo Fx = −5. O vetor está no 2.º quadrante."
  },
  "c2-2::2": {
    q: "Sendo θx, θy e θz os ângulos de um vetor com os eixos, quanto vale cos²θx + cos²θy + cos²θz?",
    opts: ["0", "3", "1"],
    a: 2,
    fb: "É a relação dos cosenos diretores; serve de verificação depois de decompor."
  },
  "c2-2::3": {
    q: "O versor de um vetor F (não nulo) tem módulo…",
    opts: ["F", "1", "1/F"],
    a: 1,
    fb: "u = F/F: mesma direção e sentido, módulo 1 e sem unidades."
  },

  "c2-3::0": {
    q: "Pode acontecer |A + B| = |A| + |B|?",
    opts: ["Nunca", "Sempre", "Sim, se forem paralelos e com o mesmo sentido"],
    a: 2,
    fb: "Desigualdade triangular: a igualdade só ocorre com vetores paralelos e no mesmo sentido."
  },
  "c2-3::1": {
    q: "Para somar vetores pelo método das componentes é indispensável…",
    opts: ["Usar os mesmos eixos para todos os vetores", "Converter tudo em módulos", "Que os vetores sejam paralelos"],
    a: 0,
    fb: "Soma-se componente a componente, num único referencial."
  },
  "c2-3::2": {
    q: "A = B se e só se…",
    opts: ["os módulos são iguais", "todas as componentes coincidem", "as direções são iguais"],
    a: 1,
    fb: "Igualdade de vetores exige módulo, direção e sentido iguais — equivalente a Ax = Bx, Ay = By, Az = Bz."
  },
  "c2-3::3": {
    q: "Multiplicar um vetor por −2…",
    opts: ["duplica só o módulo", "inverte só a direção", "duplica o módulo e inverte o sentido"],
    a: 2,
    fb: "O módulo passa a |−2|·F = 2F e o sentido inverte-se; a direção mantém-se."
  },

  "c2-4::0": {
    q: "Se A · B = 0 e nenhum dos vetores é nulo, então A e B são…",
    opts: ["perpendiculares", "paralelos", "opostos"],
    a: 0,
    fb: "cos 90º = 0. Vetores paralelos dão produto escalar ±AB, nunca 0."
  },
  "c2-4::1": {
    q: "A direção de A × B é…",
    opts: ["a de A", "perpendicular ao plano definido por A e B", "a de B"],
    a: 1,
    fb: "O produto vetorial é perpendicular aos dois; o sentido segue a regra da mão direita."
  },
  "c2-4::2": {
    q: "Quanto vale i × j?",
    opts: ["k", "−k", "0"],
    a: 0,
    fb: "i × j = k; a ordem inversa (j × i) é que dá −k."
  },
  "c2-4::3": {
    q: "O momento de uma força em relação a um ponto escreve-se…",
    opts: ["τ = r · F", "τ = F/r", "τ = r × F"],
    a: 2,
    fb: "Produto vetorial; o módulo é rF sen θ, onde θ é o ângulo entre r e F."
  },

  /* ---- Módulo 4 ---- */
  "c4-1::0": {
    q: "Um corpo em movimento retilíneo uniforme tem resultante das forças…",
    opts: ["constante e não nula", "nula", "igual ao peso"],
    a: 1,
    fb: "Velocidade constante ⇒ aceleração nula ⇒ ΣF = 0. Movimento não exige força."
  },
  "c4-1::1": {
    q: "Na expressão F = ma, a força F é…",
    opts: ["a resultante das forças", "a força aplicada maior", "a força de atrito"],
    a: 0,
    fb: "É sempre a resultante. Usar uma força isolada é o erro clássico."
  },
  "c4-1::2": {
    q: "As forças de um par ação-reação…",
    opts: ["atuam no mesmo corpo", "cancelam-se no mesmo diagrama", "atuam em corpos diferentes"],
    a: 2,
    fb: "Por atuarem em corpos diferentes, nunca se cancelam no diagrama de um só corpo."
  },
  "c4-1::3": {
    q: "Um bloco está em repouso sobre uma mesa. Qual é o par ação-reação do peso do bloco?",
    opts: ["A força que o bloco exerce sobre a Terra", "A normal da mesa", "O atrito com a mesa"],
    a: 0,
    fb: "Peso (Terra→bloco) e força do bloco sobre a Terra. A normal é o par da força do bloco sobre a mesa."
  },
  "c4-1::4": {
    q: "Num fio ideal que passa numa roldana ideal, a tensão…",
    opts: ["diminui ao longo do fio", "é a mesma ao longo do fio", "é maior do lado da massa maior"],
    a: 1,
    fb: "Sem massa nem atrito, a tensão é uniforme — é o que permite tratá-la como uma só incógnita."
  },

  "c4-2::0": {
    q: "Num plano inclinado sem atrito, a aceleração de descida…",
    opts: ["é proporcional à massa", "é igual a g", "não depende da massa"],
    a: 2,
    fb: "a = g sen θ: a massa cancela-se. Só o ângulo importa."
  },
  "c4-2::1": {
    q: "Um elevador sobe com velocidade constante. A normal sobre o passageiro é…",
    opts: ["igual ao peso", "maior que o peso", "menor que o peso"],
    a: 0,
    fb: "Velocidade constante ⇒ a = 0 ⇒ N = mg. O sentido do movimento não conta."
  },
  "c4-2::2": {
    q: "Três blocos ligados, de massas m1, m2 e m3, são puxados por uma força F numa mesa sem atrito. A aceleração do conjunto é…",
    opts: ["F/m3", "F/(m1+m2+m3)", "F dividida pela maior massa"],
    a: 1,
    fb: "Trata o conjunto como um só corpo; as tensões são forças internas."
  },
  "c4-2::3": {
    q: "Um bloco na mesa é puxado por uma massa suspensa que acelera para baixo. A tensão no fio é…",
    opts: ["igual ao peso da massa suspensa", "maior que o peso da massa suspensa", "menor que o peso da massa suspensa"],
    a: 2,
    fb: "T = m(g − a) < mg enquanto o sistema acelera."
  },
  "c4-2::4": {
    q: "Se a massa suspensa tender para infinito (bloco na mesa fixo), a aceleração do sistema tende para…",
    opts: ["g", "0", "infinito"],
    a: 0,
    fb: "a = mBg/(mA+mB) → g. É o caso limite de queda livre do lado suspenso."
  },

  "c4-3::0": {
    q: "Enquanto o corpo está parado, a força de atrito estático…",
    opts: ["é sempre μeN", "pode ser menor que μeN", "é sempre nula"],
    a: 1,
    fb: "O atrito estático ajusta-se ao que é necessário, até ao máximo μeN (que só ocorre na iminência de deslizar)."
  },
  "c4-3::1": {
    q: "Numa caixa sobre a plataforma de um camião que trava, o atrito sobre a caixa aponta…",
    opts: ["para trás", "para a frente", "para cima"],
    a: 0,
    fb: "Opõe-se ao movimento relativo: a caixa tende a continuar para a frente, logo o atrito aponta para trás."
  },
  "c4-3::2": {
    q: "Na iminência de deslizar num plano inclinado, tg θ é igual a…",
    opts: ["μc", "0", "μe"],
    a: 2,
    fb: "mg sen θ = μe mg cos θ ⇒ tg θ = μe. É o ângulo crítico."
  },
  "c4-3::3": {
    q: "Duplicar a velocidade num travamento em que só o atrito atua…",
    opts: ["duplica a distância de travagem", "quadruplica a distância de travagem", "não altera a distância"],
    a: 1,
    fb: "d = v²/(2μg): quadruplica. É a razão pela qual a velocidade é tão decisiva."
  },

  "c4-4::0": {
    q: "A «força centrípeta» é…",
    opts: ["o papel desempenhado pela resultante radial", "uma força extra a acrescentar ao diagrama", "sempre uma força de atrito"],
    a: 0,
    fb: "Não é uma força nova: identifica-se qual força (tensão, normal, atrito, gravidade) aponta para o centro."
  },
  "c4-4::1": {
    q: "A velocidade máxima numa curva horizontal plana depende de…",
    opts: ["da massa do veículo", "de μ, g e r", "do peso do veículo"],
    a: 1,
    fb: "vmax = √(μgr); a massa cancela-se no modelo simples."
  },
  "c4-4::2": {
    q: "Numa curva inclinada sem atrito, a inclinação ideal satisfaz tg θ = …",
    opts: ["v/(gr)", "μ", "v²/(gr)"],
    a: 2,
    fb: "De N sen θ = mv²/r e N cos θ = mg resulta tg θ = v²/(gr)."
  },
  "c4-4::3": {
    q: "No pêndulo cónico, o ângulo θ do fio mede-se…",
    opts: ["com a vertical", "com a horizontal", "com o raio da circunferência"],
    a: 0,
    fb: "T cos θ = mg e T sen θ = mv²/r. O raio é r = l sen θ."
  },
  "c4-4::4": {
    q: "No ponto mais alto de um loop, a velocidade mínima para não perder contacto é…",
    opts: ["√(2gr)", "√(gr)", "√(5gr)"],
    a: 1,
    fb: "N = 0 no limite, logo v² /r = g. √(5gr) é a velocidade mínima no ponto mais baixo (com conservação de energia)."
  },

  /* ---- Módulo 5 ---- */
  "c5-1::0": {
    q: "O trabalho de uma força constante ao longo de um deslocamento é…",
    opts: ["F · Δs (produto escalar)", "o produto dos módulos F·Δs", "F/Δs"],
    a: 0,
    fb: "W = F Δs cos θ: só a componente na direção do deslocamento realiza trabalho."
  },
  "c5-1::1": {
    q: "Uma força perpendicular ao deslocamento realiza trabalho…",
    opts: ["máximo", "negativo", "nulo"],
    a: 2,
    fb: "cos 90º = 0. É o caso da normal num corpo que desliza numa superfície horizontal."
  },
  "c5-1::2": {
    q: "O trabalho total de várias forças é…",
    opts: ["a soma dos módulos dos trabalhos", "a soma algébrica dos trabalhos", "sempre positivo"],
    a: 1,
    fb: "Soma com sinal — é igual ao trabalho da resultante."
  },
  "c5-1::3": {
    q: "O trabalho de uma força que varia com a posição é…",
    opts: ["a área sob o gráfico F(x)", "o declive do gráfico F(x)", "o valor de F no ponto final"],
    a: 0,
    fb: "W = ∫F dx; áreas abaixo do eixo contam negativas."
  },
  "c5-1::4": {
    q: "A expressão P = F · v dá…",
    opts: ["só a potência média", "só em repouso", "a potência instantânea"],
    a: 2,
    fb: "É a potência instantânea da força; para a média usa W/Δt."
  },

  "c5-2::0": {
    q: "Se a velocidade de um corpo duplica, a sua energia cinética…",
    opts: ["duplica", "quadruplica", "mantém-se"],
    a: 1,
    fb: "Ec = ½mv²: depende do quadrado da velocidade."
  },
  "c5-2::1": {
    q: "O teorema Wtotal = ΔEc é válido…",
    opts: ["para qualquer força, conservativa ou não", "só para forças conservativas", "só quando não há atrito"],
    a: 0,
    fb: "Inclui o trabalho do atrito (negativo) e de qualquer outra força."
  },
  "c5-2::2": {
    q: "O teorema trabalho-energia é especialmente útil quando…",
    opts: ["só há forças conservativas", "não há deslocamento", "não se conhece o tempo"],
    a: 2,
    fb: "Relaciona trabalho, velocidades e deslocamento sem passar pela aceleração nem pelo tempo."
  },
  "c5-2::3": {
    q: "Se a resultante é perpendicular à velocidade…",
    opts: ["a rapidez aumenta", "a rapidez não muda", "o corpo para"],
    a: 1,
    fb: "Trabalho nulo: só muda a direção da velocidade (movimento circular uniforme)."
  },

  "c5-3::0": {
    q: "1 W é igual a…",
    opts: ["1 J/s", "1 J·s", "1 N/s"],
    a: 0,
    fb: "Potência é trabalho (ou energia) por unidade de tempo."
  },
  "c5-3::1": {
    q: "Com potência constante, o tempo necessário para ganhar uma certa velocidade…",
    opts: ["é constante", "diminui com a velocidade", "cresce com v²"],
    a: 2,
    fb: "ΔEc = ½m(vf² − vi²): os últimos km/h custam muito mais do que os primeiros."
  },
  "c5-3::2": {
    q: "O rendimento de uma máquina real é…",
    opts: ["menor que 1", "igual a 1", "maior que 1"],
    a: 0,
    fb: "Há sempre dissipação (atrito, calor, som); η < 1."
  },
  "c5-3::3": {
    q: "A energia «perdida» por atrito…",
    opts: ["desaparece", "transforma-se noutra forma", "fica armazenada como energia mecânica"],
    a: 1,
    fb: "A energia total conserva-se: transforma-se em calor, som e deformação."
  },

  "c5-4::0": {
    q: "O trabalho de uma força conservativa entre dois pontos…",
    opts: ["depende do caminho", "não depende do caminho", "é sempre nulo"],
    a: 1,
    fb: "Depende apenas dos pontos inicial e final; num ciclo fechado é nulo."
  },
  "c5-4::1": {
    q: "O valor da energia potencial gravítica depende…",
    opts: ["do caminho percorrido", "da velocidade", "da referência escolhida"],
    a: 2,
    fb: "Só as variações de Ep têm significado físico; h mede-se a partir da referência."
  },
  "c5-4::2": {
    q: "Em Epe = ½kx², o x é…",
    opts: ["a deformação a partir do comprimento natural", "o comprimento total da mola", "a massa suspensa"],
    a: 0,
    fb: "É a deformação (compressão ou distensão) face ao comprimento natural."
  },
  "c5-4::3": {
    q: "A força associada a uma energia potencial aponta…",
    opts: ["no sentido em que Ep aumenta", "no sentido em que Ep diminui", "sempre para cima"],
    a: 1,
    fb: "Fx = −dEp/dx: o sinal negativo significa que a força «empurra» para menor energia potencial."
  },

  "c5-5::0": {
    q: "A energia mecânica de um corpo é…",
    opts: ["só energia potencial", "só energia cinética", "a soma da cinética com a potencial"],
    a: 2,
    fb: "Em = Ec + Ep (gravítica e/ou elástica, conforme as formas presentes)."
  },
  "c5-5::1": {
    q: "Quando atua atrito, a energia mecânica do sistema…",
    opts: ["diminui", "aumenta", "mantém-se"],
    a: 0,
    fb: "Wnc = ΔEm e o atrito realiza trabalho negativo; a energia transforma-se em calor."
  },
  "c5-5::2": {
    q: "A velocidade mínima no ponto mais baixo para completar um loop vertical é…",
    opts: ["√(gr)", "√(5gr)", "√(2gr)"],
    a: 1,
    fb: "Combina vtopo = √(gr) com a subida de 2r: v0² = gr + 2g(2r) = 5gr."
  },
  "c5-5::3": {
    q: "A energia potencial gravítica de um sistema calcula-se como se…",
    opts: ["só a maior massa contasse", "a massa estivesse distribuída pelo volume", "toda a massa estivesse no centro de massa"],
    a: 2,
    fb: "Ep = M g hCM — consequência da definição de centro de massa."
  },

  /* ---- Módulo 0 ---- */
  "c0-1::0": {
    q: "Além de descrever e explicar, a Física procura…",
    opts: ["demonstrar verdades definitivas", "prever o comportamento de sistemas", "substituir a Matemática"],
    a: 1,
    fb: "Os três objetivos práticos são descrever, explicar e prever."
  },
  "c0-1::1": {
    q: "Porque é que a Física começa por dividir os problemas em partes mais simples?",
    opts: ["Para reduzir a complexidade e poder modelar", "Porque a natureza é simples", "Para evitar medições"],
    a: 0,
    fb: "Um modelo escolhe o que é relevante e ignora o resto; sem simplificar não se consegue tratar o problema real."
  },
  "c0-1::2": {
    q: "Se uma experiência contradiz uma hipótese, o que acontece?",
    opts: ["A experiência é ignorada", "A lei mantém-se válida sempre", "A hipótese é reformulada"],
    a: 2,
    fb: "O ciclo recomeça: é a validação experimental que decide, não a autoridade de quem propôs."
  },
  "c0-1::3": {
    q: "A «partícula material» é…",
    opts: ["uma lei", "um modelo", "uma teoria"],
    a: 1,
    fb: "É um modelo: ignora dimensões e rotação e concentra a massa num ponto."
  },
  "c0-2::0": {
    q: "Porque é que a Física é chamada a ciência mais fundamental?",
    opts: ["Porque os seus princípios sustentam outras ciências", "Porque é a mais antiga", "Porque estuda apenas o átomo"],
    a: 0,
    fb: "Química, Biologia, Geologia, Astronomia e Engenharia assentam em princípios físicos."
  },
  "c0-2::1": {
    q: "Um satélite a 7,8 km/s deve ser tratado com física…",
    opts: ["moderna (relatividade)", "quântica", "clássica"],
    a: 2,
    fb: "7,8 km/s ≈ 2,6×10⁻⁵ c: muito abaixo da velocidade da luz, logo basta a física clássica."
  },
  "c0-2::2": {
    q: "Que descobertas de 1895–1896 abriram caminho à física moderna?",
    opts: ["Raios X e radioatividade", "Relatividade e quanta", "Eletromagnetismo de Maxwell"],
    a: 0,
    fb: "Röntgen (raios X) e Becquerel (radioatividade); a relatividade e os quanta vêm em 1905."
  },

  /* ---- Módulo 1 ---- */
  "c1-1::0": {
    q: "O resultado de uma medição é…",
    opts: ["apenas um número", "um número com unidade", "apenas uma unidade"],
    a: 1,
    fb: "x = {x} × u: sem unidade o número não significa nada."
  },
  "c1-1::1": {
    q: "No SI, a força é uma grandeza…",
    opts: ["derivada", "fundamental", "adimensional"],
    a: 0,
    fb: "1 N = 1 kg·m·s⁻²; na mecânica só massa, comprimento e tempo são fundamentais."
  },
  "c1-1::2": {
    q: "Quantas grandezas de base tem o SI e quantas se usam em mecânica?",
    opts: ["Três; todas em mecânica", "Sete; todas em mecânica", "Sete; em mecânica usam-se três"],
    a: 2,
    fb: "Comprimento, massa e tempo bastam para a mecânica."
  },
  "c1-1::3": {
    q: "Como se apresenta 20 m ÷ 3,0 s?",
    opts: ["6,7 m/s", "6,666 m/s", "7 m/s"],
    a: 0,
    fb: "O dado menos preciso tem 2 algarismos significativos → 6,7 m/s."
  },
  "c1-2::0": {
    q: "Um sistema coerente obtém as unidades derivadas…",
    opts: ["com fatores de conversão", "sem fatores numéricos", "só com prefixos"],
    a: 1,
    fb: "1 N = 1 kg·m·s⁻², sem constante extra."
  },
  "c1-2::1": {
    q: "1 Pa em unidades de base do SI é…",
    opts: ["kg·m⁻¹·s⁻²", "kg·m·s⁻²", "kg·m²·s⁻³"],
    a: 0,
    fb: "Pa = N/m². kg·m·s⁻² é N e kg·m²·s⁻³ é W."
  },
  "c1-2::2": {
    q: "O metro é definido a partir de…",
    opts: ["do cilindro de Sèvres", "do período do césio", "da velocidade da luz no vácuo"],
    a: 2,
    fb: "1 m é a distância percorrida pela luz em 1/299 792 458 s."
  },
  "c1-2::3": {
    q: "10⁻⁶ corresponde ao prefixo…",
    opts: ["micro", "mili", "nano"],
    a: 0,
    fb: "micro (µ) = 10⁻⁶; mili = 10⁻³ e nano = 10⁻⁹."
  },
  "c1-3::0": {
    q: "A fração de conversão (por exemplo, 100 cm/1 m) vale…",
    opts: ["100", "1", "0,01"],
    a: 1,
    fb: "Numerador e denominador representam a mesma quantidade, logo a fração vale 1."
  },
  "c1-3::1": {
    q: "1 nó (milha marítima por hora) vale aproximadamente…",
    opts: ["0,514 m/s", "1,852 m/s", "3,6 m/s"],
    a: 0,
    fb: "1 milha marítima = 1852 m; 1852/3600 = 0,514 m/s."
  },
  "c1-3::2": {
    q: "Se F = C·v² e queres duplicar F, a velocidade deve ser multiplicada por…",
    opts: ["2", "4", "√2 ≈ 1,41"],
    a: 2,
    fb: "2 = (v2/v1)² ⇒ v2/v1 = √2."
  },
  "c1-4::0": {
    q: "As dimensões de trabalho/energia são…",
    opts: ["M L² T⁻²", "M L T⁻²", "M L² T⁻³"],
    a: 0,
    fb: "J = kg·m²·s⁻². M L T⁻² é força; M L² T⁻³ é potência."
  },
  "c1-4::1": {
    q: "Na equação [Y] = M^α L^β T^γ, os expoentes α, β e γ chamam-se…",
    opts: ["fatores de escala", "expoentes dimensionais", "unidades derivadas"],
    a: 1,
    fb: "Indicam quantas vezes cada grandeza fundamental intervém."
  },
  "c1-4::2": {
    q: "A homogeneidade dimensional é uma condição…",
    opts: ["suficiente mas não necessária", "nem necessária nem suficiente", "necessária mas não suficiente"],
    a: 2,
    fb: "Deteta erros de dimensão, mas não coeficientes adimensionais errados."
  },
  "c1-4::3": {
    q: "A análise dimensional permite descobrir…",
    opts: ["as unidades de uma constante desconhecida", "o valor exato de uma constante", "o sinal de uma força"],
    a: 0,
    fb: "Dá dimensões/unidades e pode determinar expoentes, não valores numéricos."
  },

  /* ---- Módulo 3 ---- */
  "c3-1::0": {
    q: "A posição de uma partícula…",
    opts: ["depende do referencial escolhido", "é sempre positiva", "não depende do referencial"],
    a: 0,
    fb: "Todo o movimento é relativo; a coordenada pode ser positiva ou negativa."
  },
  "c3-1::1": {
    q: "Vais de casa à escola (1 km) e voltas pelo mesmo caminho. O deslocamento é…",
    opts: ["2 km", "0", "1 km"],
    a: 1,
    fb: "Δx = 0; a distância percorrida é 2 km."
  },
  "c3-1::2": {
    q: "A velocidade instantânea corresponde a…",
    opts: ["o declive da corda entre dois pontos", "a área sob o gráfico x(t)", "o declive da tangente a x(t)"],
    a: 2,
    fb: "A corda dá a velocidade média; a área de x(t) não tem significado físico direto."
  },
  "c3-1::3": {
    q: "Uma partícula com v < 0 e a > 0 está…",
    opts: ["a acelerar", "a travar (movimento no sentido negativo)", "em repouso"],
    a: 1,
    fb: "Sinais opostos de v e a ⇒ o módulo da velocidade diminui."
  },
  "c3-2::0": {
    q: "A aceleração mede…",
    opts: ["a taxa de variação da velocidade", "a variação da posição", "o módulo da velocidade"],
    a: 0,
    fb: "a = dv/dt. O sinal indica como a velocidade varia, não o sentido do movimento."
  },
  "c3-2::1": {
    q: "No MRU, o gráfico x(t) é…",
    opts: ["uma reta", "uma parábola", "uma constante"],
    a: 0,
    fb: "Declive constante = velocidade constante."
  },
  "c3-2::2": {
    q: "Que equação usar quando não se conhece o tempo?",
    opts: ["v = v0 + at", "Torricelli", "x = x0 + v0t"],
    a: 1,
    fb: "v² = v0² + 2aΔx não envolve o tempo."
  },
  "c3-2::3": {
    q: "Largado do repouso de uma altura h, o corpo chega ao solo com…",
    opts: ["v = gh", "v = 2gh", "v = √(2gh)"],
    a: 2,
    fb: "De h = ½gt² e v = gt elimina-se t."
  },
  "c3-3::0": {
    q: "Num gráfico v(t), a área com sinal dá…",
    opts: ["o deslocamento", "a aceleração", "a posição"],
    a: 0,
    fb: "Dá Δx; para obter a posição é preciso somar x0."
  },
  "c3-3::1": {
    q: "Concavidade para baixo no gráfico x(t) significa…",
    opts: ["velocidade nula", "aceleração negativa", "movimento uniforme"],
    a: 1,
    fb: "A segunda derivada é negativa, logo a < 0."
  },
  "c3-3::2": {
    q: "Num gráfico a(t), a área dá…",
    opts: ["v", "Δx", "Δv"],
    a: 2,
    fb: "Precisas de v0 para obter v(t)."
  },
  "c3-3::3": {
    q: "Ao construir o gráfico seguinte troço a troço, é essencial garantir…",
    opts: ["continuidade", "que a área seja positiva", "que o declive seja constante"],
    a: 0,
    fb: "v(t) e a(t) têm de ser contínuas nos pontos de transição."
  },
  "c3-4::0": {
    q: "A velocidade é…",
    opts: ["a derivada do módulo de r", "a derivada do vetor posição", "o módulo da aceleração"],
    a: 1,
    fb: "v = dr/dt. O módulo de v não é a derivada do módulo de r."
  },
  "c3-4::1": {
    q: "A equação da trajetória obtém-se…",
    opts: ["eliminando o tempo entre x(t) e y(t)", "derivando y em ordem a x", "somando x e y"],
    a: 0,
    fb: "Dá y = f(x), independente do ritmo com que a curva é percorrida."
  },
  "c3-4::2": {
    q: "Se o ângulo entre v e a é 90º, o movimento é…",
    opts: ["retilíneo uniforme", "retilíneo acelerado", "curvilíneo uniforme"],
    a: 2,
    fb: "Só muda a direção da velocidade; a rapidez mantém-se."
  },
  "c3-5::0": {
    q: "Na relação v = ωr, o r é…",
    opts: ["a distância do ponto ao eixo de rotação", "o raio da trajetória de outro ponto", "o comprimento do arco"],
    a: 0,
    fb: "Cada ponto tem o seu r; por isso v é diferente em pontos diferentes."
  },
  "c3-5::1": {
    q: "45 rpm correspondem a…",
    opts: ["45 rad/s", "4,71 rad/s", "0,75 rad/s"],
    a: 1,
    fb: "ω = rpm × 2π/60 = 45 × 0,1047 = 4,71 rad/s."
  },
  "c3-5::2": {
    q: "A aceleração centrípeta aponta…",
    opts: ["para o centro da circunferência", "tangente à trajetória", "para fora"],
    a: 0,
    fb: "an = v²/r, dirigida ao centro."
  },
  "c3-5::3": {
    q: "Com aceleração angular constante, o deslocamento angular é…",
    opts: ["Δθ = ωt", "Δθ = αt", "Δθ = ½(ω0 + ω)t"],
    a: 2,
    fb: "Média das velocidades angulares vezes o tempo."
  },
  "c3-5::4": {
    q: "Duas rodas ligadas por uma correia que não desliza têm iguais…",
    opts: ["velocidades angulares", "velocidades lineares na periferia", "acelerações angulares"],
    a: 1,
    fb: "ωArA = ωCrC. Só em rodas solidárias no mesmo eixo é que ω é igual."
  },
  "c3-6::0": {
    q: "Uma bala disparada horizontalmente e outra largada da mesma altura (sem ar)…",
    opts: ["chegam ao solo no mesmo instante", "a disparada chega depois", "a largada chega depois"],
    a: 0,
    fb: "A componente vertical é igual; os dois movimentos são independentes."
  },
  "c3-6::1": {
    q: "Na horizontal, sem resistência do ar, o movimento é…",
    opts: ["uniformemente variado", "uniforme", "circular"],
    a: 1,
    fb: "vx = v0 cos θ é constante."
  },
  "c3-6::2": {
    q: "O alcance máximo (chegada à mesma altura) obtém-se com…",
    opts: ["θ = 45º", "θ = 30º", "θ = 60º"],
    a: 0,
    fb: "sen 2θ é máximo quando 2θ = 90º."
  },
  "c3-6::3": {
    q: "Se o ponto de chegada não está à mesma altura, deves…",
    opts: ["usar R = v0² sen 2θ / g", "usar Torricelli", "usar y(t) com a altura de chegada"],
    a: 2,
    fb: "A fórmula do alcance só vale para chegada ao mesmo nível."
  },

  /* ---- Módulo 6 ---- */
  "c6-1::0": {
    q: "O centro de massa de um sistema…",
    opts: ["coincide sempre com o centro geométrico", "pode estar fora do corpo", "é sempre um ponto material do corpo"],
    a: 1,
    fb: "Exemplo: um anel tem o centro de massa no vazio central."
  },
  "c6-1::1": {
    q: "As forças internas de um sistema…",
    opts: ["não alteram o movimento do centro de massa", "alteram sempre o movimento do CM", "anulam a resultante externa"],
    a: 0,
    fb: "Cancelam-se aos pares (3.ª lei); só as forças externas movem o CM."
  },
  "c6-1::2": {
    q: "A energia potencial gravítica de um sistema é…",
    opts: ["M g hCM", "a soma mgh apenas se as massas forem iguais", "sempre nula"],
    a: 0,
    fb: "Equivale a concentrar toda a massa no centro de massa."
  },
  "c6-2::0": {
    q: "A quantidade de movimento é…",
    opts: ["uma grandeza vetorial", "uma grandeza escalar", "igual à energia cinética"],
    a: 0,
    fb: "p = mv; kg·m/s = N·s."
  },
  "c6-2::1": {
    q: "F = dp/dt é mais geral do que F = ma porque…",
    opts: ["não precisa de referencial", "inclui massa variável", "dispensa a noção de força"],
    a: 1,
    fb: "Aplica-se, por exemplo, a um foguetão que perde massa."
  },
  "c6-2::2": {
    q: "A relação P = M vCM exige…",
    opts: ["que não haja forças internas", "que o sistema esteja em repouso", "massa total constante"],
    a: 2,
    fb: "Com massa variável a relação simples deixa de valer."
  },
  "c6-2::3": {
    q: "Numa colisão, a conservação da quantidade de movimento exige…",
    opts: ["resultante externa desprezável durante o choque", "que a colisão seja elástica", "que não haja atrito em nenhum instante"],
    a: 0,
    fb: "As forças internas são enormes e as externas desprezáveis no curto intervalo de contacto."
  },
  "c6-3::0": {
    q: "O impulso de uma força variável é…",
    opts: ["o declive do gráfico F(t)", "a área sob o gráfico F(t)", "F × Δs"],
    a: 1,
    fb: "I = ∫F dt; unidade N·s."
  },
  "c6-3::1": {
    q: "O teorema do impulso afirma que I é igual a…",
    opts: ["ΔEc", "F·d", "Δp"],
    a: 2,
    fb: "O impulso da resultante é igual à variação da quantidade de movimento."
  },
  "c6-3::2": {
    q: "Para uma força triangular de pico Fmax e duração Δt, o impulso é…",
    opts: ["½ Fmax Δt", "Fmax Δt", "2 Fmax Δt"],
    a: 0,
    fb: "É a área do triângulo."
  },
  "c6-3::3": {
    q: "Durante uma colisão, os impulsos que os dois corpos trocam são…",
    opts: ["iguais e opostos", "iguais e no mesmo sentido", "nulos"],
    a: 0,
    fb: "Consequência da 3.ª lei; é o que garante a conservação de p."
  },
  "c6-4::0": {
    q: "Numa colisão perfeitamente inelástica…",
    opts: ["p e Ec conservam-se", "p conserva-se, Ec não", "p não se conserva"],
    a: 1,
    fb: "Os corpos seguem juntos e perde-se o máximo de energia cinética possível."
  },
  "c6-4::1": {
    q: "Depois de um choque perfeitamente inelástico, os corpos…",
    opts: ["trocam de velocidades", "seguem com a mesma velocidade", "afastam-se com e = 1"],
    a: 1,
    fb: "V = Σmivi/(m1+m2)."
  },
  "c6-4::2": {
    q: "Numa colisão elástica entre massas iguais, uma bola que bate noutra em repouso…",
    opts: ["volta para trás", "as duas seguem juntas", "para e a outra parte com a sua velocidade"],
    a: 2,
    fb: "Trocam de velocidades."
  },
  "c6-4::3": {
    q: "O coeficiente de restituição e = 1 corresponde a um choque…",
    opts: ["perfeitamente elástico", "perfeitamente inelástico", "sem conservação de p"],
    a: 0,
    fb: "A velocidade relativa de afastamento iguala a de aproximação."
  },
  "c6-4::4": {
    q: "Depois do choque, para saber até que altura sobe o conjunto, usa-se…",
    opts: ["conservação de p outra vez", "energia mecânica", "o teorema do impulso"],
    a: 1,
    fb: "O choque dá a velocidade inicial; a subida é conservação de energia."
  },

  /* ---- Módulo 7 ---- */
  "c7-1::0": {
    q: "Num corpo rígido a rodar em torno de um eixo fixo, todos os pontos têm…",
    opts: ["a mesma velocidade angular, mas velocidades lineares diferentes", "a mesma velocidade linear", "a mesma aceleração centrípeta"],
    a: 0,
    fb: "v = ωr depende da distância ao eixo; an = ω²r também."
  },
  "c7-1::1": {
    q: "Uma volta completa corresponde a…",
    opts: ["2π rad", "π rad", "360 rad"],
    a: 0,
    fb: "2π rad = 360º."
  },
  "c7-1::2": {
    q: "A direção do vetor velocidade angular ω é…",
    opts: ["tangente à trajetória", "ao longo do eixo de rotação", "radial"],
    a: 1,
    fb: "O sentido segue a regra da mão direita."
  },
  "c7-1::3": {
    q: "Com aceleração angular constante, ω(t) é…",
    opts: ["quadrática em t", "constante", "linear em t"],
    a: 2,
    fb: "ω = ω0 + αt; é θ(t) que é quadrático."
  },
  "c7-1::4": {
    q: "1 rps corresponde a…",
    opts: ["2π rad/s", "π rad/s", "60 rad/s"],
    a: 0,
    fb: "Uma revolução por segundo = 2π rad em cada segundo."
  },
  "c7-2::0": {
    q: "Em Erot = ½Iω², o I deve ser medido…",
    opts: ["em relação ao eixo de rotação", "sempre em relação ao centro de massa", "em relação à extremidade"],
    a: 0,
    fb: "I depende do eixo. Num corpo que rola, usa-se ICM para a rotação e soma-se a translação do CM."
  },
  "c7-2::1": {
    q: "O momento de inércia de um aro fino em relação ao eixo é…",
    opts: ["½MR²", "MR²", "⅖MR²"],
    a: 1,
    fb: "Toda a massa está à distância R do eixo."
  },
  "c7-2::2": {
    q: "O raio de giração k satisfaz…",
    opts: ["I = Mk", "k = I/M", "I = Mk²"],
    a: 2,
    fb: "k = √(I/M)."
  },
  "c7-2::3": {
    q: "Ao somar momentos de inércia de várias peças, é obrigatório…",
    opts: ["usar o mesmo eixo para todas", "usar o mesmo material", "que as peças se toquem"],
    a: 0,
    fb: "Peças deslocadas em relação a esse eixo exigem o teorema de Steiner."
  },
  "c7-2::4": {
    q: "Na expressão I = ICM + Md², o d mede…",
    opts: ["a distância entre os centros das peças", "a distância entre os dois eixos paralelos", "a distância do CM à superfície"],
    a: 1,
    fb: "Um dos eixos passa pelo centro de massa."
  },
  "c7-2::5": {
    q: "Num corpo que rola, a energia cinética total é…",
    opts: ["½MvCM² + ½ICMω²", "½Iω² apenas", "½MvCM² apenas"],
    a: 0,
    fb: "Translação do centro de massa mais rotação em torno do CM."
  },
  "c7-3::0": {
    q: "Uma força cuja linha de ação passa pelo eixo produz momento…",
    opts: ["máximo", "negativo", "nulo"],
    a: 2,
    fb: "Braço nulo: τ = rF sen θ com θ = 0."
  },
  "c7-3::1": {
    q: "Στ = Iα é válida…",
    opts: ["só para um aro", "para um eixo fixo ou um eixo que passa pelo CM", "só em repouso"],
    a: 1,
    fb: "Eixos acelerados exigem termos adicionais."
  },
  "c7-3::2": {
    q: "Se a roldana tiver massa, a tensão nos dois lados do fio…",
    opts: ["é diferente", "é igual", "é nula"],
    a: 0,
    fb: "É a diferença de tensões que produz o momento que faz rodar a roldana."
  },
  "c7-3::3": {
    q: "Num corpo que rola sem deslizar num plano inclinado, a aceleração depende de…",
    opts: ["da massa", "do raio", "I/(MR²)"],
    a: 2,
    fb: "a = g sen θ/(1 + I/MR²); massa e raio cancelam-se na razão."
  },
  "c7-3::4": {
    q: "Ao resolver um sistema com roldana com massa, é essencial…",
    opts: ["usar a mesma tensão nos dois lados", "usar tensões diferentes nos dois lados", "ignorar o momento de inércia da roldana"],
    a: 1,
    fb: "Se a roldana tem I, T1 ≠ T2."
  },
  "c7-4::0": {
    q: "O trabalho de um momento constante é…",
    opts: ["τ Δθ", "τ/Δθ", "F Δs"],
    a: 0,
    fb: "É a tradução rotacional de W = FΔs."
  },
  "c7-4::1": {
    q: "No rolamento sem deslizar…",
    opts: ["vCM = ω/R", "vCM = 2ωR", "vCM = ωR"],
    a: 2,
    fb: "O ponto de contacto está instantaneamente em repouso."
  },
  "c7-4::2": {
    q: "Esfera, cilindro e anel (mesmo raio) descem rolando da mesma altura. Quem chega primeiro?",
    opts: ["o cilindro", "a esfera", "o anel"],
    a: 1,
    fb: "Menor I/(MR²) → maior velocidade final; a esfera tem 2/5."
  },
  "c7-4::3": {
    q: "Uma esfera que rola sobe uma altura h. Comparada com a mesma esfera a deslizar sem rotação, h é…",
    opts: ["maior", "igual", "menor"],
    a: 0,
    fb: "A rotação transporta energia: h = (v0²/2g)(1 + I/MR²)."
  },
  "c7-4::4": {
    q: "No rolamento sem deslizar, o atrito estático realiza trabalho…",
    opts: ["positivo", "negativo", "nulo"],
    a: 2,
    fb: "O ponto de contacto está parado, mas o atrito é indispensável para que exista rotação."
  },
  "c7-5::0": {
    q: "Para uma partícula, L = r × p. O momento angular depende…",
    opts: ["do ponto de referência escolhido", "apenas da massa", "apenas da velocidade"],
    a: 0,
    fb: "Muda se mudares a origem."
  },
  "c7-5::1": {
    q: "Στext = dL/dt implica que, sem momento externo…",
    opts: ["L aumenta", "L se conserva", "ω conserva-se sempre"],
    a: 1,
    fb: "L = Iω conserva-se; se I muda, ω muda."
  },
  "c7-5::2": {
    q: "Uma patinadora fecha os braços durante o movimento. Então…",
    opts: ["ω aumenta e I diminui", "ω diminui", "I aumenta"],
    a: 0,
    fb: "L = Iω constante: reduzir I aumenta ω."
  },
  "c7-5::3": {
    q: "Qual destes fenómenos é explicado pela conservação do momento angular?",
    opts: ["o recuo de uma arma", "a aceleração de uma bailarina ao fechar os braços", "a queda livre de um corpo"],
    a: 1,
    fb: "O recuo é conservação de quantidade de movimento linear; a queda livre é cinemática."
  },
  "c7-5::4": {
    q: "A conservação de L num carrossel exige…",
    opts: ["ausência de gravidade", "que I seja constante", "momento externo nulo em relação ao eixo"],
    a: 2,
    fb: "Peso e normal no eixo não produzem momento; o atrito no eixo produz."
  }
});
