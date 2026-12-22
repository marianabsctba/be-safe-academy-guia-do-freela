import { FAQ } from "../dados/faq";
import { GLOSSARIO } from "../dados/glossario";
import { MODELOS } from "../dados/modelos";
import { OPORTUNIDADES } from "../dados/oportunidades";
import { PLATAFORMAS } from "../dados/plataformas";
import { TEMAS } from "../dados/seguranca";
import { SERVICOS } from "../dados/servicos";
import { TRILHA } from "../dados/trilha";
import { normalizar } from "./texto";

export interface ItemDeBusca {
  tipo: string;
  titulo: string;
  resumo: string;
  href: string;
  titulado: string;
  corpo: string;
}

const item = (tipo: string, titulo: string, resumo: string, href: string, extra: string[] = []): ItemDeBusca => ({
  tipo, titulo, resumo, href, titulado: normalizar(titulo), corpo: normalizar([titulo, resumo, ...extra].join(" ")),
});

export const INDICE: ItemDeBusca[] = [
  item("Ferramenta", "Calculadora de hora técnica", "Descubra o mínimo para fechar a conta e um valor sugerido.", "#/calculadora", ["preço quanto cobrar imposto comissão"]),
  item("Ferramenta", "Gerador de proposta", "Preencha os campos e exporte em PDF.", "#/proposta", ["orçamento comercial"]),
  item("Ferramenta", "Comparador de plataformas", "Coloque até quatro plataformas lado a lado.", "#/comparador", ["taxas comissão"]),
  ...PLATAFORMAS.map((p) => item("Plataforma", p.nome, p.descricao, `#/plataforma/${p.id}`, [p.especialidadesDetalhe.texto, p.perfil])),
  ...SERVICOS.map((s) => item("Serviço", s.nome, s.oQueE, `#/servico/${s.id}`, [...s.ferramentas, ...s.demandas, ...s.preRequisitos])),
  ...TRILHA.map((e) => item("Trilha", e.titulo, e.resumo, "#/trilha", e.tarefas)),
  ...MODELOS.map((m) => item("Modelo", m.nome, m.descricao, `#/modelo/${m.id}`)),
  ...TEMAS.map((t) => item("Segurança", t.titulo, t.texto, "#/seguranca", [...(t.sinais ?? []), ...t.acoes])),
  ...OPORTUNIDADES.map((o) => item("Oportunidade", o.titulo, o.remuneracao, "#/oportunidades", [o.plataforma])),
  ...GLOSSARIO.map((g) => item("Glossário", g.termo, g.definicao, `#/glossario?q=${encodeURIComponent(g.termo)}`)),
  ...FAQ.map((f) => item("FAQ", f.pergunta, f.resposta, "#/faq")),
];

/** Todas as palavras precisam aparecer; título pesa mais que corpo. */
export function buscar(texto: string, limite = 60): ItemDeBusca[] {
  const palavras = normalizar(texto).split(/\s+/).filter(Boolean);
  if (palavras.length === 0) return [];
  return INDICE.filter((i) => palavras.every((p) => i.corpo.includes(p)))
    .map((i) => ({
      i,
      nota: palavras.reduce(
        (soma, p) => soma + (i.titulado === p ? 12 : i.titulado.startsWith(p) ? 7 : i.titulado.includes(p) ? 5 : 1), 0),
    }))
    .sort((a, b) => b.nota - a.nota)
    .slice(0, limite)
    .map(({ i }) => i);
}
