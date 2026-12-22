<div align="center">
  <img src="public/pantera.webp" alt="" width="180" />
  <h1>Be Safe Academy: Guia do Freela</h1>
  <p>Seu guia independente para trabalhar como freelancer em TI e cibersegurança.</p>
  <p><a href="https://marianabsctba.github.io/be-safe-academy-guia-do-freela/"><strong>Abrir o guia</strong></a></p>
</div>

Portal educacional gratuito, em português, para quem quer encontrar, precificar, formalizar e entregar trabalho freelancer em TI e cibersegurança. Não é marketplace, não intermedeia contratação nem pagamento e não recebe comissão.

## O que tem

| Área | Conteúdo |
| --- | --- |
| Plataformas | 39 fichas com contratação, remuneração, seleção, taxas, elegibilidade, fonte oficial e data; filtros, favoritos e comparador de até quatro |
| Oportunidades | Exemplos históricos, com a data em que foram encontrados |
| Serviços | 74 serviços em 8 especialidades, com entregáveis, limites, riscos e portfólio |
| Meu Primeiro Freela | Trilha de 15 etapas com checklist e progresso salvo |
| Hora técnica | Calculadora com fórmulas visíveis e conversão opcional de moeda |
| Proposta | Gerador com 16 campos, prévia, cópia e PDF |
| Documentos | 12 modelos editáveis, com cópia, PDF e texto |
| Segurança | 18 temas e avaliador de sinais de alerta em um pedido |
| Apoio | Busca global (`/` ou `Ctrl+K`), glossário e perguntas frequentes |

## Privacidade e segurança

- Roda inteiro no navegador. Não há backend, conta, telemetria, analytics nem cookies.
- Favoritos, progresso, proposta e preferências ficam no `localStorage`. A página **Sobre e privacidade** apaga tudo.
- Nenhuma dependência em produção: o site publicado contém só o código deste repositório.
- A interface é criada por nós de texto do DOM, sem `innerHTML`. A Content Security Policy bloqueia script inline, conexões externas e exige Trusted Types.
- Links externos usam `noopener noreferrer` e não têm parâmetros de afiliado ou rastreio.

O GitHub Pages não permite definir cabeçalhos HTTP, então a CSP vai em uma tag `meta`. Nesse formato, `frame-ancestors` não funciona. Se hospedar em outro servidor, envie a mesma política como cabeçalho e acrescente `frame-ancestors 'none'`.

## Como executar

Precisa do [Node.js](https://nodejs.org/) 22.18 ou mais novo.

```bash
git clone https://github.com/marianabsctba/be-safe-academy-guia-do-freela.git
cd be-safe-academy-guia-do-freela
npm ci
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Confere os tipos e gera `dist/` |
| `npm run preview` | Serve `dist/` em `http://localhost:4173` |
| `npm test` | Testes de unidade e de dados |
| `npm run test:navegador` | Testes no navegador, em desktop e celular. Rode `npm run build` antes |
| `npm run links` | Confere os endereços do catálogo |

Os testes de navegador usam o Google Chrome instalado. No CI, usam o Chromium do Playwright.

## Como publicar no GitHub Pages

O workflow [`publicar.yml`](.github/workflows/publicar.yml) testa e publica a cada envio para `main`.

1. Faça um fork ou crie um repositório com este código.
2. Em **Settings > Pages**, escolha **GitHub Actions** em **Source**.
3. Envie para `main` ou execute o workflow em **Actions**.

Os caminhos são relativos e as rotas usam `#`, então o site funciona em qualquer subpasta sem configuração.

## Estrutura

```text
src/
  dados/      conteúdo do guia, sem lógica de tela
  nucleo/     regras: cálculo, PDF, busca, filtros, segurança e armazenamento
  paginas/    uma função por página
  estilo/     folhas de estilo
  recursos/   fontes e licenças
testes/       unidade e navegador
scripts/      verificador de links
docs/         estrutura de dados
```

- [Estrutura de dados](docs/estrutura-de-dados.md)
- [Como contribuir](CONTRIBUTING.md)
- [Verificação de links](docs/verificacao-de-links.md)

## Limites

- As informações das plataformas valem para a data de cada ficha. Regras e taxas mudam.
- Os modelos são educacionais e pedem revisão jurídica antes do uso.
- A calculadora não é tabela de mercado nem orientação tributária.
- O guia não ensina procedimento ofensivo contra ambiente sem autorização.

## Licença

Código e conteúdo sob [licença MIT](LICENSE). As fontes [Inter](src/recursos/OFL-Inter.txt) e [Mr De Haviland](src/recursos/OFL-MrDeHaviland.txt) seguem a SIL Open Font License. Marcas citadas pertencem aos seus donos; não há vínculo com elas.

<p align="center"><strong>Be Safe Academy | Powered by Mariana BS</strong></p>
