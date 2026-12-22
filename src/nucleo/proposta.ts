import { limparTexto } from "./seguranca";

export interface CampoDaProposta {
  id: string;
  rotulo: string;
  ajuda: string;
  linhas: number;
}

export const CAMPOS: CampoDaProposta[] = [
  { id: "profissional", rotulo: "Nome do profissional", ajuda: "Seu nome ou o da sua empresa.", linhas: 1 },
  { id: "cliente", rotulo: "Nome do cliente", ajuda: "Pessoa ou empresa que vai contratar.", linhas: 1 },
  { id: "servico", rotulo: "Descrição do serviço", ajuda: "Uma frase que o cliente repetiria para o chefe. Ex.: implantação do Wazuh em 10 servidores.", linhas: 2 },
  { id: "objetivo", rotulo: "Objetivo", ajuda: "Que problema isso resolve para o cliente?", linhas: 2 },
  { id: "escopo", rotulo: "Escopo", ajuda: "Um item por linha, com quantidade: quantos hosts, telas, usuários.", linhas: 5 },
  { id: "foraDeEscopo", rotulo: "Fora de escopo", ajuda: "O que alguém poderia supor que está incluído e não está.", linhas: 4 },
  { id: "premissas", rotulo: "Premissas", ajuda: "O que você está assumindo como verdade ao dar este preço.", linhas: 3 },
  { id: "dependencias", rotulo: "Dependências", ajuda: "O que precisa chegar de outras pessoas: acessos, janelas, licenças.", linhas: 3 },
  { id: "entregaveis", rotulo: "Entregáveis", ajuda: "O que o cliente recebe, um item por linha.", linhas: 4 },
  { id: "cronograma", rotulo: "Cronograma", ajuda: "Etapas e prazos, contados a partir do aceite e dos acessos.", linhas: 4 },
  { id: "valor", rotulo: "Valor", ajuda: "Valor total e moeda. Diga se é preço fechado ou por hora.", linhas: 1 },
  { id: "pagamento", rotulo: "Condições de pagamento", ajuda: "Parcelas, marcos e forma de pagamento.", linhas: 3 },
  { id: "aceite", rotulo: "Critérios de aceite", ajuda: "Como os dois vão saber que terminou.", linhas: 3 },
  { id: "limitacoes", rotulo: "Limitações", ajuda: "O que o serviço não garante.", linhas: 3 },
  { id: "responsabilidades", rotulo: "Responsabilidades do cliente", ajuda: "O que fica com o cliente: backup, autorização, contato técnico.", linhas: 3 },
  { id: "validade", rotulo: "Validade da proposta", ajuda: "Ex.: 15 dias a partir do envio.", linhas: 1 },
];

/** Estes vão em uma linha só; os demais viram lista quando têm mais de uma linha. */
const EM_LINHA = new Set(["profissional", "cliente"]);

export type Proposta = Record<string, string>;

export function montarProposta(dados: Proposta): string {
  const valor = (id: string) => limparTexto(dados[id] ?? "").trim();
  const cabecalho = CAMPOS.filter((campo) => EM_LINHA.has(campo.id)).map(
    (campo) => `${campo.id === "cliente" ? "Cliente" : "Profissional"}: ${valor(campo.id).replace(/\n+/g, " ") || "a definir"}`,
  );
  const secoes = CAMPOS.filter((campo) => !EM_LINHA.has(campo.id)).map((campo) => {
    const linhas = valor(campo.id).split("\n").map((linha) => linha.trim()).filter(Boolean);
    const corpo =
      linhas.length === 0 ? "A definir."
      : linhas.length === 1 ? linhas[0]
      : linhas.map((linha) => (/^(- |\[ \] )/.test(linha) ? linha : `- ${linha}`)).join("\n");
    return `## ${campo.rotulo}\n${corpo}`;
  });
  return ["# Proposta comercial", ...cabecalho, "", secoes.join("\n\n")].join("\n");
}

export function camposVazios(dados: Proposta): CampoDaProposta[] {
  return CAMPOS.filter((campo) => !limparTexto(dados[campo.id] ?? "").trim());
}
