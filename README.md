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
pnpm dev
pnpm build
pnpm check
```

---

<p align="center">
  Desenvolvido por
  <a href="https://syncforge-business.vercel.app/"><img src="docs/syncforge.svg" height="14" alt="" /> <b>SyncForge</b></a>
</p>
