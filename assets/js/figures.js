/* =========================================================
   Figuras do curso — desenhadas por código.
   Cada função devolve HTML com um <figure> e um <svg> inline
   (vetorial: nítido na impressão, adapta-se ao tema claro/escuro
   porque as cores usam currentColor + variáveis CSS).
   ========================================================= */
(function () {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------- primitivas ---------- */

  function L(x1, y1, x2, y2, c) {
    return '<line class="fl ' + (c || "") + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  }

  function A(x1, y1, x2, y2, c) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    var hl = 10, hw = 5.2;
    var bx = x2 - hl * Math.cos(a), by = y2 - hl * Math.sin(a);
    var p1 = (bx - hw * Math.sin(a)).toFixed(1) + "," + (by + hw * Math.cos(a)).toFixed(1);
    var p2 = (bx + hw * Math.sin(a)).toFixed(1) + "," + (by - hw * Math.cos(a)).toFixed(1);
    return '<g class="' + (c || "") + '">' + L(x1, y1, bx, by) +
      '<polygon class="fh" points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '"/></g>';
  }

  function DL(x1, y1, x2, y2, c) {
    return '<line class="fl fl-thin fl-dash ' + (c || "") + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  }

  function T(x, y, s, c, anchor) {
    return '<text class="ft ' + (c || "") + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '">' + s + '</text>';
  }

  function TU(x, y, s, c, anchor) {
    return '<text class="ft ft-ui ' + (c || "") + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '">' + s + '</text>';
  }

  /* subscrito dentro de <text> de SVG (não aceita HTML) */
  function SB(a, b) {
    return a + '<tspan baseline-shift="sub" font-size="0.72em">' + b + "</tspan>";
  }

  function C(cx, cy, r, c) {
    return '<circle class="fl ' + (c || "") + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
  }

  function CFD(cx, cy, r, c) {
    return '<circle class="fc ' + (c || "") + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
  }

  function R(x, y, w, h, c) {
    return '<rect class="fbox ' + (c || "") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/>';
  }

  function POLY(pts, c) {
    return '<polygon class="fl ' + (c || "") + '" points="' + pts.map(function (p) { return p[0] + "," + p[1]; }).join(" ") + '"/>';
  }

  function PATH(d, c) {
    return '<path class="fl ' + (c || "") + '" d="' + d + '"/>';
  }

  function arcPath(cx, cy, r, a0, a1) {
    var x0 = (cx + r * Math.cos(a0)).toFixed(1), y0 = (cy + r * Math.sin(a0)).toFixed(1);
    var x1 = (cx + r * Math.cos(a1)).toFixed(1), y1 = (cy + r * Math.sin(a1)).toFixed(1);
    var large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
    var sweep = a1 > a0 ? 1 : 0;
    return PATH("M" + x0 + "," + y0 + " A" + r + "," + r + " 0 " + large + "," + sweep + " " + x1 + "," + y1, "fl-thin");
  }

  function axes(ox, oy, xlen, ylen) {
    return A(ox, oy, ox + xlen, oy, "c-muted") + A(ox, oy, ox, oy - ylen, "c-muted") +
      T(ox + xlen - 4, oy + 18, "x", "c-muted") + T(ox - 15, oy - ylen + 6, "y", "c-muted");
  }

  function ground(x1, x2, y) {
    var s = L(x1, y, x2, y);
    for (var x = x1 + 8; x < x2; x += 14) s += L(x, y, x - 8, y + 8, "fl-thin");
    return s;
  }

  function dim(x1, y, x2, label, cy) {
    var s = A(x1, y, x2, y, "c-muted") + A(x2, y, x1, y, "c-muted");
    return s + T((x1 + x2) / 2, (cy || y - 8), label, "c-muted");
  }

  function fig(inner, o) {
    o = o || {};
    var cap = o.caption ? '<figcaption class="fig-cap">' + o.caption + "</figcaption>" : "";
    return '<figure class="figura" role="img" aria-label="' + esc(o.alt || o.caption || "Figura") + '">' +
      '<svg viewBox="' + (o.vb || "0 0 420 240") + '" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">' +
      inner + "</svg>" + cap + "</figure>";
  }

  /* ---------- figuras ---------- */

  var FIG = {};

  FIG.componentes = function () {
    var ox = 70, oy = 190, L0 = 195, ang = 35 * Math.PI / 180;
    var ex = ox + L0 * Math.cos(ang), ey = oy - L0 * Math.sin(ang);
    var s = axes(ox, oy, 285, 195);
    s += DL(ex, ey, ex, oy) + DL(ex, ey, ox, ey);
    s += A(ox, oy, ex, oy, "c-teal") + A(ox, oy, ox, ey, "c-rose");
    s += A(ox, oy, ex, ey, "c-accent");
    s += arcPath(ox, oy, 48, 0, -ang);
    s += T(ox + 66, oy - 12, "θ", "c-text");
    s += T((ox + ex) / 2 + 4, oy + 20, SB("F","x"), "c-teal");
    s += T(ox - 24, (oy + ey) / 2, SB("F","y"), "c-rose");
    s += T(ex + 18, ey - 8, "F", "c-accent", "start");
    return fig(s, {
      caption: "Decomposição de <i>F</i> nas componentes ortogonais <i>F</i><sub>x</sub> e <i>F</i><sub>y</sub>.",
      alt: "Vetor F com as componentes Fx e Fy e o ângulo teta"
    });
  };

  FIG.soma = function () {
    var ox = 70, oy = 190;
    var ax = ox + 150 * Math.cos(20 * Math.PI / 180), ay = oy - 150 * Math.sin(20 * Math.PI / 180);
    var bx = ax + 120 * Math.cos(-58 * Math.PI / 180), by = ay - 120 * Math.sin(58 * Math.PI / 180);
    var s = axes(ox, oy, 270, 180);
    s += DL(ax, ay, bx, by) + DL(ox, oy, bx, by);
    s += A(ox, oy, ax, ay, "c-accent");
    s += A(ax, ay, bx, by, "c-teal");
    s += A(ox, oy, bx, by, "c-rose");
    s += T((ox + ax) / 2, (oy + ay) / 2 + 22, "A", "c-accent");
    s += T((ax + bx) / 2 + 16, (ay + by) / 2, "B", "c-teal");
    s += T((ox + bx) / 2 - 14, (oy + by) / 2 + 4, "A+B", "c-rose");
    return fig(s, {
      caption: "Regra do polígono: a resultante vai da origem do primeiro vetor à extremidade do último.",
      alt: "Soma de dois vetores A e B com resultado A mais B"
    });
  };

  FIG.vtGrafico = function () {
    var s = "";
    var X = function (t) { return 70 + t * 38; }, Y = function (v) { return 150 - v * 5; };
    s += '<rect class="ffill c-accent" x="' + X(2) + '" y="' + Y(10) + '" width="' + (X(4) - X(2)) + '" height="' + (Y(0) - Y(10)) + '"/>';
    s += '<rect class="ffill c-rose" x="' + X(4) + '" y="' + Y(0) + '" width="' + (X(5) - X(4)) + '" height="' + (Y(-5) - Y(0)) + '"/>';
    s += A(58, 218, 398, 218, "c-muted") + A(70, 218, 70, 30, "c-muted");
    s += DL(X(0), Y(0), X(8), Y(0), "c-muted");
    [10, 5, -5, -10].forEach(function (v) {
      s += DL(X(0), Y(v), X(8), Y(v), "c-muted");
      s += TU(X(0) - 8, Y(v) + 4, String(v), "c-muted", "end");
    });
    [0, 2, 4, 6, 8].forEach(function (t) { s += TU(X(t), 236, String(t), "c-muted"); });
    s += PATH("M" + X(0) + "," + Y(0) + " L" + X(2) + "," + Y(10) + " L" + X(4) + "," + Y(0) +
      " L" + X(6) + "," + Y(-10) + " L" + X(8) + "," + Y(0), "c-accent");
    s += TU(392, 254, "t (s)", "c-muted", "end");
    s += TU(78, 42, "v (m/s)", "c-muted", "start");
    return fig(s, {
      caption: "Velocidade em função do tempo: a área (com sinal) dá o deslocamento; o declive dá a aceleração.",
      alt: "Gráfico da velocidade em função do tempo com troços lineares entre 0 e 8 segundos"
    });
  };

  FIG.xtGrafico = function () {
    var s = "";
    var X = function (t) { return 80 + t * 70; }, Y = function (x) { return 180 - x * 10; };
    var d = "M" + X(0) + "," + Y(0);
    for (var t = 0.1; t <= 4.001; t += 0.1) {
      var x = 8 * t - 2 * t * t;
      d += " L" + X(t).toFixed(1) + "," + Y(x).toFixed(1);
    }
    s += A(64, 190, 392, 190, "c-muted") + A(80, 190, 80, 50, "c-muted");
    s += PATH(d, "c-accent");
    s += DL(X(2), Y(8), X(2), Y(0), "c-muted") + DL(X(2), Y(8), X(0), Y(8), "c-muted");
    [0, 1, 2, 3, 4].forEach(function (k) { s += TU(X(k), 208, String(k), "c-muted"); });
    s += TU(392, 228, "t (s)", "c-muted", "end");
    s += TU(X(0) - 8, Y(8) + 4, "8", "c-muted", "end");
    s += TU(88, 62, "x (m)", "c-muted", "start");
    s += T(X(2) - 6, Y(8) - 12, "máximo (v = 0)", "c-muted", "middle");
    return fig(s, {
      caption: "Gráfico <i>x</i>(<i>t</i>): parábola com máximo em <i>t</i> = 2 s. O declive da tangente é a velocidade.",
      alt: "Parábola da posição em função do tempo com máximo em t igual a 2 segundos"
    });
  };

  FIG.projetil = function () {
    var ox = 60, oy = 205;
    var s = axes(ox, oy, 300, 175);
    var d = "M" + ox + "," + oy;
    for (var t = 0.05; t <= 1.0; t += 0.05) {
      var x = ox + 280 * t, y = oy - (250 * t - 250 * t * t);
      d += " L" + x.toFixed(1) + "," + y.toFixed(1);
    }
    s += PATH(d, "c-accent");
    s += DL(ox + 140, oy - 62.5, ox + 140, oy);
    s += A(ox, oy, ox + 96, oy, "c-muted");
    s += A(ox, oy, ox, oy - 80, "c-muted");
    s += DL(ox + 96, oy - 80, ox + 96, oy);
    s += DL(ox + 96, oy - 80, ox, oy - 80);
    s += A(ox, oy, ox + 96, oy - 80, "c-teal");
    s += arcPath(ox, oy, 40, 0, -39.8 * Math.PI / 180);
    s += T(ox + 56, oy - 12, "θ", "c-text");
    s += T(ox + 48, oy + 20, SB("v","x"), "c-muted");
    s += T(ox - 10, oy - 42, SB("v","0y"), "c-muted", "end");
    s += T(ox + 104, oy - 84, SB("v","0"), "c-teal", "start");
    s += T(ox + 146, oy - 70, "h", "c-muted", "start");
    s += dim(ox, oy + 26, ox + 280, "R", 0);
    return fig(s, {
      caption: "Lançamento oblíquo: movimento horizontal uniforme e vertical uniformemente variado.",
      alt: "Trajetória parabólica de um projétil com velocidade inicial, altura máxima e alcance"
    });
  };

  FIG.circular = function () {
    var cx = 205, cy = 120, r = 82;
    var s = "";
    s += C(cx, cy, r, "c-muted");
    s += CFD(cx, cy - r, 7, "c-accent");
    s += DL(cx, cy, cx, cy - r, "c-muted");
    s += A(cx + 6, cy - r, cx + 74, cy - r, "c-teal");
    s += A(cx, cy - r + 12, cx, cy - 18, "c-rose");
    s += T(cx + 62, cy - r - 10, "v", "c-teal");
    s += T(cx + 14, cy - r + 60, SB("a","n"), "c-rose", "start");
    s += T(cx - 14, cy - r / 2, "r", "c-muted", "end");
    s += TU(cx, cy + r + 26, "ω = v / r", "c-muted");
    return fig(s, {
      caption: "Movimento circular: a velocidade é tangente à trajetória; a aceleração centrípeta aponta para o centro.",
      alt: "Circunferência com velocidade tangencial e aceleração centrípeta radial"
    });
  };

  FIG.inclinado = function () {
    var x0 = 40, y0 = 205, x1 = 330, y1 = 205, xt = 330, yt = 38;
    var s = "";
    s += POLY([[x0, y0], [x1, y1], [xt, yt]], "c-muted");
    s += '<g transform="translate(190,118.5) rotate(-30)">' + R(-30, -36, 60, 36, "c-accent") + "</g>";
    s += A(181, 103, 181, 157, "c-rose");
    s += A(181, 103, 146, 42, "c-teal");
    s += A(181, 103, 233, 73, "c-amber");
    s += arcPath(x0, y0, 62, 0, -30 * Math.PI / 180);
    s += T(112, 190, "θ = 30º", "c-text");
    s += T(188, 166, "P", "c-rose", "start");
    s += T(138, 34, "N", "c-teal", "end");
    s += T(240, 68, "f", "c-amber", "start");
    return fig(s, {
      caption: "Plano inclinado: o peso decompõe-se em <i>mg</i> sen θ (ao longo do plano) e <i>mg</i> cos θ (perpendicular).",
      alt: "Bloco num plano inclinado de 30 graus com peso, normal e atrito"
    });
  };

  FIG.forcasPerp = function () {
    var ox = 110, oy = 175;
    var s = axes(ox, oy, 230, 140);
    s += A(ox, oy, ox + 180, oy, "c-teal");
    s += A(ox, oy, ox, oy - 120, "c-rose");
    s += A(ox, oy, ox + 180, oy - 120, "c-accent");
    s += DL(ox + 180, oy - 120, ox + 180, oy) + DL(ox + 180, oy - 120, ox, oy - 120);
    s += T(ox + 92, oy + 22, SB("F","2") + " = 6 N", "c-teal");
    s += T(ox - 8, oy - 70, SB("F","1") + " = 4 N", "c-rose", "end");
    s += T(ox + 210, oy - 118, "F", "c-accent", "start");
    return fig(s, {
      caption: "A resultante de duas forças perpendiculares: <i>F</i> = √(F₁² + F₂²).",
      alt: "Duas forças perpendiculares e a resultante diagonal"
    });
  };

  FIG.elevador = function () {
    var s = "";
    s += L(210, 18, 210, 62) + L(170, 18, 250, 18);
    s += R(155, 62, 110, 120, "c-accent");
    s += L(210, 18, 210, 62, "c-muted");
    s += A(210, 168, 210, 96, "c-teal");
    s += A(210, 100, 210, 196, "c-rose");
    s += T(222, 130, "N", "c-teal", "start");
    s += T(222, 172, "P = mg", "c-rose", "start");
    s += TU(210, 216, "a para cima: N = m(g + a)", "c-muted");
    return fig(s, {
      caption: "Elevador: a normal e o peso não formam par ação-reação — ambos atuam sobre o passageiro.",
      alt: "Cabina de elevador com a normal para cima e o peso para baixo"
    });
  };

  FIG.atwood = function () {
    var s = "";
    s += L(210, 14, 210, 34, "c-muted");
    s += C(210, 56, 22, "c-accent") + CFD(210, 56, 4, "c-accent");
    s += L(188, 56, 188, 150, "c-muted") + L(232, 56, 232, 190, "c-muted");
    s += R(166, 150, 44, 36, "c-teal");
    s += R(210, 190, 44, 36, "c-rose");
    s += A(188, 110, 188, 92, "c-muted");
    s += A(232, 120, 232, 102, "c-muted");
    s += T(170, 112, "T", "c-muted", "end");
    s += T(250, 122, "T", "c-muted", "start");
    s += T(188, 208, "m₁", "c-teal");
    s += T(232, 232, "m₂", "c-rose");
    return fig(s, {
      caption: "Máquina de Atwood: um fio ideal e uma roldana ideal ⇒ a mesma tensão dos dois lados.",
      alt: "Roldana com duas massas suspensas e a mesma tensão no fio"
    });
  };

  FIG.mola = function () {
    var s = "";
    s += ground(120, 300, 215);
    var d = "M210,215";
    for (var i = 0; i < 5; i++) {
      d += " L" + (i % 2 === 0 ? 192 : 228) + "," + (211 - i * 10) ;
    }
    s += PATH(d, "c-accent");
    s += L(210, 171, 210, 165, "c-accent");
    s += R(176, 133, 68, 32, "c-teal");
    s += R(176, 101, 68, 32, "c-rose");
    s += T(258, 154, "2 kg", "c-teal", "start");
    s += T(258, 122, "4 kg", "c-rose", "start");
    s += T(160, 200, "k", "c-accent", "end");
    return fig(s, {
      caption: "Dois blocos sobre uma mola vertical: a energia mecânica do sistema (molas + gravidade) conserva-se.",
      alt: "Mola vertical comprimida com dois blocos empilhados"
    });
  };

  FIG.loop = function () {
    var cx = 205, cy = 118, r = 82;
    var s = "";
    s += ground(90, 330, 200);
    s += C(cx, cy, r, "c-muted");
    s += CFD(cx, 200, 8, "c-accent");
    s += DL(cx, cy, cx, cy - r, "c-muted");
    s += A(cx + 8, cy - r, cx + 66, cy - r, "c-teal");
    s += A(cx, cy - r + 10, cx, cy - 6, "c-rose");
    s += T(cx - 12, cy - r / 2, "r", "c-muted", "end");
    s += T(cx + 70, cy - r - 8, "v", "c-teal");
    s += T(cx + 10, cy - r + 44, SB("a","n"), "c-rose", "start");
    s += TU(cx, 226, "no topo: v ≥ √(gr)", "c-muted");
    return fig(s, {
      caption: "Loop vertical: no ponto mais alto, peso e normal apontam ambos para o centro.",
      alt: "Corpo no ponto mais alto de uma circunferência vertical"
    });
  };

  FIG.fxGrafico = function () {
    var s = "";
    var X = function (x) { return 70 + x * 80; }, Y = function (f) { return 190 - f * 12; };
    s += '<rect class="ffill c-accent" x="' + X(0) + '" y="' + Y(8) + '" width="' + (X(2) - X(0)) + '" height="' + (Y(0) - Y(8)) + '"/>';
    s += '<polygon class="ffill c-teal" points="' + X(2) + "," + Y(8) + " " + X(3) + "," + Y(0) + " " + X(2) + "," + Y(0) + '"/>';
    s += A(56, 190, 370, 190, "c-muted") + A(70, 190, 70, 58, "c-muted");
    s += PATH("M" + X(0) + "," + Y(0) + " L" + X(0) + "," + Y(8) + " L" + X(2) + "," + Y(8) + " L" + X(3) + "," + Y(0), "c-accent");
    [0, 1, 2, 3].forEach(function (k) { s += TU(X(k), 208, String(k), "c-muted"); });
    s += TU(364, 208, "x (m)", "c-muted", "end");
    s += TU(X(0) - 8, Y(8) + 4, "8", "c-muted", "end");
    s += TU(78, 66, "F (N)", "c-muted", "start");
    s += TU(X(1), Y(4) + 4, "W₁ = 1,6 J", "c-muted");
    s += T(X(2.55), Y(2.6), "W₂", "c-teal");
    return fig(s, {
      caption: "Trabalho = área sob o gráfico <i>F</i>(<i>x</i>). Retângulo + triângulo = 2,0 J.",
      alt: "Gráfico da força em função da posição com áreas retangular e triangular"
    });
  };

  FIG.choque = function () {
    var s = "";
    s += DL(210, 20, 210, 220, "c-muted");
    s += TU(105, 28, "antes", "c-muted") + TU(315, 28, "depois", "c-muted");
    s += CFD(85, 120, 18, "c-accent") + CFD(150, 120, 13, "c-teal");
    s += A(105, 96, 165, 96, "c-accent");
    s += A(137, 148, 97, 148, "c-teal");
    s += T(78, 168, "m₁ v₁", "c-accent");
    s += T(160, 168, "m₂ v₂", "c-teal");
    s += CFD(275, 120, 18, "c-accent") + CFD(340, 120, 13, "c-teal");
    s += A(295, 96, 355, 96, "c-accent");
    s += A(360, 148, 320, 148, "c-teal");
    s += T(268, 168, "v₁f", "c-accent");
    s += T(350, 168, "v₂f", "c-teal");
    s += TU(210, 236, "p₁ + p₂ = constante", "c-muted");
    return fig(s, {
      caption: "Colisão a uma dimensão: a quantidade de movimento total antes é igual à de depois.",
      alt: "Duas esferas antes e depois de uma colisão"
    });
  };

  FIG.impulsoTri = function () {
    var s = "";
    var X = function (t) { return 70 + t * 3500; }, Y = function (f) { return 190 - f * 0.275; };
    s += A(56, 190, 370, 190, "c-muted") + A(70, 190, 70, 58, "c-muted");
    s += PATH("M" + X(0) + "," + Y(0) + " L" + X(0.05) + "," + Y(400) + " L" + X(0.08) + "," + Y(0), "c-accent");
    s += DL(X(0.05), Y(400), X(0.05), Y(0), "c-muted");
    s += TU(X(0.05) + 6, Y(400) - 8, "F máx", "c-muted", "start");
    s += TU(X(0.04), 208, "Δt = 0,08 s", "c-muted");
    s += TU(X(0.065), Y(120), "área = I", "c-muted");
    s += TU(78, 66, "F (N)", "c-muted", "start");
    s += TU(364, 208, "t (s)", "c-muted", "end");
    return fig(s, {
      caption: "Impulso = área sob <i>F</i>(<i>t</i>). Para um triângulo, <i>I</i> = ½ · base · altura.",
      alt: "Gráfico triangular da força em função do tempo"
    });
  };

  FIG.barra = function () {
    var s = "";
    s += POLY([[90, 150], [80, 176], [100, 176]], "c-muted");
    s += L(90, 150, 370, 150, "c-text");
    s += C(185, 150, 12, "c-teal") + CFD(185, 150, 12, "c-teal");
    s += C(345, 150, 16, "c-rose") + CFD(345, 150, 16, "c-rose");
    s += T(185, 118, "m", "c-teal");
    s += T(345, 108, "2m", "c-rose");
    s += dim(90, 190, 185, "b", 184);
    s += dim(90, 212, 345, "3b", 206);
    s += T(74, 146, "O", "c-muted", "end");
    s += '<g class="c-accent">' + PATH("M120,128 A44,44 0 0,1 168,124", "fl-thin") + A(168, 124, 176, 126.5, "c-accent") + "</g>";
    s += T(146, 112, "α", "c-accent");
    return fig(s, {
      caption: "Barra horizontal articulada em O: o momento total é 7<i>mgb</i> e <i>I</i> = 19<i>mb</i>².",
      alt: "Barra horizontal com duas massas a distâncias b e 3b do ponto fixo"
    });
  };

  FIG.roldanaDupla = function () {
    var s = "";
    s += L(210, 12, 210, 33, "c-muted");
    s += C(210, 95, 62, "c-accent") + C(210, 95, 26, "c-accent") + CFD(210, 95, 4, "c-accent");
    s += L(148, 95, 148, 172, "c-muted") + L(236, 95, 236, 166, "c-muted");
    s += R(124, 172, 48, 38, "c-teal") + R(212, 166, 48, 34, "c-rose");
    s += L(210, 95, 272, 95, "c-muted");
    s += L(210, 95, 184, 95, "c-text");
    s += T(180, 88, SB("r", "2"), "c-text", "end");
    s += T(278, 88, SB("r", "1"), "c-muted", "start");
    s += T(148, 228, "2,0 kg", "c-teal");
    s += T(236, 216, "1,8 kg", "c-rose");
    s += TU(406, 34, "I = 1,70 kg·m²", "c-muted", "end");
    return fig(s, {
      caption: "Roldanas solidárias de raios diferentes: o mesmo α, acelerações lineares diferentes (<i>a</i> = α<i>r</i>).",
      alt: "Roldana dupla com dois raios e duas massas suspensas"
    });
  };

  FIG.discoForca = function () {
    var s = "";
    s += C(200, 122, 78, "c-accent") + CFD(200, 122, 4, "c-accent");
    s += L(200, 122, 200, 44, "c-muted");
    s += A(200, 44, 300, 44, "c-teal");
    s += T(200 - 10, 86, "R", "c-muted", "end");
    s += T(304, 40, "F", "c-teal", "start");
    s += '<g class="c-muted">' + PATH("M168,96 A70,70 0 0,1 174,62", "fl-thin") + "</g>";
    s += T(200, 214, "I = ½MR²", "c-muted");
    return fig(s, {
      caption: "Força tangencial na periferia: τ = <i>FR</i> e α = τ/<i>I</i>.",
      alt: "Disco com força tangencial aplicada na periferia"
    });
  };

  FIG.rolamento = function () {
    var s = "";
    s += POLY([[40, 205], [360, 205], [360, 92]], "c-muted");
    s += '<g transform="translate(200,146) rotate(-19)">' +
      '<circle class="fl c-accent" cx="0" cy="-16" r="16"/><circle class="fl fl-thin c-accent" cx="0" cy="-16" r="5"/>' +
      '<line class="fl fl-thin c-accent" x1="0" y1="-16" x2="0" y2="-30"/>' +
      "</g>";
    s += A(215, 137, 300, 108, "c-teal");
    s += T(302, 100, "v", "c-teal", "start");
    s += '<g class="c-rose">' + PATH("M186,104 A22,22 0 0,0 210,96", "fl-thin") + A(210, 96, 212, 104, "c-rose") + "</g>";
    s += T(172, 92, "ω", "c-rose", "end");
    s += T(96, 196, "θ", "c-text");
    s += arcPath(40, 205, 60, 0, -19 * Math.PI / 180);
    return fig(s, {
      caption: "Rolamento sem deslizar: <i>v</i><sub>CM</sub> = ω<i>R</i>. O atrito estático não realiza trabalho.",
      alt: "Esfera a rolar num plano inclinado com velocidade do centro e velocidade angular"
    });
  };

  /* ---------- cenas para o treino de diagramas de corpo livre ----------
     Sem setas de força: a cena mostra só a situação, não a resposta. */

  FIG.cenaMesa = function () {
    var s = ground(40, 380, 190);
    s += R(165, 130, 90, 60, "c-accent");
    return fig(s, {
      caption: "Bloco sobre uma mesa horizontal.",
      alt: "Bloco parado sobre uma mesa horizontal"
    });
  };

  FIG.cenaRampa = function () {
    var s = POLY([[40, 205], [330, 205], [330, 38]], "c-muted");
    s += '<g transform="translate(190,118.5) rotate(-30)">' + R(-38, -46, 76, 46, "c-accent") + "</g>";
    s += arcPath(40, 205, 62, 0, -30 * Math.PI / 180);
    s += T(112, 190, "θ = 30º", "c-text");
    return fig(s, {
      caption: "Bloco num plano inclinado de 30º.",
      alt: "Bloco sobre um plano inclinado de 30 graus"
    });
  };

  FIG.cenaSuspenso = function () {
    var s = L(60, 40, 360, 40, "c-muted");
    for (var x = 70; x < 360; x += 18) s += L(x, 40, x - 9, 50, "fl-thin");
    s += L(210, 40, 210, 120, "c-muted");
    s += R(175, 120, 70, 56, "c-accent");
    return fig(s, {
      caption: "Bloco suspenso por um fio ideal.",
      alt: "Bloco pendurado de um teto por um fio"
    });
  };

  FIG.cenaLoop = function () {
    var s = ground(40, 380, 215);
    s += C(210, 120, 95, "c-muted");
    s += CFD(210, 25, 13, "c-accent");
    return fig(s, {
      caption: "Bola no ponto mais alto de um loop vertical.",
      alt: "Bola no topo de uma circunferência vertical"
    });
  };

  FIG.cenaPendulo = function () {
    var s = L(60, 40, 360, 40, "c-muted");
    for (var x = 70; x < 360; x += 18) s += L(x, 40, x - 9, 50, "fl-thin");
    s += DL(210, 40, 210, 200, "c-muted");
    s += L(210, 40, 275, 153, "c-muted");
    s += CFD(275, 153, 13, "c-accent");
    s += '<ellipse class="fl fl-thin fl-dash c-muted" cx="210" cy="153" rx="65" ry="22"/>';
    s += arcPath(210, 40, 52, Math.PI / 2, Math.PI / 2 - 30 * Math.PI / 180);
    s += T(230, 90, "θ", "c-text");
    return fig(s, {
      caption: "Pêndulo cónico: a bola descreve um círculo horizontal.",
      alt: "Bola presa a um fio a girar num círculo horizontal"
    });
  };

  FIG.cenaCurva = function () {
    var s = C(210, 120, 95, "c-muted");
    s += DL(210, 120, 305, 120, "c-muted");
    s += T(258, 112, "r", "c-muted");
    s += '<g transform="translate(305,120) rotate(90)">' + R(-15, -9, 30, 18, "c-accent") + "</g>";
    s += CFD(210, 120, 3, "c-muted");
    return fig(s, {
      caption: "Vista de cima: carro a percorrer uma curva de raio r.",
      alt: "Carro numa curva circular vista de cima, com o raio assinalado"
    });
  };

  FIG.cenaDoisBlocos = function () {
    var s = ground(40, 380, 190);
    s += R(110, 142, 64, 48, "c-accent");
    s += R(238, 142, 64, 48, "c-accent");
    s += L(174, 166, 238, 166, "c-muted");
    s += A(302, 166, 362, 166, "c-rose");
    s += T(372, 171, "F", "c-rose", "start");
    return fig(s, {
      caption: "Dois blocos ligados por um fio; a força F é aplicada ao bloco da frente.",
      alt: "Dois blocos numa mesa ligados por um fio, com força aplicada ao bloco da frente"
    });
  };

  /* ---------- gráficos para o treino (sem legenda que revele a resposta) ---------- */

  FIG.grV1 = function () {
    var X = function (t) { return 70 + t * 40; }, Y = function (v) { return 160 - v * 10; };
    var s = A(58, 200, 398, 200, "c-muted") + A(70, 200, 70, 40, "c-muted");
    s += DL(X(0), Y(0), X(8), Y(0), "c-muted");
    [4, 8].forEach(function (v) { s += TU(X(0) - 10, Y(v) + 4, String(v), "c-muted", "end"); });
    [0, 2, 4, 6, 8].forEach(function (t) { s += TU(X(t), 218, String(t), "c-muted"); });
    s += PATH("M" + X(0) + "," + Y(0) + " L" + X(4) + "," + Y(8) + " L" + X(8) + "," + Y(8), "c-accent");
    s += TU(390, 236, "t (s)", "c-muted", "end");
    s += TU(80, 52, "v (m/s)", "c-muted", "start");
    return fig(s, {
      caption: "Velocidade em função do tempo.",
      alt: "Gráfico de v em função de t: sobe linearmente até 8 m/s em 4 s e mantém-se"
    });
  };

  FIG.grV2 = function () {
    var X = function (t) { return 70 + t * 40; }, Y = function (v) { return 130 - v * 6; };
    var s = A(58, 200, 398, 200, "c-muted") + A(70, 200, 70, 40, "c-muted");
    s += DL(X(0), Y(0), X(8), Y(0), "c-muted");
    s += DL(X(0), Y(10), X(8), Y(10), "c-muted") + DL(X(0), Y(-10), X(8), Y(-10), "c-muted");
    s += TU(X(0) - 10, Y(10) + 4, "10", "c-muted", "end");
    s += TU(X(0) - 10, Y(-10) + 4, "-10", "c-muted", "end");
    [0, 2, 4, 6, 8].forEach(function (t) { s += TU(X(t), 232, String(t), "c-muted"); });
    s += PATH("M" + X(0) + "," + Y(0) + " L" + X(2) + "," + Y(10) + " L" + X(4) + "," + Y(0) +
      " L" + X(6) + "," + Y(-10) + " L" + X(8) + "," + Y(0), "c-accent");
    s += TU(390, 250, "t (s)", "c-muted", "end");
    s += TU(80, 52, "v (m/s)", "c-muted", "start");
    return fig(s, {
      caption: "Velocidade em função do tempo.",
      alt: "Gráfico de v em função de t com troços lineares: 0 a 10, 10 a 0, 0 a -10 e -10 a 0"
    });
  };

  FIG.grX1 = function () {
    var X = function (t) { return 80 + t * 70; }, Y = function (x) { return 180 - x * 10; };
    var d = "M" + X(0) + "," + Y(0);
    for (var t = 0.1; t <= 4.001; t += 0.1) d += " L" + X(t).toFixed(1) + "," + Y(8 * t - 2 * t * t).toFixed(1);
    var s = A(64, 190, 392, 190, "c-muted") + A(80, 190, 80, 50, "c-muted");
    s += PATH(d, "c-accent");
    [0, 1, 2, 3, 4].forEach(function (k) { s += TU(X(k), 208, String(k), "c-muted"); });
    s += TU(X(0) - 10, Y(0) + 4, "0", "c-muted", "end");
    s += TU(X(0) - 10, Y(8) + 4, "8", "c-muted", "end");
    s += TU(392, 228, "t (s)", "c-muted", "end");
    s += TU(88, 62, "x (m)", "c-muted", "start");
    return fig(s, {
      caption: "Posição em função do tempo.",
      alt: "Gráfico de x em função de t: parábola com máximo em t igual a 2 segundos"
    });
  };

  FIG.grA1 = function () {
    var X = function (t) { return 70 + t * 45; }, Y = function (a) { return 130 - a * 12; };
    var s = A(58, 200, 380, 200, "c-muted") + A(70, 200, 70, 40, "c-muted");
    s += DL(X(0), Y(0), X(6), Y(0), "c-muted");
    s += TU(X(0) - 10, Y(2) + 4, "2", "c-muted", "end");
    s += TU(X(0) - 10, Y(-4) + 4, "-4", "c-muted", "end");
    [0, 3, 6].forEach(function (t) { s += TU(X(t), 218, String(t), "c-muted"); });
    s += DL(X(3), Y(2), X(3), Y(-4), "c-muted");
    s += PATH("M" + X(0) + "," + Y(2) + " L" + X(3) + "," + Y(2), "c-accent");
    s += PATH("M" + X(3) + "," + Y(-4) + " L" + X(6) + "," + Y(-4), "c-accent");
    s += TU(370, 236, "t (s)", "c-muted", "end");
    s += TU(80, 52, "a (m/s²)", "c-muted", "start");
    return fig(s, {
      caption: "Aceleração em função do tempo.",
      alt: "Gráfico de a em função de t: 2 m/s2 até 3 s e -4 m/s2 até 6 s"
    });
  };

  /* ---------- Álgebra Linear ---------- */

  FIG.autovetores = function () {
    var ox = 150, oy = 190;
    var s = A(ox, oy, ox + 290, oy, "c-muted") + A(ox, oy, ox, oy - 165, "c-muted");
    s += TU(ox + 286, oy + 18, "x", "c-muted", "end") + TU(ox - 12, oy - 160, "y", "c-muted", "start");
    // v próprio com λ = 2
    s += DL(ox, oy, ox + 50, oy - 70, "c-accent");
    s += A(ox, oy, ox + 100, oy - 140, "c-accent");
    s += T(ox + 46, oy - 76, "v", "c-accent");
    s += T(ox + 108, oy - 142, "Av = 2v", "c-accent", "start");
    // w próprio com λ = 1/2
    s += A(ox, oy, ox + 150, oy - 35, "c-teal");
    s += A(ox, oy, ox + 75, oy - 18, "c-teal");
    s += T(ox + 156, oy - 44, "w", "c-teal", "start");
    s += T(ox + 80, oy - 34, "Aw = ½w", "c-teal", "start");
    // u muda de direção
    s += A(ox, oy, ox - 60, oy - 70, "c-rose");
    s += A(ox, oy, ox - 95, oy - 20, "c-rose");
    s += T(ox - 66, oy - 74, "u", "c-rose", "end");
    s += T(ox - 100, oy - 18, "Au", "c-rose", "end");
    return fig(s, {
      caption: "Um vetor próprio mantém a direção: <i>Av</i> = λ<i>v</i>. <i>v</i> e <i>w</i> são próprios " +
        "(λ = 2 e λ = ½ — só o comprimento muda); <i>u</i> não é próprio porque <i>Au</i> tem outra direção.",
      alt: "Dois vetores próprios v e w que mantêm a direção ao serem transformados, e um vetor u que muda de direção",
      vb: "0 0 460 240"
    });
  };

  FIG.retaPlano = function () {
    // plano em perspetiva
    var s = POLY([[40, 170], [200, 130], [370, 165], [210, 205]], "c-muted");
    var cx = 210, cy = 168;
    var vx = 120, vy = -44;
    var ln = 150 / Math.sqrt(vx * vx + vy * vy);
    // reta r, com o diretor v a partir do ponto de interseção
    s += A(cx - vx * ln, cy - vy * ln, cx + vx * ln, cy + vy * ln, "c-accent");
    s += T(cx + vx * ln + 10, cy + vy * ln, "r", "c-accent", "start");
    var vl = 78 / Math.sqrt(vx * vx + vy * vy);
    s += A(cx, cy, cx + vx * vl, cy + vy * vl, "c-teal");
    s += T(cx + vx * vl + 10, cy + vy * vl + 14, "v", "c-teal", "start");
    // normal
    s += A(cx, cy, cx, cy - 108, "c-rose");
    s += T(cx + 10, cy - 102, "n", "c-rose", "start");
    // ângulo entre n e v
    s += arcPath(cx, cy, 48, -Math.PI / 2, Math.atan2(vy, vx));
    s += T(cx + 38, cy - 52, "α", "c-text");
    return fig(s, {
      caption: "O plano tem <b>normal</b> <i>n</i>; a reta tem <b>diretor</b> <i>v</i>. O ângulo α entre <i>v</i> e " +
        "<i>n</i> não é o ângulo da reta com o plano: esse é 90° − α. Por isso <span class=\"math\">sen θ = |cos α| = " +
        "|v · n| / (‖v‖‖n‖)</span>.",
      alt: "Plano com vetor normal n, reta r com vetor diretor v e o ângulo alfa entre v e n",
      vb: "0 0 400 240"
    });
  };

  FIG.conicas = function () {
    var s = "";
    function eixo(x, y) {
      return DL(x - 44, y, x + 44, y, "c-muted") + DL(x, y - 44, x, y + 44, "c-muted");
    }
    // circunferência
    s += eixo(60, 80) + '<circle class="fl c-accent" cx="60" cy="80" r="30"/>';
    s += TU(60, 146, "circunferência", "c-muted");
    // elipse
    s += eixo(180, 80) + '<ellipse class="fl c-accent" cx="180" cy="80" rx="38" ry="22"/>';
    s += TU(180, 146, "elipse", "c-muted");
    // hipérbole
    s += eixo(300, 80);
    s += PATH("M 336,32 Q 300,80 336,128", "c-accent");
    s += PATH("M 264,32 Q 300,80 264,128", "c-accent");
    s += TU(300, 146, "hipérbole", "c-muted");
    // parábola
    s += eixo(420, 80);
    s += PATH("M 388,116 Q 420,32 452,116", "c-accent");
    s += TU(420, 146, "parábola", "c-muted");
    return fig(s, {
      caption: "As quatro cónicas na forma canónica. Identificam-se pelos coeficientes de <i>x</i>² e <i>y</i>²: " +
        "iguais → circunferência; diferentes com o mesmo sinal → elipse; sinais opostos → hipérbole; " +
        "só uma ao quadrado → parábola.",
      alt: "Quatro gráficos: circunferência, elipse, hipérbole e parábola",
      vb: "0 0 480 165"
    });
  };

  window.FIG = FIG;
})();
