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
| `/loja` | Produtos e serviços do Operis, com busca e filtros |
| `/loja/produto/:id` e `/loja/servico/:id` | Detalhe do item; a compra termina no Operis |
| `/faq` | Perguntas frequentes |
| `/contato` | Canais, mapa e formulário |

Telefone, endereço e redes ficam em `src/app/core/empresa.ts`.

O formulário de contato não tem servidor: o botão Enviar abre o WhatsApp da DG com a mensagem escrita.

## Loja

Os itens vêm da API pública do Operis (`src/app/features/loja/data/operis-api.ts`), sem chave. O build pré-renderiza cada item para o SEO, e o navegador busca o catálogo de novo ao abrir, então preço e itens ficam sempre atuais. Item criado depois do build abre normalmente, mas só ganha HTML próprio no build seguinte. Se o Operis estiver fora do ar durante o build, o site é publicado sem esse HTML.

A busca e os filtros rodam no navegador sobre o catálogo inteiro. Com muitas centenas de itens, vale passar a filtrar pela API.

## Publicação

Na Vercel, o `vercel.json` já define o build estático e gera o `404.html` a partir de `index.csr.html`.

Em outra hospedagem, publique `dist/dg-computer-lp/browser` e sirva `index.csr.html`, com status 404, para endereços que não existem.
