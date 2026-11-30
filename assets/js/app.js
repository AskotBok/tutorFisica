/* =========================================================
   Fundamentos de Física — motor da aplicação
   Sem dependências. Funciona a partir de file://
   ========================================================= */
(function () {
  "use strict";

  var STORE_KEY = "ff-tutor-progress-v1";
  var DIAG_KEY = "ff-tutor-diag-v1";
  var THEME_KEY = "ff-tutor-theme";

  // revisão espaçada: 1 dia (errei) · 3 dias (quase) · 3/7/21/60 (acertos consecutivos)
  var DIA_MS = 86400000;
  var ACERTOS_DIAS = [3, 7, 21, 60];

  /* ---------------------------------------------------------
     Dados
     --------------------------------------------------------- */

  var CURSO = window.CURSO || [];
  var RESPOSTAS = window.RESPOSTAS || {};
  var CONDICOES = window.CONDICOES || {};
  var CHECKPOINTS = window.CHECKPOINTS || {};
  var TAGS = window.TAGS || {};
  var TREINO = window.TREINO || [];
  var GRAFICOS = window.GRAFICOS || [];
  var DIAG = window.DIAGNOSTICO || {};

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
  saveProgress(); // persiste a migração de formato, se houve alguma

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var data = raw ? JSON.parse(raw) : {};
      // migração do formato antigo: true (resolvido) → { e: "acertei" }
      Object.keys(data).forEach(function (k) {
        if (data[k] === true) data[k] = { e: "acertei" };
        else if (!data[k] || typeof data[k] !== "object") delete data[k];
        // entradas anteriores à revisão espaçada: agenda a partir da data da avaliação
        var st = data[k];
        if (st && st.e && typeof st.due !== "number") {
          st.due = startOfDay(st.t || Date.now()) + (st.e === "errei" ? 1 : 3) * DIA_MS;
          if (typeof st.n !== "number") st.n = st.e === "acertei" ? 1 : 0;
        }
      });
      return data;
    } catch (e) { return {}; }
  }

  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* modo privado */ }
  }

  function stateOf(key) { return progress[key] || null; }

  function chapterStats(cap) {
    var exs = cap.exercicios || [];
    var acertos = 0, rever = 0;
    exs.forEach(function (_, i) {
      var st = stateOf(exId(cap.id, i));
      if (!st) return;
      if (st.e === "acertei") acertos++; else rever++;
    });
    return { total: exs.length, acertos: acertos, rever: rever };
  }

  function moduleStats(mod) {
    var total = 0, acertos = 0, rever = 0;
    (mod.capitulos || []).forEach(function (cap) {
      var s = chapterStats(cap);
      total += s.total; acertos += s.acertos; rever += s.rever;
    });
    return { total: total, acertos: acertos, rever: rever };
  }

  function globalAcertos() {
    var n = 0;
    flat.forEach(function (e) { n += chapterStats(e.cap).acertos; });
    return n;
  }

  function progressLabel(s) {
    if (!s.total) return "";
    var parts = [s.acertos + " de " + s.total + " certos"];
    if (s.rever) parts.push(s.rever + " a rever");
    return parts.join(" · ");
  }

  /* ---------------------------------------------------------
     Revisão espaçada
     --------------------------------------------------------- */

  function startOfDay(ts) {
    var d = new Date(ts);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function schedule(state, prev) {
    var hoje = startOfDay(Date.now());
    if (state === "acertei") {
      var n = ((prev && prev.n) || 0) + 1;
      var dias = ACERTOS_DIAS[Math.min(n, ACERTOS_DIAS.length) - 1];
      return { n: n, due: hoje + dias * DIA_MS };
    }
    return { n: 0, due: hoje + (state === "quase" ? 3 : 1) * DIA_MS };
  }

  function dueList() {
    var agora = Date.now();
    var out = [];
    flat.forEach(function (e) {
      (e.cap.exercicios || []).forEach(function (ex, i) {
        var st = stateOf(exId(e.cap.id, i));
        if (st && st.due && st.due <= agora) out.push({ entry: e, ex: ex, i: i, st: st });
      });
    });
    out.sort(function (a, b) { return a.st.due - b.st.due; });
    return out;
  }

  function stateText(st) {
    if (!st) return "";
    return st.e === "acertei" ? "última vez: acertei" : st.e === "quase" ? "última vez: quase" : "última vez: errei";
  }

  function blockOptions(cur) {
    var opts = [
      ["", "Onde bloqueaste? (opcional)"],
      ["principio", "Não sabia que princípio usar"],
      ["equacoes", "Montar as equações / diagrama"],
      ["contas", "Contas e álgebra"],
      ["interpretacao", "Interpretar o resultado / unidades"]
    ];
    return opts.map(function (o) {
      return '<option value="' + o[0] + '"' + (cur === o[0] ? " selected" : "") + '>' + o[1] + '</option>';
    }).join("");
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

  function wordCount(html) {
    var t = stripHtml(html);
    return t ? t.split(/\s+/).length : 0;
  }

  function readingMinutes(cap) {
    var words = (cap.secoes || []).reduce(function (n, s) { return n + wordCount(s.html); }, 0);
    words += (cap.exemplos || []).reduce(function (n, e) {
      return n + wordCount(e.enunciado) + (e.passos || []).reduce(function (m, p) { return m + wordCount(p); }, 0);
    }, 0);
    var formulas = (cap.formulas || []).length;
    return Math.max(2, Math.round(words / 150 + formulas * 0.2));
  }

  function el(id) { return document.getElementById(id); }

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function semAcentos(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function slug(s) {
    return semAcentos(s)
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  function levelClass(nivel) {
    var n = (nivel || "").toLowerCase();
    if (n.indexOf("bás") === 0 || n.indexOf("bas") === 0) return "basico";
    if (n.indexOf("avan") === 0 || n.indexOf("dif") === 0) return "avancado";
    return "intermedio";
  }

  function parseNum(raw) {
    var s = String(raw == null ? "" : raw)
      .replace(/\u00a0/g, " ")
      .replace(/[−–—]/g, "-")
      .replace(/\s+/g, "")
      .replace(/×/g, "x")
      .replace(/\*10\^?/g, "e")
      .replace(/x10\^?/g, "e")
      .replace(/10\^?/g, "1e")
      .replace(/,/g, ".");
    if (!s) return null;
    var n = Number(s);
    return isFinite(n) ? n : null;
  }

  function checkCard(card) {
    if (!card) return;
    var items = qsa(".check-item", card);
    var feedback = qs(".check-feedback", card);
    var empty = false, allOk = true;

    items.forEach(function (item) {
      var inp = qs("input", item);
      var mark = qs(".check-mark", item);
      var target = parseFloat(item.getAttribute("data-v"));
      var tol = parseFloat(item.getAttribute("data-tol"));
      if (!isFinite(tol)) tol = 0.02;
      var val = parseNum(inp.value);
      if (val === null) {
        empty = true;
        item.classList.remove("is-right", "is-wrong");
        mark.textContent = "";
        mark.className = "check-mark";
        return;
      }
      var ok = Math.abs(val - target) <= Math.max(Math.abs(target) * tol, 0.005);
      item.classList.toggle("is-right", ok);
      item.classList.toggle("is-wrong", !ok);
      mark.textContent = ok ? "✓" : "✗";
      mark.className = "check-mark " + (ok ? "ok" : "no");
      if (!ok) allOk = false;
    });

    if (empty) {
      feedback.textContent = "Escreve um valor em cada campo (podes usar vírgula ou ponto decimal).";
      feedback.className = "check-feedback";
      return;
    }
    if (allOk) {
      feedback.textContent = "✓ Tudo certo. Compara agora o teu raciocínio com a resolução.";
      feedback.className = "check-feedback ok";
    } else {
      feedback.textContent = "Ainda não. Confirma as unidades e tenta outra vez — ou abre a Dica 1.";
      feedback.className = "check-feedback no";
    }
  }

  function reflectState(card, st) {
    card.classList.toggle("is-solved", !!st && st.e === "acertei");
    card.classList.toggle("is-rever", !!st && st.e !== "acertei");
    qsa(".self-btn", card).forEach(function (b) {
      b.setAttribute("aria-pressed", st && b.getAttribute("data-e") === st.e ? "true" : "false");
    });
    var block = qs(".self-block", card);
    if (block) {
      block.hidden = !st || st.e === "acertei";
      block.value = (st && st.b) || "";
    }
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
      var st = moduleStats(mod);
      var countCls = st.total && st.acertos === st.total ? "mod-count is-done" : "mod-count";
      var items = (mod.capitulos || []).map(function (cap) {
        var cs = chapterStats(cap);
        var dot = cs.total && cs.acertos === cs.total ? '<span class="done-dot" aria-label="completo"></span>' : "";
        return '<li><a href="#/capitulo/' + cap.id + '" data-cap="' + cap.id + '">' +
          '<span class="num">' + esc(cap.numero) + '</span>' +
          '<span class="ct">' + esc(cap.titulo) + '</span>' + dot + '</a></li>';
      }).join("");

      return '<div class="mod-group">' +
        '<button class="mod-toggle" aria-expanded="' + (expanded[mod.id] ? "true" : "false") +
        '" data-mod="' + mod.id + '">' +
        '<span class="mod-icon" aria-hidden="true">' + (mod.icone || "•") + '</span>' +
        '<span>' + esc(mod.titulo) + '</span>' +
        '<span class="' + countCls + '">' + (st.total ? st.acertos + "/" + st.total : "—") + '</span>' +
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
    var g = globalAcertos();
    var bar = el("global-bar"), label = el("global-label");
    if (bar) bar.style.width = pct(g, TOTAL_EX) + "%";
    if (label) {
      label.textContent = pct(g, TOTAL_EX) + "%";
      label.title = g + " de " + TOTAL_EX + " exercícios certos";
    }
    var due = dueList().length;
    var badge = el("due-badge"), sideDue = el("sidebar-due");
    if (badge) {
      badge.textContent = due > 9 ? "9+" : String(due);
      badge.hidden = !due;
    }
    if (sideDue) {
      sideDue.textContent = due
        ? "↻ " + due + " para rever hoje"
        : "↻ Revisão: nada para hoje";
      sideDue.hidden = false;
    }
    qsa("#indice-nav a[data-cap]").forEach(function (a) {
      var e = byId[a.getAttribute("data-cap")];
      var dot = qs(".done-dot", a);
      if (!e) return;
      var cs = chapterStats(e.cap);
      var complete = cs.total && cs.acertos === cs.total;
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
    var due = dueList();
    var cards = CURSO.map(function (mod) {
      var st = moduleStats(mod);
      var items = (mod.capitulos || []).map(function (cap) {
        var cs = chapterStats(cap);
        var status = cs.total && cs.acertos === cs.total ? '<span class="status">✓ completo</span>'
          : (cs.acertos || cs.rever) ? '<span class="status" style="color:var(--muted)">' + cs.acertos + "/" + cs.total + '</span>' : "";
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
        '<div class="mini-bar"><span style="width:' + pct(st.acertos, st.total) + '%"></span></div>' +
        '<span>' + st.acertos + '/' + st.total + ' certos</span>' +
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
      'acompanha o exemplo resolvido e tenta os problemas <em>antes</em> de abrir a resolução — tens duas dicas ' +
      'progressivas se te bloqueares. No fim, diz como correu (acertei / quase / errei).</p></div></div>' +

      (due.length ? '<div class="callout tip"><span class="ci" aria-hidden="true">↻</span><div>' +
        '<p><strong>Revisão de hoje:</strong> ' + due.length +
        (due.length === 1 ? " problema está" : " problemas estão") + ' a vencer. ' +
        '<a href="#/revisao">Abrir a revisão espaçada →</a></p></div></div>' : "") +

      '<div class="callout tip"><span class="ci" aria-hidden="true">◎</span><div>' +
      '<p><strong>Diagnóstico por módulo:</strong> ' + (Object.keys(diagRes).length
        ? Object.keys(diagRes).length + " de " + Object.keys(DIAG).length + " módulos já avaliados."
        : "cinco minutos de perguntas conceptuais mostram-te onde começar.") +
      ' <a href="#/diagnostico">Ver o diagnóstico →</a></p></div></div>' +

      '<h2>Índice do curso</h2>' + cards +
      '<p style="margin-top:22px;color:var(--muted);font-size:13px">' +
      'Estás a ver o índice completo. Também podes usar o <a href="#/formulario">formulário global</a> ou a pesquisa no topo.</p>';
  }

  /* ---------------------------------------------------------
     Vista: capítulo
     --------------------------------------------------------- */

  function formulaRow(f, capId, idx) {
    var quando = CONDICOES[capId + "::" + idx];
    return '<div class="formula-row">' +
      '<div><div class="f-name">' + f.nome + '</div>' +
      (f.onde ? '<div class="f-if">' + f.onde + '</div>' : "") +
      (quando ? '<div class="f-when">' + quando + '</div>' : "") + '</div>' +
      '<div class="f-expr math">' + f.expr + '</div>' +
      '</div>';
  }

  function checkpointHtml(capId, i) {
    var cp = CHECKPOINTS[capId + "::" + i];
    if (!cp) return "";
    return '<div class="checkpoint">' +
      '<p class="cp-q"><span class="cp-tag">Verifica</span>' + cp.q + '</p>' +
      '<div class="cp-opts">' +
      cp.opts.map(function (o, k) {
        return '<button type="button" class="cp-opt" data-i="' + k + '"' +
          (k === cp.a ? ' data-correct="1"' : "") + '>' + o + '</button>';
      }).join("") +
      '</div>' +
      '<p class="cp-fb" aria-live="polite" hidden>' +
      '<span class="cp-no">Ainda não. Relê o parágrafo acima e tenta outra vez.</span>' +
      '<span class="cp-ok">✓ ' + cp.fb + '</span>' +
      '</p></div>';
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

  function hintBlocks(cap, ex) {
    var custom = ex.dicas || [];
    var names = [];
    (cap.formulas || []).forEach(function (f) {
      var n = stripHtml(f.nome);
      if (n && names.indexOf(n) === -1) names.push(n);
    });
    var h1 = custom[0] || (names.length
      ? "<p><strong>Que ferramentas?</strong> Este capítulo dá-te: " + names.slice(0, 8).map(esc).join(" · ") +
        ". Escreve primeiro o que é dado e o que é pedido, em unidades SI.</p>"
      : "<p><strong>Por onde começar?</strong> Relê a explicação e escreve o que é dado e o que é pedido, " +
        "com unidades SI, antes de fazer contas.</p>");
    var h2 = custom[1] || ((cap.formulas || []).length
      ? "<p><strong>Com que relações?</strong> Tenta montar a resolução só com estas expressões:</p><ul>" +
        cap.formulas.slice(0, 8).map(function (f) { return "<li>" + f.expr + "</li>"; }).join("") + "</ul>"
      : "<p><strong>Plano:</strong> identifica o princípio em jogo, escreve a relação de partida, substitui os " +
        "dados e resolve para a incógnita. Só depois compares com a resolução.</p>");
    return { h1: h1, h2: h2 };
  }

  function renderExercise(cap, ex, i) {
    var key = exId(cap.id, i);
    var st = stateOf(key);
    var anchor = "ex-" + cap.id + "-" + i;
    var hints = hintBlocks(cap, ex);
    var resp = RESPOSTAS[key];
    var tags = TAGS[key] || [];
    var tagHtml = tags.length
      ? '<div class="tags">' + tags.map(function (t) {
        return '<button type="button" class="tag-chip" data-tag="' + esc(t) + '">' + esc(t) + '</button>';
      }).join("") + '</div>'
      : "";

    var check = "";
    if (resp && resp.length) {
      check = '<div class="exercise-check">' +
        '<p class="check-title">Verifica a tua resposta <span>(tolerância ≈ 2 %)</span></p>' +
        '<div class="check-grid">' +
        resp.map(function (r, k) {
          var id = anchor + "-in-" + k;
          return '<label class="check-item" for="' + id + '" data-v="' + r.v + '"' +
            (r.tol != null ? ' data-tol="' + r.tol + '"' : "") + '>' +
            '<span class="check-label">' + esc(r.rot || "resposta") + '</span>' +
            '<span class="check-input"><input id="' + id + '" type="text" inputmode="decimal" ' +
            'autocomplete="off" spellcheck="false" placeholder="valor" aria-label="' + esc((r.rot || "resposta") + (r.u ? " em " + r.u : "")) + '">' +
            (r.u ? '<span class="check-unit">' + esc(r.u) + '</span>' : "") +
            '<span class="check-mark" aria-hidden="true"></span></span></label>';
        }).join("") +
        '</div>' +
        '<div class="check-foot"><button type="button" class="btn btn-ghost js-check">' +
        '<span class="ico" aria-hidden="true">✓</span>Verificar</button>' +
        '<span class="check-feedback" aria-live="polite"></span></div>' +
        '</div>';
    }

    return '<article class="exercise' + (st && st.e === "acertei" ? " is-solved" : "") +
      (st && st.e !== "acertei" ? " is-rever" : "") + '" id="' + anchor + '" data-key="' + key + '">' +
      '<div class="exercise-head">' +
      '<span class="exercise-num">' + (i + 1) + '</span>' +
      '<span class="badge ' + levelClass(ex.nivel) + '">' + esc(ex.nivel || "Intermédio") + '</span>' +
      (ex.fonte ? '<span class="exercise-source">' + esc(ex.fonte) + '</span>' : "") +
      '</div>' +
      '<div class="exercise-body">' + ex.enunciado + '</div>' +
      (ex.figura || "") +
      tagHtml +
      '<div class="exercise-hints">' +
      '<div class="hint" id="' + anchor + '-h1" hidden><div class="hint-head">💡 Dica 1 — que ferramentas usar</div>' + hints.h1 + '</div>' +
      '<div class="hint" id="' + anchor + '-h2" hidden><div class="hint-head">💡 Dica 2 — com que equações</div>' + hints.h2 + '</div>' +
      '</div>' +
      '<div class="exercise-actions">' +
      '<button type="button" class="btn btn-ghost js-hint" aria-expanded="false" aria-controls="' + anchor + '-h1" data-label="Dica 1">' +
      '<span class="ico" aria-hidden="true">💡</span><span class="lbl">Dica 1</span></button>' +
      '<button type="button" class="btn btn-ghost js-hint" aria-expanded="false" aria-controls="' + anchor + '-h2" data-label="Dica 2">' +
      '<span class="ico" aria-hidden="true">💡</span><span class="lbl">Dica 2</span></button>' +
      '<button type="button" class="btn btn-primary js-reveal" aria-expanded="false" aria-controls="' + anchor + '-sol">' +
      '<span class="ico" aria-hidden="true">👁</span><span class="lbl">Resolução</span></button>' +
      '</div>' +
      check +
      '<div class="solution" id="' + anchor + '-sol" hidden>' +
      '<div class="sol-head"><span aria-hidden="true">✔</span> Resolução</div>' +
      ex.solucao +
      '</div>' +
      '<div class="exercise-self">' +
      '<span class="self-q">Como correu?</span>' +
      '<div class="self-btns">' +
      '<button type="button" class="self-btn" data-e="acertei" aria-pressed="' + (st && st.e === "acertei" ? "true" : "false") + '">✓ Acertei</button>' +
      '<button type="button" class="self-btn" data-e="quase" aria-pressed="' + (st && st.e === "quase" ? "true" : "false") + '">≈ Quase</button>' +
      '<button type="button" class="self-btn" data-e="errei" aria-pressed="' + (st && st.e === "errei" ? "true" : "false") + '">✗ Errei</button>' +
      '</div>' +
      '<select class="self-block" aria-label="Onde bloqueaste"' + (st && st.e !== "acertei" ? "" : " hidden") + '>' +
      blockOptions(st && st.b) +
      '</select>' +
      '</div>' +
      '</article>';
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
        (s.titulo ? "<h3>" + s.titulo + "</h3>" : "") + s.html + (s.figura || '') +
        checkpointHtml(cap.id, i) + '</div>';
    }).join("");

    var formulas = (cap.formulas && cap.formulas.length)
      ? '<h2 id="formulas">Fórmulas úteis</h2>' +
        '<div class="formula-box"><div class="fb-head"><span aria-hidden="true">∑</span> Formulário do capítulo</div>' +
        cap.formulas.map(function (f, i) { return formulaRow(f, cap.id, i); }).join("") + '</div>'
      : "";

    var exemplos = (cap.exemplos && cap.exemplos.length)
      ? '<h2 id="exemplos">Exemplos resolvidos</h2>' + cap.exemplos.map(renderExample).join("")
      : "";

    var exercises = exs.length
      ? '<div class="exercises-head"><h2 id="exercicios">Problemas para resolver</h2>' +
        '<span class="exercises-progress" id="cap-progress">' + progressLabel(chapterStats(cap)) + '</span></div>' +
        '<p style="color:var(--muted);font-size:13.5px;margin-top:0">' +
        'Tenta resolver no papel antes de abrir a resolução: usa <strong>Dica 1</strong> (que ferramentas) e ' +
        '<strong>Dica 2</strong> (que equações) só se precisares. Apresenta o resultado final com 3 algarismos ' +
        'significativos — as soluções mostram mais algarismos nos passos intermédios para poderes verificar as contas.</p>' +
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
      '<span class="chip teal">' + readingMinutes(cap) + ' min de leitura</span>' +
      '<span class="chip" style="margin-left:auto;cursor:pointer" onclick="window.print()" role="button" tabindex="0">🖨 Imprimir</span>' +
      '</div>' +
      (cap.resumo ? '<p class="lead">' + esc(cap.resumo) + '</p>' : "") +
      '</div>' +
      '<div class="chapter-toc"><strong>Neste capítulo</strong><ol>' + tocLinks + '</ol></div>' +
      '<h2 id="explicacao">Explicação</h2>' + secoes + formulas + exemplos + exercises + pager +
      (anchor ? '<div data-scroll-target="' + esc(anchor) + '"></div>' : "");
  }

  /* ---------------------------------------------------------
     Vista: revisão espaçada
     --------------------------------------------------------- */

  function reviewEmptyHtml(hasHistory) {
    if (!hasHistory) {
      return '<div class="callout key"><span class="ci" aria-hidden="true">↻</span><div>' +
        '<p><strong>A fila está vazia porque ainda não avaliaste nenhum problema.</strong> ' +
        'Resolve um exercício, diz como correu (<em>acertei / quase / errei</em>) e ele entra automaticamente ' +
        'na revisão espaçada. <a href="#/indice">Começar pelo índice</a>.</p></div></div>';
    }
    return '<div class="callout key"><span class="ci" aria-hidden="true">✓</span><div>' +
      '<p><strong>Nada para rever hoje.</strong> As revisões seguintes aparecem aqui à medida que vencem. ' +
      'Se quiseres adiantar trabalho, escolhe um capítulo no <a href="#/indice">índice</a>.</p></div></div>';
  }

  function viewRevisao() {
    var list = dueList();
    var hasHistory = Object.keys(progress).length > 0;

    var head = '<div class="page-eyebrow">Revisão espaçada</div>' +
      '<h1>Revisão de hoje</h1>' +
      '<p class="lead">Problemas que já avaliastes e cuja revisão está a vencer. Resolve outra vez no papel — ' +
      'a nova avaliação reagenda a próxima revisão.</p>' +
      '<div class="callout tip"><span class="ci" aria-hidden="true">↻</span><div>' +
      '<p><strong>Intervalos:</strong> errei → 1 dia · quase → 3 dias · acertos consecutivos → 3, 7, 21 e 60 dias. ' +
      'Um erro faz recuar a fila, o que é intencional: revê-se mais o que ainda não está consolidado.</p></div></div>';

    if (!list.length) return head + reviewEmptyHtml(hasHistory);

    var items = list.map(function (it) {
      var cap = it.entry.cap;
      return '<div class="review-item" data-review-key="' + exId(cap.id, it.i) + '">' +
        '<div class="review-chapter"><a href="#/capitulo/' + cap.id + '">' +
        esc(cap.numero + " — " + cap.titulo) + '</a><span>' + esc(stateText(it.st)) + '</span></div>' +
        renderExercise(cap, it.ex, it.i) +
        '</div>';
    }).join("");

    return head +
      '<div class="review-count" id="revisao-count">' + list.length +
      (list.length === 1 ? " problema para rever" : " problemas para rever") + '</div>' +
      '<p class="review-note" id="revisao-note" hidden></p>' +
      '<div id="revisao-lista">' + items + '</div>';
  }

  function updateReviewCount() {
    var box = el("revisao-lista");
    var count = el("revisao-count");
    if (!box) return;
    var n = box.querySelectorAll(".exercise").length;
    if (count) count.textContent = n + (n === 1 ? " problema para rever" : " problemas para rever");
    if (!n) box.innerHTML = reviewEmptyHtml(Object.keys(progress).length > 0);
  }

  /* ---------------------------------------------------------
     Vista: treino de diagramas de corpo livre
     --------------------------------------------------------- */

  function trainerHtml(item, n) {
    var opts = item.forcas.map(function (f, i) {
      return '<label class="tr-opt"><input type="checkbox" value="' + i + '"> <span>' + f.f + '</span></label>';
    }).join("");
    return '<article class="trainer" data-id="' + esc(item.id) + '">' +
      '<div class="trainer-head"><span class="trainer-tag">Cenário ' + n + '</span><h2>' + item.titulo + '</h2></div>' +
      '<p class="trainer-q">Que forças atuam sobre <strong>' + item.corpo + '</strong>?</p>' +
      '<p class="trainer-en">' + item.enunciado + '</p>' +
      (item.figura || "") +
      '<div class="trainer-opts" role="group" aria-label="Forças possíveis">' + opts + '</div>' +
      '<div class="trainer-foot"><button type="button" class="btn btn-primary js-tr-check">Verificar</button>' +
      '<span class="tr-fb" aria-live="polite"></span></div>' +
      '<div class="trainer-exp" hidden><b>Porquê</b> ' + item.fb + '</div>' +
      '</article>';
  }

  function viewTreino(tab) {
    var isGraf = tab === "graficos";
    var tabs = '<div class="tabs">' +
      '<a class="tab' + (isGraf ? "" : " is-active") + '" href="#/treino"' +
      (isGraf ? "" : ' aria-current="page"') + '>Diagramas de corpo livre</a>' +
      '<a class="tab' + (isGraf ? " is-active" : "") + '" href="#/treino/graficos"' +
      (isGraf ? ' aria-current="page"' : "") + '>Gráficos de movimento</a>' +
      '</div>';

    if (isGraf) {
      var gitems = GRAFICOS.map(function (it, i) { return grafHtml(it, i + 1); }).join("");
      return '<div class="page-eyebrow">Treino</div>' +
        '<h1>Leitura de gráficos</h1>' +
        '<p class="lead">Declive, área e curvatura: em cada gráfico, responde a uma pergunta. ' +
        'Escolhe a opção e recebes feedback imediato.</p>' +
        tabs +
        '<div class="callout tip"><span class="ci" aria-hidden="true">📈</span><div><p><strong>Lembra-te:</strong> ' +
        'em <i>v</i>(<i>t</i>) o declive dá a aceleração e a área com sinal dá Δ<i>x</i>; ' +
        'em <i>x</i>(<i>t</i>) o declive dá a velocidade; em <i>a</i>(<i>t</i>) a área dá Δ<i>v</i>.</p></div></div>' +
        '<div class="trainer-score"><span id="gr-ok">0</span> de ' + GRAFICOS.length + ' corretos</div>' +
        '<div id="gr-lista">' + gitems + '</div>';
    }

    var items = TREINO.map(function (it, i) { return trainerHtml(it, i + 1); }).join("");
    return '<div class="page-eyebrow">Treino</div>' +
      '<h1>Diagramas de corpo livre</h1>' +
      '<p class="lead">Em cada cenário escolhe <strong>só</strong> as forças que atuam no corpo indicado. ' +
      'O objetivo é não inventar forças (centrípeta, «força do movimento», centrífuga) e não esquecer nenhuma.</p>' +
      tabs +
      '<div class="callout tip"><span class="ci" aria-hidden="true">✎</span><div><p><strong>Método:</strong> isola o corpo, ' +
      'percorre as interações (Terra, superfícies de contacto, fios) e desenha uma seta por força. ' +
      'As duas forças de um par ação-reação nunca entram no mesmo diagrama.</p></div></div>' +
      '<div class="trainer-score"><span id="tr-ok">0</span> de ' + TREINO.length + ' corretos</div>' +
      '<div id="tr-lista">' + items + '</div>';
  }

  function grafHtml(item, n) {
    var opts = item.opts.map(function (o, i) {
      return '<button type="button" class="gr-opt" data-i="' + i + '">' + o + '</button>';
    }).join("");
    return '<article class="trainer graf" data-id="' + esc(item.id) + '">' +
      '<div class="trainer-head"><span class="trainer-tag">Gráfico ' + n + '</span></div>' +
      '<p class="trainer-q">' + item.q + '</p>' +
      (item.figura || "") +
      '<div class="gr-opts" role="group" aria-label="Opções de resposta">' + opts + '</div>' +
      '<p class="tr-fb" aria-live="polite"></p>' +
      '<div class="trainer-exp" hidden><b>Porquê</b> ' + item.fb + '</div>' +
      '</article>';
  }

  function wireGraficos() {
    function updateScore() {
      var out = el("gr-ok");
      if (out) out.textContent = qsa(".graf.is-ok").length;
    }
    qsa(".graf").forEach(function (card) {
      var item = null;
      for (var k = 0; k < GRAFICOS.length; k++) if (GRAFICOS[k].id === card.getAttribute("data-id")) item = GRAFICOS[k];
      if (!item) return;
      var fb = qs(".tr-fb", card);
      qsa(".gr-opt", card).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (btn.disabled) return;
          if (Number(btn.getAttribute("data-i")) === item.a) {
            btn.classList.add("is-right");
            fb.textContent = "✓ Correto.";
            fb.className = "tr-fb ok";
            qsa(".gr-opt", card).forEach(function (b) {
              b.disabled = true;
              b.classList.remove("is-wrong");
            });
            qs(".trainer-exp", card).hidden = false;
            card.classList.add("is-ok");
            updateScore();
          } else {
            btn.classList.add("is-wrong");
            fb.textContent = "Ainda não. Relê o gráfico e tenta outra vez.";
            fb.className = "tr-fb no";
          }
        });
      });
    });
  }

  function wireTreino() {
    function updateScore() {
      var out = el("tr-ok");
      if (out) out.textContent = qsa(".trainer.is-ok").length;
    }

    qsa(".trainer").forEach(function (card) {
      var item = null;
      for (var k = 0; k < TREINO.length; k++) if (TREINO[k].id === card.getAttribute("data-id")) item = TREINO[k];
      if (!item) return;
      var btn = qs(".js-tr-check", card);

      btn.addEventListener("click", function () {
        var picks = qsa(".tr-opt input", card);
        var missing = 0, extra = 0;
        picks.forEach(function (inp, i) {
          var want = !!item.forcas[i].ok, has = inp.checked;
          inp.parentNode.classList.remove("is-miss", "is-extra");
          if (want && !has) missing++;
          if (!want && has) extra++;
        });
        var tries = Number(card.getAttribute("data-tries") || 0) + 1;
        card.setAttribute("data-tries", tries);

        var fb = qs(".tr-fb", card);
        if (!missing && !extra) {
          fb.textContent = "✓ Diagrama correto.";
          fb.className = "tr-fb ok";
          card.classList.add("is-ok");
          picks.forEach(function (inp) {
            inp.disabled = true;
            inp.parentNode.classList.remove("is-miss", "is-extra");
          });
          qs(".trainer-exp", card).hidden = false;
          btn.disabled = true;
        } else {
          var parts = [];
          if (missing) parts.push("faltam " + missing + (missing === 1 ? " força" : " forças"));
          if (extra) parts.push("sobram " + extra + (extra === 1 ? " força" : " forças"));
          var txt = parts.join(" e ") + ". Revê e tenta outra vez.";
          fb.textContent = txt.charAt(0).toUpperCase() + txt.slice(1);
          fb.className = "tr-fb no";
          if (tries >= 2) {
            picks.forEach(function (inp, i) {
              var want = !!item.forcas[i].ok;
              inp.parentNode.classList.toggle("is-miss", want && !inp.checked);
              inp.parentNode.classList.toggle("is-extra", !want && inp.checked);
            });
          }
        }
        updateScore();
      });
    });
  }

  /* ---------------------------------------------------------
     Vista: diagnóstico por módulo
     --------------------------------------------------------- */

  var diagRes = loadDiag();
  var diagRun = null;

  function loadDiag() {
    try {
      var raw = localStorage.getItem(DIAG_KEY);
      var d = raw ? JSON.parse(raw) : {};
      return d && typeof d === "object" ? d : {};
    } catch (e) { return {}; }
  }

  function saveDiag() {
    try { localStorage.setItem(DIAG_KEY, JSON.stringify(diagRes)); } catch (e) { /* modo privado */ }
  }

  function diagLevel(p, t) {
    var r = t ? p / t : 0;
    if (r >= 0.9) return { cls: "is-ok", txt: "Sólido" };
    if (r >= 0.6) return { cls: "is-mid", txt: "Em consolidação" };
    return { cls: "is-low", txt: "Frágil" };
  }

  function daysAgo(ts) {
    var d = Math.round((startOfDay(Date.now()) - startOfDay(ts)) / DIA_MS);
    if (!d) return "hoje";
    if (d === 1) return "ontem";
    return "há " + d + " dias";
  }

  function diagCapLink(capId) {
    var e = byId[capId];
    if (!e) return "";
    return '<a href="#/capitulo/' + capId + '">' + esc(e.cap.numero + " — " + e.cap.titulo) + '</a>';
  }

  function viewDiagnostico(modId) {
    if (modId) return diagProva(modId);

    var feitos = 0;
    var cards = CURSO.filter(function (mod) { return (DIAG[mod.id] || []).length; }).map(function (mod) {
      var qs = DIAG[mod.id] || [];
      var res = diagRes[mod.id];
      if (res) feitos++;
      var badge = res
        ? '<span class="diag-badge ' + diagLevel(res.p, res.t).cls + '">' + res.p + "/" + res.t + " · " +
          diagLevel(res.p, res.t).txt + "</span>"
        : '<span class="diag-badge">Por fazer</span>';
      return '<a class="diag-card" href="#/diagnostico/' + mod.id + '">' +
        '<span class="diag-mod">Módulo ' + esc(mod.numero) + '</span>' +
        '<strong>' + esc(mod.titulo) + '</strong>' +
        '<span class="diag-meta">' + qs.length + " perguntas · " + (mod.capitulos || []).length + ' capítulos</span>' +
        badge +
        (res ? '<span class="diag-when">Última vez ' + daysAgo(res.ts) + '</span>' : "") +
        '</a>';
    }).join("");

    return '<div class="page-eyebrow">Diagnóstico</div>' +
      '<h1>Onde estou em cada módulo</h1>' +
      '<p class="lead">Um teste curto por módulo para descobrires o que já dominas e o que ainda está frágil. ' +
      'Responde <strong>sem consultar</strong> e vê o resultado só no fim.</p>' +
      '<div class="callout tip"><span class="ci" aria-hidden="true">◎</span><div>' +
      '<p><strong>Diagnóstico ≠ treino.</strong> Aqui não há feedback imediato, de propósito: serve para medir, ' +
      'não para praticar. Depois de veres o resultado, vais aos capítulos indicados e voltas a tentar daqui a alguns dias. ' +
      'O resultado guarda-se neste browser e não conta para o progresso dos exercícios.</p></div></div>' +
      '<div class="diag-summary">' + feitos + " de " + Object.keys(DIAG).length + ' módulos diagnosticados</div>' +
      '<div class="diag-grid">' + cards + '</div>';
  }

  function diagProva(modId) {
    var mod = null;
    CURSO.forEach(function (m) { if (m.id === modId) mod = m; });
    var qs = DIAG[modId] || [];
    if (!mod || !qs.length) {
      return '<div class="callout key"><span class="ci" aria-hidden="true">⚠</span><div><p>' +
        'Módulo sem diagnóstico disponível. <a href="#/diagnostico">Ver todos os diagnósticos</a>.</p></div></div>';
    }
    if (!diagRun || diagRun.modId !== modId) {
      diagRun = { modId: modId, picked: qs.map(function () { return null; }), submitted: false };
    }

    var head = '<div class="page-eyebrow">Diagnóstico · Módulo ' + esc(mod.numero) + '</div>' +
      '<h1>' + esc(mod.titulo) + '</h1>';

    if (diagRun.submitted) return diagReporte(mod, qs);

    var itens = qs.map(function (q, i) {
      var opts = q.opts.map(function (o, k) {
        var id = "dg-" + i + "-" + k;
        return '<label class="diag-opt" for="' + id + '">' +
          '<input type="radio" id="' + id + '" name="dg-' + i + '" data-i="' + i + '" value="' + k + '">' +
          '<span>' + o + '</span></label>';
      }).join("");
      return '<div class="diag-item" data-i="' + i + '">' +
        '<p class="diag-q"><span class="diag-n">' + (i + 1) + '</span>' + q.q + '</p>' +
        '<div class="diag-opts" role="radiogroup" aria-label="Pergunta ' + (i + 1) + '">' + opts + '</div>' +
        '</div>';
    }).join("");

    return head +
      '<p class="lead">' + qs.length + ' perguntas conceptuais, sem consultar o formulário. ' +
      'Responde a todas e só depois vês o resultado.</p>' +
      '<form id="diag-form" novalidate>' + itens +
      '<div class="diag-foot"><span id="diag-count" aria-live="polite"></span>' +
      '<button type="submit" id="diag-submit" class="btn-primary" disabled>Ver resultado</button></div>' +
      '</form>' +
      '<p class="diag-back"><a href="#/diagnostico">← Todos os diagnósticos</a></p>';
  }

  function diagReporte(mod, qs) {
    var p = 0;
    qs.forEach(function (q, i) { if (diagRun.picked[i] === q.a) p++; });
    var lvl = diagLevel(p, qs.length);
    var fracos = [];

    var itens = qs.map(function (q, i) {
      var picked = diagRun.picked[i];
      var ok = picked === q.a;
      if (!ok && fracos.indexOf(q.cap) === -1) fracos.push(q.cap);
      return '<li class="diag-item ' + (ok ? "is-ok" : "is-no") + '">' +
        '<p class="diag-q"><span class="diag-n">' + (i + 1) + '</span>' + q.q + '</p>' +
        (ok
          ? '<p class="diag-ans">✓ <strong>A tua resposta:</strong> ' + q.opts[q.a] + '</p>'
          : '<p class="diag-ans">✗ <strong>A tua resposta:</strong> ' + (picked === null ? "—" : q.opts[picked]) + '</p>' +
            '<p class="diag-ans is-right"><strong>Certa:</strong> ' + q.opts[q.a] + '</p>') +
        '<p class="diag-fb">' + q.fb + '</p>' +
        (ok ? "" : '<p class="diag-link">Rever: ' + diagCapLink(q.cap) + '</p>') +
        '</li>';
    }).join("");

    var conselho = fracos.length
      ? '<div class="callout tip"><span class="ci" aria-hidden="true">→</span><div><p><strong>Próximo passo:</strong> ' +
        'revê ' + (fracos.length === 1 ? "o capítulo" : "os capítulos") + " " +
        fracos.map(diagCapLink).join(", ") + ', com atenção aos checkpoints. ' +
        'Quando te sentires seguro, volta aqui e repete o diagnóstico — o objetivo é ver o número subir.</p></div></div>'
      : '<div class="callout key"><span class="ci" aria-hidden="true">✓</span><div><p><strong>Módulo sólido.</strong> ' +
        'Acertaste em tudo. Passa ao módulo seguinte ou resolve os problemas do capítulo para consolidar.</p></div></div>';

    return '<div class="page-eyebrow">Diagnóstico · Módulo ' + esc(mod.numero) + '</div>' +
      '<h1>' + esc(mod.titulo) + '</h1>' +
      '<div class="diag-score ' + lvl.cls + '"><b>' + p + "/" + qs.length + '</b><span>' + lvl.txt + '</span></div>' +
      conselho +
      '<h2>Pergunta a pergunta</h2>' +
      '<ol class="diag-list">' + itens + '</ol>' +
      '<div class="diag-foot"><button type="button" id="diag-repetir" class="btn-primary">Repetir o diagnóstico</button>' +
      '<a class="linklike" href="#/diagnostico">Voltar aos diagnósticos</a></div>';
  }

  function wireDiagnostico() {
    function refreshCount() {
      if (!diagRun) return;
      var n = diagRun.picked.filter(function (v) { return v !== null; }).length;
      var out = el("diag-count"), btn = el("diag-submit");
      if (out) out.textContent = n + " de " + diagRun.picked.length + " respondidas";
      if (btn) btn.disabled = n < diagRun.picked.length;
    }

    qsa("input[name^='dg-']").forEach(function (inp) {
      inp.addEventListener("change", function () {
        if (!diagRun) return;
        diagRun.picked[Number(inp.getAttribute("data-i"))] = Number(inp.value);
        refreshCount();
      });
    });
    refreshCount();

    var form = el("diag-form");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (!diagRun || diagRun.picked.indexOf(null) !== -1) return;
        var qs = DIAG[diagRun.modId] || [];
        var p = 0;
        qs.forEach(function (q, i) { if (diagRun.picked[i] === q.a) p++; });
        diagRun.submitted = true;
        diagRes[diagRun.modId] = { p: p, t: qs.length, ts: Date.now() };
        saveDiag();
        render();
        window.scrollTo(0, 0);
      });
    }

    var rep = el("diag-repetir");
    if (rep) {
      rep.addEventListener("click", function () {
        diagRun = null;
        render();
        window.scrollTo(0, 0);
      });
    }
  }

  /* ---------------------------------------------------------
     Vista: formulário global
     --------------------------------------------------------- */

  function viewFormulario() {
    var sections = CURSO.map(function (mod) {
      var rows = [];
      (mod.capitulos || []).forEach(function (cap) {
        (cap.formulas || []).forEach(function (f, i) {
          rows.push({ mod: mod, cap: cap, f: f, i: i, quando: CONDICOES[cap.id + "::" + i] || "" });
        });
      });
      if (!rows.length) return "";
      var body = rows.map(function (r) {
        return '<div class="formula-row" data-search="' +
          esc(semAcentos(r.f.nome + " " + stripHtml(r.f.expr) + " " + stripHtml(r.f.onde || "") + " " +
            r.quando + " " + r.cap.titulo)) + '">' +
          '<div><div class="f-name">' + r.f.nome + '</div>' +
          '<div class="f-if">' + (r.f.onde || "") +
          ' — <a href="#/capitulo/' + r.cap.id + '">' + esc(r.cap.numero + " " + r.cap.titulo) + '</a></div>' +
          (r.quando ? '<div class="f-when">' + r.quando + '</div>' : "") + '</div>' +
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
      var q = semAcentos(input.value.trim());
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
        text: semAcentos(cap.titulo + " " + cap.resumo + " " + text),
        href: "#/capitulo/" + cap.id
      });
      (cap.exercicios || []).forEach(function (ex, i) {
        var tags = TAGS[exId(cap.id, i)] || [];
        searchIndex.push({
          kind: "Exercício",
          title: cap.numero + " · " + stripHtml(ex.enunciado).slice(0, 90).trim() + "…",
          sub: "Problema " + (i + 1) + " — " + cap.titulo,
          text: semAcentos(stripHtml(ex.enunciado) + " " + stripHtml(ex.solucao) + " " + tags.join(" ")),
          href: "#/capitulo/" + cap.id + "/ex-" + cap.id + "-" + i
        });
      });
      (cap.formulas || []).forEach(function (f, i) {
        searchIndex.push({
          kind: "Fórmula",
          title: f.nome,
          sub: stripHtml(f.expr) + " — " + cap.titulo,
          text: semAcentos(f.nome + " " + stripHtml(f.expr) + " " + stripHtml(f.onde || "") + " " +
            (CONDICOES[cap.id + "::" + i] || "")),
          href: "#/formulario"
        });
      });
    });
  }

  function highlightText(text, q) {
    if (!q) return esc(text);
    var qn = semAcentos(q);
    var norm = "", map = [];
    for (var i = 0; i < text.length; i++) {
      var c = semAcentos(text.charAt(i));
      for (var k = 0; k < c.length; k++) { norm += c.charAt(k); map.push(i); }
    }
    var idx = norm.indexOf(qn);
    if (idx === -1) return esc(text);
    var start = map[idx];
    var end = idx + qn.length - 1 < map.length ? map[idx + qn.length - 1] + 1 : text.length;
    return esc(text.slice(0, start)) + "<mark>" + esc(text.slice(start, end)) +
      "</mark>" + esc(text.slice(end));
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
      var hits = searchIndex.filter(function (it) { return it.text.indexOf(semAcentos(q)) !== -1; });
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
    if (parts[0] === "revisao") return { view: "revisao" };
    if (parts[0] === "treino") return { view: "treino", tab: parts[1] === "graficos" ? "graficos" : "dcl" };
    if (parts[0] === "diagnostico") return { view: "diagnostico", modId: parts[1] || null };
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
      var current = (target === "indice" && (r.view === "indice" || r.view === "capitulo")) ||
        (target === "formulario" && r.view === "formulario") ||
        (target === "revisao" && r.view === "revisao") ||
        (target === "treino" && r.view === "treino") ||
        (target === "diagnostico" && r.view === "diagnostico");
      if (current) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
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
    } else if (r.view === "revisao") {
      main.innerHTML = viewRevisao();
      lastEntry = null;
      setActiveNav(null);
      wireExercises(function (card) {
        var key = card.getAttribute("data-key");
        var st = stateOf(key);
        var wrap = card.closest(".review-item") || card;
        wrap.remove();
        updateReviewCount();
        updateProgressUI();
        var note = el("revisao-note");
        if (note) {
          note.textContent = st
            ? "Reagendado para " + new Date(st.due).toLocaleDateString("pt-PT") + "."
            : "Removido da fila.";
          note.hidden = false;
        }
      });
      window.scrollTo(0, 0);
      document.title = "Revisão de hoje — Fundamentos de Física";
    } else if (r.view === "diagnostico") {
      main.innerHTML = viewDiagnostico(r.modId);
      lastEntry = null;
      setActiveNav(null);
      wireDiagnostico();
      window.scrollTo(0, 0);
      document.title = (r.modId ? "Diagnóstico" : "Diagnóstico por módulo") + " — Fundamentos de Física";
    } else if (r.view === "treino") {
      main.innerHTML = viewTreino(r.tab);
      lastEntry = null;
      setActiveNav(null);
      if (r.tab === "graficos") wireGraficos();
      else wireTreino();
      window.scrollTo(0, 0);
      document.title = (r.tab === "graficos" ? "Treino de gráficos" : "Treino de diagramas") + " — Fundamentos de Física";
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
    // Índice interno do capítulo: rolar sem alterar a rota
    qsa(".chapter-toc a").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var target = document.getElementById(a.getAttribute("href").slice(1));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    wireExercises(function () { refreshCounters(entry); });

    qsa(".checkpoint").forEach(function (cp) {
      var fb = qs(".cp-fb", cp);
      qsa(".cp-opt", cp).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (btn.disabled) return;
          fb.hidden = false;
          if (btn.getAttribute("data-correct") !== "1") {
            btn.classList.add("is-wrong");
            fb.className = "cp-fb no";
            return;
          }
          fb.className = "cp-fb ok";
          qsa(".cp-opt", cp).forEach(function (b) {
            b.disabled = true;
            b.classList.remove("is-wrong");
          });
          btn.classList.add("is-right");
        });
      });
    });
  }

  function wireExercises(onChange) {
    qsa(".js-hint").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("aria-controls"));
        if (!target) return;
        var show = target.hidden;
        target.hidden = !show;
        btn.setAttribute("aria-expanded", show ? "true" : "false");
        qs(".lbl", btn).textContent = (show ? "Fechar " : "") + btn.getAttribute("data-label");
      });
    });

    qsa(".js-reveal").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sol = document.getElementById(btn.getAttribute("aria-controls"));
        if (!sol) return;
        var show = sol.hidden;
        sol.hidden = !show;
        btn.setAttribute("aria-expanded", show ? "true" : "false");
        qs(".lbl", btn).textContent = show ? "Ocultar resolução" : "Resolução";
        qs(".ico", btn).textContent = show ? "🙈" : "👁";
      });
    });

    qsa(".js-check").forEach(function (btn) {
      btn.addEventListener("click", function () { checkCard(btn.closest(".exercise")); });
    });

    qsa(".check-item input").forEach(function (inp) {
      inp.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") { ev.preventDefault(); checkCard(inp.closest(".exercise")); }
      });
    });

    qsa(".self-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = btn.closest(".exercise");
        var key = card.getAttribute("data-key");
        var e = btn.getAttribute("data-e");
        var cur = stateOf(key);
        if (cur && cur.e === e) {
          delete progress[key];
        } else {
          var sch = schedule(e, cur);
          progress[key] = { e: e, t: Date.now(), n: sch.n, due: sch.due };
          if (cur && cur.b && e !== "acertei") progress[key].b = cur.b;
        }
        saveProgress();
        reflectState(card, stateOf(key));
        if (onChange) onChange(card, key);
      });
    });

    qsa(".self-block").forEach(function (sel) {
      sel.addEventListener("change", function () {
        var card = sel.closest(".exercise");
        var st = stateOf(card.getAttribute("data-key"));
        if (!st) return;
        if (sel.value) st.b = sel.value; else delete st.b;
        saveProgress();
      });
    });

    qsa(".tag-chip").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var inp = el("search-input");
        if (!inp) return;
        inp.value = btn.getAttribute("data-tag");
        inp.focus();
        inp.dispatchEvent(new Event("input"));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function refreshCounters(entry) {
    var pr = el("cap-progress");
    if (pr) pr.textContent = progressLabel(chapterStats(entry.cap));
    updateProgressUI();
    var navCount = qs('.mod-toggle[data-mod="' + entry.mod.id + '"] .mod-count');
    if (navCount) {
      var st = moduleStats(entry.mod);
      navCount.textContent = st.total ? st.acertos + "/" + st.total : "—";
      navCount.classList.toggle("is-done", st.total > 0 && st.acertos === st.total);
    }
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
      diagRes = {};
      diagRun = null;
      saveDiag();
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
