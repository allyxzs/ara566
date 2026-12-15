import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
import { registroDemo } from "../src/demo.ts";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  assert.ok(endereco && typeof endereco === "object");
  base = `http://127.0.0.1:${endereco.port}`;
});
after(() => servidor.close());

test("health e demo", async () => {
  const health = await (await fetch(`${base}/api/health`)).json();
  assert.deepEqual(health, { ok: true, agente: "ara566", porta: 5660 });
  const demo = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(demo.resumo.custoTotal, 3548.15);
  assert.equal(demo.registro.documentos.length, 6);
  assert.equal(demo.registro.pedidos.length, 5);
});

test("página é o livro de registros com selo e fita", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.ok(html.includes("Livro de Registros") && html.includes("fita") && html.includes("selo"));
  assert.ok(html.includes("não substitui cartório nem assessoria jurídica"));
});

test("POST /api/analisar e erro tratado", async () => {
  const r = await fetch(`${base}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(registroDemo()),
  });
  const resumo = await r.json();
  assert.equal(resumo.aPagar, 123.5);
  assert.equal(resumo.pedidosAtrasados, 1);

  const ruim = await fetch(`${base}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ referencia: "ontem", documentos: [], pedidos: [] }),
  });
  assert.equal(ruim.status, 400);
  assert.match((await ruim.json()).erro, /referência/);
});
