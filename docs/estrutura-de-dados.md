# Estrutura de dados

O conteúdo fica em `src/dados/`, separado da interface. Os tipos estão em `src/dados/tipos.ts` e o TypeScript recusa ficha incompleta. Os testes em `testes/unidade/dados.test.ts` conferem o que o tipo não alcança, como links e ids repetidos.

| Arquivo | Conteúdo | Tipo |
| --- | --- | --- |
| `plataformas.ts` | Plataformas e buscas prontas | `Plataforma`, `BuscaPronta` |
| `oportunidades.json` | Exemplos de oportunidades | `Oportunidade` |
| `servicos/*.ts` | Serviços, um arquivo por especialidade | `Servico` |
| `trilha.ts` | Etapas da trilha | `Etapa` |
| `modelos.ts` | Documentos editáveis | `Modelo` |
| `seguranca.ts` | Temas e sinais de alerta | `TemaDeSeguranca`, `SinalDeAlerta` |
| `glossario.ts`, `faq.ts` | Termos e perguntas | `Termo`, `Pergunta` |
| `rotulos.ts` | Nomes exibidos para cada código | |

## Fato: informação com origem

Cada dado de plataforma que pode mudar é um `Fato`:

```ts
interface Fato {
  texto: string;
  confianca: "verificado" | "parcial" | "nao-verificado";
  fonte?: string; // obrigatória, salvo em "nao-verificado"
}
```

Perfil e nível são recomendação editorial e aparecem com esse aviso na tela.

O campo `link` vale `confirmado` quando o endereço respondeu e `bloqueado` quando o site recusa verificação automática.

## Oportunidade

```json
{
  "id": "identificador-unico",
  "titulo": "Título em português",
  "plataforma": "Upwork",
  "remuneracao": "US$ 30 a US$ 40 por hora",
  "url": "https://...",
  "encontradaEm": "2026-12-22",
  "especialidades": ["blue"],
  "link": "bloqueado"
}
```

Especialidades aceitas: `redes`, `suporte`, `blue`, `red`, `cloud`, `grc`, `dev` e `dfir`. A mais recente aparece primeiro.

## Texto dos documentos

Modelos e propostas usam um formato simples, igual na tela, na cópia e no PDF:

| Início da linha | Resultado |
| --- | --- |
| `# ` | Título |
| `## ` | Seção |
| `- ` | Item |
| `[ ] ` | Caixa para marcar |
| outro | Parágrafo |

O PDF usa Helvetica com codificação Windows-1252. Acentos do português funcionam; emojis e outros alfabetos viram `?`.

## O que fica no navegador

As chaves do `localStorage` começam com `guia-do-freela:v1:`.

| Chave | Conteúdo |
| --- | --- |
| `favoritas`, `comparadas` | Ids de plataformas |
| `etapas`, `tarefas` | Progresso da trilha |
| `filtro-plataformas`, `filtro-servicos` | Últimos filtros |
| `calculadora`, `calculadora-moeda` | Parâmetros |
| `proposta` | Rascunho |
| `modelo:<id>` | Modelo editado |

Todo valor lido passa por validação. Dado inválido é ignorado. Se um formato mudar de modo incompatível, troque `v1` por `v2`.
