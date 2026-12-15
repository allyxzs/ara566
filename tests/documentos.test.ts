import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, brl, diasEntre, situacaoDocumento, situacaoPedido, somarDias, somarMeses } from "../src/documentos.ts";
import { registroDemo } from "../src/demo.ts";

test("somarMeses prende o dia ao fim do mês e atravessa o ano", () => {
  assert.equal(somarMeses("2026-01-31", 1), "2026-02-28");
  assert.equal(somarMeses("2024-01-31", 1), "2024-02-29"); // ano bissexto
  assert.equal(somarMeses("2026-08-10", 6), "2027-02-10");
  assert.equal(somarMeses("2026-12-15", 0), "2026-12-15");
  assert.throws(() => somarMeses("2026-02-30", 1), /inexistente/);
  assert.throws(() => somarMeses("15/12/2026", 1), /AAAA-MM-DD/);
});

test("somarDias e diasEntre", () => {
  assert.equal(somarDias("2026-11-20", 15), "2026-12-05");
  assert.equal(somarDias("2026-12-31", 1), "2027-01-01");
  assert.equal(diasEntre("2026-12-15", "2027-02-10"), 57);
  assert.equal(diasEntre("2026-12-15", "2026-03-20"), -270);
});

test("situação do documento: vencido, breve, válido e sem vencimento", () => {
  const ref = "2026-12-15";
  const vencido = situacaoDocumento({ nome: "A", tipo: "certidão", emissao: "2025-03-20", validadeMeses: 12 }, ref);
  assert.deepEqual([vencido.vencimento, vencido.diasRestantes, vencido.estado], ["2026-03-20", -270, "vencido"]);
  const breve = situacaoDocumento({ nome: "B", tipo: "procuração", emissao: "2026-11-01", validadeMeses: 3 }, ref);
  assert.deepEqual([breve.vencimento, breve.diasRestantes, breve.estado], ["2027-02-01", 48, "vence em breve"]);
  const valido = situacaoDocumento({ nome: "C", tipo: "passaporte", emissao: "2021-06-15", validadeMeses: 120 }, ref);
  assert.equal(valido.estado, "válido");
  const sem = situacaoDocumento({ nome: "D", tipo: "escritura", emissao: "2019-05-02", validadeMeses: null }, ref);
  assert.deepEqual([sem.vencimento, sem.diasRestantes, sem.estado], [null, null, "sem vencimento"]);
  assert.throws(() => situacaoDocumento({ nome: "E", tipo: "x", emissao: "2026-01-01", validadeMeses: 0 }, ref), /validadeMeses/);
  assert.throws(() => situacaoDocumento({ nome: "E", tipo: "x", emissao: "2026-01-01", custo: -1 }, ref), /custo/);
});

test("situação do pedido: atrasado só quando aberto", () => {
  const ref = "2026-12-15";
  const atrasado = situacaoPedido({ descricao: "P1", solicitadoEm: "2026-11-20", prazoDias: 15, status: "solicitado", custo: 95.5 }, ref);
  assert.deepEqual([atrasado.prazoFinal, atrasado.diasRestantes, atrasado.atrasado], ["2026-12-05", -10, true]);
  const entregue = situacaoPedido({ descricao: "P2", solicitadoEm: "2026-10-02", prazoDias: 30, status: "entregue", custo: 890, pago: true }, ref);
  assert.equal(entregue.atrasado, false);
  const cancelado = situacaoPedido({ descricao: "P3", solicitadoEm: "2026-12-01", prazoDias: 3, status: "cancelado", custo: 15 }, ref);
  assert.equal(cancelado.atrasado, false);
  assert.throws(
    () => situacaoPedido({ descricao: "P4", solicitadoEm: "2026-12-01", prazoDias: 3, status: "voando" as never, custo: 1 }, ref),
    /status/,
  );
});

test("analisar a demo: ordem, contagens, custos e alertas", () => {
  const r = analisar(registroDemo());
  assert.equal(r.documentos[0].nome, "Certidão de casamento atualizada"); // vencido primeiro
  assert.equal(r.documentos.at(-1)!.estado, "sem vencimento"); // sem vencimento por último
  assert.deepEqual(r.contagemDocumentos, { vencido: 1, "vence em breve": 2, válido: 2, "sem vencimento": 1 });
  assert.deepEqual(r.contagemPedidos, { solicitado: 1, "em andamento": 1, pronto: 1, entregue: 1, cancelado: 1 });
  assert.equal(r.pedidosAtrasados, 1);
  assert.equal(r.custosDocumentos, 2354.65);
  assert.equal(r.custosPedidos, 1193.5); // cancelado fora
  assert.equal(r.custoTotal, 3548.15);
  assert.equal(r.aPagar, 123.5); // 95,50 + 28,00; cancelado fora
  assert.equal(r.alertas.length, 6);
  assert.match(r.ressalva, /Não substitui cartório nem assessoria/);
});

test("analisar rejeita registro malformado e brl formata em pt-BR", () => {
  assert.throws(() => analisar({ referencia: "2026-12-15" } as never), /documentos/);
  assert.equal(brl(1450), "R$ 1.450,00");
  assert.equal(brl(85.4), "R$ 85,40");
  assert.equal(brl(0), "R$ 0,00");
});
