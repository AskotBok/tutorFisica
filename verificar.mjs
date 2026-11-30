/* Valida o conteúdo do curso: estrutura, ids únicos e HTML balanceado.
   Uso:  node verificar.mjs
   Requer apenas Node.js (sem dependências). */
import fs from 'fs';
import path from 'path';
import vm from 'vm';

const dataDir = path.join(process.cwd(), 'assets', 'js', 'data');
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.js'));

const sandbox = { window: {} };
vm.createContext(sandbox);
// as figuras e a notação de matrizes são carregadas antes dos dados, tal como no index.html
vm.runInContext(fs.readFileSync(path.join(process.cwd(), 'assets', 'js', 'figures.js'), 'utf8'), sandbox, { filename: 'figures.js' });
sandbox.FIG = sandbox.window.FIG;
vm.runInContext(fs.readFileSync(path.join(process.cwd(), 'assets', 'js', 'matrizes.js'), 'utf8'), sandbox, { filename: 'matrizes.js' });
sandbox.MAT = sandbox.window.MAT;
sandbox.MATV = sandbox.window.MATV;
sandbox.SYS = sandbox.window.SYS;
for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, f), 'utf8'), sandbox, { filename: f });
}
const CURSO = sandbox.window.CURSO || [];
const ALG = sandbox.window.ALGEBRA || { modulos: [] };
const RESPOSTAS = sandbox.window.RESPOSTAS || {};
const CONDICOES = sandbox.window.CONDICOES || {};
const CHECKPOINTS = sandbox.window.CHECKPOINTS || {};
const TAGS = sandbox.window.TAGS || {};
const TREINO = sandbox.window.TREINO || [];
const GRAFICOS = sandbox.window.GRAFICOS || [];
const DIAG = sandbox.window.DIAGNOSTICO || {};
const TREINO_ALG = sandbox.window.TREINO_ALG || { procedimentos: [], vf: [] };
const DICAS_ALG = sandbox.window.DICAS_ALG || {};
const CONFIRMA_ALG = sandbox.window.CONFIRMA_ALG || {};
const JUSTIFICA_ALG = sandbox.window.JUSTIFICA_ALG || {};
const DRILLS_ALG = sandbox.window.DRILLS_ALG || [];
const GAUSS_ALG = sandbox.window.GAUSS_ALG || [];
const MODULOS_ALG = ALG.modulos || [];
const TODOS_MODULOS = CURSO.concat(MODULOS_ALG);

const problems = [];
const ids = new Set();
const capById = new Map();
let totalEx = 0, totalFormula = 0, totalSections = 0, totalExamples = 0, figures = 0;
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);

function checkHtml(where, html) {
  if (typeof html !== 'string') return;
  if (html.includes('${')) problems.push(`${where}: template literal leftover`);
  if (/undefined|NaN/.test(html)) problems.push(`${where}: contains undefined/NaN`);
  const re = /<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g;
  const stack = [];
  let m;
  while ((m = re.exec(html))) {
    const whole = m[0];
    const tag = m[1].toLowerCase();
    const selfClose = m[2] === '/' || VOID.has(tag);
    if (whole.startsWith('</')) {
      if (!stack.length) { problems.push(`${where}: closing </${tag}> without opener`); continue; }
      const top = stack.pop();
      if (top !== tag) problems.push(`${where}: </${tag}> closes <${top}>`);
    } else if (!selfClose) {
      stack.push(tag);
    }
  }
  if (stack.length) problems.push(`${where}: unclosed ${stack.slice(-4).join(',')}`);
}

for (const mod of TODOS_MODULOS) {
  if (!mod.id || !mod.titulo) problems.push('module missing id/title');
  if (ids.has(mod.id)) problems.push(`duplicate module id ${mod.id}`);
  ids.add(mod.id);
  for (const cap of mod.capitulos || []) {
    if (ids.has(cap.id)) problems.push(`duplicate chapter id ${cap.id}`);
    ids.add(cap.id);
    if (!cap.secoes || !cap.secoes.length) problems.push(`${cap.id}: no secoes`);
    if (!cap.exemplos || !cap.exemplos.length) problems.push(`${cap.id}: no exemplos`);
    if (!cap.exercicios || !cap.exercicios.length) problems.push(`${cap.id}: no exercicios`);
    capById.set(cap.id, cap);
    totalSections += (cap.secoes || []).length;
    totalExamples += (cap.exemplos || []).length;
    totalFormula += (cap.formulas || []).length;
    (cap.secoes || []).forEach((s, i) => {
      checkHtml(`${cap.id} secao ${i}`, s.html);
      if (s.figura) { figures++; checkHtml(`${cap.id} secao ${i} figura`, s.figura); }
    });
    (cap.formulas || []).forEach((f, i) => checkHtml(`${cap.id} formula ${i}`, f.expr));
    (cap.exemplos || []).forEach((e, i) => {
      checkHtml(`${cap.id} exemplo ${i}`, e.enunciado);
      (e.passos || []).forEach((p, j) => checkHtml(`${cap.id} exemplo ${i} passo ${j}`, p));
      checkHtml(`${cap.id} exemplo ${i} resultado`, e.resultado);
      if (e.figura) { figures++; checkHtml(`${cap.id} exemplo ${i} figura`, e.figura); }
    });
    (cap.exercicios || []).forEach((e, i) => {
      totalEx++;
      if (!e.solucao || !e.solucao.trim()) problems.push(`${cap.id} ex${i + 1}: no solucao`);
      if (!e.fonte) problems.push(`${cap.id} ex${i + 1}: no fonte`);
      if (!e.nivel) problems.push(`${cap.id} ex${i + 1}: no nivel`);
      checkHtml(`${cap.id} ex${i + 1} enunciado`, e.enunciado);
      checkHtml(`${cap.id} ex${i + 1} solucao`, e.solucao);
      if (e.figura) { figures++; checkHtml(`${cap.id} ex${i + 1} figura`, e.figura); }
    });
  }
}

let respostasOk = 0;
for (const [key, list] of Object.entries(RESPOSTAS)) {
  const [capId, idxRaw] = key.split("::");
  const cap = capById.get(capId);
  const idx = Number(idxRaw);
  if (!cap) { problems.push(`respostas: capítulo inexistente ${capId}`); continue; }
  if (!Number.isInteger(idx) || idx < 0 || idx >= cap.exercicios.length) {
    problems.push(`respostas: índice inválido ${key}`);
    continue;
  }
  if (!Array.isArray(list) || !list.length) { problems.push(`respostas: ${key} sem itens`); continue; }
  let bad = false;
  for (const it of list) {
    if (typeof it.v !== "number" || !Number.isFinite(it.v)) { problems.push(`respostas: ${key} valor não numérico`); bad = true; }
    if (it.tol != null && (typeof it.tol !== "number" || it.tol <= 0)) { problems.push(`respostas: ${key} tolerância inválida`); bad = true; }
  }
  if (!bad) respostasOk++;
}

console.log(`Módulos: ${CURSO.length} (física) + ${MODULOS_ALG.length} (álgebra)`);
console.log(`Capítulos: ${capById.size}`);
console.log(`Secções: ${totalSections} | Fórmulas: ${totalFormula} | Exemplos: ${totalExamples}`);
console.log(`Exercícios: ${totalEx}`);
console.log(`Figuras: ${figures}`);
console.log(`Respostas numéricas verificáveis: ${respostasOk} de ${totalEx} exercícios`);

let condicoesOk = 0;
for (const [key, txt] of Object.entries(CONDICOES)) {
  const [capId, idxRaw] = key.split("::");
  const cap = capById.get(capId);
  const idx = Number(idxRaw);
  if (!cap) { problems.push(`condicoes: capítulo inexistente ${capId}`); continue; }
  if (!Number.isInteger(idx) || idx < 0 || idx >= (cap.formulas || []).length) {
    problems.push(`condicoes: índice de fórmula inválido ${key}`);
    continue;
  }
  if (typeof txt !== "string" || !txt.trim()) { problems.push(`condicoes: ${key} vazia`); continue; }
  condicoesOk++;
}
console.log(`Condições de aplicação: ${condicoesOk} de ${totalFormula} fórmulas`);

let checkpointsOk = 0;
for (const [key, cp] of Object.entries(CHECKPOINTS)) {
  const [capId, idxRaw] = key.split("::");
  const cap = capById.get(capId);
  const idx = Number(idxRaw);
  if (!cap) { problems.push(`checkpoints: capítulo inexistente ${capId}`); continue; }
  if (!Number.isInteger(idx) || idx < 0 || idx >= (cap.secoes || []).length) {
    problems.push(`checkpoints: índice de secção inválido ${key}`);
    continue;
  }
  if (!cp || typeof cp.q !== "string" || !cp.q.trim()) { problems.push(`checkpoints: ${key} sem pergunta`); continue; }
  if (!Array.isArray(cp.opts) || cp.opts.length < 2 || cp.opts.length > 4) {
    problems.push(`checkpoints: ${key} precisa de 2 a 4 opções`);
    continue;
  }
  if (!Number.isInteger(cp.a) || cp.a < 0 || cp.a >= cp.opts.length) {
    problems.push(`checkpoints: ${key} resposta correta inválida`);
    continue;
  }
  if (typeof cp.fb !== "string" || !cp.fb.trim()) { problems.push(`checkpoints: ${key} sem explicação`); continue; }
  checkpointsOk++;
}
console.log(`Checkpoints de leitura: ${checkpointsOk} de ${totalSections} secções`);

let tagsOk = 0;
const vocab = new Set();
for (const [key, list] of Object.entries(TAGS)) {
  const [capId, idxRaw] = key.split("::");
  const cap = capById.get(capId);
  const idx = Number(idxRaw);
  if (!cap) { problems.push(`tags: capítulo inexistente ${capId}`); continue; }
  if (!Number.isInteger(idx) || idx < 0 || idx >= cap.exercicios.length) {
    problems.push(`tags: índice de exercício inválido ${key}`);
    continue;
  }
  if (!Array.isArray(list) || !list.length) { problems.push(`tags: ${key} sem etiquetas`); continue; }
  if (list.some((t) => typeof t !== "string" || !t.trim())) { problems.push(`tags: ${key} tem etiqueta inválida`); continue; }
  list.forEach((t) => vocab.add(t.toLowerCase()));
  tagsOk++;
}
console.log(`Etiquetas de situação: ${tagsOk} de ${totalEx} exercícios (${vocab.size} etiquetas distintas)`);

let guiasOk = 0, dicasExOk = 0;
for (const mod of MODULOS_ALG) {
  for (const cap of mod.capitulos) {
    const g = DICAS_ALG[cap.id];
    if (!g) { problems.push(`dicas: capítulo de álgebra sem guia ${cap.id}`); continue; }
    const faltam = ["r", "m", "e"].filter((k) => typeof g[k] !== "string" || !g[k].trim());
    if (faltam.length) { problems.push(`dicas: ${cap.id} sem os níveis ${faltam.join("/")}`); continue; }
    guiasOk++;
  }
}
for (const [key, g] of Object.entries(DICAS_ALG)) {
  const [capId, idxRaw] = key.split("::");
  const cap = capById.get(capId);
  if (!cap || capId.charAt(0) !== "a") { problems.push(`dicas: chave inválida ${key}`); continue; }
  if (idxRaw == null) continue;
  const idx = Number(idxRaw);
  if (!Number.isInteger(idx) || idx < 0 || idx >= cap.exercicios.length) {
    problems.push(`dicas: índice de exercício inválido ${key}`);
    continue;
  }
  const faltam = ["r", "m", "e"].filter((k) => typeof g[k] !== "string" || !g[k].trim());
  if (faltam.length) { problems.push(`dicas: ${key} sem os níveis ${faltam.join("/")}`); continue; }
  dicasExOk++;
}
const nCapsAlg = MODULOS_ALG.reduce((n, m) => n + m.capitulos.length, 0);
const nExAlg = MODULOS_ALG.reduce((n, m) => n + m.capitulos.reduce((k, c) => k + c.exercicios.length, 0), 0);
console.log(`Dicas progressivas de álgebra: ${guiasOk} de ${nCapsAlg} capítulos (${Object.keys(DICAS_ALG).length} guias, ${dicasExOk} exceções por exercício)`);

let confirmaOk = 0;
for (const mod of MODULOS_ALG) {
  for (const cap of mod.capitulos) {
    cap.exercicios.forEach((_, i) => {
      const key = `${cap.id}::${i}`;
      const list = CONFIRMA_ALG[key] || CONFIRMA_ALG[cap.id];
      if (!Array.isArray(list) || !list.length) { problems.push(`confirma: ${key} sem lista de verificação`); return; }
      if (list.length < 2) { problems.push(`confirma: ${key} precisa de pelo menos 2 pontos`); return; }
      if (list.some((c) => typeof c !== "string" || !c.trim())) { problems.push(`confirma: ${key} tem item inválido`); return; }
      confirmaOk++;
    });
  }
}
for (const key of Object.keys(CONFIRMA_ALG)) {
  const [capId, idxRaw] = key.split("::");
  const cap = capById.get(capId);
  if (!cap || capId.charAt(0) !== "a") { problems.push(`confirma: chave inválida ${key}`); continue; }
  if (idxRaw != null) {
    const idx = Number(idxRaw);
    if (!Number.isInteger(idx) || idx < 0 || idx >= cap.exercicios.length) problems.push(`confirma: índice inválido ${key}`);
  }
}
console.log(`Confirma tu mesmo: ${confirmaOk} de ${nExAlg} exercícios de álgebra`);

let justificaOk = 0;
for (const [key, j] of Object.entries(JUSTIFICA_ALG)) {
  const [capId, idxRaw] = key.split("::");
  const cap = capById.get(capId);
  if (!cap || idxRaw == null) { problems.push(`justifica: chave inválida ${key}`); continue; }
  const idx = Number(idxRaw);
  if (!Number.isInteger(idx) || idx < 0 || idx >= cap.exercicios.length) {
    problems.push(`justifica: índice de exercício inválido ${key}`);
    continue;
  }
  if (!Array.isArray(j.passos) || j.passos.length < 3) { problems.push(`justifica: ${key} precisa de 3 passos`); continue; }
  if (j.passos.some((p) => typeof p !== "string" || !p.trim())) { problems.push(`justifica: ${key} com passo inválido`); continue; }
  if (typeof j.armadilha !== "string" || !j.armadilha.trim()) { problems.push(`justifica: ${key} sem armadilha`); continue; }
  justificaOk++;
}
console.log(`Como se justifica: ${justificaOk} exercícios com esqueleto de demonstração`);

let drillOk = 0, drillItens = 0;
if (!Array.isArray(DRILLS_ALG) || !DRILLS_ALG.length) problems.push("drills: DRILLS_ALG vazio");
else {
  const idsDrill = new Set();
  for (const d of DRILLS_ALG) {
    if (!d || typeof d.id !== "string" || !d.id) { problems.push("drills: item sem id"); continue; }
    if (idsDrill.has(d.id)) problems.push(`drills: id duplicado ${d.id}`);
    idsDrill.add(d.id);
    if (!d.nome || !d.descricao || typeof d.gerar !== "function") { problems.push(`drills: ${d.id} incompleto`); continue; }
    let falhou = false;
    for (let i = 0; i < 25; i++) {
      let it;
      try { it = d.gerar(); } catch (e) { problems.push(`drills: ${d.id} gerar() falhou (${e.message})`); falhou = true; break; }
      drillItens++;
      if (!it || typeof it.q !== "string" || !it.q.trim()) { problems.push(`drills: ${d.id} item sem pergunta`); falhou = true; break; }
      if (!Array.isArray(it.opts) || it.opts.length < 3 || it.opts.length > 4) { problems.push(`drills: ${d.id} item com ${it.opts && it.opts.length} opções`); falhou = true; break; }
      if (new Set(it.opts).size !== it.opts.length) { problems.push(`drills: ${d.id} item com opções repetidas`); falhou = true; break; }
      if (!Number.isInteger(it.a) || it.a < 0 || it.a >= it.opts.length) { problems.push(`drills: ${d.id} resposta correta inválida`); falhou = true; break; }
      if (typeof it.fb !== "string" || !it.fb.trim()) { problems.push(`drills: ${d.id} item sem explicação`); falhou = true; break; }
    }
    if (!falhou) drillOk++;
  }
}
console.log(`Fluência: ${drillOk} de ${DRILLS_ALG.length} geradores (${drillItens} itens amostrados)`);

function aplicaPasso(m, p) {
  const out = m.map((r) => r.slice());
  if (p.tipo === "troca") { const t = out[p.alvo]; out[p.alvo] = out[p.fonte]; out[p.fonte] = t; }
  else if (p.tipo === "escala") out[p.alvo] = out[p.alvo].map((v) => v * p.k);
  else out[p.alvo] = out[p.alvo].map((v, i) => v + p.k * out[p.fonte][i]);
  return out;
}
function ehEscada(m) {
  let ultimoPivo = -1;
  for (const r of m) {
    const pivo = r.findIndex((v) => Math.abs(v) > 1e-9);
    if (pivo === -1) continue;
    if (pivo <= ultimoPivo) return false;
    ultimoPivo = pivo;
  }
  let viuZero = false;
  for (const r of m) {
    const nula = r.every((v) => Math.abs(v) <= 1e-9);
    if (nula) viuZero = true;
    else if (viuZero) return false;
  }
  return true;
}

let gaussOk = 0;
for (const g of GAUSS_ALG) {
  if (!g.id || !g.titulo || !g.nota) { problems.push("gauss: exercício sem id/título/nota"); continue; }
  if (!Array.isArray(g.matriz) || g.matriz.some((r) => !Array.isArray(r) || r.length !== g.matriz[0].length)) {
    problems.push(`gauss: ${g.id} matriz inválida`); continue;
  }
  if (!Array.isArray(g.passos) || g.passos.length < 2) { problems.push(`gauss: ${g.id} precisa de 2 passos`); continue; }
  let m = g.matriz.map((r) => r.slice());
  let erro = false;
  for (const [i, p] of g.passos.entries()) {
    if (!["soma", "troca", "escala"].includes(p.tipo)) { problems.push(`gauss: ${g.id} passo ${i + 1} com tipo inválido`); erro = true; break; }
    if (typeof p.op !== "string" || !p.op.trim()) { problems.push(`gauss: ${g.id} passo ${i + 1} sem texto`); erro = true; break; }
    if (typeof p.porque !== "string" || !p.porque.trim()) { problems.push(`gauss: ${g.id} passo ${i + 1} sem explicação`); erro = true; break; }
    if (!Number.isInteger(p.alvo) || p.alvo < 0 || p.alvo >= m.length) { problems.push(`gauss: ${g.id} passo ${i + 1} alvo inválido`); erro = true; break; }
    if (p.tipo !== "escala" && (!Number.isInteger(p.fonte) || p.fonte < 0 || p.fonte >= m.length || p.fonte === p.alvo)) {
      problems.push(`gauss: ${g.id} passo ${i + 1} fonte inválida`); erro = true; break;
    }
    if (p.tipo !== "troca" && !Number.isFinite(p.k)) { problems.push(`gauss: ${g.id} passo ${i + 1} sem fator`); erro = true; break; }
    m = aplicaPasso(m, p);
  }
  if (erro) continue;
  if (!ehEscada(m)) { problems.push(`gauss: ${g.id} não termina em forma de escada`); continue; }
  if (!Array.isArray(g.erradas) || g.erradas.length < 2) { problems.push(`gauss: ${g.id} precisa de 2 operações erradas`); continue; }
  if (g.erradas.some((o) => g.passos.some((p) => p.op === o))) { problems.push(`gauss: ${g.id} tem uma «errada» igual a um passo correto`); continue; }
  gaussOk++;
}
console.log(`Escalonamento guiado: ${gaussOk} de ${GAUSS_ALG.length} exercícios (todos terminam em escada)`);

let treinoOk = 0;
if (!Array.isArray(TREINO)) problems.push("treino: TREINO não é um array");
else {
  const seen = new Set();
  for (const it of TREINO) {
    if (!it || typeof it.id !== "string" || !it.id) { problems.push("treino: item sem id"); continue; }
    if (seen.has(it.id)) problems.push(`treino: id duplicado ${it.id}`);
    seen.add(it.id);
    if (!it.titulo || !it.enunciado || !it.corpo) { problems.push(`treino: ${it.id} sem título/enunciado/corpo`); continue; }
    if (!Array.isArray(it.forcas) || it.forcas.length < 3) { problems.push(`treino: ${it.id} precisa de pelo menos 3 forças`); continue; }
    if (it.forcas.some((f) => !f || typeof f.f !== "string" || !f.f.trim() || typeof f.ok !== "boolean")) {
      problems.push(`treino: ${it.id} tem força inválida`); continue;
    }
    const certas = it.forcas.filter((f) => f.ok).length;
    if (certas < 2) { problems.push(`treino: ${it.id} tem menos de 2 forças corretas`); continue; }
    if (certas === it.forcas.length) { problems.push(`treino: ${it.id} não tem distratores`); continue; }
    if (typeof it.fb !== "string" || !it.fb.trim()) { problems.push(`treino: ${it.id} sem explicação`); continue; }
    treinoOk++;
  }
}
console.log(`Cenários de treino de DCL: ${treinoOk} de ${TREINO.length}`);

let graficosOk = 0;
if (!Array.isArray(GRAFICOS)) problems.push("graficos: GRAFICOS não é um array");
else {
  const seenG = new Set();
  for (const it of GRAFICOS) {
    if (!it || typeof it.id !== "string" || !it.id) { problems.push("graficos: item sem id"); continue; }
    if (seenG.has(it.id)) problems.push(`graficos: id duplicado ${it.id}`);
    seenG.add(it.id);
    if (typeof it.q !== "string" || !it.q.trim()) { problems.push(`graficos: ${it.id} sem pergunta`); continue; }
    if (!Array.isArray(it.opts) || it.opts.length < 2 || it.opts.length > 4) {
      problems.push(`graficos: ${it.id} precisa de 2 a 4 opções`); continue;
    }
    if (it.opts.some((o) => typeof o !== "string" || !o.trim())) { problems.push(`graficos: ${it.id} opção inválida`); continue; }
    if (!Number.isInteger(it.a) || it.a < 0 || it.a >= it.opts.length) { problems.push(`graficos: ${it.id} resposta inválida`); continue; }
    if (typeof it.fb !== "string" || !it.fb.trim()) { problems.push(`graficos: ${it.id} sem explicação`); continue; }
    if (typeof it.figura !== "string" || !it.figura.includes("<figure")) { problems.push(`graficos: ${it.id} sem figura`); continue; }
    graficosOk++;
  }
}
console.log(`Itens de treino de gráficos: ${graficosOk} de ${GRAFICOS.length}`);

let procOk = 0;
for (const it of TREINO_ALG.procedimentos || []) {
  if (typeof it.id !== 'string' || !it.id) { problems.push('treino-álgebra: passo sem id'); continue; }
  if (typeof it.q !== 'string' || !it.q.trim()) { problems.push(`treino-álgebra: ${it.id} sem pergunta`); continue; }
  if (!Array.isArray(it.matriz) || !it.matriz.every((r) => Array.isArray(r) && r.length)) {
    problems.push(`treino-álgebra: ${it.id} sem matriz válida`); continue;
  }
  if (!Array.isArray(it.opts) || it.opts.length < 2 || it.opts.length > 4) {
    problems.push(`treino-álgebra: ${it.id} precisa de 2 a 4 opções`); continue;
  }
  if (!Number.isInteger(it.a) || it.a < 0 || it.a >= it.opts.length) { problems.push(`treino-álgebra: ${it.id} resposta inválida`); continue; }
  if (typeof it.fb !== 'string' || !it.fb.trim()) { problems.push(`treino-álgebra: ${it.id} sem explicação`); continue; }
  procOk++;
}
let vfOk = 0;
for (const it of TREINO_ALG.vf || []) {
  if (typeof it.id !== 'string' || !it.id) { problems.push('treino-álgebra: V/F sem id'); continue; }
  if (typeof it.q !== 'string' || !it.q.trim()) { problems.push(`treino-álgebra: ${it.id} sem afirmação`); continue; }
  if (typeof it.v !== 'boolean') { problems.push(`treino-álgebra: ${it.id} sem valor lógico`); continue; }
  if (typeof it.fb !== 'string' || !it.fb.trim()) { problems.push(`treino-álgebra: ${it.id} sem justificação`); continue; }
  vfOk++;
}
console.log(`Treino de álgebra: ${procOk} passos + ${vfOk} verdadeiro/falso`);

let pendOk = 0;
for (const p of ALG.aPreparar || []) {
  if (!p.numero || !p.titulo) problems.push('álgebra: módulo em preparação sem número/título');
  else pendOk++;
}
if (pendOk) console.log(`Módulos de álgebra em preparação: ${pendOk}`);

let diagQ = 0;
const diagMods = Object.keys(DIAG);
const capToMod = new Map();
for (const m of TODOS_MODULOS) for (const c of m.capitulos || []) capToMod.set(c.id, m.id);
for (const mod of TODOS_MODULOS) {
  const qs = DIAG[mod.id];
  if (!Array.isArray(qs) || !qs.length) { problems.push(`diagnostico: módulo ${mod.id} sem perguntas`); continue; }
  if (qs.length < 3 || qs.length > 8) problems.push(`diagnostico: ${mod.id} tem ${qs.length} perguntas (esperado 3 a 8)`);
  for (const q of qs) {
    if (typeof q.q !== 'string' || !q.q.trim()) { problems.push(`diagnostico: ${mod.id} pergunta sem enunciado`); continue; }
    if (!Array.isArray(q.opts) || q.opts.length < 2 || q.opts.length > 4) {
      problems.push(`diagnostico: ${mod.id} «${q.q.slice(0, 40)}…» precisa de 2 a 4 opções`); continue;
    }
    if (q.opts.some((o) => typeof o !== 'string' || !o.trim())) { problems.push(`diagnostico: ${mod.id} opção inválida`); continue; }
    if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.opts.length) {
      problems.push(`diagnostico: ${mod.id} «${q.q.slice(0, 40)}…» com índice de resposta inválido`); continue;
    }
    if (!capById.has(q.cap)) { problems.push(`diagnostico: ${mod.id} aponta para capítulo inexistente ${q.cap}`); continue; }
    if (capToMod.get(q.cap) !== mod.id) problems.push(`diagnostico: ${mod.id} — capítulo ${q.cap} pertence a outro módulo`);
    if (typeof q.fb !== 'string' || !q.fb.trim()) { problems.push(`diagnostico: ${mod.id} pergunta sem explicação`); continue; }
    diagQ++;
  }
}
for (const k of diagMods) {
  if (!TODOS_MODULOS.some((m) => m.id === k)) problems.push(`diagnostico: chave ${k} não corresponde a nenhum módulo`);
}
console.log(`Diagnóstico por módulo: ${diagQ} perguntas em ${diagMods.length} de ${TODOS_MODULOS.length} módulos`);
console.log(problems.length
  ? `\nPROBLEMAS (${problems.length}):\n` + problems.map((p) => ' - ' + p).join('\n')
  : '\nSem problemas estruturais.');
process.exitCode = problems.length ? 1 : 0;
