import type { Atuacao, CategoriaId, EspecialidadeId, Idioma, Modalidade, Nivel, Plataforma, Servico } from "../dados/tipos";
import { normalizar } from "./texto";

export interface FiltroDePlataformas {
  texto: string;
  categoria: CategoriaId | "";
  especialidade: EspecialidadeId | "";
  nivel: Nivel | "";
  pais: Plataforma["pais"] | "";
  idioma: Idioma | "";
  modalidade: Modalidade | "";
  atuacao: Atuacao | "";
  soFavoritas: boolean;
}

export const FILTRO_VAZIO: FiltroDePlataformas = {
  texto: "", categoria: "", especialidade: "", nivel: "", pais: "", idioma: "", modalidade: "", atuacao: "", soFavoritas: false,
};

const contem = (campos: string[], texto: string) => {
  const alvo = normalizar(campos.join(" "));
  return normalizar(texto).split(/\s+/).filter(Boolean).every((palavra) => alvo.includes(palavra));
};

export function filtrarPlataformas(lista: Plataforma[], f: FiltroDePlataformas, favorita: (id: string) => boolean): Plataforma[] {
  return lista.filter(
    (p) =>
      (!f.categoria || p.categorias.includes(f.categoria)) &&
      (!f.especialidade || p.especialidades.includes(f.especialidade)) &&
      (!f.nivel || p.niveis.includes(f.nivel)) &&
      (!f.pais || p.pais === f.pais) &&
      (!f.idioma || p.idiomas.includes(f.idioma)) &&
      (!f.modalidade || p.modalidades.includes(f.modalidade)) &&
      (!f.atuacao || p.atuacao.includes(f.atuacao)) &&
      (!f.soFavoritas || favorita(p.id)) &&
      contem([p.nome, p.descricao, p.especialidadesDetalhe.texto, p.perfil], f.texto),
  );
}

export interface FiltroDeServicos {
  texto: string;
  especialidade: EspecialidadeId | "";
  nivel: Nivel | "";
}

export function filtrarServicos(lista: Servico[], f: FiltroDeServicos): Servico[] {
  return lista.filter(
    (s) =>
      (!f.especialidade || s.especialidade === f.especialidade) &&
      (!f.nivel || s.nivel === f.nivel) &&
      contem([s.nome, s.oQueE, ...s.ferramentas, ...s.demandas], f.texto),
  );
}
