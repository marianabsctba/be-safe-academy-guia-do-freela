import { gravar, ler, mapaDeTextos } from "../nucleo/armazenamento";
import { calcular, EXEMPLO, lerNumero, LIMITES, validar, type Parametros } from "../nucleo/calculadora";
import { avisar, h, trocarFilhos } from "../nucleo/dom";
import { dinheiro } from "../nucleo/texto";
import { cabecalho } from "./comuns";

interface Campo { id: keyof Parametros; rotulo: string; unidade: string; ajuda: string }

const GRUPOS: [string, Campo[]][] = [
  ["Seu mês", [
    { id: "remuneracao", rotulo: "Remuneração mensal desejada", unidade: "R$", ajuda: "Quanto quer que sobre para você, já sem os custos." },
    { id: "horasMes", rotulo: "Horas trabalhadas por mês", unidade: "h", ajuda: "Tudo o que você dedica, pago ou não." },
    { id: "faturavel", rotulo: "Horas faturáveis", unidade: "%", ajuda: "Parte das horas que um cliente paga. Venda, estudo e administração ficam fora." },
  ]],
  ["Descontos e custos", [
    { id: "impostos", rotulo: "Impostos estimados", unidade: "%", ajuda: "Percentual sobre o valor bruto. Confirme com um profissional de contabilidade." },
    { id: "comissao", rotulo: "Comissão da plataforma", unidade: "%", ajuda: "Use zero para cliente direto." },
    { id: "ferramentas", rotulo: "Licenças de ferramentas", unidade: "R$", ajuda: "Por mês." },
    { id: "infraestrutura", rotulo: "Infraestrutura", unidade: "R$", ajuda: "Por mês: internet, energia, nuvem, equipamento." },
  ]],
  ["Folga e projeto", [
    { id: "reserva", rotulo: "Reserva para imprevistos", unidade: "%", ajuda: "Férias, doença, mês fraco." },
    { id: "margem", rotulo: "Margem desejada", unidade: "%", ajuda: "Para investir e crescer." },
    { id: "horasProjeto", rotulo: "Horas do projeto", unidade: "h", ajuda: "Para estimar o preço total." },
    { id: "cambio", rotulo: "Taxa de câmbio (opcional)", unidade: "R$", ajuda: "Quantos reais vale uma unidade da moeda. Zero desliga a conversão." },
  ]],
];
const MOEDAS = ["USD", "EUR", "GBP"];

const validarSalvo = (valor: unknown): Parametros | null => {
  if (typeof valor !== "object" || valor === null) return null;
  const unido = { ...EXEMPLO };
  for (const chave of Object.keys(EXEMPLO) as (keyof Parametros)[]) {
    const n = (valor as Record<string, unknown>)[chave];
    if (typeof n === "number") unido[chave] = n;
  }
  return validar(unido).length === 0 ? unido : null;
};

const mostrar = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 4, useGrouping: false });

export function calculadora(): HTMLElement {
  const p = ler("calculadora", { ...EXEMPLO }, validarSalvo);
  let moeda = ler("calculadora-moeda", "USD", (v) => (typeof v === "string" && MOEDAS.includes(v) ? v : null));
  const saida = h("div", { class: "saida", role: "status", "aria-live": "polite" });
  const formulas = h("div", {});
  const formulario = h("form", { class: "calculo", "aria-label": "Parâmetros da calculadora", onsubmit: (e) => e.preventDefault() });

  const atualizar = () => {
    const invalidos = validar(p);
    for (const campo of GRUPOS.flatMap(([, campos]) => campos)) {
      const entrada = formulario.querySelector<HTMLInputElement>(`#calc-${campo.id}`);
      const erro = formulario.querySelector<HTMLElement>(`#erro-${campo.id}`);
      const ruim = invalidos.includes(campo.id);
      entrada?.setAttribute("aria-invalid", String(ruim));
      if (erro) erro.textContent = ruim ? `Use um número de ${mostrar(LIMITES[campo.id].minimo)} a ${LIMITES[campo.id].maximo.toLocaleString("pt-BR")}.` : "";
    }
    const r = calcular(p);
    if (!r) {
      trocarFilhos(saida, h("p", { class: "vazio" }, invalidos.length ? "Corrija os campos marcados para ver o resultado." : "Impostos e comissão somam quase tudo. Reduza um deles."));
      trocarFilhos(formulas);
      return;
    }
    gravar("calculadora", p);
    const convertido = (valor: number) => (p.cambio > 0 ? h("small", {}, dinheiro(valor / p.cambio, moeda)) : null);
    const numero = (rotulo: string, valor: number, detalhe: string, destaque = false) =>
      h("div", { class: destaque ? "numero destaque" : "numero" }, h("dt", {}, rotulo), h("dd", {}, h("b", {}, dinheiro(valor)), convertido(valor), h("span", {}, detalhe)));
    trocarFilhos(saida, h("dl", { class: "numeros" },
      numero("Hora sugerida", r.horaSugerida, "Com reserva e margem", true),
      numero("Hora mínima", r.horaMinima, "Abaixo disso, a conta não fecha"),
      numero("Bruto no mês", r.brutoMensal, `${mostrar(r.horasFaturaveis)} h faturáveis pela hora sugerida`),
      numero("Líquido estimado no mês", r.liquidoMensal, "Após imposto, comissão e custos"),
      numero("Preço total do projeto", r.projetoBruto, `${mostrar(p.horasProjeto)} h pela hora sugerida`),
      numero("Projeto após descontos", r.projetoLiquido, "Sem imposto e comissão; antes dos custos fixos")));
    const f = (nome: string, regra: string, conta: string) => h("li", {}, h("strong", {}, nome), h("code", {}, regra), h("code", {}, conta));
    trocarFilhos(formulas, h("ul", { class: "formulas" },
      f("Horas faturáveis", "horas do mês × % faturável", `${mostrar(p.horasMes)} × ${mostrar(p.faturavel)}% = ${mostrar(r.horasFaturaveis)} h`),
      f("Custo do mês", "remuneração + ferramentas + infraestrutura", `${dinheiro(p.remuneracao)} + ${dinheiro(p.ferramentas)} + ${dinheiro(p.infraestrutura)} = ${dinheiro(r.custoMensal)}`),
      f("Parte que fica após descontos", "1 − (impostos + comissão)", `1 − (${mostrar(p.impostos)}% + ${mostrar(p.comissao)}%) = ${mostrar(r.fatorLiquido)}`),
      f("Hora mínima", "custo do mês ÷ (horas faturáveis × parte que fica)", `${dinheiro(r.custoMensal)} ÷ (${mostrar(r.horasFaturaveis)} × ${mostrar(r.fatorLiquido)}) = ${dinheiro(r.horaMinima)}`),
      f("Hora sugerida", "hora mínima × (1 + reserva) × (1 + margem)", `${dinheiro(r.horaMinima)} × ${mostrar(1 + p.reserva / 100)} × ${mostrar(1 + p.margem / 100)} = ${dinheiro(r.horaSugerida)}`),
      f("Bruto no mês", "hora sugerida × horas faturáveis", `${dinheiro(r.horaSugerida)} × ${mostrar(r.horasFaturaveis)} = ${dinheiro(r.brutoMensal)}`),
      f("Líquido no mês", "bruto − descontos − ferramentas − infraestrutura", `${dinheiro(r.brutoMensal)} − ${dinheiro(r.descontosMensais)} − ${dinheiro(p.ferramentas)} − ${dinheiro(p.infraestrutura)} = ${dinheiro(r.liquidoMensal)}`),
      f("Projeto", "hora sugerida × horas do projeto", `${dinheiro(r.horaSugerida)} × ${mostrar(p.horasProjeto)} = ${dinheiro(r.projetoBruto)}`),
      p.cambio > 0 ? f("Conversão", "valor em reais ÷ taxa de câmbio", `${dinheiro(r.horaSugerida)} ÷ ${mostrar(p.cambio)} = ${dinheiro(r.horaSugerida / p.cambio, moeda)}`) : null));
  };

  const montar = () => {
    const seletor = h("select", { id: "calc-moeda", onchange: () => { moeda = seletor.value; gravar("calculadora-moeda", moeda); atualizar(); } }, MOEDAS.map((m) => h("option", { value: m }, m)));
    seletor.value = moeda;
    trocarFilhos(formulario,
      GRUPOS.map(([titulo, campos]) => h("fieldset", {}, h("legend", {}, titulo), campos.map((c) => {
        const entrada = h("input", {
          id: `calc-${c.id}`, type: "text", inputmode: "decimal", autocomplete: "off", maxlength: 16, "aria-describedby": `ajuda-${c.id} erro-${c.id}`,
          oninput: () => { p[c.id] = lerNumero(entrada.value); atualizar(); },
        });
        entrada.value = mostrar(p[c.id]);
        return h("div", { class: "campo" }, h("label", { for: `calc-${c.id}` }, `${c.rotulo} (${c.unidade})`), entrada,
          h("p", { class: "ajuda", id: `ajuda-${c.id}` }, c.ajuda), h("p", { class: "erro", id: `erro-${c.id}` }));
      }), titulo === "Folga e projeto" ? h("div", { class: "campo" }, h("label", { for: "calc-moeda" }, "Moeda da conversão"), seletor) : null)),
      h("button", { type: "button", class: "botao discreto", onclick: () => { Object.assign(p, EXEMPLO); montar(); atualizar(); } }, "Voltar aos valores de exemplo"));
  };
  montar();
  atualizar();

  const levarParaProposta = () => {
    const r = calcular(p);
    if (!r) return avisar("Corrija os campos marcados antes.");
    const proposta = ler("proposta", {}, mapaDeTextos);
    const valor = `${dinheiro(r.projetoBruto)} (${mostrar(p.horasProjeto)} h estimadas)`;
    if (proposta["valor"]?.trim() && proposta["valor"] !== valor && !window.confirm(`Trocar o valor da proposta, hoje "${proposta["valor"]}", por "${valor}"?`)) return;
    gravar("proposta", { ...proposta, valor });
    location.hash = "#/proposta";
  };

  return h("div", {},
    cabecalho("Calculadora de hora técnica", "Troque os valores de exemplo pelos seus. O cálculo é feito enquanto você digita."),
    h("div", { class: "calculadora" }, formulario, h("div", { class: "calculadora-saida" }, saida, h("button", { type: "button", class: "botao principal", onclick: levarParaProposta }, "Usar o preço na proposta"))),
    h("section", {}, h("h2", {}, "Fórmulas usadas"), formulas),
    h("p", { class: "nota" }, "Os números iniciais são só um exemplo e não representam tabela de mercado. O resultado é uma estimativa a partir do que você informou e não substitui orientação contábil ou tributária."));
}
