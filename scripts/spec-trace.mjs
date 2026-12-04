#!/usr/bin/env node
/**
 * SDD traceability report (SDD §32 / §38).
 *
 * Follows every functional requirement through the chain
 *
 *   docs/SDD.md (RF) → specs/<feature>/SPEC.md (RF) → ACCEPTANCE.md (AC)
 *   → TESTS.md (TC + matrix) → automated tests that cite the TC id
 *
 * and prints a Markdown report. No dependencies, read-only by default.
 *
 *   node scripts/spec-trace.mjs           # report on stdout
 *   node scripts/spec-trace.mjs --write   # also writes specs/TRACEABILITY.md
 *   node scripts/spec-trace.mjs --check   # exit 1 if an SDD requirement has no spec,
 *                                         # or a spec requirement has no test case
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SPECS = join(ROOT, "specs");
const SDD = join(ROOT, "docs", "SDD.md");
const TEST_ROOTS = ["src", "e2e"].map((d) => join(ROOT, d));
const TEST_FILE = /\.(test|spec)\.(ts|tsx|mjs|js)$/;

const RF_ID = /RF-[A-Z]+(?:-[A-Z]+)*-\d{3}/g;
const read = (path) => readFileSync(path, "utf8");
const uniq = (xs) => [...new Set(xs)];

/** Requirements the product document declares (`### RF-…` headings). */
function sddRequirements() {
  return uniq([...read(SDD).matchAll(/^###\s+(RF-[A-Z]+(?:-[A-Z]+)*-\d{3})/gm)].map((m) => m[1]));
}

/**
 * Expands the shorthand tests use to cite several cases at once:
 * `TC-NEG-01`, `TC-MOD-01..06`, `TC-NET-12/13`, `TC-SALE-03, 06..13`.
 */
function citedTestCases(text) {
  const out = [];
  const re = /TC-([A-Z]+)((?:-\d+)+)((?:\s*(?:\.\.|\/|,)\s*\d+(?![\d-]*[A-Za-z]))*)/g;
  for (const m of text.matchAll(re)) {
    const segments = m[2].split("-").filter(Boolean);
    const last = segments.pop();
    const stem = `TC-${m[1]}-${segments.map((s) => `${s}-`).join("")}`;
    const width = last.length;
    const pad = (n) => String(n).padStart(width, "0");
    let prev = Number(last);
    out.push(stem + last);
    const tokens = m[3].match(/\.\.|\/|,|\d+/g) ?? [];
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t === "..") {
        const end = Number(tokens[++i]);
        for (let n = prev + 1; n <= end; n++) out.push(stem + pad(n));
        prev = end;
      } else if (/^\d+$/.test(t)) {
        prev = Number(t);
        out.push(stem + pad(prev));
      }
    }
  }
  return out;
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (TEST_FILE.test(name)) files.push(path);
  }
  return files;
}

/** TC id → test files that cite it. */
function automatedTestCases() {
  const index = new Map();
  for (const root of TEST_ROOTS) {
    for (const file of walk(root)) {
      for (const tc of uniq(citedTestCases(read(file)))) {
        if (!index.has(tc)) index.set(tc, new Set());
        index.get(tc).add(relative(ROOT, file));
      }
    }
  }
  return index;
}

function field(spec, name) {
  const m = spec.match(new RegExp(`^- \\*\\*${name}:\\*\\*\\s*(.+)$`, "m"));
  return m ? m[1].trim() : "—";
}

function readFeature(name, automated) {
  const dir = join(SPECS, name);
  const spec = read(join(dir, "SPEC.md"));
  const acceptance = read(join(dir, "ACCEPTANCE.md"));
  const tests = read(join(dir, "TESTS.md"));

  const title = spec.split("\n", 1)[0].replace(/^#\s*/, "");
  // A spec owns the RFs of its "Requisitos Relacionados" table; other mentions are
  // dependencies on another feature (e.g. suppliers citing RF-PROD-007 of catalog).
  const tableRows = spec.split("\n").filter((l) => /^\|\s*RF-/.test(l));
  const requirements = uniq(
    tableRows.length ? tableRows.map((l) => l.match(RF_ID)[0]) : (spec.match(RF_ID) ?? []),
  );
  const criteria = uniq(
    [...acceptance.matchAll(/^#{2,3}\s+(AC-[A-Za-z0-9-]+)/gm)].map((m) => m[1]),
  );
  const cases = uniq([...tests.matchAll(/^###\s+(TC-[A-Z]+(?:-\d+)+)/gm)].map((m) => m[1]));

  // Matrix rows: | RF | AC | TC | … — an RF is "specified" when a row links it to a TC.
  const linked = new Set();
  for (const row of tests.split("\n").filter((l) => /^\|\s*RF-/.test(l))) {
    const rfs = row.match(RF_ID) ?? [];
    if (/TC-[A-Z]+/.test(row)) rfs.forEach((rf) => linked.add(rf));
  }

  const automatedCases = cases.filter((tc) => automated.has(tc));
  return {
    name,
    title,
    status: field(spec, "Status"),
    requirements,
    unlinked: requirements.filter((rf) => !linked.has(rf)),
    criteria,
    cases,
    automatedCases,
    manualCases: cases.filter((tc) => !automated.has(tc)),
  };
}

const pct = (a, b) => (b === 0 ? "—" : `${Math.round((100 * a) / b)}%`);
const bar = (a, b) => {
  if (b === 0) return "";
  const filled = Math.round((10 * a) / b);
  return "█".repeat(filled) + "░".repeat(10 - filled);
};

function report() {
  const automated = automatedTestCases();
  const features = readdirSync(SPECS)
    .filter((n) => !n.startsWith("_") && statSync(join(SPECS, n)).isDirectory())
    .map((n) => readFeature(n, automated))
    .sort((a, b) => a.title.localeCompare(b.title, "pt-BR", { numeric: true }));

  const sdd = sddRequirements();
  const specified = new Set(features.flatMap((f) => f.requirements));
  const orphanRequirements = sdd.filter((rf) => !specified.has(rf));
  const extraRequirements = [...specified].filter((rf) => !sdd.includes(rf));

  const sum = (key) => features.reduce((n, f) => n + f[key].length, 0);
  const totals = {
    rf: sum("requirements"),
    unlinked: sum("unlinked"),
    ac: sum("criteria"),
    tc: sum("cases"),
    auto: sum("automatedCases"),
  };

  const lines = [];
  const p = (s = "") => lines.push(s);

  p("# Matriz de rastreabilidade — Vestiq");
  p();
  p("> Gerado por `npm run spec:trace -- --write` a partir de `docs/SDD.md`, `specs/*/` e");
  p("> dos testes em `src/` e `e2e/`. **Não editar à mão** — rode o script de novo.");
  p();
  p("Cadeia medida (SDD §32): `RF` (requisito) → `AC` (critério de aceitação) →");
  p("`TC` (caso de teste) → teste automatizado que cita o `TC` no nome ou comentário.");
  p();
  p("## Resumo");
  p();
  p("| Indicador | Valor |");
  p("| --- | --- |");
  p(
    `| Requisitos do SDD (§9–§18) com spec | **${sdd.length - orphanRequirements.length}/${sdd.length}** (${pct(sdd.length - orphanRequirements.length, sdd.length)}) |`,
  );
  p(
    `| Requisitos adicionados pelas specs (pós-MVP e refinamentos) | ${extraRequirements.length} |`,
  );
  p(
    `| Requisitos das specs com caso de teste na matriz | **${totals.rf - totals.unlinked}/${totals.rf}** (${pct(totals.rf - totals.unlinked, totals.rf)}) |`,
  );
  p(`| Critérios de aceitação (Gherkin) | ${totals.ac} |`);
  p(`| Casos de teste especificados | ${totals.tc} |`);
  p(
    `| Casos de teste citados por testes automatizados | **${totals.auto}/${totals.tc}** (${pct(totals.auto, totals.tc)}) |`,
  );
  p();
  p("## Por feature");
  p();
  p("| Spec | Status | RF | AC | TC | TC automatizados | |");
  p("| --- | --- | ---: | ---: | ---: | ---: | --- |");
  for (const f of features) {
    p(
      `| [${f.title}](./${f.name}/SPEC.md) | ${f.status} | ${f.requirements.length} | ${f.criteria.length} | ${f.cases.length} | ${f.automatedCases.length} (${pct(f.automatedCases.length, f.cases.length)}) | \`${bar(f.automatedCases.length, f.cases.length)}\` |`,
    );
  }
  p();
  p("## Lacunas");
  p();
  if (orphanRequirements.length) {
    p(`**Requisitos do SDD sem spec:** ${orphanRequirements.join(", ")}`);
  } else {
    p("**Requisitos do SDD sem spec:** nenhum ✅");
  }
  p();
  const unlinked = features.filter((f) => f.unlinked.length);
  if (unlinked.length) {
    p("**Requisitos sem linha na matriz de `TESTS.md`:**");
    p();
    for (const f of unlinked) p(`- \`${f.name}\`: ${f.unlinked.join(", ")}`);
  } else {
    p("**Requisitos sem linha na matriz de `TESTS.md`:** nenhum ✅");
  }
  p();
  p("**Casos de teste ainda não citados por um teste automatizado** — podem estar");
  p("cobertos por testes que não trazem o id no nome, ou ser verificação manual:");
  p();
  for (const f of features.filter((x) => x.manualCases.length)) {
    p(`- \`${f.name}\` (${f.manualCases.length}): ${f.manualCases.join(", ")}`);
  }
  p();
  p("## Onde cada caso automatizado é testado");
  p();
  p("<details><summary>Expandir</summary>");
  p();
  p("| TC | Arquivos |");
  p("| --- | --- |");
  for (const f of features) {
    for (const tc of f.automatedCases) {
      const files = [...automated.get(tc)].sort().map((file) => `\`${file}\``);
      p(`| ${tc} | ${files.join("<br>")} |`);
    }
  }
  p();
  p("</details>");

  return { markdown: lines.join("\n") + "\n", orphanRequirements, totals };
}

const args = new Set(process.argv.slice(2));
const { markdown, orphanRequirements, totals } = report();
process.stdout.write(markdown);

if (args.has("--write")) {
  writeFileSync(join(SPECS, "TRACEABILITY.md"), markdown);
  process.stderr.write("\n✔ specs/TRACEABILITY.md atualizado\n");
}
if (args.has("--check") && (orphanRequirements.length || totals.unlinked)) {
  process.stderr.write(
    `\n✖ rastreabilidade incompleta: ${orphanRequirements.length} RF do SDD sem spec, ${totals.unlinked} RF sem caso de teste\n`,
  );
  process.exit(1);
}
