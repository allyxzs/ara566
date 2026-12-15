#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (1000x620): livro de registros
encadernado em couro bordô, com lombada costurada, fita marcadora vermelha,
página pautada, carimbos de estado e selo dourado, com os dados reais da
demo. O GIF lavra os termos um a um e carimba o selo no fim."""
import math
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1000, 620
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SERIF_B = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
MONO_B = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"


def fonte(tam, bold=False, mono=False):
    try:
        return ImageFont.truetype(MONO_B if mono else (SERIF_B if bold else SERIF), tam)
    except OSError:
        return ImageFont.load_default()


# (termo, detalhe, carimbo, cor do carimbo) — dados reais da demo
TERMOS = [
    ("Termo nº 001 · Certidão de casamento atualizada",
     "venceu em 20/03/2026 (270 dias atrás) · R$ 62,00", "VENCIDO", (163, 51, 39)),
    ("Termo nº 002 · Procuração pública",
     "vence em 01/02/2027 (em 48 dias) · R$ 320,00", "VENCE EM BREVE", (154, 106, 20)),
    ("Termo nº 003 · Certidão de nascimento (2ª via)",
     "vence em 10/02/2027 (em 57 dias) · R$ 85,40", "VENCE EM BREVE", (154, 106, 20)),
    ("Termo nº 004 · Passaporte",
     "vence em 15/06/2031 (em 1643 dias) · R$ 257,25", "VÁLIDO", (46, 107, 70)),
    ("Termo nº 005 · Escritura do imóvel",
     "sem vencimento registrado · R$ 1.450,00", "SEM VENCIMENTO", (138, 122, 92)),
]


def selo(img, cx, cy, raio, angulo=-9):
    """Selo circular vermelho com aro dourado pontilhado e texto em volta."""
    tam = raio * 2 + 8
    s = Image.new("RGBA", (tam, tam), (0, 0, 0, 0))
    d = ImageDraw.Draw(s)
    c = tam // 2
    d.ellipse([c - raio, c - raio, c + raio, c + raio], fill=(142, 31, 47, 255))
    for a in range(0, 360, 9):  # aro pontilhado
        x = c + (raio - 3) * math.cos(math.radians(a))
        y = c + (raio - 3) * math.sin(math.radians(a))
        d.ellipse([x - 2, y - 2, x + 2, y + 2], fill=(201, 168, 106, 255))
    r2 = int(raio * 0.58)
    d.ellipse([c - r2, c - r2, c + r2, c + r2], outline=(232, 207, 150, 255), width=2)
    texto = "ARA 566 · CARTÓRIOS & DOCUMENTOS · "
    f = fonte(max(10, raio // 6))
    for i, ch in enumerate(texto):
        graus = -90 + i * 360 / len(texto)
        a = math.radians(graus)
        x = c + (raio - 16) * math.cos(a)
        y = c + (raio - 16) * math.sin(a)
        letra = Image.new("RGBA", (24, 24), (0, 0, 0, 0))
        ImageDraw.Draw(letra).text((12, 12), ch, font=f, fill=(242, 227, 187, 255), anchor="mm")
        letra = letra.rotate(-(graus + 90), expand=True, resample=Image.BICUBIC)
        s.paste(letra, (int(x - letra.width / 2), int(y - letra.height / 2)), letra)
    d.text((c, c - raio // 7), "566", font=fonte(raio // 3, bold=True),
           fill=(242, 227, 187, 255), anchor="mm")
    d.text((c, c + raio // 4), "REGISTRADO", font=fonte(max(9, raio // 7)),
           fill=(232, 207, 150, 255), anchor="mm")
    s = s.rotate(angulo, expand=True, resample=Image.BICUBIC)
    img.paste(s, (cx - s.width // 2, cy - s.height // 2), s)


def carimbo(img, x, y, texto, cor):
    f = fonte(15, mono=True)
    larg = int(ImageDraw.Draw(img).textlength(texto, font=f)) + 18
    c = Image.new("RGBA", (larg, 30), (0, 0, 0, 0))
    d = ImageDraw.Draw(c)
    d.rounded_rectangle([1, 1, larg - 2, 28], 5, outline=cor + (220,), width=2)
    d.text((larg // 2, 15), texto, font=f, fill=cor + (220,), anchor="mm")
    c = c.rotate(7, expand=True, resample=Image.BICUBIC)
    img.paste(c, (x - larg, y), c)


def cena(n_termos, selo_raio=50):
    img = Image.new("RGB", (W, H), (42, 33, 26))
    d = ImageDraw.Draw(img)
    # capa de couro bordô + lombada
    d.rounded_rectangle([70, 36, 930, 584], 16, fill=(90, 31, 36), outline=(125, 58, 64), width=3)
    d.rectangle([70, 36, 128, 584], fill=(71, 23, 28))
    for y in range(56, 570, 22):  # costura da lombada
        d.line([104, y, 104, y + 11], fill=(201, 168, 106), width=3)
    # página pautada
    d.rounded_rectangle([140, 56, 910, 564], 8, fill=(247, 240, 220))
    for y in range(120, 560, 44):
        d.line([140, y, 910, y], fill=(227, 213, 179), width=1)
    d.line([176, 56, 176, 564], fill=(216, 167, 160), width=2)
    # fita marcadora
    d.polygon([(886, 30), (920, 30), (920, 262), (903, 242), (886, 262)], fill=(179, 39, 61))
    d.line([903, 30, 903, 246], fill=(142, 31, 47), width=3)
    # cabeçalho do livro
    d.text((525, 82), "LIVRO DE REGISTROS · Nº 566", font=fonte(15), fill=(107, 88, 54), anchor="mm")
    d.text((525, 116), "Cartórios & Documentos", font=fonte(34), fill=(61, 44, 23), anchor="mm")
    d.text((525, 146), "Titular de exemplo · folha conferida em 15/12/2026",
           font=fonte(16), fill=(107, 88, 54), anchor="mm")
    d.line([220, 164, 800, 164], fill=(176, 154, 99), width=2)
    # termos lavrados
    y = 186
    for nome, detalhe, rotulo, cor in TERMOS[:n_termos]:
        d.text((196, y), nome, font=fonte(19), fill=(61, 44, 23))
        d.text((196, y + 26), detalhe, font=fonte(15), fill=(107, 88, 54))
        carimbo(img, 884, y + 4, rotulo, cor)
        y += 62
    if n_termos >= len(TERMOS):
        d.text((196, 512), "Emolumentos R$ 2.354,65 + pedidos R$ 1.193,50",
               font=fonte(16, bold=True), fill=(90, 31, 36))
        d.text((196, 538), "Total R$ 3.548,15 · a pagar R$ 123,50 · 1 pedido atrasado",
               font=fonte(16), fill=(61, 44, 23))
    if selo_raio > 0:
        selo(img, 748, 498, selo_raio)
    return img


def main():
    assets = os.path.join(ROOT, "assets")
    os.makedirs(assets, exist_ok=True)
    cena(len(TERMOS)).save(os.path.join(assets, "print.png"))
    frames = [cena(n, selo_raio=0) for n in range(0, len(TERMOS) + 1)]
    frames += [cena(len(TERMOS), selo_raio=r) for r in (72, 58, 50, 50)]
    frames[0].save(
        os.path.join(assets, "demo.gif"),
        save_all=True,
        append_images=frames[1:],
        duration=[500] * 6 + [220, 220, 900, 1400],
        loop=0,
    )
    print("assets gerados: print.png, demo.gif")


if __name__ == "__main__":
    main()
