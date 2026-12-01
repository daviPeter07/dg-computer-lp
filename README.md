# DG Computer: site institucional

Angular 22 (componentes standalone, signals, pré-renderização estática) + Tailwind CSS 4.

```bash
pnpm install
pnpm dev        # http://localhost:4200
pnpm build      # gera dist/dg-computer-lp/browser
```

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Início: serviços, manutenção e diferenciais |
| `/sobre` | Quem somos, áreas de atuação, diferenciais e portfólio de sites |
| `/historia` | Linha do tempo e montagens de PC Gamer |
| `/loja` | Em branco, só com o título |
| `/faq` | Perguntas frequentes |
| `/contato` | Canais, mapa e formulário |

Telefone, endereço, redes e textos repetidos ficam em `src/app/core/site.ts`.

O formulário de contato não tem servidor: o botão Enviar abre o WhatsApp da DG com a mensagem escrita.

## Publicação

Na Vercel, o `vercel.json` já define o build estático e gera o `404.html` a partir de `index.csr.html`.

Em outra hospedagem, publique `dist/dg-computer-lp/browser` e sirva `index.csr.html`, com status 404, para endereços que não existem.
