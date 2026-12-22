export type EspecialidadeId = "redes" | "suporte" | "blue" | "red" | "cloud" | "grc" | "dev" | "dfir";
export type Nivel = "iniciante" | "intermediario" | "avancado";
export type CategoriaId = "nacional" | "internacional" | "pentest" | "bounty";
export type Modalidade = "hora" | "projeto" | "pacote" | "recompensa" | "engajamento" | "chamado" | "integral";
export type Atuacao = "remoto" | "presencial";
export type Idioma = "pt" | "en";

/**
 * verificado: consta em página oficial lida na data indicada.
 * parcial: fonte oficial antiga, incompleta ou com números que divergem entre si.
 * nao-verificado: não foi possível confirmar em fonte oficial.
 */
export type Confianca = "verificado" | "parcial" | "nao-verificado";

export interface Fato {
  texto: string;
  confianca: Confianca;
  fonte?: string;
}

export interface Plataforma {
  id: string;
  nome: string;
  url: string;
  categorias: CategoriaId[];
  /** Fora da lista original do guia; entrou depois de pesquisa em fonte oficial. */
  adicional?: boolean;
  pais: "Brasil" | "Internacional";
  descricao: string;
  especialidades: EspecialidadeId[];
  especialidadesDetalhe: Fato;
  /** Perfil e nível são recomendação editorial do guia, não regra da plataforma. */
  perfil: string;
  niveis: Nivel[];
  idiomas: Idioma[];
  idiomasDetalhe: Fato;
  modalidades: Modalidade[];
  contratacao: Fato;
  remuneracao: Fato;
  selecao: Fato;
  taxas: Fato;
  atuacao: Atuacao[];
  atuacaoDetalhe: Fato;
  elegibilidadeBrasil: Fato;
  vantagens: string[];
  limitacoes: string[];
  verificadoEm: string;
  /** "bloqueado": o site recusa verificação automática; o endereço precisa ser aberto por uma pessoa. */
  link: "confirmado" | "bloqueado";
}

export interface BuscaPronta {
  nome: string;
  url: string;
  plataforma: string;
  descricao: string;
  link: "confirmado" | "bloqueado";
}

export interface Servico {
  id: string;
  nome: string;
  especialidade: EspecialidadeId;
  oQueE: string;
  preRequisitos: string[];
  ferramentas: string[];
  nivel: Nivel;
  demandas: string[];
  entregaveis: string[];
  limites: string;
  riscos: string;
  portfolio: string;
}

export interface Oportunidade {
  id: string;
  titulo: string;
  plataforma: string;
  remuneracao: string;
  url: string;
  encontradaEm: string;
  especialidades: EspecialidadeId[];
  link: "confirmado" | "bloqueado";
}

export interface Etapa {
  id: string;
  titulo: string;
  resumo: string;
  tarefas: string[];
  atalhos: { rotulo: string; href: string }[];
}

export interface Modelo {
  id: string;
  nome: string;
  descricao: string;
  contratual: boolean;
  texto: string;
}

export interface TemaDeSeguranca {
  id: string;
  titulo: string;
  texto: string;
  sinais?: string[];
  acoes: string[];
}

export interface Termo {
  termo: string;
  definicao: string;
}

export interface Pergunta {
  pergunta: string;
  resposta: string;
}
