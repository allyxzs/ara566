import { analisar, brl, dataBR, type Registro } from "./documentos.ts";

// Dados fictícios e fixos da demo (offline, determinística).
// Data de referência fixa: 15/12/2026.
export function registroDemo(): Registro {
  return {
    titular: "Titular de exemplo",
    referencia: "2026-12-15",
    documentos: [
      { nome: "Certidão de nascimento (2ª via)", tipo: "certidão", orgao: "Cartório de Registro Civil", emissao: "2026-08-10", validadeMeses: 6, custo: 85.4 },
      { nome: "Certidão de casamento atualizada", tipo: "certidão", orgao: "Cartório de Registro Civil", emissao: "2025-03-20", validadeMeses: 12, custo: 62 },
      { nome: "Procuração pública", tipo: "procuração", orgao: "Tabelionato de Notas", emissao: "2026-11-01", validadeMeses: 3, custo: 320 },
      { nome: "CNH", tipo: "documento de identidade", orgao: "Detran", emissao: "2024-01-31", validadeMeses: 60, custo: 180 },
      { nome: "Passaporte", tipo: "documento de viagem", orgao: "Polícia Federal", emissao: "2021-06-15", validadeMeses: 120, custo: 257.25 },
      { nome: "Escritura do imóvel", tipo: "escritura", orgao: "Tabelionato de Notas", emissao: "2019-05-02", validadeMeses: null, custo: 1450 },
    ],
    pedidos: [
      { descricao: "Nova certidão de casamento", protocolo: "2026/1842", solicitadoEm: "2026-11-20", prazoDias: 15, status: "solicitado", custo: 95.5, pago: false },
      { descricao: "Apostilamento de Haia da certidão de nascimento", protocolo: "2026/2077", solicitadoEm: "2026-12-08", prazoDias: 10, status: "em andamento", custo: 180, pago: true },
      { descricao: "Reconhecimento de firma por semelhança", solicitadoEm: "2026-12-14", prazoDias: 2, status: "pronto", custo: 28, pago: false },
      { descricao: "Registro da escritura no cartório de imóveis", protocolo: "2026/0931", solicitadoEm: "2026-10-02", prazoDias: 30, status: "entregue", custo: 890, pago: true },
      { descricao: "Cópia autenticada do RG", solicitadoEm: "2026-12-01", prazoDias: 3, status: "cancelado", custo: 15, pago: false },
    ],
  };
}

export function rodarDemo(): string {
  const r = analisar(registroDemo());
  const linhas: string[] = [
    "ARA 566 — Cartórios & Documentos (demo local, dados fictícios)",
    `Titular: ${r.titular} · referência ${dataBR(r.referencia)}`,
    "",
    "Livro de registros — documentos por urgência:",
    ...r.documentos.map((d) => {
      const prazo =
        d.vencimento === null
          ? "sem vencimento registrado"
          : d.diasRestantes! < 0
            ? `venceu em ${dataBR(d.vencimento)} (${Math.abs(d.diasRestantes!)} dias atrás)`
            : `vence em ${dataBR(d.vencimento)} (em ${d.diasRestantes} dias)`;
      return `  [${d.estado}] ${d.nome} — emitido em ${dataBR(d.emissao)}, ${prazo} · custo ${brl(d.custo)}`;
    }),
    "",
    "Pedidos e protocolos:",
    ...r.pedidos.map(
      (p) =>
        `  [${p.status}${p.atrasado ? " · ATRASADO" : ""}] ${p.descricao}${p.protocolo ? ` (protocolo ${p.protocolo})` : ""} — prazo ${dataBR(p.prazoFinal)} · ${brl(p.custo)}${p.pago ? " (pago)" : " (a pagar)"}`,
    ),
    "",
    `Custos registrados: documentos ${brl(r.custosDocumentos)} + pedidos ${brl(r.custosPedidos)} = ${brl(r.custoTotal)} · a pagar ${brl(r.aPagar)}`,
    "Alertas:",
    ...r.alertas.map((a) => `  - ${a}`),
    `Ressalva: ${r.ressalva}`,
  ];
  return linhas.join("\n") + "\n";
}
