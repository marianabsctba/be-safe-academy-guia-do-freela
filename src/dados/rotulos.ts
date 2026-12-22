import type { Atuacao, CategoriaId, Confianca, EspecialidadeId, Idioma, Modalidade, Nivel } from "./tipos";

export const ESPECIALIDADES: Record<EspecialidadeId, string> = {
  redes: "Redes e infraestrutura",
  suporte: "Suporte e administração de sistemas",
  blue: "Blue Team",
  red: "Red Team e AppSec",
  cloud: "Cloud e DevSecOps",
  grc: "GRC e consultoria",
  dev: "Desenvolvimento e automação",
  dfir: "DFIR",
};

export const NIVEIS: Record<Nivel, string> = { iniciante: "Iniciante", intermediario: "Intermediário", avancado: "Avançado" };

export const CATEGORIAS: Record<CategoriaId, string> = {
  nacional: "Nacionais",
  internacional: "Internacionais",
  pentest: "Pentest e cibersegurança",
  bounty: "Bug bounty",
};

export const MODALIDADES: Record<Modalidade, string> = {
  hora: "Por hora",
  projeto: "Por projeto",
  pacote: "Pacote de preço fixo",
  recompensa: "Recompensa por falha",
  engajamento: "Por engajamento",
  chamado: "Por chamado",
  integral: "Tempo integral",
};

export const ATUACOES: Record<Atuacao, string> = { remoto: "Remoto", presencial: "Presencial" };
export const IDIOMAS: Record<Idioma, string> = { pt: "Português", en: "Inglês" };

export const CONFIANCA: Record<Confianca, string> = {
  verificado: "Verificado",
  parcial: "Confirme antes",
  "nao-verificado": "Não verificado",
};
