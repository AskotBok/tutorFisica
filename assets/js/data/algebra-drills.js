/* Geradores de micro-exercícios de Álgebra («fluência»): cada chamada a gerar() devolve um item
   novo, com opções de escolha múltipla e explicação. Tudo é calculado, nunca copiado — o objetivo é
   repetição rápida com correção imediata (determinantes, propriedades, Gauss, produto externo,
   produto interno).
   Contrato: { q, bloco, opts: [string], a: índice correto, fb: string } */
window.DRILLS_ALG = (function () {
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function nao_nulo(a, b) { var v = 0; while (v === 0) v = rnd(a, b); return v; }

  function variantes(certa) {
    var out = [];
    if (/^-?\d+$/.test(certa)) {
      var n = Number(certa);
      [n + 1, n - 1, n + 2, n - 2].forEach(function (v) { out.push(String(v)); });
      return out;
    }
    var tup = certa.match(/^\(([^)]*)\)$/);
    if (tup) {
      var p = tup[1].split(",").map(function (s) { return s.trim(); });
      if (p.length === 3) {
        out.push("(" + [p[0], p[1], String(-Number(p[2]))].join(", ") + ")");
        out.push("(" + [String(Number(p[0]) + 1), p[1], p[2]].join(", ") + ")");
        out.push("(" + [p[0], String(Number(p[1]) + 2), p[2]].join(", ") + ")");
      }
    }
    return out;
  }

  function opcoes(certa, distratores) {
    var vistos = [certa], out = [{ t: certa, ok: true }];
    function add(d) {
      if (out.length >= 4 || vistos.indexOf(d) !== -1) return;
      vistos.push(d); out.push({ t: d, ok: false });
    }
    distratores.forEach(add);
    variantes(certa).forEach(add);
    for (var i = out.length - 1; i > 0; i--) {
      var j = rnd(0, i), tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function item(q, bloco, certa, distratores, fb) {
    var opts = opcoes(certa, distratores);
    var a = 0;
    opts.forEach(function (o, i) { if (o.ok) a = i; });
    return { q: q, bloco: bloco || "", opts: opts.map(function (o) { return o.t; }), a: a, fb: fb };
  }

  function det3(m) {
    return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
      m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
      m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  }

  function mat3(rows) { return MAT(rows.map(function (r) { return r.map(String); })); }

  return [
    {
      id: "det3",
      nome: "Determinante 3×3",
      descricao: "Sarrus ou Laplace, sempre com o sinal do cofator certo.",
      gerar: function () {
        var m = [[rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)],
                 [rnd(-2, 3), rnd(-3, 3), rnd(-3, 3)],
                 [rnd(-2, 3), rnd(-2, 3), rnd(-2, 3)]];
        var d = det3(m);
        var diag = m[0][0] * m[1][1] * m[2][2];
        return item("Calcula o determinante da matriz.",
          '<p class="proc-mat">' + mat3(m) + '</p>',
          String(d), [String(-d), String(diag), String(d + 2), String(d - 3)],
          "Desenvolvendo pela 1.ª linha: <span class=\"math\">a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁)</span>." +
          " O termo do meio leva sinal negativo — é o erro que dá o simétrico.");
      }
    },
    {
      id: "prop-det",
      nome: "Propriedades do determinante",
      descricao: "|kA|, |Aᵀ|, |A⁻¹| e |AB| sem calcular nada.",
      gerar: function () {
        var n = rnd(2, 4), k = rnd(2, 3), A = rnd(2, 6), B = rnd(2, 6);
        var casos = [
          function () {
            var certo = Math.pow(k, n) * A;
            return item("<span class=\"math\"><i>A</i></span> é de ordem " + n + " e <span class=\"math\">|<i>A</i>| = " + A +
              "</span>. Quanto é <span class=\"math\">|" + k + "<i>A</i>|</span>?",
              "", String(certo), [String(k * A), String(A), String(k * A * n * 2)],
              "<span class=\"math\">|<i>kA</i>| = <i>k</i><sup><i>n</i></sup>|<i>A</i>| = " + k + "<sup>" + n + "</sup>·" + A +
              " = " + certo + "</span>. O expoente é a ordem da matriz, não 1.");
          },
          function () {
            return item("<span class=\"math\"><i>A</i></span> é de ordem " + n + " e <span class=\"math\">|<i>A</i>| = " + A +
              "</span>. Quanto é <span class=\"math\">|<i>A</i><sup>T</sup>|</span>?",
              "", String(A), [String(-A), String(A * n), "não se pode saber"],
              "<span class=\"math\">|<i>A</i><sup>T</sup>| = |<i>A</i>|</span>: a transposta não muda o determinante.");
          },
          function () {
            var certo = "1/" + A;
            return item("<span class=\"math\"><i>A</i></span> é invertível e <span class=\"math\">|<i>A</i>| = " + A +
              "</span>. Quanto é <span class=\"math\">|<i>A</i><sup>−1</sup>|</span>?",
              "", certo, [String(A), String(-A), "0"],
              "<span class=\"math\">|<i>A</i><sup>−1</sup>| = 1/|<i>A</i>| = 1/" + A + "</span>.");
          },
          function () {
            return item("<span class=\"math\">|<i>A</i>| = " + A + "</span> e <span class=\"math\">|<i>B</i>| = " + B +
              "</span>, com <i>A</i> e <i>B</i> da mesma ordem. Quanto é <span class=\"math\">|<i>AB</i>|</span>?",
              "", String(A * B), [String(A + B), String(A * B * 2), "não se pode saber"],
              "<span class=\"math\">|<i>AB</i>| = |<i>A</i>|·|<i>B</i>| = " + A + "·" + B + " = " + (A * B) +
              "</span>. O determinante multiplica-se; não se soma.");
          }
        ];
        return casos[rnd(0, casos.length - 1)]();
      }
    },
    {
      id: "gauss",
      nome: "Próxima operação de Gauss",
      descricao: "Eliminar abaixo do pivô, na ordem certa.",
      gerar: function () {
        var a21 = nao_nulo(-3, 3);
        var m = [[1, rnd(-2, 3), rnd(-2, 3)],
                 [a21, rnd(-2, 3), rnd(-2, 3)],
                 [rnd(-3, 3), rnd(-2, 3), rnd(-2, 3)]];
        var coef = a21 === 1 ? " − ℓ₁" : (a21 === -1 ? " + ℓ₁" : (a21 > 0 ? " − " + a21 + "ℓ₁" : " + " + (-a21) + "ℓ₁"));
        var certo = "ℓ₂ ← ℓ₂" + coef;
        return item("Qual é a operação elementar que faz sentido <em>agora</em>?",
          '<p class="proc-mat">' + mat3(m) + '</p>',
          certo,
          ["ℓ₁ ← ℓ₁ − ℓ₂", "trocar ℓ₂ com ℓ₃", "ℓ₃ ← ℓ₃ + ℓ₂"],
          "O pivô está em (1,1) e vale 1: usa-se a linha 1 para anular a entrada <span class=\"math\">a₂₁ = " + a21 +
          "</span> — <span class=\"math\">" + certo + "</span>. Subtrair «para cima» ou misturar linhas sem pivô não avança a escada.");
      }
    },
    {
      id: "cruz",
      nome: "Produto externo",
      descricao: "u × v em ℝ³, com atenção ao sinal do termo e₂.",
      gerar: function () {
        var u = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)];
        var v = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)];
        var x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        if (x[0] === 0 && x[1] === 0 && x[2] === 0) v[0] += 1; // evita o caso paralelo
        x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        var fmt = function (t) { return "(" + t.join(", ") + ")"; };
        return item("Com <span class=\"math\">u = " + fmt(u) + "</span> e <span class=\"math\">v = " + fmt(v) +
          "</span>, quanto é <span class=\"math\">u × v</span>?",
          "",
          fmt(x),
          [fmt([-x[0], -x[1], -x[2]]), fmt([x[0], -x[1], x[2]]), fmt([x[0], x[2], x[1]])],
          "<span class=\"math\">u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁) = " + fmt(x) + "</span>. " +
          "O termo do meio é o que leva o sinal trocado; e <span class=\"math\">v × u</span> seria o simétrico.");
      }
    },
    {
      id: "interno",
      nome: "Produto interno e ortogonalidade",
      descricao: "u · v, normas e ângulo — a conta que tudo o resto usa.",
      gerar: function () {
        var u = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
        var v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
        var dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
        var fmt = function (t) { return "(" + t.join(", ") + ")"; };
        var soma = u[0] * v[0] - u[1] * v[1] + u[2] * v[2];
        return item("Com <span class=\"math\">u = " + fmt(u) + "</span> e <span class=\"math\">v = " + fmt(v) +
          "</span>, quanto é <span class=\"math\">u · v</span>?",
          "",
          String(dot),
          [String(-dot), String(soma), String(dot + 2)],
          "<span class=\"math\">u · v = " + u[0] + "·" + v[0] + " + " + u[1] + "·" + v[1] + " + " + u[2] + "·" + v[2] +
          " = " + dot + "</span>. Se desse 0, os vetores seriam ortogonais (e o ângulo 90°).");
      }
    }
  ];
})();
