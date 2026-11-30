/* Treino de diagramas de corpo livre.
   Cada cenário: escolher SÓ as forças que atuam no corpo indicado.
   Forças: { f: texto, ok: true se atua no corpo } */
window.TREINO = [
  {
    id: "t-mesa",
    titulo: "Bloco parado numa mesa",
    enunciado: "Um bloco está parado sobre uma mesa horizontal. Nada o puxa nem empurra.",
    corpo: "o bloco",
    figura: FIG.cenaMesa(),
    forcas: [
      { f: "Peso (para baixo)", ok: true },
      { f: "Normal da mesa (para cima)", ok: true },
      { f: "Força da mesa a empurrar o bloco para baixo", ok: false },
      { f: "Atrito", ok: false }
    ],
    fb: "Atuam só o peso e a normal. A força do bloco sobre a mesa é o par ação-reação da normal — atua na mesa, não no bloco. Sem tendência de deslizamento, não há atrito."
  },
  {
    id: "t-mesa-atrito",
    titulo: "Caixa a deslizar e a abrandar",
    enunciado: "Uma caixa desliza sobre uma mesa rugosa e vai abrandando até parar.",
    corpo: "a caixa",
    figura: FIG.cenaMesa(),
    forcas: [
      { f: "Peso (para baixo)", ok: true },
      { f: "Normal da mesa (para cima)", ok: true },
      { f: "Atrito (oposto ao movimento)", ok: true },
      { f: "Força do movimento (no sentido da velocidade)", ok: false }
    ],
    fb: "Não existe «força do movimento»: o movimento não exige força. Quem reduz a velocidade é o atrito, que se opõe ao movimento relativo."
  },
  {
    id: "t-rampa",
    titulo: "Bloco a descer um plano inclinado sem atrito",
    enunciado: "Um bloco desce um plano inclinado de 30º. A superfície é lisa (sem atrito).",
    corpo: "o bloco",
    figura: FIG.cenaRampa(),
    forcas: [
      { f: "Peso (vertical, para baixo)", ok: true },
      { f: "Normal (perpendicular à rampa)", ok: true },
      { f: "Força que o empurra ao longo da rampa", ok: false },
      { f: "Atrito", ok: false }
    ],
    fb: "Só há peso e normal. A componente do peso ao longo da rampa (mg sen θ) é uma decomposição do peso, não uma força nova; sem atrito, não há força ao longo da superfície."
  },
  {
    id: "t-suspenso",
    titulo: "Bloco pendurado em repouso",
    enunciado: "Um bloco está pendurado num fio ideal e permanece em repouso.",
    corpo: "o bloco",
    figura: FIG.cenaSuspenso(),
    forcas: [
      { f: "Peso (para baixo)", ok: true },
      { f: "Tensão do fio (para cima)", ok: true },
      { f: "Normal", ok: false }
    ],
    fb: "Peso e tensão equilibram-se. A normal só existe com contacto entre superfícies — aqui não há."
  },
  {
    id: "t-loop",
    titulo: "Bola no topo de um loop",
    enunciado: "Uma bola passa no ponto mais alto de um loop vertical, por dentro da calha.",
    corpo: "a bola, no ponto mais alto",
    figura: FIG.cenaLoop(),
    forcas: [
      { f: "Peso (para baixo)", ok: true },
      { f: "Normal da calha (para baixo, para o centro)", ok: true },
      { f: "Força centrípeta", ok: false },
      { f: "Tensão", ok: false }
    ],
    fb: "Só atuam peso e normal, ambas dirigidas ao centro. É a resultante delas que desempenha o papel de força centrípeta — não se acrescenta uma força centrípeta ao diagrama."
  },
  {
    id: "t-pendulo",
    titulo: "Pêndulo cónico",
    enunciado: "Uma bola gira num círculo horizontal presa a um fio, formando um pêndulo cónico.",
    corpo: "a bola",
    figura: FIG.cenaPendulo(),
    forcas: [
      { f: "Peso (para baixo)", ok: true },
      { f: "Tensão do fio (ao longo do fio)", ok: true },
      { f: "Força centrípeta", ok: false },
      { f: "Normal", ok: false }
    ],
    fb: "Atuam peso e tensão. A componente horizontal da tensão é a resultante radial que faz o papel de centrípeta; a vertical equilibra o peso."
  },
  {
    id: "t-curva",
    titulo: "Carro numa curva plana",
    enunciado: "Um carro percorre uma curva horizontal plana, a velocidade constante, sem derrapar.",
    corpo: "o carro",
    figura: FIG.cenaCurva(),
    forcas: [
      { f: "Peso (para baixo)", ok: true },
      { f: "Normal (para cima)", ok: true },
      { f: "Atrito estático dos pneus (para o centro da curva)", ok: true },
      { f: "Força centrífuga (para fora)", ok: false }
    ],
    fb: "O atrito estático é a força que aponta para o centro. A «força centrífuga» só existe em referenciais não inerciais — no referencial da estrada, não se acrescenta."
  },
  {
    id: "t-dois-blocos",
    titulo: "Dois blocos ligados por um fio",
    enunciado: "Dois blocos estão sobre uma mesa horizontal sem atrito, ligados por um fio. A força F é aplicada ao bloco da frente.",
    corpo: "o bloco de trás",
    figura: FIG.cenaDoisBlocos(),
    forcas: [
      { f: "Peso (para baixo)", ok: true },
      { f: "Normal da mesa (para cima)", ok: true },
      { f: "Tensão do fio (para a frente)", ok: true },
      { f: "A força F", ok: false },
      { f: "Atrito", ok: false }
    ],
    fb: "A força F atua no bloco da frente; o bloco de trás só é puxado pelo fio (tensão). A mesa é sem atrito."
  }
];
