// ARA 566 — Cartórios & Documentos: núcleo local de controle de certidões,
// registros e prazos. Só organiza o que a pessoa registrou: não emite
// documento, não consulta cartório e não substitui cartório nem assessoria.

export const RESSALVA =
  "Não substitui cartório nem assessoria jurídica: validades, prazos e custos aqui são os que você registrou; confirme sempre no cartório/órgão emissor.";

export type EstadoDocumento = "vencido" | "vence em breve" | "válido" | "sem vencimento";
export type StatusPedido = "solicitado" | "em andamento" | "pronto" | "entregue" | "cancelado";

export interface Documento {
  nome: string;
  tipo: string;
  orgao?: string;
  emissao: string; // AAAA-MM-DD
  validadeMeses?: number | null; // null/ausente = sem vencimento registrado
  custo?: number; // R$ pagos na emissão, se registrados
}

export interface Pedido {
  descricao: string;
  protocolo?: string;
  solicitadoEm: string; // AAAA-MM-DD
  prazoDias: number; // prazo informado, em dias corridos
  status: StatusPedido;
  custo: number; // R$
  pago?: boolean;
}

export interface Registro {
  titular?: string;
  referencia: string; // data de referência AAAA-MM-DD
  documentos: Documento[];
  pedidos: Pedido[];
}

const STATUS_VALIDOS: StatusPedido[] = ["solicitado", "em andamento", "pronto", "entregue", "cancelado"];
export const JANELA_ALERTA_DIAS = 90;

function parseData(valor: string, campo: string): Date {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    throw new Error(`${campo} precisa ser data AAAA-MM-DD (recebido: ${valor})`);
  }
  const [ano, mes, dia] = valor.split("-").map(Number);
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  if (d.getUTCFullYear() !== ano || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) {
    throw new Error(`${campo} é uma data inexistente: ${valor}`);
  }
  return d;
}

function formatarData(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}

export function dataBR(iso: string): string {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

/** Soma meses a uma data, prendendo o dia ao último dia do mês de destino. */
export function somarMeses(iso: string, meses: number): string {
  if (!Number.isInteger(meses) || meses < 0) throw new Error(`meses precisa ser inteiro >= 0 (recebido: ${meses})`);
  const d = parseData(iso, "data");
  const diaOriginal = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimoDia = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(diaOriginal, ultimoDia));
  return formatarData(d);
}

export function somarDias(iso: string, dias: number): string {
  if (!Number.isInteger(dias) || dias < 0) throw new Error(`dias precisa ser inteiro >= 0 (recebido: ${dias})`);
  const d = parseData(iso, "data");
  d.setUTCDate(d.getUTCDate() + dias);
  return formatarData(d);
}

/** Dias de `de` até `ate` (positivo se `ate` está no futuro). */
export function diasEntre(de: string, ate: string): number {
  const ms = parseData(ate, "data final").getTime() - parseData(de, "data inicial").getTime();
  return Math.round(ms / 86400000);
}

export function brl(valor: number): string {
  const sinal = valor < 0 ? "-" : "";
  const [inteiro, centavos] = Math.abs(valor).toFixed(2).split(".");
  const agrupado = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sinal}R$ ${agrupado},${centavos}`;
}

function centavos(valor: number): number {
  return Math.round(valor * 100);
}

function validarCusto(valor: number | undefined, campo: string): number {
  const v = valor ?? 0;
  if (typeof v !== "number" || !Number.isFinite(v) || v < 0) {
    throw new Error(`${campo} precisa ser número >= 0 (recebido: ${valor})`);
  }
  return v;
}

export interface SituacaoDocumento {
  nome: string;
  tipo: string;
  orgao: string | null;
  emissao: string;
  vencimento: string | null;
  diasRestantes: number | null; // negativo = vencido há X dias
  estado: EstadoDocumento;
  custo: number;
}

export function situacaoDocumento(doc: Documento, referencia: string): SituacaoDocumento {
  if (!doc || typeof doc.nome !== "string" || !doc.nome.trim()) throw new Error("documento precisa de nome");
  if (typeof doc.tipo !== "string" || !doc.tipo.trim()) throw new Error(`documento "${doc.nome}" precisa de tipo`);
  parseData(doc.emissao, `emissão de "${doc.nome}"`);
  parseData(referencia, "referência");
  const custo = validarCusto(doc.custo, `custo de "${doc.nome}"`);
  if (doc.validadeMeses === null || doc.validadeMeses === undefined) {
    return { nome: doc.nome, tipo: doc.tipo, orgao: doc.orgao ?? null, emissao: doc.emissao, vencimento: null, diasRestantes: null, estado: "sem vencimento", custo };
  }
  if (!Number.isInteger(doc.validadeMeses) || doc.validadeMeses <= 0) {
    throw new Error(`validadeMeses de "${doc.nome}" precisa ser inteiro > 0 ou null (recebido: ${doc.validadeMeses})`);
  }
  const vencimento = somarMeses(doc.emissao, doc.validadeMeses);
  const diasRestantes = diasEntre(referencia, vencimento);
  const estado: EstadoDocumento = diasRestantes < 0 ? "vencido" : diasRestantes <= JANELA_ALERTA_DIAS ? "vence em breve" : "válido";
  return { nome: doc.nome, tipo: doc.tipo, orgao: doc.orgao ?? null, emissao: doc.emissao, vencimento, diasRestantes, estado, custo };
}

export interface SituacaoPedido {
  descricao: string;
  protocolo: string | null;
  solicitadoEm: string;
  prazoFinal: string;
  diasRestantes: number; // negativo = prazo estourado há X dias
  status: StatusPedido;
  atrasado: boolean; // aberto (não entregue/cancelado) e prazo já passou
  custo: number;
  pago: boolean;
}

export function situacaoPedido(pedido: Pedido, referencia: string): SituacaoPedido {
  if (!pedido || typeof pedido.descricao !== "string" || !pedido.descricao.trim()) throw new Error("pedido precisa de descrição");
  if (!STATUS_VALIDOS.includes(pedido.status)) {
    throw new Error(`status de "${pedido.descricao}" precisa ser um de ${STATUS_VALIDOS.join(", ")} (recebido: ${pedido.status})`);
  }
  parseData(pedido.solicitadoEm, `solicitação de "${pedido.descricao}"`);
  parseData(referencia, "referência");
  const custo = validarCusto(pedido.custo, `custo de "${pedido.descricao}"`);
  const prazoFinal = somarDias(pedido.solicitadoEm, pedido.prazoDias);
  const diasRestantes = diasEntre(referencia, prazoFinal);
  const aberto = pedido.status !== "entregue" && pedido.status !== "cancelado";
  return {
    descricao: pedido.descricao,
    protocolo: pedido.protocolo ?? null,
    solicitadoEm: pedido.solicitadoEm,
    prazoFinal,
    diasRestantes,
    status: pedido.status,
    atrasado: aberto && diasRestantes < 0,
    custo,
    pago: pedido.pago === true,
  };
}

export interface Resumo {
  titular: string;
  referencia: string;
  documentos: SituacaoDocumento[]; // ordenados: vencidos/urgentes primeiro, sem vencimento por último
  pedidos: SituacaoPedido[]; // ordenados pelo prazo final
  contagemDocumentos: Record<EstadoDocumento, number>;
  contagemPedidos: Record<StatusPedido, number>;
  pedidosAtrasados: number;
  custosDocumentos: number;
  custosPedidos: number; // sem os cancelados
  custoTotal: number;
  aPagar: number; // pedidos não cancelados e ainda não pagos
  alertas: string[];
  ressalva: string;
}

export function analisar(registro: Registro): Resumo {
  if (!registro || !Array.isArray(registro.documentos) || !Array.isArray(registro.pedidos)) {
    throw new Error("registro precisa de documentos[] e pedidos[]");
  }
  parseData(registro.referencia, "referência");

  const documentos = registro.documentos
    .map((d) => situacaoDocumento(d, registro.referencia))
    .sort((a, b) => {
      if (a.diasRestantes === null && b.diasRestantes === null) return a.nome.localeCompare(b.nome, "pt-BR");
      if (a.diasRestantes === null) return 1;
      if (b.diasRestantes === null) return -1;
      return a.diasRestantes - b.diasRestantes || a.nome.localeCompare(b.nome, "pt-BR");
    });

  const pedidos = registro.pedidos
    .map((p) => situacaoPedido(p, registro.referencia))
    .sort((a, b) => a.prazoFinal.localeCompare(b.prazoFinal) || a.descricao.localeCompare(b.descricao, "pt-BR"));

  const contagemDocumentos: Record<EstadoDocumento, number> = { vencido: 0, "vence em breve": 0, válido: 0, "sem vencimento": 0 };
  for (const d of documentos) contagemDocumentos[d.estado]++;

  const contagemPedidos: Record<StatusPedido, number> = { solicitado: 0, "em andamento": 0, pronto: 0, entregue: 0, cancelado: 0 };
  for (const p of pedidos) contagemPedidos[p.status]++;

  const custosDocumentos = documentos.reduce((s, d) => s + centavos(d.custo), 0) / 100;
  const custosPedidos = pedidos.filter((p) => p.status !== "cancelado").reduce((s, p) => s + centavos(p.custo), 0) / 100;
  const aPagar = pedidos.filter((p) => p.status !== "cancelado" && !p.pago).reduce((s, p) => s + centavos(p.custo), 0) / 100;

  const alertas: string[] = [];
  for (const d of documentos) {
    if (d.estado === "vencido") alertas.push(`"${d.nome}" venceu em ${dataBR(d.vencimento!)} (${Math.abs(d.diasRestantes!)} dias atrás).`);
    else if (d.estado === "vence em breve") alertas.push(`"${d.nome}" vence em ${dataBR(d.vencimento!)} (em ${d.diasRestantes} dias).`);
  }
  for (const p of pedidos) {
    if (p.atrasado) alertas.push(`Pedido "${p.descricao}" estourou o prazo de ${dataBR(p.prazoFinal)} (${Math.abs(p.diasRestantes)} dias atrás) e segue "${p.status}".`);
    else if (p.status === "pronto") alertas.push(`Pedido "${p.descricao}" está pronto para retirada.`);
  }
  if (aPagar > 0) alertas.push(`Há ${brl(aPagar)} em pedidos ainda não pagos.`);

  return {
    titular: registro.titular?.trim() || "Titular não informado",
    referencia: registro.referencia,
    documentos,
    pedidos,
    contagemDocumentos,
    contagemPedidos,
    pedidosAtrasados: pedidos.filter((p) => p.atrasado).length,
    custosDocumentos,
    custosPedidos,
    custoTotal: (centavos(custosDocumentos) + centavos(custosPedidos)) / 100,
    aPagar,
    alertas,
    ressalva: RESSALVA,
  };
}
