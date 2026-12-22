export interface Parametros {
  remuneracao: number;
  horasMes: number;
  faturavel: number;
  impostos: number;
  comissao: number;
  ferramentas: number;
  infraestrutura: number;
  reserva: number;
  margem: number;
  horasProjeto: number;
  cambio: number;
}

export interface Resultado {
  horasFaturaveis: number;
  custoMensal: number;
  fatorLiquido: number;
  horaMinima: number;
  horaSugerida: number;
  brutoMensal: number;
  descontosMensais: number;
  liquidoMensal: number;
  projetoBruto: number;
  projetoLiquido: number;
}

export interface Limite {
  minimo: number;
  maximo: number;
}

export const LIMITES: Record<keyof Parametros, Limite> = {
  remuneracao: { minimo: 0, maximo: 10_000_000 },
  horasMes: { minimo: 1, maximo: 744 },
  faturavel: { minimo: 1, maximo: 100 },
  impostos: { minimo: 0, maximo: 99 },
  comissao: { minimo: 0, maximo: 99 },
  ferramentas: { minimo: 0, maximo: 10_000_000 },
  infraestrutura: { minimo: 0, maximo: 10_000_000 },
  reserva: { minimo: 0, maximo: 500 },
  margem: { minimo: 0, maximo: 500 },
  horasProjeto: { minimo: 0, maximo: 100_000 },
  cambio: { minimo: 0, maximo: 1_000_000 },
};

/** Só um ponto de partida para o formulário; não representa valor de mercado. */
export const EXEMPLO: Parametros = {
  remuneracao: 5000,
  horasMes: 160,
  faturavel: 60,
  impostos: 10,
  comissao: 10,
  ferramentas: 200,
  infraestrutura: 150,
  reserva: 10,
  margem: 15,
  horasProjeto: 20,
  cambio: 0,
};

export function validar(p: Parametros): string[] {
  const erros: string[] = [];
  for (const chave of Object.keys(LIMITES) as (keyof Parametros)[]) {
    const { minimo, maximo } = LIMITES[chave];
    if (!Number.isFinite(p[chave]) || p[chave] < minimo || p[chave] > maximo) erros.push(chave);
  }
  return erros;
}

/**
 * Impostos e comissão incidem sobre o valor bruto, por isso são somados e
 * divididos (e não acrescentados por cima do custo). Devolve null quando os
 * descontos consomem todo o valor ou quando algum parâmetro é inválido.
 */
export function calcular(p: Parametros): Resultado | null {
  if (validar(p).length > 0) return null;
  const fatorLiquido = 1 - (p.impostos + p.comissao) / 100;
  if (fatorLiquido < 0.01) return null;

  const horasFaturaveis = p.horasMes * (p.faturavel / 100);
  const custoMensal = p.remuneracao + p.ferramentas + p.infraestrutura;
  const horaMinima = custoMensal / (horasFaturaveis * fatorLiquido);
  const horaSugerida = horaMinima * (1 + p.reserva / 100) * (1 + p.margem / 100);
  const brutoMensal = horaSugerida * horasFaturaveis;
  const descontosMensais = brutoMensal * (1 - fatorLiquido);
  const projetoBruto = horaSugerida * p.horasProjeto;

  return {
    horasFaturaveis,
    custoMensal,
    fatorLiquido,
    horaMinima,
    horaSugerida,
    brutoMensal,
    descontosMensais,
    liquidoMensal: brutoMensal - descontosMensais - p.ferramentas - p.infraestrutura,
    projetoBruto,
    projetoLiquido: projetoBruto * fatorLiquido,
  };
}

/** Aceita "1.234,56", "1234.56" e "1234,56". */
export function lerNumero(texto: string): number {
  const limpo = texto.trim().replace(/\s/g, "");
  if (limpo === "") return Number.NaN;
  const normal = limpo.includes(",")
    ? limpo.replace(/\./g, "").replace(",", ".")
    : /^\d{1,3}(\.\d{3})+$/.test(limpo) ? limpo.replace(/\./g, "") : limpo;
  return /^\d+(\.\d+)?$/.test(normal) ? Number(normal) : Number.NaN;
}
