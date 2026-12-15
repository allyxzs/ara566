import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const bin = new URL("../bin/ara566", import.meta.url).pathname;
const exemplo = new URL("../exemplo/documentos.json", import.meta.url).pathname;

test("CLI --version, demo, vencimento, prazo, grafico e analisar", () => {
  assert.match(execFileSync(bin, ["--version"], { encoding: "utf-8" }), /ara566 1\.0\.0/);
  assert.match(execFileSync(bin, ["demo"], { encoding: "utf-8" }), /Cartórios & Documentos/);
  assert.match(
    execFileSync(bin, ["vencimento", "2026-08-10", "6", "2026-12-15"], { encoding: "utf-8" }),
    /Vence em 10\/02\/2027 \(em 57 dias/,
  );
  assert.match(
    execFileSync(bin, ["prazo", "2026-11-20", "15", "2026-12-15"], { encoding: "utf-8" }),
    /Prazo final 05\/12\/2026 já passou \(10 dias atrás/,
  );
  assert.match(execFileSync(bin, ["grafico"], { encoding: "utf-8" }), /<svg/);
  const resumo = JSON.parse(execFileSync(bin, ["analisar", exemplo], { encoding: "utf-8" }));
  assert.equal(resumo.custoTotal, 3548.15);
});
