// ARA 566 — Cartórios & Documentos: livro local de certidões, registros e prazos.
import { readFileSync } from "node:fs";
import { analisar, dataBR, diasEntre, somarDias, somarMeses, type Registro } from "./documentos.ts";
import { rodarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

export const VERSAO = "1.0.0";

const USO = `ARA 566 — Cartórios & Documentos (local e privado)
Uso:
  ara566 demo                                   demonstração determinística offline
  ara566 analisar arquivo.json                  resume um livro JSON (exemplo/documentos.json)
  ara566 vencimento <emissao> <meses> [referencia]
                                                data de vencimento e dias restantes
  ara566 prazo <solicitadoEm> <dias> [referencia]
                                                prazo final de um pedido e dias restantes
  ara566 grafico                                gráfico SVG no stdout
  ara566 serve                                  interface web em http://127.0.0.1:5660
  ara566 --version | --help
Datas em AAAA-MM-DD; sem [referencia], usa a data de hoje.
Ressalva: não substitui cartório nem assessoria jurídica.
`;

function inteiro(v: string | undefined, nome: string): number {
  const n = Number(v);
  if (v === undefined || !Number.isInteger(n)) throw new Error(`${nome} precisa ser número inteiro (recebido: ${v})`);
  return n;
}

function referencia(v: string | undefined): string {
  if (v) return v;
  const hoje = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${hoje.getFullYear()}-${p(hoje.getMonth() + 1)}-${p(hoje.getDate())}`;
}

export function executar(args: string[]): void {
  const [comando, ...resto] = args;
  switch (comando) {
    case undefined:
    case "--help":
    case "-h":
    case "help":
      process.stdout.write(USO);
      break;
    case "--version":
    case "version":
      console.log("ara566", VERSAO);
      break;
    case "demo":
      process.stdout.write(rodarDemo());
      break;
    case "grafico":
      process.stdout.write(graficoSVG());
      break;
    case "analisar": {
      if (!resto[0]) throw new Error("uso: ara566 analisar arquivo.json");
      const registro = JSON.parse(readFileSync(resto[0], "utf-8")) as Registro;
      console.log(JSON.stringify(analisar(registro), null, 2));
      break;
    }
    case "vencimento": {
      if (!resto[0]) throw new Error("uso: ara566 vencimento <emissao> <meses> [referencia]");
      const vencimento = somarMeses(resto[0], inteiro(resto[1], "meses"));
      const ref = referencia(resto[2]);
      const dias = diasEntre(ref, vencimento);
      console.log(
        dias < 0
          ? `Venceu em ${dataBR(vencimento)} (${Math.abs(dias)} dias atrás, referência ${dataBR(ref)}). Confirme a validade no órgão emissor.`
          : `Vence em ${dataBR(vencimento)} (em ${dias} dias, referência ${dataBR(ref)}). Confirme a validade no órgão emissor.`,
      );
      break;
    }
    case "prazo": {
      if (!resto[0]) throw new Error("uso: ara566 prazo <solicitadoEm> <dias> [referencia]");
      const prazoFinal = somarDias(resto[0], inteiro(resto[1], "dias"));
      const ref = referencia(resto[2]);
      const dias = diasEntre(ref, prazoFinal);
      console.log(
        dias < 0
          ? `Prazo final ${dataBR(prazoFinal)} já passou (${Math.abs(dias)} dias atrás, referência ${dataBR(ref)}).`
          : `Prazo final ${dataBR(prazoFinal)} (em ${dias} dias, referência ${dataBR(ref)}).`,
      );
      break;
    }
    case "serve":
      servir();
      break;
    default:
      process.stdout.write(USO);
      process.exitCode = 2;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    executar(process.argv.slice(2));
  } catch (e) {
    console.error("erro:", e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
