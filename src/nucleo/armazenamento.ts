/** Tudo o que o guia lembra fica neste navegador, sob este prefixo. */
export const PREFIXO = "guia-do-freela:v1:";

type Validador<T> = (valor: unknown) => T | null;

export function ler<T>(chave: string, padrao: T, validar: Validador<T>): T {
  try {
    const bruto = localStorage.getItem(PREFIXO + chave);
    if (bruto === null) return padrao;
    return validar(JSON.parse(bruto)) ?? padrao;
  } catch {
    return padrao;
  }
}

/** Devolve falso se o navegador bloquear ou estiver sem espaço; o guia segue funcionando sem salvar. */
export function gravar(chave: string, valor: unknown): boolean {
  try {
    localStorage.setItem(PREFIXO + chave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
}

export function apagar(chave: string): void {
  try {
    localStorage.removeItem(PREFIXO + chave);
  } catch {
    // Armazenamento bloqueado: não há o que apagar.
  }
}

export function apagarTudo(): void {
  try {
    Object.keys(localStorage)
      .filter((chave) => chave.startsWith(PREFIXO))
      .forEach((chave) => localStorage.removeItem(chave));
  } catch {
    // Armazenamento bloqueado: não há o que apagar.
  }
}

export const listaDeTextos: Validador<string[]> = (valor) =>
  Array.isArray(valor) ? [...new Set(valor.filter((item): item is string => typeof item === "string"))] : null;

export const mapaDeTextos: Validador<Record<string, string>> = (valor) => {
  if (typeof valor !== "object" || valor === null || Array.isArray(valor)) return null;
  return Object.fromEntries(
    Object.entries(valor).filter((par): par is [string, string] => typeof par[1] === "string"),
  );
};

/** Conjunto de ids salvo no navegador: favoritos, etapas concluídas, itens marcados. */
export class ConjuntoSalvo {
  private itens: Set<string>;

  constructor(private readonly chave: string) {
    this.itens = new Set(ler(chave, [], listaDeTextos));
  }

  tem(id: string): boolean {
    return this.itens.has(id);
  }

  alternar(id: string): boolean {
    if (!this.itens.delete(id)) this.itens.add(id);
    gravar(this.chave, [...this.itens]);
    return this.itens.has(id);
  }

  limpar(): void {
    this.itens.clear();
    apagar(this.chave);
  }

  lista(): string[] {
    return [...this.itens];
  }
}
