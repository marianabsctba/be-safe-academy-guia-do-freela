import { describe, expect, it } from "vitest";
import { MODELOS } from "../../src/dados/modelos";
import { lerBlocos } from "../../src/nucleo/documento";
import { gerarPdf, quebrarLinhas } from "../../src/nucleo/pdf";
import { CAMPOS, camposVazios, montarProposta } from "../../src/nucleo/proposta";

const texto = (bytes: Uint8Array) => Array.from(bytes, (b) => String.fromCharCode(b)).join("");

describe("proposta", () => {
  it("traz os 16 campos pedidos", () => {
    expect(CAMPOS).toHaveLength(16);
    const doc = montarProposta({ cliente: "Acme", escopo: "Item um\nItem dois", valor: "R$ 900" });
    expect(doc).toContain("Cliente: Acme");
    expect(doc).toContain("## Escopo\n- Item um\n- Item dois");
    expect(doc).toContain("## Valor\nR$ 900");
    expect(doc).toContain("## Fora de escopo\nA definir.");
    expect(camposVazios({ cliente: "Acme" })).toHaveLength(15);
  });
});

describe("PDF", () => {
  it("tem tabela de objetos com posições corretas", () => {
    const pdf = texto(gerarPdf("# Título\n\n## Seção\n- item (um)\n[ ] caixa\nAção à vista: R$ 10 – ok", "Título"));
    expect(pdf.startsWith("%PDF-1.4")).toBe(true);
    const inicio = Number(/startxref\n(\d+)/.exec(pdf)![1]);
    expect(pdf.slice(inicio, inicio + 4)).toBe("xref");
    const posicoes = [...pdf.slice(inicio).matchAll(/^(\d{10}) 00000 n/gm)].map((m) => Number(m[1]));
    expect(posicoes.length).toBeGreaterThan(6);
    posicoes.forEach((posicao, i) => expect(pdf.slice(posicao).startsWith(`${i + 1} 0 obj`)).toBe(true));
    for (const m of pdf.matchAll(/\/Length (\d+) >>\nstream\n([\s\S]*?)\nendstream/g)) expect(m[2]).toHaveLength(Number(m[1]));
  });

  it("mantém acentos e escapa parênteses", () => {
    const pdf = texto(gerarPdf("Ação (teste) \\ fim) Tj", "x"));
    expect(pdf).toContain("Ação \\(teste\\) \\\\ fim\\) Tj");
  });

  it("quebra documento longo em páginas", () => {
    const pdf = texto(gerarPdf(Array.from({ length: 200 }, (_, i) => `- linha ${i}`).join("\n"), "x"));
    expect(Number(/\/Count (\d+)/.exec(pdf)![1])).toBeGreaterThan(3);
    expect(pdf).toContain("linha 199");
  });

  it("não perde texto ao quebrar linhas nem trava em palavra enorme", () => {
    const palavra = "a".repeat(400);
    expect(quebrarLinhas(palavra, 200, 10).join("")).toBe(palavra);
    expect(quebrarLinhas("um dois três quatro", 40, 10).join(" ")).toBe("um dois três quatro");
  });

  it("todo modelo tem título, seções e gera PDF", () => {
    for (const m of MODELOS) {
      const blocos = lerBlocos(m.texto);
      expect(blocos[0]!.tipo, m.id).toBe("titulo");
      expect(blocos.filter((b) => b.tipo === "secao").length, m.id).toBeGreaterThan(1);
      const pdf = texto(gerarPdf(m.texto, m.nome));
      expect(pdf.trimEnd().endsWith("%%EOF"), m.id).toBe(true);
      expect(m.texto, m.id).not.toMatch(/[^\u0000-\u00ff–—“”‘’•…€]/);
    }
  });
});
