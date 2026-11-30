/* Diagnóstico por módulo — perguntas conceptuais de escolha múltipla.
   Formato: { mod, perguntas: [ { q, opts[2..4], a, cap, fb } ] }
   `cap` liga a pergunta ao capítulo a rever quando falha. */

window.DIAGNOSTICO = window.DIAGNOSTICO || {};

window.DIAGNOSTICO.m0 = [
  {
    q: "Uma explicação só conta como científica se…",
    opts: [
      "for aceite pela maioria dos investigadores",
      "puder ser testada e, em princípio, refutada por observações",
      "for matematicamente elegante"
    ],
    a: 1,
    cap: "c0-1",
    fb: "O critério é a testabilidade: uma afirmação que nenhuma observação pode contrariar não pertence à ciência."
  },
  {
    q: "Depois de formular uma hipótese, o passo seguinte do método científico é…",
    opts: [
      "publicar os resultados",
      "confrontá-la com experiências ou observações",
      "escolher a hipótese mais simples e assumi-la"
    ],
    a: 1,
    cap: "c0-1",
    fb: "A hipótese vale pelo que prevê: compara-se a previsão com medições e decide-se se resiste."
  },
  {
    q: "Em Física, um modelo é…",
    opts: [
      "uma cópia fiel do fenómeno",
      "uma descrição simplificada que permite fazer previsões",
      "uma opinião sobre como a natureza funciona"
    ],
    a: 1,
    cap: "c0-1",
    fb: "Simplifica-se o que é secundário (partícula pontual, fio ideal) para se poder calcular e prever."
  },
  {
    q: "Qual destes fenómenos exige física moderna, e não clássica?",
    opts: ["a queda de uma pedra", "o efeito fotoelétrico", "a colisão de dois carrinhos"],
    a: 1,
    cap: "c0-2",
    fb: "O efeito fotoelétrico só se explica com quantos de luz; os outros dois são domínio da física clássica."
  }
];

window.DIAGNOSTICO.m1 = [
  {
    q: "Qual destas é uma grandeza derivada?",
    opts: ["massa", "tempo", "velocidade"],
    a: 2,
    cap: "c1-1",
    fb: "A velocidade obtém-se de comprimento e tempo (m/s). Massa e tempo são grandezas fundamentais."
  },
  {
    q: "Em unidades de base do SI, 1 N é igual a…",
    opts: ["kg·m·s⁻²", "kg·m²·s⁻²", "kg·s⁻²"],
    a: 0,
    cap: "c1-2",
    fb: "De F = ma: kg × m/s² = kg·m·s⁻². (kg·m²·s⁻² é o joule.)"
  },
  {
    q: "72 km/h correspondem a…",
    opts: ["20 m/s", "26 m/s", "72 m/s"],
    a: 0,
    cap: "c1-3",
    fb: "Divide-se por 3,6: 72 ÷ 3,6 = 20 m/s."
  },
  {
    q: "O prefixo µ (micro) corresponde a…",
    opts: ["10⁻³", "10⁻⁶", "10⁻⁹"],
    a: 1,
    cap: "c1-2",
    fb: "m = 10⁻³ (mili), µ = 10⁻⁶ (micro), n = 10⁻⁹ (nano)."
  },
  {
    q: "A equação x = v₀t + ½at² é dimensionalmente homogénea porque…",
    opts: [
      "todos os termos têm dimensão de comprimento",
      "as constantes 1 e ½ são adimensionais",
      "tem apenas dois termos"
    ],
    a: 0,
    cap: "c1-4",
    fb: "v·t → (m/s)·s = m e a·t² → (m/s²)·s² = m: só se somam grandezas com a mesma dimensão."
  }
];

window.DIAGNOSTICO.m2 = [
  {
    q: "Duas forças de 3 N e 4 N perpendiculares entre si têm resultante de…",
    opts: ["7 N", "5 N", "1 N"],
    a: 1,
    cap: "c2-1",
    fb: "São perpendiculares: Pitágoras dá √(3² + 4²) = 5 N, e não a soma 7 N."
  },
  {
    q: "Se um vetor de 10 unidades faz 30º com o eixo x, a componente segundo x vale aproximadamente…",
    opts: ["5,0", "8,7", "10"],
    a: 1,
    cap: "c2-1",
    fb: "vx = v cos 30º = 10 × 0,866 ≈ 8,7. O seno daria a componente vertical (5,0)."
  },
  {
    q: "Uma componente de um vetor pode ser negativa porque…",
    opts: [
      "o módulo do vetor pode ser negativo",
      "o sinal indica o sentido dessa componente em relação ao eixo",
      "só acontece com o vetor nulo"
    ],
    a: 1,
    cap: "c2-2",
    fb: "O módulo é sempre ≥ 0; o sinal da componente diz apenas para que lado do eixo ela aponta."
  },
  {
    q: "Somam-se dois vetores de módulos 5 e 2. A resultante…",
    opts: [
      "é sempre 7",
      "está entre 3 e 7, conforme o ângulo entre eles",
      "é sempre 3"
    ],
    a: 1,
    cap: "c2-3",
    fb: "Mesmo sentido → 7; sentidos opostos → 3; ângulos intermédios dão valores entre os dois."
  },
  {
    q: "O produto escalar de dois vetores perpendiculares é…",
    opts: ["nulo", "máximo", "negativo"],
    a: 0,
    cap: "c2-4",
    fb: "A·B = AB cos 90º = 0. É máximo quando são paralelos e negativo quando o ângulo passa de 90º."
  }
];

window.DIAGNOSTICO.m3 = [
  {
    q: "Um atleta dá uma volta completa a uma pista circular. No fim da volta…",
    opts: [
      "o deslocamento é 2πR e a distância percorrida é 2πR",
      "o deslocamento é nulo e a distância percorrida é 2πR",
      "ambos são nulos"
    ],
    a: 1,
    cap: "c3-1",
    fb: "Volta ao ponto de partida: o vetor deslocamento fecha em zero, mas percorreu-se a circunferência toda."
  },
  {
    q: "A velocidade média é…",
    opts: [
      "Δx/Δt, um vetor",
      "distância/Δt, um escalar",
      "sempre igual à rapidez média"
    ],
    a: 0,
    cap: "c3-1",
    fb: "A velocidade média é vetorial (Δx/Δt); a rapidez média usa a distância percorrida. Só coincidem em trajetória reta sem inversão de sentido."
  },
  {
    q: "Num movimento em que a velocidade e a aceleração têm sentidos opostos, o corpo…",
    opts: ["acelera", "abranda", "mantém a velocidade"],
    a: 1,
    cap: "c3-2",
    fb: "A aceleração contrária à velocidade reduz o módulo da velocidade — é travagem, não inversão imediata."
  },
  {
    q: "No gráfico x(t), num instante em que a tangente é horizontal…",
    opts: [
      "a velocidade é nula",
      "a aceleração é obrigatoriamente nula",
      "o corpo está parado desde o início"
    ],
    a: 0,
    cap: "c3-3",
    fb: "O declive de x(t) é a velocidade: tangente horizontal → v = 0 (o ponto mais alto de um lançamento vertical é o exemplo típico)."
  },
  {
    q: "No ponto mais alto da trajetória de um projétil, a aceleração…",
    opts: ["é nula", "é g, dirigida para baixo", "é horizontal"],
    a: 1,
    cap: "c3-6",
    fb: "A componente vertical da velocidade anula-se, mas a gravidade continua a atuar: a = g para baixo."
  },
  {
    q: "Num movimento circular uniforme, a aceleração aponta…",
    opts: [
      "para o centro da circunferência, perpendicular à velocidade",
      "no sentido da velocidade",
      "para fora da curva"
    ],
    a: 0,
    cap: "c3-5",
    fb: "O módulo da velocidade não muda, mas a direção muda: daí a aceleração centrípeta apontar para o centro."
  }
];

window.DIAGNOSTICO.m4 = [
  {
    q: "Um corpo em movimento retilíneo uniforme tem…",
    opts: [
      "resultante das forças nula",
      "ausência total de forças",
      "resultante constante não nula"
    ],
    a: 0,
    cap: "c4-1",
    fb: "1.ª lei de Newton: MRU ⇔ resultante nula. Pode haver forças, desde que se anulem."
  },
  {
    q: "As duas forças de um par ação-reação…",
    opts: [
      "anulam-se, porque atuam no mesmo corpo",
      "atuam em corpos diferentes e por isso não se anulam",
      "só existem quando há contacto"
    ],
    a: 1,
    cap: "c4-1",
    fb: "Só se podem somar forças aplicadas no mesmo corpo. Por isso um par ação-reação nunca aparece no mesmo diagrama."
  },
  {
    q: "Num elevador que sobe com aceleração dirigida para cima, a normal exercida no passageiro…",
    opts: ["é maior que o peso", "é igual ao peso", "é menor que o peso"],
    a: 0,
    cap: "c4-2",
    fb: "N − P = ma > 0, logo N > P: é a sensação de se sentir «mais pesado» a arrancar para cima."
  },
  {
    q: "Num plano inclinado sem atrito, a componente do peso que faz deslizar o corpo é…",
    opts: ["mg cos θ", "mg sen θ", "mg"],
    a: 1,
    cap: "c4-2",
    fb: "O peso decompõe-se em mg sen θ ao longo da rampa e mg cos θ perpendicular a ela (equilibrada pela normal)."
  },
  {
    q: "A força de atrito estático máximo…",
    opts: [
      "depende da área de contacto",
      "depende do coeficiente de atrito e da normal",
      "depende da velocidade do corpo"
    ],
    a: 1,
    cap: "c4-3",
    fb: "f_max = µe N. A área de contacto e a velocidade não entram no modelo de atrito seco."
  },
  {
    q: "Num carro que faz uma curva plana, a força que muda a direção do movimento é…",
    opts: [
      "o atrito estático dos pneus, apontando para o centro da curva",
      "uma força centrífuga apontando para fora",
      "a força do motor"
    ],
    a: 0,
    cap: "c4-4",
    fb: "No referencial da estrada só o atrito estático tem componente para o centro — é ele o responsável pela aceleração centrípeta. Não existe «força centrífuga» nesse referencial."
  }
];

window.DIAGNOSTICO.m5 = [
  {
    q: "Um caixote desliza na horizontal. A força normal exercida pelo chão…",
    opts: [
      "realiza trabalho positivo",
      "não realiza trabalho, porque é perpendicular ao deslocamento",
      "realiza trabalho negativo"
    ],
    a: 1,
    cap: "c5-1",
    fb: "W = F d cos θ; com θ = 90º, cos θ = 0. Só a componente da força na direção do deslocamento trabalha."
  },
  {
    q: "O trabalho de uma força constante é máximo quando a força…",
    opts: [
      "é perpendicular ao deslocamento",
      "tem a direção e o sentido do deslocamento",
      "é vertical"
    ],
    a: 1,
    cap: "c5-1",
    fb: "Com θ = 0, cos θ = 1 e W = Fd. Com θ = 180º o trabalho é −Fd (força a travar o movimento)."
  },
  {
    q: "O teorema trabalho-energia diz que o trabalho da resultante é igual…",
    opts: ["à variação da energia cinética", "à energia potencial", "ao impulso da força"],
    a: 0,
    cap: "c5-2",
    fb: "W_resultante = ΔEc. É um resultado geral, válido mesmo com forças variáveis."
  },
  {
    q: "Se o mesmo trabalho for realizado em metade do tempo, a potência…",
    opts: ["duplica", "reduz-se a metade", "não se altera"],
    a: 0,
    cap: "c5-3",
    fb: "P = W/t: metade do tempo para o mesmo trabalho dá o dobro da potência."
  },
  {
    q: "O trabalho do peso…",
    opts: [
      "depende do caminho seguido",
      "depende apenas das posições inicial e final",
      "é sempre nulo"
    ],
    a: 1,
    cap: "c5-4",
    fb: "O peso é uma força conservativa: W = mgh na descida, independentemente da trajetória."
  },
  {
    q: "Na presença de atrito, a energia mecânica de um sistema…",
    opts: [
      "mantém-se constante",
      "diminui, convertendo-se em energia interna",
      "aumenta"
    ],
    a: 1,
    cap: "c5-5",
    fb: "A conservação da energia mecânica exige que só atuem forças conservativas; o atrito dissipa energia como calor."
  }
];

window.DIAGNOSTICO.m6 = [
  {
    q: "O centro de massa de um aro homogéneo situa-se…",
    opts: ["sobre o material do aro", "no centro, onde não há material", "fora do aro"],
    a: 1,
    cap: "c6-1",
    fb: "O centro de massa pode estar fora do corpo: é o ponto que se move como se toda a massa lá estivesse."
  },
  {
    q: "A quantidade de movimento de um corpo é…",
    opts: [
      "um escalar igual a mv",
      "um vetor com a direção da velocidade",
      "igual ao impulso recebido"
    ],
    a: 1,
    cap: "c6-2",
    fb: "p = mv é vetorial: mesma direção e sentido da velocidade. Duas partículas com a mesma mv oposta têm p total nulo."
  },
  {
    q: "O impulso de uma força constante é…",
    opts: [
      "F·Δt e é igual à variação da quantidade de movimento",
      "igual ao trabalho da força",
      "sempre nulo"
    ],
    a: 0,
    cap: "c6-3",
    fb: "Teorema do impulso: I = FΔt = Δp. Trabalho e impulso são grandezas diferentes (energia vs. quantidade de movimento)."
  },
  {
    q: "Numa colisão perfeitamente inelástica…",
    opts: [
      "a energia cinética conserva-se",
      "os corpos ficam juntos e parte da energia cinética perde-se",
      "a quantidade de movimento não se conserva"
    ],
    a: 1,
    cap: "c6-4",
    fb: "A quantidade de movimento conserva-se sempre (sem forças externas); a energia cinética é que diminui."
  },
  {
    q: "Um coeficiente de restituição e = 1 corresponde a uma colisão…",
    opts: ["perfeitamente elástica", "perfeitamente inelástica", "com muito atrito"],
    a: 0,
    cap: "c6-4",
    fb: "e = 1 → velocidade relativa de afastamento igual à de aproximação (elástica); e = 0 → ficam juntos."
  }
];

window.DIAGNOSTICO.m7 = [
  {
    q: "Num rolamento sem escorregar, a velocidade do centro de massa é…",
    opts: ["ωR", "ω/R", "igual à velocidade angular"],
    a: 0,
    cap: "c7-4",
    fb: "O ponto de contacto está instantaneamente em repouso, o que impõe v_cm = ωR."
  },
  {
    q: "O momento de inércia de um corpo…",
    opts: [
      "é o mesmo para qualquer eixo de rotação",
      "depende da distribuição de massa em relação ao eixo escolhido",
      "depende apenas da massa total"
    ],
    a: 1,
    cap: "c7-2",
    fb: "Massa longe do eixo conta muito mais (I = Σmr²). É por isso que o mesmo corpo tem momentos de inércia diferentes consoante o eixo."
  },
  {
    q: "Uma força aplicada na direção do eixo de rotação produz momento…",
    opts: ["máximo", "nulo", "igual a rF"],
    a: 1,
    cap: "c7-3",
    fb: "M = rF sen θ: se a força é paralela ao eixo, θ = 0 e não há rotação provocada."
  },
  {
    q: "A 2.ª lei da rotação escreve-se…",
    opts: ["M = Iα", "M = Iω", "M = mgh"],
    a: 0,
    cap: "c7-3",
    fb: "É a tradução de F = ma para rotação: o momento resultante produz aceleração angular, através de I."
  },
  {
    q: "Uma patinadora que encolhe os braços enquanto gira…",
    opts: [
      "aumenta o momento de inércia e a velocidade angular diminui",
      "diminui o momento de inércia e a velocidade angular aumenta, conservando o momento angular",
      "mantém a velocidade angular constante"
    ],
    a: 1,
    cap: "c7-5",
    fb: "Sem momento externo, L = Iω conserva-se: I menor obriga ω maior."
  }
];
