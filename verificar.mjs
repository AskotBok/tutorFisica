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
// as figuras são carregadas antes dos dados, tal como no index.html
vm.runInContext(fs.readFileSync(path.join(process.cwd(), 'assets', 'js', 'figures.js'), 'utf8'), sandbox, { filename: 'figures.js' });
sandbox.FIG = sandbox.window.FIG;
for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, f), 'utf8'), sandbox, { filename: f });
}
const CURSO = sandbox.window.CURSO || [];
const RESPOSTAS = sandbox.window.RESPOSTAS || {};
const CONDICOES = sandbox.window.CONDICOES || {};
const CHECKPOINTS = sandbox.window.CHECKPOINTS || {};
const TAGS = sandbox.window.TAGS || {};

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

for (const mod of CURSO) {
  if (!mod.id || !mod.titulo) problems.push('module missing id/title');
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

console.log(`Módulos: ${CURSO.length}`);
console.log(`Capítulos: ${ids.size}`);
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
console.log(problems.length
  ? `\nPROBLEMAS (${problems.length}):\n` + problems.map((p) => ' - ' + p).join('\n')
  : '\nSem problemas estruturais.');
process.exitCode = problems.length ? 1 : 0;
