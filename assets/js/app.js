/* =========================================================
   Fundamentos de Física — motor da aplicação
   Sem dependências. Funciona a partir de file://
   ========================================================= */
(function () {
  "use strict";

  var STORE_KEY = "ff-tutor-progress-v1";
  var THEME_KEY = "ff-tutor-theme";

  /* ---------------------------------------------------------
     Dados
     --------------------------------------------------------- */

  var CURSO = window.CURSO || [];

  var flat = [];
  CURSO.forEach(function (mod) {
    (mod.capitulos || []).forEach(function (cap, idx) {
      flat.push({ mod: mod, cap: cap, index: flat.length, idxInMod: idx });
    });
  });

  var byId = {};
  flat.forEach(function (e) { byId[e.cap.id] = e; });

  function exId(capId, i) { return capId + "::" + i; }

  var TOTAL_EX = flat.reduce(function (n, e) { return n + (e.cap.exercicios || []).length; }, 0);
  var TOTAL_FORMULAS = flat.reduce(function (n, e) { return n + (e.cap.formulas || []).length; }, 0);

  /* ---------------------------------------------------------
     Progresso
     --------------------------------------------------------- */

  var progress = loadProgress();

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }

  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* modo privado */ }
  }

  function isDone(capId, i) { return progress[exId(capId, i)] === true; }

  function chapterDone(cap) {
    var exs = cap.exercicios || [];
    if (!exs.length) return 0;
    var n = 0;
    for (var i = 0; i < exs.length; i++) if (isDone(cap.id, i)) n++;
    return n;
  }

  function moduleDone(mod) {
    var total = 0, done = 0;
    (mod.capitulos || []).forEach(function (cap) {
      total += (cap.exercicios || []).length;
      done += chapterDone(cap);
    });
    return { total: total, done: done };
  }

  function globalDone() {
    var done = 0;
    flat.forEach(function (e) { done += chapterDone(e.cap); });
    return done;
  }

  /* ---------------------------------------------------------
     Utilitários
     --------------------------------------------------------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripHtml(html) {
    var d = document.createElement("div");
    d.innerHTML = String(html || "");
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }

  function el(id) { return document.getElementById(id); }

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function slug(s) {
    return String(s).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  function levelClass(nivel) {
    var n = (nivel || "").toLowerCase();
    if (n.indexOf("bás") === 0 || n.indexOf("bas") === 0) return "basico";
    if (n.indexOf("avan") === 0 || n.indexOf("dif") === 0) return "avancado";
    return "intermedio";
  }

  /* ---------------------------------------------------------
     Tema
     --------------------------------------------------------- */

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    var dark = saved ? saved === "dark"
      : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "dark" : "light");
  }

  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var btn = el("btn-theme");
    if (btn) {
      btn.textContent = t === "dark" ? "☀" : "◐";
      btn.setAttribute("aria-label", t === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro");
    }
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
  }

  function toggleTheme() {
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  }

  /* ---------------------------------------------------------
     Índice lateral
     --------------------------------------------------------- */

  var expanded = {};
  CURSO.forEach(function (m) { expanded[m.id] = true; });

  function renderNav() {
    var nav = el("indice-nav");
    if (!nav) return;
    var html = CURSO.map(function (mod) {
      var st = moduleDone(mod);
      var countCls = st.total && st.done === st.total ? "mod-count is-done" : "mod-count";
      var items = (mod.capitulos || []).map(function (cap) {
        var exs = (cap.exercicios || []).length;
        var done = chapterDone(cap);
        var dot = exs && done === exs ? '<span class="done-dot" aria-label="completo"></span>' : "";
        return '<li><a href="#/capitulo/' + cap.id + '" data-cap="' + cap.id + '">' +
          '<span class="num">' + esc(cap.numero) + '</span>' +
          '<span class="ct">' + esc(cap.titulo) + '</span>' + dot + '</a></li>';
      }).join("");

      return '<div class="mod-group">' +
        '<button class="mod-toggle" aria-expanded="' + (expanded[mod.id] ? "true" : "false") +
        '" data-mod="' + mod.id + '">' +
        '<span class="mod-icon" aria-hidden="true">' + (mod.icone || "•") + '</span>' +
        '<span>' + esc(mod.titulo) + '</span>' +
        '<span class="' + countCls + '">' + (st.total ? st.done + "/" + st.total : "—") + '</span>' +
        '<span class="chev" aria-hidden="true">▾</span>' +
        '</button>' +
        '<ul class="mod-chapters"' + (expanded[mod.id] ? "" : " hidden") + '>' + items + '</ul>' +
        '</div>';
    }).join("");

    nav.innerHTML = html;

    qsa(".mod-toggle", nav).forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-mod");
        expanded[id] = !expanded[id];
        b.setAttribute("aria-expanded", expanded[id] ? "true" : "false");
        var ul = b.nextElementSibling;
        if (ul) ul.hidden = !expanded[id];
      });
    });
  }

  function updateProgressUI() {
    var g = globalDone();
    var bar = el("global-bar"), label = el("global-label");
    if (bar) bar.style.width = pct(g, TOTAL_EX) + "%";
    if (label) label.textContent = pct(g, TOTAL_EX) + "%";
    qsa("#indice-nav a[data-cap]").forEach(function (a) {
      var e = byId[a.getAttribute("data-cap")];
      var dot = qs(".done-dot", a);
      if (!e) return;
      var exs = (e.cap.exercicios || []).length;
      var complete = exs && chapterDone(e.cap) === exs;
      if (complete && !dot) {
        var s = document.createElement("span");
        s.className = "done-dot";
        s.setAttribute("aria-label", "completo");
        a.appendChild(s);
      } else if (!complete && dot) {
        dot.remove();
      }
    });
  }

  function setActiveNav(capId) {
    qsa("#indice-nav a[data-cap]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-cap") === capId);
    });
    var e = byId[capId];
    if (e && !expanded[e.mod.id]) {
      expanded[e.mod.id] = true;
      var btn = qs('.mod-toggle[data-mod="' + e.mod.id + '"]');
      if (btn) {
        btn.setAttribute("aria-expanded", "true");
        btn.nextElementSibling.hidden = false;
      }
    }
  }

  /* ---------------------------------------------------------
     Vista: página inicial (índice)
     --------------------------------------------------------- */

  function viewHome() {
    var cards = CURSO.map(function (mod) {
      var st = moduleDone(mod);
      var items = (mod.capitulos || []).map(function (cap) {
        var exs = (cap.exercicios || []).length;
        var done = chapterDone(cap);
        var status = exs && done === exs ? '<span class="status">✓ completo</span>'
          : exs ? '<span class="status" style="color:var(--muted)">' + done + "/" + exs + '</span>' : "";
        return '<li><a href="#/capitulo/' + cap.id + '">' +
          '<span class="num">' + esc(cap.numero) + '</span>' +
          '<span><span>' + esc(cap.titulo) + '</span><span class="desc">' + esc(cap.resumo || "") + '</span></span>' +
          status + '</a></li>';
      }).join("");

      return '<section class="module-card">' +
        '<div class="module-head">' +
        '<div class="module-ico" aria-hidden="true">' + (mod.icone || "•") + '</div>' +
        '<div><h2>Módulo ' + esc(mod.numero) + ' — ' + esc(mod.titulo) + '</h2>' +
        '<p>' + esc(mod.subtitulo || "") + '</p></div>' +
        '</div>' +
        '<ul class="chapter-list">' + items + '</ul>' +
        '<div class="module-foot">' +
        '<div class="mini-bar"><span style="width:' + pct(st.done, st.total) + '%"></span></div>' +
        '<span>' + st.done + '/' + st.total + ' exercícios</span>' +
        '</div></section>';
    }).join("");

    return '<div class="hero">' +
      '<h1>Fundamentos de Física</h1>' +
      '<p>Lições curtas, formulário essencial e problemas com resolução passo a passo. ' +
      'Cada capítulo segue sempre a mesma ordem: <strong>explicação → fórmulas → exemplos resolvidos → problemas</strong>.</p>' +
      '<div class="hero-stats">' +
      '<div><b>' + CURSO.length + '</b><span>módulos</span></div>' +
      '<div><b>' + flat.length + '</b><span>capítulos</span></div>' +
      '<div><b>' + TOTAL_EX + '</b><span>problemas</span></div>' +
      '<div><b>' + TOTAL_FORMULAS + '</b><span>fórmulas</span></div>' +
      '</div></div>' +

      '<div class="callout key"><span class="ci" aria-hidden="true">〽</span><div>' +
      '<p><strong>Como usar.</strong> Escolhe um capítulo no índice, lê a explicação e as fórmulas, ' +
      'acompanha o exemplo resolvido e tenta os problemas <em>antes</em> de revelar a solução. ' +
      'Marca como resolvido para acompanhar o progresso.</p></div></div>' +

      '<h2>Índice do curso</h2>' + cards +
      '<p style="margin-top:22px;color:var(--muted);font-size:13px">' +
      'Estás a ver o índice completo. Também podes usar o <a href="#/formulario">formulário global</a> ou a pesquisa no topo.</p>';
  }

  /* ---------------------------------------------------------
     Vista: capítulo
     --------------------------------------------------------- */

  function formulaRow(f) {
    return '<div class="formula-row">' +
      '<div><div class="f-name">' + f.nome + '</div>' +
      (f.onde ? '<div class="f-if">' + f.onde + '</div>' : "") + '</div>' +
      '<div class="f-expr math">' + f.expr + '</div>' +
      '</div>';
  }

  function renderExample(ex, i) {
    var steps = (ex.passos || []).map(function (s) { return "<li>" + s + "</li>"; }).join("");
    return '<div class="example">' +
      '<div class="example-head"><span class="tag">Exemplo ' + (i + 1) + '</span>' +
      '<h4>' + esc(ex.titulo || "Problema resolvido") + '</h4></div>' +
      '<div class="statement">' + ex.enunciado + '</div>' +
      (ex.figura || "") +
      (steps ? '<ol class="steps">' + steps + '</ol>' : "") +
      (ex.resultado ? '<div class="result-line"><b>Resultado</b><span>' + ex.resultado + '</span></div>' : "") +
      '</div>';
  }

  function renderExercise(cap, ex, i) {
    var key = exId(cap.id, i);
    var solved = isDone(cap.id, i);
    var anchor = "ex-" + cap.id + "-" + i;
    return '<article class="exercise' + (solved ? " is-solved" : "") + '" id="' + anchor + '" data-key="' + key + '">' +
      '<div class="exercise-head">' +
      '<span class="exercise-num">' + (i + 1) + '</span>' +
      '<span class="badge ' + levelClass(ex.nivel) + '">' + esc(ex.nivel || "Intermédio") + '</span>' +
      (ex.fonte ? '<span class="exercise-source">' + esc(ex.fonte) + '</span>' : "") +
      '</div>' +
      '<div class="exercise-body">' + ex.enunciado + '</div>' +
      (ex.figura || "") +
      '<div class="exercise-actions">' +
      '<button class="btn btn-primary js-reveal" aria-expanded="false" aria-controls="' + anchor + '-sol">' +
      '<span class="ico" aria-hidden="true">👁</span><span class="lbl">Revelar solução</span></button>' +
      '<button class="btn btn-solved js-solved" aria-pressed="' + (solved ? "true" : "false") + '">' +
      '<span class="ico" aria-hidden="true">' + (solved ? "✓" : "○") + '</span>' +
      '<span class="lbl">' + (solved ? "Resolvido" : "Marcar como resolvido") + '</span></button>' +
      '</div>' +
      '<div class="solution" id="' + anchor + '-sol" hidden>' +
      '<div class="sol-head"><span aria-hidden="true">✔</span> Resolução</div>' +
      ex.solucao +
      '</div></article>';
  }

  function viewChapter(entry, anchor) {
    var mod = entry.mod, cap = entry.cap;
    var exs = cap.exercicios || [];

    var tocLinks =
      '<li><a href="#explicacao">Explicação</a></li>' +
      (cap.formulas && cap.formulas.length ? '<li><a href="#formulas">Fórmulas</a></li>' : "") +
      (cap.exemplos && cap.exemplos.length ? '<li><a href="#exemplos">Exemplos</a></li>' : "") +
      (exs.length ? '<li><a href="#exercicios">Problemas (' + exs.length + ')</a></li>' : "");

    var secoes = (cap.secoes || []).map(function (s, i) {
      return '<div class="section-block" id="sec-' + i + '">' +
        (s.titulo ? "<h3>" + s.titulo + "</h3>" : "") + s.html + (s.figura || '') + '</div>';
    }).join("");

    var formulas = (cap.formulas && cap.formulas.length)
      ? '<h2 id="formulas">Fórmulas úteis</h2>' +
        '<div class="formula-box"><div class="fb-head"><span aria-hidden="true">∑</span> Formulário do capítulo</div>' +
        cap.formulas.map(formulaRow).join("") + '</div>'
      : "";

    var exemplos = (cap.exemplos && cap.exemplos.length)
      ? '<h2 id="exemplos">Exemplos resolvidos</h2>' + cap.exemplos.map(renderExample).join("")
      : "";

    var exercises = exs.length
      ? '<div class="exercises-head"><h2 id="exercicios">Problemas para resolver</h2>' +
        '<span class="exercises-progress" id="cap-progress">' + chapterDone(cap) + ' de ' + exs.length + ' resolvidos</span></div>' +
        '<p style="color:var(--muted);font-size:13.5px;margin-top:0">' +
        'Tenta resolver no papel antes de revelar a solução. Se te bloqueares, abre só o primeiro passo mentalmente e tenta outra vez.</p>' +
        exs.map(function (ex, i) { return renderExercise(cap, ex, i); }).join("")
      : "";

    var prev = flat[entry.index - 1];
    var next = flat[entry.index + 1];
    var pager = '<nav class="pager" aria-label="Navegação entre capítulos">' +
      (prev ? '<a href="#/capitulo/' + prev.cap.id + '"><span class="dir">← Anterior</span>' +
        '<span class="t">' + esc(prev.cap.numero + " " + prev.cap.titulo) + '</span></a>'
        : '<a href="#/indice"><span class="dir">← Anterior</span><span class="t">Índice</span></a>') +
      (next ? '<a class="next" href="#/capitulo/' + next.cap.id + '"><span class="dir">Próximo →</span>' +
        '<span class="t">' + esc(next.cap.numero + " " + next.cap.titulo) + '</span></a>' : "") +
      '</nav>';

    return '<div class="chapter-head">' +
      '<div class="page-eyebrow">Módulo ' + esc(mod.numero) + ' · ' + esc(mod.titulo) + '</div>' +
      '<h1>' + esc(cap.numero) + ' — ' + esc(cap.titulo) + '</h1>' +
      '<div class="chapter-meta">' +
      '<span class="chip module">' + (mod.icone || "") + ' ' + esc(mod.titulo) + '</span>' +
      (exs.length ? '<span class="chip">' + exs.length + ' problemas</span>' : "") +
      '<span class="chip teal">' + Math.max(3, Math.round((stripHtml(secoes).length + 900) / 900)) + ' min de leitura</span>' +
      '<span class="chip" style="margin-left:auto;cursor:pointer" onclick="window.print()" role="button" tabindex="0">🖨 Imprimir</span>' +
      '</div>' +
      (cap.resumo ? '<p class="lead">' + esc(cap.resumo) + '</p>' : "") +
      '</div>' +
      '<div class="chapter-toc"><strong>Neste capítulo</strong><ol>' + tocLinks + '</ol></div>' +
      '<h2 id="explicacao">Explicação</h2>' + secoes + formulas + exemplos + exercises + pager +
      (anchor ? '<div data-scroll-target="' + esc(anchor) + '"></div>' : "");
  }

  /* ---------------------------------------------------------
     Vista: formulário global
     --------------------------------------------------------- */

  function viewFormulario() {
    var sections = CURSO.map(function (mod) {
      var rows = [];
      (mod.capitulos || []).forEach(function (cap) {
        (cap.formulas || []).forEach(function (f) {
          rows.push({ mod: mod, cap: cap, f: f });
        });
      });
      if (!rows.length) return "";
      var body = rows.map(function (r) {
        return '<div class="formula-row" data-search="' +
          esc((r.f.nome + " " + stripHtml(r.f.expr) + " " + stripHtml(r.f.onde || "") + " " + r.cap.titulo).toLowerCase()) + '">' +
          '<div><div class="f-name">' + r.f.nome + '</div>' +
          '<div class="f-if">' + (r.f.onde || "") +
          ' — <a href="#/capitulo/' + r.cap.id + '">' + esc(r.cap.numero + " " + r.cap.titulo) + '</a></div></div>' +
          '<div class="f-expr math">' + r.f.expr + '</div></div>';
      }).join("");
      return '<section class="formulaire-section" data-mod="' + esc(mod.titulo.toLowerCase()) + '">' +
        '<h2>' + (mod.icone || "") + ' Módulo ' + esc(mod.numero) + ' — ' + esc(mod.titulo) + '</h2>' +
        '<div class="formula-box">' + body + '</div></section>';
    }).join("");

    return '<div class="page-eyebrow">Referência rápida</div>' +
      '<h1>Formulário global</h1>' +
      '<p class="lead">Todas as fórmulas do curso num só sítio. Escreve um símbolo, uma grandeza ou um capítulo para filtrar.</p>' +
      '<div class="formulaire-toolbar">' +
      '<input id="formula-filter" type="search" placeholder="Filtrar fórmulas (ex.: momento de inércia, energia, atrito…)" aria-label="Filtrar fórmulas">' +
      '<span id="formula-count" style="font-size:12.5px;color:var(--muted)"></span>' +
      '</div>' +
      '<div id="formula-body">' + sections + '</div>';
  }

  function wireFormularioFilter() {
    var input = el("formula-filter");
    if (!input) return;
    var body = el("formula-body");
    var count = el("formula-count");
    var rows = qsa(".formula-row", body);
    var empty = document.createElement("div");
    empty.className = "fb-empty";
    empty.textContent = "Nenhuma fórmula corresponde ao filtro.";
    empty.hidden = true;
    body.appendChild(empty);

    function apply() {
      var q = input.value.trim().toLowerCase();
      var visible = 0;
      rows.forEach(function (r) {
        var hit = !q || (r.getAttribute("data-search") || "").indexOf(q) !== -1;
        r.hidden = !hit;
        if (hit) visible++;
      });
      qsa(".formulaire-section", body).forEach(function (sec) {
        var any = qsa(".formula-row", sec).some(function (r) { return !r.hidden; });
        sec.hidden = !any;
      });
      empty.hidden = visible !== 0;
      if (count) count.textContent = visible + " de " + rows.length + " fórmulas";
    }
    input.addEventListener("input", apply);
    apply();
  }

  /* ---------------------------------------------------------
     Pesquisa global
     --------------------------------------------------------- */

  var searchIndex = [];

  function buildSearchIndex() {
    flat.forEach(function (e) {
      var cap = e.cap;
      var text = stripHtml((cap.secoes || []).map(function (s) { return s.html; }).join(" "));
      searchIndex.push({
        kind: "Capítulo",
        title: cap.numero + " — " + cap.titulo,
        sub: e.mod.titulo,
        text: (cap.titulo + " " + cap.resumo + " " + text).toLowerCase(),
        href: "#/capitulo/" + cap.id
      });
      (cap.exercicios || []).forEach(function (ex, i) {
        searchIndex.push({
          kind: "Exercício",
          title: cap.numero + " · " + stripHtml(ex.enunciado).slice(0, 90).trim() + "…",
          sub: "Problema " + (i + 1) + " — " + cap.titulo,
          text: (stripHtml(ex.enunciado) + " " + stripHtml(ex.solucao)).toLowerCase(),
          href: "#/capitulo/" + cap.id + "/ex-" + cap.id + "-" + i
        });
      });
      (cap.formulas || []).forEach(function (f) {
        searchIndex.push({
          kind: "Fórmula",
          title: f.nome,
          sub: stripHtml(f.expr) + " — " + cap.titulo,
          text: (f.nome + " " + stripHtml(f.expr) + " " + stripHtml(f.onde || "")).toLowerCase(),
          href: "#/formulario"
        });
      });
    });
  }

  function highlightText(text, q) {
    if (!q) return esc(text);
    var idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return esc(text);
    return esc(text.slice(0, idx)) + "<mark>" + esc(text.slice(idx, idx + q.length)) +
      "</mark>" + esc(text.slice(idx + q.length));
  }

  function wireSearch() {
    var input = el("search-input");
    var box = el("search-results");
    if (!input || !box) return;
    var active = -1;

    function close() { box.hidden = true; box.innerHTML = ""; active = -1; }

    function run() {
      var q = input.value.trim();
      if (q.length < 2) { close(); return; }
      var hits = searchIndex.filter(function (it) { return it.text.indexOf(q.toLowerCase()) !== -1; });
      if (!hits.length) {
        box.innerHTML = '<div class="sr-empty">Sem resultados para “' + esc(q) + '”.</div>';
        box.hidden = false;
        return;
      }
      var groups = {};
      hits.slice(0, 24).forEach(function (h) {
        (groups[h.kind] = groups[h.kind] || []).push(h);
      });
      var html = "";
      ["Capítulo", "Fórmula", "Exercício"].forEach(function (k) {
        if (!groups[k]) return;
        html += '<div class="sr-group-label">' + k + 's</div>';
        groups[k].slice(0, 6).forEach(function (h) {
          html += '<a class="sr-item" href="' + h.href + '">' +
            highlightText(h.title, q) + '<small>' + highlightText(h.sub, q) + '</small></a>';
        });
      });
      box.innerHTML = html;
      box.hidden = false;
      active = -1;
      qsa(".sr-item", box).forEach(function (a) {
        a.addEventListener("click", function () { input.value = ""; close(); });
      });
    }

    input.addEventListener("input", run);
    input.addEventListener("focus", function () { if (input.value.trim().length >= 2) run(); });
    input.addEventListener("keydown", function (ev) {
      var items = qsa(".sr-item", box);
      if (ev.key === "Escape") { input.value = ""; close(); input.blur(); return; }
      if (!items.length) return;
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        active = ev.key === "ArrowDown"
          ? (active + 1) % items.length
          : (active - 1 + items.length) % items.length;
        items.forEach(function (a, i) { a.classList.toggle("is-active", i === active); });
      } else if (ev.key === "Enter" && active >= 0) {
        ev.preventDefault();
        items[active].click();
      }
    });
    document.addEventListener("click", function (ev) {
      if (!box.contains(ev.target) && ev.target !== input) close();
    });
  }

  /* ---------------------------------------------------------
     Router
     --------------------------------------------------------- */

  var lastEntry = null;

  function parseHash() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    if (!raw) return { view: "indice" };
    var parts = raw.split("/");
    if (parts[0] === "capitulo" && parts[1]) return { view: "capitulo", id: parts[1], anchor: parts[2] || null };
    if (parts[0] === "formulario") return { view: "formulario" };
    return { view: "indice" };
  }

  function render() {
    var r = parseHash();
    var main = el("conteudo");
    document.body.classList.remove("nav-open");
    var menuBtn = el("btn-menu");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");

    qsa(".nav-link").forEach(function (a) {
      var target = a.getAttribute("data-nav");
      if ((r.view === "formulario" && target === "formulario") ||
          (r.view !== "formulario" && target === "indice")) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });

    if (r.view === "capitulo") {
      var entry = byId[r.id];
      if (!entry) {
        main.innerHTML = '<div class="callout"><span class="ci">⚠</span><div><p>Capítulo não encontrado. ' +
          '<a href="#/indice">Voltar ao índice</a>.</p></div></div>';
        setActiveNav(null);
        return;
      }
      main.innerHTML = viewChapter(entry, r.anchor);
      lastEntry = entry;
      setActiveNav(entry.cap.id);
      wireChapter(entry);
      updateProgressUI();
      if (r.anchor) {
        var target = document.getElementById(r.anchor);
        if (target) {
          setTimeout(function () { target.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60);
        }
      } else {
        window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });
      }
      document.title = entry.cap.numero + " · " + entry.cap.titulo + " — Fundamentos de Física";
    } else if (r.view === "formulario") {
      main.innerHTML = viewFormulario();
      lastEntry = null;
      setActiveNav(null);
      wireFormularioFilter();
      window.scrollTo(0, 0);
      document.title = "Formulário global — Fundamentos de Física";
    } else {
      main.innerHTML = viewHome();
      lastEntry = null;
      setActiveNav(null);
      window.scrollTo(0, 0);
      document.title = "Fundamentos de Física — Tutor interativo";
    }
    updateProgressUI();
  }

  function wireChapter(entry) {
    var cap = entry.cap;

    // Índice interno do capítulo: rolar sem alterar a rota
    qsa(".chapter-toc a").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var target = document.getElementById(a.getAttribute("href").slice(1));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    qsa(".js-reveal").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sol = document.getElementById(btn.getAttribute("aria-controls"));
        if (!sol) return;
        var show = sol.hidden;
        sol.hidden = !show;
        btn.setAttribute("aria-expanded", show ? "true" : "false");
        qs(".lbl", btn).textContent = show ? "Ocultar solução" : "Revelar solução";
        qs(".ico", btn).textContent = show ? "🙈" : "👁";
      });
    });

    qsa(".js-solved").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = btn.closest(".exercise");
        var key = card.getAttribute("data-key");
        var on = !progress[key];
        progress[key] = on;
        if (!on) delete progress[key];
        saveProgress();
        card.classList.toggle("is-solved", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        qs(".lbl", btn).textContent = on ? "Resolvido" : "Marcar como resolvido";
        qs(".ico", btn).textContent = on ? "✓" : "○";
        var pr = el("cap-progress");
        if (pr) pr.innerHTML = chapterDone(cap) + " de " + (cap.exercicios || []).length + " resolvidos";
        updateProgressUI();
        // atualiza também o contador do módulo no índice lateral
        var navCount = qs('.mod-toggle[data-mod="' + entry.mod.id + '"] .mod-count');
        if (navCount) {
          var st = moduleDone(entry.mod);
          navCount.textContent = st.total ? st.done + "/" + st.total : "—";
          navCount.classList.toggle("is-done", st.total > 0 && st.done === st.total);
        }
      });
    });
  }

  /* ---------------------------------------------------------
     Arranque
     --------------------------------------------------------- */

  function init() {
    initTheme();
    renderNav();
    buildSearchIndex();
    wireSearch();
    render();

    window.addEventListener("hashchange", function () {
      // âncoras internas (skip link, secções) não são rotas
      if (/^#(conteudo|explicacao|formulas|exemplos|exercicios|sec-\d+)$/.test(location.hash || "")) {
        var t = document.getElementById((location.hash || "").slice(1));
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      render();
    });

    var themeBtn = el("btn-theme");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    var resetBtn = el("btn-reset");
    if (resetBtn) resetBtn.addEventListener("click", function () {
      if (!window.confirm("Apagar todo o progresso guardado neste browser?")) return;
      progress = {};
      saveProgress();
      renderNav();
      render();
    });

    var menuBtn = el("btn-menu");
    var overlay = el("overlay");
    function setNav(open) {
      document.body.classList.toggle("nav-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    if (menuBtn) menuBtn.addEventListener("click", function () {
      setNav(!document.body.classList.contains("nav-open"));
    });
    if (overlay) overlay.addEventListener("click", function () { setNav(false); });

    document.addEventListener("keydown", function (ev) {
      var tag = (ev.target.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || ev.target.isContentEditable;

      if (ev.key === "/" && !typing) {
        ev.preventDefault();
        el("search-input").focus();
        return;
      }
      if (ev.key === "Escape") {
        setNav(false);
        return;
      }
      if (typing) return;
      if (ev.key === "ArrowRight" && lastEntry && flat[lastEntry.index + 1]) {
        location.hash = "#/capitulo/" + flat[lastEntry.index + 1].cap.id;
      } else if (ev.key === "ArrowLeft" && lastEntry && flat[lastEntry.index - 1]) {
        location.hash = "#/capitulo/" + flat[lastEntry.index - 1].cap.id;
      }
    });

    // acessibilidade: ativar "Imprimir" com Enter/Espaço
    document.addEventListener("keydown", function (ev) {
      var t = ev.target;
      if (t && t.getAttribute && t.getAttribute("role") === "button" && (ev.key === "Enter" || ev.key === " ")) {
        ev.preventDefault();
        t.click();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
