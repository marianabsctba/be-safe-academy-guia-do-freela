# Como contribuir

Correções de taxas, regras e links são as contribuições mais úteis.

## Antes de tudo

- Use só fonte oficial: site, termos ou central de ajuda da própria plataforma.
- Não invente nem deduza. Sem confirmação, use `nv()`.
- Não inclua link de afiliado, encurtador ou parâmetro de rastreio.
- Não faça coleta automática que contrarie os termos de um site.
- Não inclua procedimento ofensivo contra ambiente sem autorização.

## Atualizar uma plataforma

1. Abra `src/dados/plataformas.ts` e localize a ficha.
2. Leia a página oficial e ajuste cada campo com a função certa:
   - `v(texto, fonte)`: confirmado na fonte;
   - `parcial(texto, fonte)`: fonte antiga, incompleta ou com divergência;
   - `nv(texto)`: não verificado.
3. Se reconferiu a ficha inteira, atualize a data. As fichas compartilham `VERIFICADO_EM`; ao atualizar só uma, escreva a data direto em `verificadoEm`.

Para incluir uma plataforma, copie uma ficha, troque o `id` e marque `adicional: true`.

## Incluir uma oportunidade

Acrescente um item em `src/dados/oportunidades.json`. O formato está em [docs/estrutura-de-dados.md](docs/estrutura-de-dados.md). Informe a data em que você viu o anúncio e o valor exatamente como foi anunciado.

## Incluir um serviço

Edite o arquivo da especialidade em `src/dados/servicos/`. Todos os campos são obrigatórios, inclusive limites e riscos. O teste que conta os serviços precisa ser atualizado junto.

## Conferir

```bash
npm test
npm run build
npm run test:navegador
npm run links
```

O verificador informa `bloqueado` quando o site recusa acesso automático. Abra esses endereços no navegador e confira manualmente.

## Enviar

- Uma mudança por pull request, com o link da fonte na descrição.
- Commits em português no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/): `fix(plataformas): atualiza taxa da 99Freelas`.
- Texto simples, direto e em português brasileiro.
