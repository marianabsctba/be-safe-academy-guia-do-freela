/** Aceita só HTTPS e rotas internas. Qualquer outro esquema vira um link morto. */
export function urlSegura(url: string): string {
  const limpa = url.trim();
  if (/^#[\w\-/?=&%.+]*$/.test(limpa)) return limpa;
  try {
    const analisada = new URL(limpa);
    if (analisada.protocol === "https:" && !analisada.username && !analisada.password) return limpa;
  } catch {
    // Endereço inválido: cai no retorno abaixo.
  }
  return "#/";
}

const RASTREIO = /^(utm_.*|ref|referral|referrer|aff|affiliate|affid|aid|gclid|fbclid|msclkid|irclickid|partner|via)$/i;

export function temRastreio(url: string): boolean {
  return [...new URL(url).searchParams.keys()].some((chave) => RASTREIO.test(chave));
}

/** Tira caracteres de controle e de inversão de texto e limita o tamanho. Mantém quebras de linha. */
export function limparTexto(texto: unknown, maximo = 20_000): string {
  if (typeof texto !== "string") return "";
  return texto
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f\u200b\u202a-\u202e\u2066-\u2069]/g, "")
    .slice(0, maximo);
}

export function nomeDeArquivo(texto: string): string {
  const base = texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return base || "documento";
}
