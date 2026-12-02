<p align="center">
  <img src="public/favicon.svg" width="96" alt="DG Computer" />
</p>

<h1 align="center">DG Computer</h1>

<p align="center">
  Site da DG Computer, assistência técnica em Manaus.<br />
  <a href="https://www.dgcomputer.com.br">www.dgcomputer.com.br</a>
</p>

## Funcionalidades

- **Páginas:** início, sobre, história, loja, perguntas frequentes e contato.
- **Loja:** catálogo de produtos e serviços vindo do Operis, com busca, filtros por tipo, categoria, marca e preço, ordenação e página de cada item. Os filtros ficam na URL.
- **Sacola:** até 20 itens, confere os preços ao abrir e envia o pedido numa única mensagem pelo WhatsApp. "Comprar agora" vai direto para o WhatsApp.
- **Contato:** formulário que abre o WhatsApp com a mensagem pronta.
- **SEO:** páginas pré-renderizadas (inclusive cada item da loja), `sitemap.xml`, `robots.txt`, `llms.txt` e imagem de compartilhamento.
- **Sempre atualizado:** cada merge na `main` publica o site, e todo dia ele é gerado de novo com os itens novos da loja.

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
| Loja                                          | `src/app/features/loja`                                     |
| Imagem de compartilhamento                    | `scripts/og-image.html`, depois `node scripts/og-image.mjs` |

> Não apague `public/google4e6987bb2e1b99cd.html`: é a verificação do domínio no Google Search Console.

---

<p align="center">
  Desenvolvido por<br />
  <a href="https://syncforge-business.vercel.app/">
    <img src="docs/syncforge.svg" height="40" alt="SyncForge" /><br />
    <b>SyncForge</b>
  </a>
</p>
