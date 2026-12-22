/**
 * Formato de texto dos documentos, igual na tela, na cópia e no PDF:
 * "# " título, "## " seção, "- " item, "[ ] " item de checklist, resto é parágrafo.
 */
export type Bloco = { tipo: "titulo" | "secao" | "item" | "checagem" | "paragrafo"; texto: string };

export function lerBlocos(texto: string): Bloco[] {
  const blocos: Bloco[] = [];
  for (const linha of texto.split("\n")) {
    const limpa = linha.trim();
    if (!limpa) continue;
    if (limpa.startsWith("## ")) blocos.push({ tipo: "secao", texto: limpa.slice(3) });
    else if (limpa.startsWith("# ")) blocos.push({ tipo: "titulo", texto: limpa.slice(2) });
    else if (limpa.startsWith("- ")) blocos.push({ tipo: "item", texto: limpa.slice(2) });
    else if (limpa.startsWith("[ ] ")) blocos.push({ tipo: "checagem", texto: limpa.slice(4) });
    else blocos.push({ tipo: "paragrafo", texto: limpa });
  }
  return blocos;
}
