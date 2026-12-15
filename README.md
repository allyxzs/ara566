# ARA 566 · Cartórios & Documentos

![Demonstração do ARA 566](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 566" width="120" align="right">

**Um livro de registros para as suas certidões: validade, prazos e custos lavrados à mão — e guardados só na sua máquina.**

> ARA 566 · Cartórios & Documentos — certidões, registros e prazos de documentos (família ARA 5xx)

O ARA 566 é um agente local e privado da família ARA 5xx (Agentes de Domínio).
Ele organiza os documentos que você registrou — certidões, escrituras,
procurações, passaporte, CNH — calculando **vencimento e dias restantes** a
partir da emissão e da validade em meses, acompanhando **pedidos com
protocolo, status e prazo** (solicitado, em andamento, pronto, entregue,
cancelado) e somando os **custos registrados**, incluindo quanto ainda falta
pagar. A interface é um livro de registros encadernado em couro bordô, com
lombada costurada, fita marcadora vermelha, termos numerados, carimbos de
estado e selo.

> ⚠️ **Ressalva honesta:** o ARA 566 **não substitui cartório nem assessoria
> jurídica**. Ele não emite documento, não consulta nenhum cartório e não
> confirma validade de nada: validades, prazos e custos aqui são exatamente os
> que você registrou. Confirme sempre no cartório ou órgão emissor.

## O que ele faz

- **Documentos com validade/vencimento** — emissão + validade em meses vira
  data de vencimento (com o dia preso ao fim do mês: 31/01 + 1 mês = 28/02);
  estado `vencido`, `vence em breve` (até 90 dias), `válido` ou
  `sem vencimento`, ordenados do mais urgente ao mais folgado.
- **Pedidos e status** — protocolo, data da solicitação, prazo em dias,
  prazo final calculado, status e aviso de **atrasado** quando o prazo
  estourou e o pedido segue aberto; pedido `pronto` gera aviso de retirada.
- **Custos registrados** — total de documentos, total de pedidos (cancelados
  fora da conta), total geral e **a pagar** (pedidos não cancelados e ainda
  não pagos), somados em centavos para não perder nada no arredondamento.
- **Alertas do escrivão** — vencidos, vencendo em breve, pedidos atrasados ou
  prontos e valores a pagar, numa lista só.
- **Demo determinística offline** com dados fictícios e referência fixa
  (15/12/2026), gráfico SVG gerado pelo próprio código e API JSON local.

## Demonstração (saída real de `./bin/ara566 demo`)

```text
ARA 566 — Cartórios & Documentos (demo local, dados fictícios)
Titular: Titular de exemplo · referência 15/12/2026

Livro de registros — documentos por urgência:
  [vencido] Certidão de casamento atualizada — emitido em 20/03/2025, venceu em 20/03/2026 (270 dias atrás) · custo R$ 62,00
  [vence em breve] Procuração pública — emitido em 01/11/2026, vence em 01/02/2027 (em 48 dias) · custo R$ 320,00
  [vence em breve] Certidão de nascimento (2ª via) — emitido em 10/08/2026, vence em 10/02/2027 (em 57 dias) · custo R$ 85,40
  [válido] CNH — emitido em 31/01/2024, vence em 31/01/2029 (em 778 dias) · custo R$ 180,00
  [válido] Passaporte — emitido em 15/06/2021, vence em 15/06/2031 (em 1643 dias) · custo R$ 257,25
  [sem vencimento] Escritura do imóvel — emitido em 02/05/2019, sem vencimento registrado · custo R$ 1.450,00

Pedidos e protocolos:
  [entregue] Registro da escritura no cartório de imóveis (protocolo 2026/0931) — prazo 01/11/2026 · R$ 890,00 (pago)
  [cancelado] Cópia autenticada do RG — prazo 04/12/2026 · R$ 15,00 (a pagar)
  [solicitado · ATRASADO] Nova certidão de casamento (protocolo 2026/1842) — prazo 05/12/2026 · R$ 95,50 (a pagar)
  [pronto] Reconhecimento de firma por semelhança — prazo 16/12/2026 · R$ 28,00 (a pagar)
  [em andamento] Apostilamento de Haia da certidão de nascimento (protocolo 2026/2077) — prazo 18/12/2026 · R$ 180,00 (pago)

Custos registrados: documentos R$ 2.354,65 + pedidos R$ 1.193,50 = R$ 3.548,15 · a pagar R$ 123,50
Alertas:
  - "Certidão de casamento atualizada" venceu em 20/03/2026 (270 dias atrás).
  - "Procuração pública" vence em 01/02/2027 (em 48 dias).
  - "Certidão de nascimento (2ª via)" vence em 10/02/2027 (em 57 dias).
  - Pedido "Nova certidão de casamento" estourou o prazo de 05/12/2026 (10 dias atrás) e segue "solicitado".
  - Pedido "Reconhecimento de firma por semelhança" está pronto para retirada.
  - Há R$ 123,50 em pedidos ainda não pagos.
Ressalva: Não substitui cartório nem assessoria jurídica: validades, prazos e custos aqui são os que você registrou; confirme sempre no cartório/órgão emissor.
```

![Print do livro de registros do ARA 566](assets/print.png)

![Gráfico de vencimentos gerado pelo próprio ARA 566](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo). Zero dependências, sem build,
só biblioteca padrão.

```sh
./bin/ara566 demo                                  # demonstração offline
./bin/ara566 analisar exemplo/documentos.json      # resume um livro em JSON
./bin/ara566 vencimento 2026-08-10 6 2026-12-15   # Vence em 10/02/2027 (em 57 dias…)
./bin/ara566 prazo 2026-11-20 15 2026-12-15        # Prazo final 05/12/2026 já passou…
./bin/ara566 grafico > assets/grafico.svg          # gráfico SVG determinístico
./bin/ara566 serve                                 # http://127.0.0.1:5660
./bin/ara566 --version
```

O arquivo de entrada segue o formato de
[`exemplo/documentos.json`](exemplo/documentos.json): `titular`,
`referencia` (AAAA-MM-DD), `documentos[]` (`nome`, `tipo`, `orgao`,
`emissao`, `validadeMeses` ou `null`, `custo`) e `pedidos[]` (`descricao`,
`protocolo`, `solicitadoEm`, `prazoDias`, `status`, `custo`, `pago`).

## API local

Servidor apenas em `127.0.0.1:5660`:

| Rota | Descrição |
| --- | --- |
| `GET /` | página do livro de registros |
| `GET /api/health` | `{"ok":true,"agente":"ara566","porta":5660}` |
| `GET /api/demo` | registro fictício da demo + resumo calculado |
| `POST /api/analisar` | recebe um registro JSON e devolve o resumo completo |

## Testes

```sh
make check   # testes + diff do gráfico + demo + analisar no exemplo
make test    # só os testes (node --test)
make assets  # regenera print.png e demo.gif (PIL)
```

Os testes cobrem o núcleo (soma de meses/dias, estados de documento e
pedido, custos e alertas da demo), a demo e o gráfico determinísticos, o
servidor (health/demo/POST/página/erro) e a CLI.

## Privacidade

Tudo roda na sua máquina: sem rede externa, sem CDN, sem telemetria, sem
conta. O servidor escuta só em `127.0.0.1:5660` e os dados que você digita
não saem do seu computador.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
