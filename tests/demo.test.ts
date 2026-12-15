import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { rodarDemo, registroDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo é determinística e traz os números conferidos", () => {
  const a = rodarDemo();
  assert.equal(a, rodarDemo());
  assert.match(a, /Cartórios & Documentos \(demo local, dados fictícios\)/);
  assert.match(a, /venceu em 20\/03\/2026 \(270 dias atrás\)/);
  assert.match(a, /documentos R\$ 2\.354,65 \+ pedidos R\$ 1\.193,50 = R\$ 3\.548,15 · a pagar R\$ 123,50/);
  assert.match(a, /Não substitui cartório nem assessoria jurídica/);
  assert.equal(registroDemo().referencia, "2026-12-15");
});

test("grafico é determinístico e bate com assets/grafico.svg", () => {
  const svg = graficoSVG();
  assert.equal(svg, graficoSVG());
  assert.match(svg, /<svg/);
  assert.match(svg, /vencido há 270 dias/);
  const salvo = readFileSync(new URL("../assets/grafico.svg", import.meta.url), "utf-8");
  assert.equal(svg, salvo);
});
