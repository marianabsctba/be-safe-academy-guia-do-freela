import lista from "./oportunidades.json";
import type { Oportunidade } from "./tipos";

/** Para incluir uma oportunidade, edite oportunidades.json. Os testes conferem o formato. */
export const OPORTUNIDADES = (lista as Oportunidade[]).toSorted((a, b) => b.encontradaEm.localeCompare(a.encontradaEm));
