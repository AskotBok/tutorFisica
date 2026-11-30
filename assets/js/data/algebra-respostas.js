/* Respostas numéricas dos exercícios de álgebra (as que são realmente um número).
   As respostas matriciais não entram: não há verificação automática fiável de uma matriz. */
window.RESPOSTAS = Object.assign(window.RESPOSTAS || {}, {
  "a1-3::0": [
    { rot: "tr(A)", v: 4 },
    { rot: "tr(B)", v: 2 }
  ],
  "a1-5::0": [{ rot: "car(X)", v: 2 }],
  "a1-5::2": [{ rot: "car(A)", v: 1 }],

  "a2-1::0": [{ rot: "|B|", v: 24 }],
  "a2-1::1": [{ rot: "|C|", v: 0 }],
  "a2-1::2": [{ rot: "|A|", v: -1 }],
  "a2-1::3": [{ rot: "Volume", v: 24 }],

  "a2-2::1": [{ rot: "resultado", v: 2 }],
  "a2-2::2": [{ rot: "|(AB⁻¹)ᵀ|", v: -5 }],
  "a2-2::3": [{ rot: "|A|", v: -6 }],

  "a2-3::1": [{ rot: "|A|", v: 1 }, { rot: "|B|", v: -7 }],

  "a3-2::2": [
    { rot: "w", v: -1 },
    { rot: "x", v: 1 },
    { rot: "y", v: -1 },
    { rot: "z", v: 1 }
  ],

  "a3-4::0": [{ rot: "x₁", v: 1 }, { rot: "x₂", v: 2 }, { rot: "x₃", v: 3 }],
  "a3-4::2": [{ rot: "x₁", v: 0 }, { rot: "x₂", v: 1 }, { rot: "x₃", v: 2 }],

  "a4-2::1": [{ rot: "α", v: -8 }],
  "a4-4::1": [{ rot: "α", v: 1 }, { rot: "β", v: 0 }, { rot: "γ", v: -1 }],
  "a4-4::2": [{ rot: "dim(F)", v: 2 }],

  "a5-1::0": [{ rot: "λ₁", v: 1 }, { rot: "λ₂", v: 2 }, { rot: "λ₃", v: 3 }],
  "a5-2::1": [{ rot: "λ de A² (menor)", v: 1 }, { rot: "λ de A² (maior)", v: 9 }],
  "a5-4::2": [{ rot: "λ₁", v: -3 }, { rot: "λ₂", v: 1 }, { rot: "λ₃", v: 3 }],

  "a6-1::0": [{ rot: "u·v", v: 3 }, { rot: "‖u‖", v: 1.4142 }],
  "a6-1::1": [{ rot: "α", v: 0 }],
  "a6-2::0": [
    { rot: "(x×y)₁", v: -3 },
    { rot: "(x×y)₂", v: 2 },
    { rot: "(x×y)₃", v: 2 }
  ],
  "a6-2::1": [{ rot: "área par.", v: 3.7417 }],
  "a6-4::0": [{ rot: "d", v: 1.1547 }],
  "a6-4::1": [{ rot: "d", v: 2.7386 }],
  "a6-4::2": [{ rot: "d", v: 6.6332 }]
});
