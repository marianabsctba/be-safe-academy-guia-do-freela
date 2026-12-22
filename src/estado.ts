import { ConjuntoSalvo } from "./nucleo/armazenamento";

export let favoritas = new ConjuntoSalvo("favoritas");
export let comparadas = new ConjuntoSalvo("comparadas");
export let etapas = new ConjuntoSalvo("etapas");
export let tarefas = new ConjuntoSalvo("tarefas");

export const MAXIMO_COMPARADAS = 4;

/** Relê o navegador depois de apagar tudo. */
export function recarregarEstado(): void {
  favoritas = new ConjuntoSalvo("favoritas");
  comparadas = new ConjuntoSalvo("comparadas");
  etapas = new ConjuntoSalvo("etapas");
  tarefas = new ConjuntoSalvo("tarefas");
}
