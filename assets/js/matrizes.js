/* Notação de matrizes em HTML (sem MathJax).
   Uso nos dados: MAT([["1","2"],["0","1"]])  →  matriz com parênteses retos.
   Nas linhas, o marcador "|" desenha a barra da matriz ampliada. */

window.MAT = function (rows, opt) {
  opt = opt || {};
  var html = rows.map(function (r) {
    return '<span class="mx-row">' + r.map(function (c) {
      if (c === "|") return '<span class="mx-bar" aria-hidden="true"></span>';
      return '<span class="mx-c">' + c + '</span>';
    }).join("") + '</span>';
  }).join("");
  return '<span class="mat' + (opt.cls ? " " + opt.cls : "") + '">' + html + '</span>';
};

window.MATV = function (cells) {
  return window.MAT(cells.map(function (c) { return [c]; }), { cls: "mat-v" });
};

/* Sistema de equações alinhado, com chaveta à esquerda.
   Uso: SYS([["x₁", "+ x₂", "= 2"], ["x₁", "+ x₃", "= 2"]]) */
window.SYS = function (rows) {
  var html = rows.map(function (r) {
    return '<span class="sys-row">' + r.map(function (c) {
      return '<span class="sys-c">' + c + '</span>';
    }).join("") + '</span>';
  }).join("");
  return '<span class="sys">' + html + '</span>';
};
