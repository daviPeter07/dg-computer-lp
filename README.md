# DG Computer: site institucional

Angular 22 (componentes standalone, signals, pré-renderização estática) + Tailwind CSS 4.

```bash
pnpm install
pnpm dev        # http://localhost:4200
pnpm build      # gera dist/dg-computer-lp/browser
pnpm lint       # ESLint com as regras do Angular
pnpm format     # Prettier
pnpm check      # formatação, lint e build
```

## Organização

```
src/app/
  core/          dados da empresa, link do WhatsApp e SEO (usados no site todo)
  layout/        cabeçalho, rodapé e itens do menu
  shared/
    ui/          componentes visuais usados em mais de uma página
    directives/  diretiva de animação ao rolar
    util/        funções pequenas usadas em mais de um lugar
  features/      uma pasta por página: componente (.ts + .html) e dados (*.data.ts)
    loja/
      data/      modelo do item, API do Operis e estado do catálogo
      ui/        cartão e foto do item
      lista/     página /loja
      detalhe/   páginas /loja/produto/:id e /loja/servico/:id
```

Regra: o que é usado em um lugar só fica na pasta dele. Só sobe para `core` ou `shared` quando passa a ser usado em mais de um.

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Início: serviços, manutenção e diferenciais |
| `/sobre` | Quem somos, áreas de atuação, diferenciais e portfólio de sites |
| `/historia` | Linha do tempo e montagens de PC Gamer |
| `/loja` | Produtos e serviços do Operis, com busca, filtros e sacola |
| `/loja/produto/:id` e `/loja/servico/:id` | Página do item, com "Adicionar ao carrinho" e "Comprar agora" |
| `/faq` | Perguntas frequentes |
| `/contato` | Canais, mapa e formulário |

Telefone, endereço e redes ficam em `src/app/core/empresa.ts`.

O formulário de contato não tem servidor: o botão Enviar abre o WhatsApp da DG com a mensagem escrita.

## Loja

A loja segue a loja Clássica do Operis (mesmos textos, filtros, sacola e regras), portada para Angular em `src/app/features/loja`.

- **Dados:** API pública do Operis (`data/operis-api.ts`), sem chave. Nome, cor e logo da loja também vêm de lá.
- **Lista:** busca, filtros e contagens são feitos pela API, como no Operis. Os filtros ficam na URL (`?busca=`, `?categorias=`, `?marcas=`, `?tipo=`, `?preco=`, `?ordem=`).
- **Sacola:** fica no navegador (`localStorage`, mesma chave do Operis) e confere os preços com a API ao abrir. O pedido vai numa única mensagem para o WhatsApp do site (`core/empresa.ts`), não para o número configurado no Operis.
- **SEO:** o build pré-renderiza a lista e cada item; no navegador, tudo é buscado de novo, então os preços ficam atuais. Item criado depois do build abre normalmente, mas só ganha HTML próprio no build seguinte. Se o Operis estiver fora do ar no build, o site é publicado sem esse HTML.

## Publicação

Na Vercel, o `vercel.json` já define o build estático e gera o `404.html` a partir de `index.csr.html`.

Em outra hospedagem, publique `dist/dg-computer-lp/browser` e sirva `index.csr.html`, com status 404, para endereços que não existem.
