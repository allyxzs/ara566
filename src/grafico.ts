import { analisar, dataBR } from "./documentos.ts";
import { registroDemo } from "./demo.ts";

// Gráfico determinístico gerado pelo próprio código: dias até o vencimento
// de cada documento da demo (teto visual de 720 dias), cor por estado.
const CORES: Record<string, string> = {
  vencido: "#a33327",
  "vence em breve": "#b07d2b",
  válido: "#2e6b46",
  "sem vencimento": "#8a7a5c",
};

function escapar(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function graficoSVG(): string {
  const r = analisar(registroDemo());
  const TETO = 720;
  const partes: string[] = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="860" height="470" viewBox="0 0 860 470" role="img" aria-label="Vencimentos da demo do ARA 566">',
    '<rect width="860" height="470" fill="#f7f0dc"/>',
    '<rect x="14" y="14" width="832" height="442" fill="none" stroke="#b09a63" stroke-width="2"/>',
    '<text x="44" y="54" font-family="Georgia,serif" font-size="26" fill="#3d2c17">ARA 566 — Cartórios &amp; Documentos</text>',
    `<text x="44" y="80" font-family="Georgia,serif" font-size="14" fill="#6b5836">Dias até o vencimento em ${dataBR(r.referencia)} · dados fictícios da demo · barra limitada a ${TETO} dias</text>`,
  ];
  let y = 112;
  for (const d of r.documentos) {
    const dias = d.diasRestantes;
    const largura = dias === null ? 400 : Math.round((Math.min(Math.max(dias, 0), TETO) / TETO) * 400);
    const rotulo =
      dias === null ? "sem vencimento" : dias < 0 ? `vencido há ${Math.abs(dias)} dias` : `vence em ${dias} dias (${dataBR(d.vencimento!)})`;
    partes.push(`<text x="44" y="${y + 14}" font-family="Georgia,serif" font-size="14" fill="#3d2c17">${escapar(d.nome)}</text>`);
    partes.push(`<rect x="330" y="${y}" width="400" height="16" rx="3" fill="#e7dcc0"/>`);
    if (largura > 0) partes.push(`<rect x="330" y="${y}" width="${largura}" height="16" rx="3" fill="${CORES[d.estado]}"/>`);
    partes.push(`<text x="742" y="${y + 14}" font-family="Georgia,serif" font-size="12" fill="#3d2c17">${rotulo}</text>`);
    y += 38;
  }
  y += 8;
  partes.push(
    `<text x="44" y="${y}" font-family="Georgia,serif" font-size="14" fill="#3d2c17">Pedidos: ${r.pedidos.length} registrados · ${r.pedidosAtrasados} atrasado(s) · a pagar registrado no livro</text>`,
  );
  partes.push(
    '<text x="44" y="440" font-family="Georgia,serif" font-size="12" fill="#6b5836">Não substitui cartório nem assessoria jurídica. Gráfico gerado pelo próprio ARA 566 (comando grafico).</text>',
  );
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
