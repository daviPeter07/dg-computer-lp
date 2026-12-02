# DG Computer

Site da DG Computer, assistência técnica em Manaus: https://www.dgcomputer.com.br

## Funcionalidades

- **Páginas:** início, sobre, história, loja, perguntas frequentes e contato.
- **Loja:** catálogo de produtos e serviços vindo do Operis, com busca, filtros por tipo, categoria, marca e preço, ordenação e página de cada item. Os filtros ficam na URL.
- **Sacola:** até 20 itens, confere os preços ao abrir e envia o pedido numa única mensagem pelo WhatsApp. "Comprar agora" vai direto para o WhatsApp.
- **Contato:** formulário que abre o WhatsApp com a mensagem pronta.
- **SEO:** páginas pré-renderizadas (inclusive cada item da loja), `sitemap.xml`, `robots.txt`, `llms.txt` e imagem de compartilhamento.
- **Publicação automática:** cada merge na `main` publica o site, e todo dia às 5h de Manaus ele é gerado de novo com os itens novos da loja.

## Tecnologias

Angular 22 (standalone, signals, pré-renderização estática), Tailwind CSS 4, ESLint e Prettier.

## Rodando localmente

```bash
pnpm install
pnpm dev     # http://localhost:4200
pnpm build   # dist/dg-computer-lp/browser
pnpm check   # formatação, lint e build
```

## Onde mudar o quê

| O quê                                         | Onde                                                        |
| --------------------------------------------- | ----------------------------------------------------------- |
| Telefone, WhatsApp, endereço, horário e redes | `src/app/core/empresa.ts`                                   |
| Textos de cada página                         | `src/app/features/<página>/*.data.ts`                       |
| Loja (API do Operis, sacola, telas)           | `src/app/features/loja`                                     |
| Imagem de compartilhamento                    | `scripts/og-image.html`, depois `node scripts/og-image.mjs` |
| Regras do servidor (redirecionamentos, 404)   | `deploy/.htaccess`                                          |

## Publicação

O site fica na HostGator, em `public_html/dg`, na mesma pasta do domínio onde roda o Operis (`/operis`). O workflow `publicar-hostgator.yml` faz o build, envia um zip por FTPS e chama `deploy/publicar.php`, que troca só os arquivos do site, sem mexer no Operis.

Secrets no environment `production` do GitHub: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_WEB_PATH`, `DEPLOY_TOKEN` e `DEPLOY_URL`. A variável de repositório `HOSTGATOR_ATIVO` liga a publicação.

A Vercel gera só as prévias dos PRs, com `noindex`.

> Não apague `public/google4e6987bb2e1b99cd.html`: é a verificação do domínio no Google Search Console.

## Créditos

As fotos dos serviços são do [Unsplash](https://unsplash.com/license) ([preventiva](https://unsplash.com/photos/0-3Pj0vXhQY), [corretiva](https://unsplash.com/photos/fxKvHGDICcQ), [upgrade](https://unsplash.com/photos/y4_xZ3cs96w), [BIOS](https://unsplash.com/photos/Epaox6ktDE0), [suporte de TI](https://unsplash.com/photos/40XgDxBfYXM), [consultoria](https://unsplash.com/photos/7RWBSYA9Rro), [PC Gamer](https://unsplash.com/photos/EOAKUQcsFIU)). Os flyers e os prints do portfólio são da DG Computer.

Desenvolvido por [SyncForge](https://syncforge-business.vercel.app/).
