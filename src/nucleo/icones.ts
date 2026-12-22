const TRACOS = {
  inicio: "M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6",
  plataformas: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  comparar: "M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z",
  oportunidades: "M3 8h18v12H3zM9 8V5h6v3M3 13h18",
  servicos: "M14.5 6.5a4 4 0 0 0-5.3 5.3L3 18l3 3 6.2-6.2a4 4 0 0 0 5.3-5.3L15 12l-3-3z",
  trilha: "M5 21V4M5 4h12l-2.5 4L17 12H5",
  calculadora: "M5 3h14v18H5zM8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h1M16 16h0",
  proposta: "M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h5",
  modelos: "M8 3h12v14H8zM4 7v14h12M11 8h6M11 12h6",
  seguranca: "M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4",
  glossario: "M4 4h7a2 2 0 0 1 1 2v14a2 2 0 0 0-2-1H4zM20 4h-7a2 2 0 0 0-1 2v14a2 2 0 0 1 2-1h6z",
  faq: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 17v.01",
  sobre: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.01",
  busca: "M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L21 21",
  menu: "M4 6h16M4 12h16M4 18h16",
  fechar: "M5 5l14 14M19 5L5 19",
  estrela: "M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z",
  externo: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  copiar: "M9 9h11v11H9zM5 15H4V4h11v1",
  baixar: "M12 4v11M7 11l5 5 5-5M4 20h16",
} as const;

export type NomeDeIcone = keyof typeof TRACOS;
const SVG = "http://www.w3.org/2000/svg";

export function icone(nome: NomeDeIcone): SVGSVGElement {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "icone");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const traco = document.createElementNS(SVG, "path");
  traco.setAttribute("d", TRACOS[nome]);
  svg.append(traco);
  return svg;
}
