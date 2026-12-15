// Página-objeto: um livro de registros encadernado em couro bordô, com
// lombada costurada, fita marcadora vermelha, página pautada, termos
// numerados, carimbos de estado e selo dourado. Sem CDN, sem rede externa.
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 566 — Cartórios &amp; Documentos · Livro de Registros</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; min-height:100vh; background:#2a211a; background-image:radial-gradient(ellipse at 50% 30%, #453627 0%, #2a211a 70%);
         font-family:Georgia,"Times New Roman",serif; color:#3d2c17; padding:28px 16px 48px; }
  .livro { position:relative; max-width:920px; margin:0 auto; background:#5a1f24;
           background-image:linear-gradient(90deg,#47171c 0,#5a1f24 46px,#6b272e 60px,#5a1f24 90px);
           border-radius:8px 16px 16px 8px; padding:22px 22px 22px 58px;
           box-shadow:0 24px 60px rgba(0,0,0,.55), inset 0 0 0 2px #7d3a40; }
  .livro::before { content:""; position:absolute; left:30px; top:14px; bottom:14px; width:0;
                   border-left:3px dashed #c9a86a; opacity:.75; }
  .fita { position:absolute; top:-6px; right:110px; width:34px; height:250px; z-index:3;
          background:linear-gradient(90deg,#8e1f2f,#b3273d 45%,#8e1f2f);
          clip-path:polygon(0 0,100% 0,100% 100%,50% 92%,0 100%);
          box-shadow:2px 3px 6px rgba(0,0,0,.35); }
  .pagina { position:relative; background:#f7f0dc; border-radius:4px 10px 10px 4px;
            padding:34px 40px 30px 48px; min-height:640px;
            background-image:repeating-linear-gradient(#f7f0dc 0,#f7f0dc 31px,#e3d5b3 32px);
            box-shadow:inset 14px 0 22px -12px rgba(90,60,20,.45); }
  .pagina::before { content:""; position:absolute; left:34px; top:0; bottom:0; width:0; border-left:2px solid #d8a7a0; }
  header { text-align:center; border-bottom:3px double #b09a63; padding-bottom:14px; margin-bottom:8px; }
  .brasao { font-size:13px; letter-spacing:.35em; text-transform:uppercase; color:#6b5836; }
  h1 { margin:6px 0 2px; font-size:30px; font-weight:normal; letter-spacing:.04em; }
  .sub { font-style:italic; color:#6b5836; margin:0; }
  h2 { font-size:18px; font-weight:normal; letter-spacing:.14em; text-transform:uppercase;
       border-bottom:1px solid #b09a63; padding-bottom:4px; margin:26px 0 10px; color:#5a1f24; }
  .termo { position:relative; padding:8px 120px 8px 0; border-bottom:1px dotted #c4b183; line-height:1.45; }
  .termo .n { color:#8a6d3b; font-variant-numeric:tabular-nums; }
  .termo .nome { font-size:17px; }
  .termo .detalhe { color:#6b5836; font-size:14px; font-style:italic; }
  .carimbo { position:absolute; right:2px; top:10px; transform:rotate(-7deg);
             border:2px solid currentColor; border-radius:4px; padding:2px 8px;
             font-size:12px; letter-spacing:.18em; text-transform:uppercase; opacity:.85;
             font-family:"Courier New",monospace; font-weight:bold; }
  .c-vencido { color:#a33327; } .c-breve { color:#9a6a14; }
  .c-valido { color:#2e6b46; } .c-sem { color:#8a7a5c; } .c-pronto { color:#2e6b46; }
  .alertas { background:rgba(163,51,39,.07); border:1px solid #d8a7a0; border-radius:6px; padding:10px 18px; }
  .alertas li { margin:4px 0; }
  .totais { display:flex; flex-wrap:wrap; gap:12px; margin-top:12px; }
  .totais div { flex:1 1 160px; border:1px solid #b09a63; border-radius:6px; padding:10px 14px; background:rgba(255,252,240,.6); text-align:center; }
  .totais b { display:block; font-size:20px; font-weight:normal; }
  .totais span { font-size:12px; letter-spacing:.12em; text-transform:uppercase; color:#6b5836; }
  .selo { position:absolute; right:36px; bottom:26px; width:118px; height:118px; transform:rotate(-9deg); opacity:.94; }
  form { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:10px; margin-top:10px; }
  label { font-size:12px; letter-spacing:.1em; text-transform:uppercase; color:#6b5836; display:block; }
  input, select { width:100%; margin-top:3px; padding:7px 9px; border:1px solid #b09a63; border-radius:4px;
                  background:#fffdf4; font-family:inherit; font-size:15px; color:#3d2c17; }
  button { grid-column:1/-1; padding:11px; border:2px solid #c9a86a; border-radius:6px; cursor:pointer;
           background:#5a1f24; color:#f2e3bb; font-family:inherit; font-size:16px; letter-spacing:.08em; }
  button:hover { background:#6b272e; }
  .ressalva { margin-top:30px; padding-right:150px; font-style:italic; color:#6b5836; font-size:14px; }
  .rodape { text-align:center; color:#a98f66; font-size:13px; margin-top:18px; font-style:italic; }
  @media (max-width:640px){ .pagina{padding:24px 18px 24px 30px} .termo{padding-right:0} .carimbo{position:static;display:inline-block;margin-top:4px} .fita{right:36px} .ressalva{padding-right:0} }
</style>
</head>
<body>
<div class="livro">
  <div class="fita" aria-hidden="true"></div>
  <main class="pagina">
    <header>
      <div class="brasao">Livro de Registros · Nº 566</div>
      <h1>Cartórios &amp; Documentos</h1>
      <p class="sub">Certidões, registros e prazos — lavrados à mão, guardados só nesta máquina.</p>
      <p class="sub" id="cabecalho">Abrindo o livro…</p>
    </header>

    <h2>Termos — documentos</h2>
    <section id="documentos"></section>

    <h2>Protocolos — pedidos</h2>
    <section id="pedidos"></section>

    <h2>Emolumentos registrados</h2>
    <div class="totais" id="totais"></div>

    <h2>Avisos do escrivão</h2>
    <ul class="alertas" id="alertas"></ul>

    <h2>Lavrar novo termo</h2>
    <form id="form-doc">
      <div><label>Documento<input name="nome" required placeholder="Ex.: Certidão de óbito"></label></div>
      <div><label>Tipo<input name="tipo" required placeholder="certidão, escritura…"></label></div>
      <div><label>Órgão<input name="orgao" placeholder="Cartório…"></label></div>
      <div><label>Emissão<input name="emissao" type="date" required></label></div>
      <div><label>Validade (meses, vazio = sem)<input name="validadeMeses" type="number" min="1" step="1"></label></div>
      <div><label>Custo (R$)<input name="custo" type="number" min="0" step="0.01" value="0"></label></div>
      <button type="submit">Lavrar termo no livro</button>
    </form>

    <p class="ressalva"><strong>Ressalva:</strong> este livro só organiza o que você registrou.
    Ele <strong>não substitui cartório nem assessoria jurídica</strong>: validades, prazos e custos
    devem ser confirmados no cartório ou órgão emissor.</p>

    <svg class="selo" viewBox="0 0 120 120" role="img" aria-label="Selo do ARA 566">
      <defs><path id="volta" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs>
      <circle cx="60" cy="60" r="57" fill="#8e1f2f"/>
      <circle cx="60" cy="60" r="57" fill="none" stroke="#c9a86a" stroke-width="2" stroke-dasharray="3 4"/>
      <circle cx="60" cy="60" r="34" fill="none" stroke="#e8cf96" stroke-width="1.5"/>
      <text font-size="10.5" letter-spacing="2.5" fill="#f2e3bb" font-family="Georgia,serif">
        <textPath href="#volta">ARA 566 · CARTÓRIOS &amp; DOCUMENTOS · LOCAL ·</textPath>
      </text>
      <text x="60" y="58" text-anchor="middle" font-size="21" fill="#f2e3bb" font-family="Georgia,serif">566</text>
      <text x="60" y="76" text-anchor="middle" font-size="10" letter-spacing="2" fill="#e8cf96" font-family="Georgia,serif">REGISTRADO</text>
    </svg>
  </main>
</div>
<p class="rodape">ARA 566 roda só em 127.0.0.1:5660 — nenhum dado sai desta máquina.</p>

<script>
let registro = null;
const brl = v => "R$ " + v.toFixed(2).replace(".", ",").replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");
const br = iso => iso ? iso.split("-").reverse().join("/") : "—";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const classeDoc = e => e === "vencido" ? "c-vencido" : e === "vence em breve" ? "c-breve" : e === "válido" ? "c-valido" : "c-sem";

function desenhar(r) {
  document.getElementById("cabecalho").textContent =
    "Titular: " + r.titular + " · folha conferida em " + br(r.referencia);
  document.getElementById("documentos").innerHTML = r.documentos.map((d, i) => {
    const prazo = d.vencimento === null ? "sem vencimento registrado"
      : d.diasRestantes < 0 ? "venceu em " + br(d.vencimento) + " (" + Math.abs(d.diasRestantes) + " dias atrás)"
      : "vence em " + br(d.vencimento) + " (em " + d.diasRestantes + " dias)";
    return '<article class="termo"><span class="n">Termo nº ' + String(i + 1).padStart(3, "0") + '</span> · ' +
      '<span class="nome">' + esc(d.nome) + '</span><br><span class="detalhe">' + esc(d.tipo) +
      (d.orgao ? " · " + esc(d.orgao) : "") + " · emitido em " + br(d.emissao) + ", " + prazo +
      " · custo " + brl(d.custo) + '</span><span class="carimbo ' + classeDoc(d.estado) + '">' + esc(d.estado) + "</span></article>";
  }).join("");
  document.getElementById("pedidos").innerHTML = r.pedidos.map((p, i) =>
    '<article class="termo"><span class="n">Protocolo ' + esc(p.protocolo || "s/nº") + '</span> · ' +
    '<span class="nome">' + esc(p.descricao) + '</span><br><span class="detalhe">solicitado em ' + br(p.solicitadoEm) +
    " · prazo " + br(p.prazoFinal) + " · " + brl(p.custo) + (p.pago ? " (pago)" : " (a pagar)") +
    '</span><span class="carimbo ' + (p.atrasado ? "c-vencido" : p.status === "pronto" ? "c-pronto" : "c-sem") + '">' +
    esc(p.atrasado ? "atrasado" : p.status) + "</span></article>"
  ).join("");
  document.getElementById("totais").innerHTML =
    "<div><b>" + brl(r.custosDocumentos) + "</b><span>documentos</span></div>" +
    "<div><b>" + brl(r.custosPedidos) + "</b><span>pedidos</span></div>" +
    "<div><b>" + brl(r.custoTotal) + "</b><span>total registrado</span></div>" +
    "<div><b>" + brl(r.aPagar) + "</b><span>a pagar</span></div>";
  document.getElementById("alertas").innerHTML =
    r.alertas.length ? r.alertas.map(a => "<li>" + esc(a) + "</li>").join("") : "<li>Nenhum aviso: tudo em dia neste livro.</li>";
}

async function analisar() {
  const resp = await fetch("/api/analisar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(registro) });
  desenhar(await resp.json());
}

fetch("/api/demo").then(r => r.json()).then(d => { registro = d.registro; desenhar(d.resumo); });

document.getElementById("form-doc").addEventListener("submit", async ev => {
  ev.preventDefault();
  const f = new FormData(ev.target);
  const validade = f.get("validadeMeses");
  registro.documentos.push({
    nome: f.get("nome"), tipo: f.get("tipo"), orgao: f.get("orgao") || undefined,
    emissao: f.get("emissao"),
    validadeMeses: validade === "" ? null : Number(validade),
    custo: Number(f.get("custo") || 0),
  });
  ev.target.reset();
  await analisar();
});
</script>
</body>
</html>
`;
