import { lerBlocos, type Bloco } from "./documento";

/**
 * Gerador de PDF próprio, sem biblioteca e sem rede. Usa as fontes Helvetica,
 * que todo leitor de PDF já traz, então o texto fica selecionável e o arquivo, leve.
 */

const NORMAL = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556,
  556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
  667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556,
  556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
];
const NEGRITO = [
  278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556,
  556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778,
  667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611,
  611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584,
];

/** Caracteres do Windows-1252 que não coincidem com o Latin-1. */
const EXTRAS: Record<string, number> = {
  "€": 0x80, "‚": 0x82, "„": 0x84, "…": 0x85, "‘": 0x91, "’": 0x92, "“": 0x93, "”": 0x94, "•": 0x95, "–": 0x96, "—": 0x97, "™": 0x99,
};
const TROCAS: Record<string, string> = { "→": "->", "≤": "<=", "≥": ">=", "\u00a0": " ", "\t": " " };

function paraWinAnsi(texto: string): string {
  let saida = "";
  for (const caractere of texto.normalize("NFC")) {
    const trocado = TROCAS[caractere] ?? caractere;
    for (const c of trocado) {
      const codigo = c.codePointAt(0) ?? 63;
      if (EXTRAS[c] !== undefined) saida += String.fromCharCode(EXTRAS[c]);
      else if ((codigo >= 32 && codigo < 127) || (codigo >= 0xa1 && codigo <= 0xff)) saida += c;
      else saida += "?";
    }
  }
  return saida;
}

function larguraDe(texto: string, tamanho: number, negrito: boolean): number {
  const tabela = negrito ? NEGRITO : NORMAL;
  let soma = 0;
  for (const c of texto) {
    const base = c.normalize("NFD").charCodeAt(0);
    soma += tabela[base - 32] ?? (base === 0x97 ? 1000 : 556);
  }
  return (soma * tamanho) / 1000;
}

export function quebrarLinhas(texto: string, largura: number, tamanho: number, negrito = false): string[] {
  const linhas: string[] = [];
  let atual = "";
  for (let palavra of texto.split(/ +/)) {
    const tentativa = atual ? `${atual} ${palavra}` : palavra;
    if (larguraDe(tentativa, tamanho, negrito) <= largura) {
      atual = tentativa;
      continue;
    }
    if (atual) linhas.push(atual);
    // Palavra maior que a linha (endereço, hash): corta onde couber.
    while (larguraDe(palavra, tamanho, negrito) > largura) {
      let corte = palavra.length - 1;
      while (corte > 1 && larguraDe(palavra.slice(0, corte), tamanho, negrito) > largura) corte--;
      linhas.push(palavra.slice(0, corte));
      palavra = palavra.slice(corte);
    }
    atual = palavra;
  }
  if (atual) linhas.push(atual);
  return linhas;
}

const PAGINA = { largura: 595.28, altura: 841.89, margem: 56, topo: 60, base: 62 };
const ESTILOS: Record<Bloco["tipo"], { tamanho: number; negrito: boolean; cor: string; antes: number; recuo: number }> = {
  titulo: { tamanho: 19, negrito: true, cor: "0.07 0.07 0.07", antes: 0, recuo: 0 },
  secao: { tamanho: 12, negrito: true, cor: "0.56 0.08 0.40", antes: 13, recuo: 0 },
  item: { tamanho: 10, negrito: false, cor: "0.12 0.12 0.12", antes: 2, recuo: 13 },
  checagem: { tamanho: 10, negrito: false, cor: "0.12 0.12 0.12", antes: 4, recuo: 17 },
  paragrafo: { tamanho: 10, negrito: false, cor: "0.12 0.12 0.12", antes: 4, recuo: 0 },
};

const escapar = (texto: string) => texto.replace(/[\\()]/g, "\\$&");
const n = (valor: number) => valor.toFixed(2);

export function gerarPdf(texto: string, titulo: string): Uint8Array<ArrayBuffer> {
  const paginas: string[] = [];
  let conteudo = "";
  let y = PAGINA.altura - PAGINA.topo;

  const escrever = (linha: string, x: number, tamanho: number, negrito: boolean, cor: string) => {
    conteudo += `BT /${negrito ? "F2" : "F1"} ${tamanho} Tf ${cor} rg ${n(x)} ${n(y)} Td (${escapar(linha)}) Tj ET\n`;
  };
  const novaPagina = () => {
    paginas.push(conteudo);
    conteudo = "";
    y = PAGINA.altura - PAGINA.topo;
  };

  for (const bloco of lerBlocos(texto)) {
    const estilo = ESTILOS[bloco.tipo];
    const altura = estilo.tamanho * 1.42;
    const x = PAGINA.margem + estilo.recuo;
    const linhas = quebrarLinhas(paraWinAnsi(bloco.texto), PAGINA.largura - PAGINA.margem - x, estilo.tamanho, estilo.negrito);
    if (y < PAGINA.altura - PAGINA.topo) y -= estilo.antes;
    // Título de seção não fica sozinho no pé da página.
    const reserva = bloco.tipo === "secao" ? altura * 3 : altura;
    if (y - reserva < PAGINA.base) novaPagina();

    linhas.forEach((linha, indice) => {
      if (y - altura < PAGINA.base) novaPagina();
      y -= altura;
      if (indice === 0 && bloco.tipo === "item") escrever("\u0095", PAGINA.margem + 2, estilo.tamanho, false, "0.76 0.14 0.50");
      if (indice === 0 && bloco.tipo === "checagem")
        conteudo += `0.45 0.45 0.45 RG 0.8 w ${n(PAGINA.margem + 1)} ${n(y - 0.5)} 8 8 re S\n`;
      escrever(linha, x, estilo.tamanho, estilo.negrito, estilo.cor);
    });
    if (bloco.tipo === "titulo") {
      y -= 9;
      conteudo += `0.84 0.20 0.60 rg ${n(PAGINA.margem)} ${n(y)} ${n(PAGINA.largura - 2 * PAGINA.margem)} 1.6 re f\n`;
      y -= 6;
    }
  }
  paginas.push(conteudo);

  const objetos: string[] = [];
  const primeiraPagina = 6;
  const filhos = paginas.map((_, i) => `${primeiraPagina + i * 2} 0 R`).join(" ");
  const tituloUtf16 = [...titulo.slice(0, 200)]
    .flatMap((c) => c.split(""))
    .map((c) => c.charCodeAt(0).toString(16).padStart(4, "0"))
    .join("");
  objetos.push("<< /Type /Catalog /Pages 2 0 R /Lang (pt-BR) /ViewerPreferences << /DisplayDocTitle true >> >>");
  objetos.push(`<< /Type /Pages /Count ${paginas.length} /Kids [${filhos}] >>`);
  objetos.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  objetos.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  objetos.push(`<< /Title <feff${tituloUtf16}> >>`);
  paginas.forEach((pagina, i) => {
    const rodape = paraWinAnsi(`Página ${i + 1} de ${paginas.length}`);
    const xRodape = PAGINA.largura - PAGINA.margem - larguraDe(rodape, 8, false);
    const fluxo = `${pagina}BT /F1 8 Tf 0.4 0.4 0.4 rg ${n(xRodape)} 34 Td (${rodape}) Tj ET`;
    objetos.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGINA.largura} ${PAGINA.altura}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${primeiraPagina + i * 2 + 1} 0 R >>`,
      `<< /Length ${fluxo.length} >>\nstream\n${fluxo}\nendstream`,
    );
  });

  let arquivo = "%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n";
  const posicoes = objetos.map((objeto, i) => {
    const posicao = arquivo.length;
    arquivo += `${i + 1} 0 obj\n${objeto}\nendobj\n`;
    return posicao;
  });
  const inicioDaTabela = arquivo.length;
  arquivo += `xref\n0 ${objetos.length + 1}\n0000000000 65535 f \n`;
  arquivo += posicoes.map((posicao) => `${String(posicao).padStart(10, "0")} 00000 n \n`).join("");
  arquivo += `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${inicioDaTabela}\n%%EOF\n`;

  // Cada caractere já é um byte: a posição na string é a posição no arquivo.
  return Uint8Array.from(arquivo, (c) => c.charCodeAt(0));
}
