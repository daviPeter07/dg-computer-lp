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

| Rota                                      | Conteúdo                                                        |
| ----------------------------------------- | --------------------------------------------------------------- |
| `/`                                       | Início: serviços, manutenção e diferenciais                     |
| `/sobre`                                  | Quem somos, áreas de atuação, diferenciais e portfólio de sites |
| `/historia`                               | Linha do tempo e montagens de PC Gamer                          |
| `/loja`                                   | Produtos e serviços do Operis, com busca, filtros e sacola      |
| `/loja/produto/:id` e `/loja/servico/:id` | Página do item, com "Adicionar ao carrinho" e "Comprar agora"   |
| `/faq`                                    | Perguntas frequentes                                            |
| `/contato`                                | Canais, mapa e formulário                                       |

Telefone, endereço e redes ficam em `src/app/core/empresa.ts`.

O formulário de contato não tem servidor: o botão Enviar abre o WhatsApp da DG com a mensagem escrita.

## Loja

A loja segue a loja Clássica do Operis (mesmos textos, filtros, sacola e regras), portada para Angular em `src/app/features/loja`.

- **Dados:** API pública do Operis (`data/operis-api.ts`), sem chave. Nome, cor e logo da loja também vêm de lá.
- **Lista:** busca, filtros e contagens são feitos pela API, como no Operis. Os filtros ficam na URL (`?busca=`, `?categorias=`, `?marcas=`, `?tipo=`, `?preco=`, `?ordem=`).
- **Sacola:** fica no navegador (`localStorage`, mesma chave do Operis) e confere os preços com a API ao abrir. O pedido vai numa única mensagem para o WhatsApp do site (`core/empresa.ts`), não para o número configurado no Operis.
- **SEO:** o build pré-renderiza a lista e cada item; no navegador, tudo é buscado de novo, então os preços ficam atuais. Item criado depois do build abre normalmente, mas só ganha HTML próprio no build seguinte. Se o Operis estiver fora do ar no build, o site é publicado sem esse HTML.

## Imagens

Fotos em `public/images`, em WebP 1000×750 (4:3, o recorte usado nas páginas). As dos serviços vêm do Unsplash, com licença de uso comercial sem crédito obrigatório:

| Arquivo                      | Foto                                    |
| ---------------------------- | --------------------------------------- |
| `manutencao/preventiva.webp` | https://unsplash.com/photos/0-3Pj0vXhQY |
| `manutencao/corretiva.webp`  | https://unsplash.com/photos/fxKvHGDICcQ |
| `manutencao/upgrade.webp`    | https://unsplash.com/photos/y4_xZ3cs96w |
| `manutencao/bios.webp`       | https://unsplash.com/photos/Epaox6ktDE0 |
| `servicos/suporte-ti.webp`   | https://unsplash.com/photos/40XgDxBfYXM |
| `servicos/consultoria.webp`  | https://unsplash.com/photos/7RWBSYA9Rro |
| `servicos/pc-gamer.webp`     | https://unsplash.com/photos/EOAKUQcsFIU |

Os flyers de PC Gamer (`pc-gamer/`) e os prints do portfólio (`portfolio/`) são da DG Computer.

## Publicação

O site oficial fica na HostGator, em `public_html/dg`, a mesma pasta do domínio onde o Operis roda (`/operis`). A Vercel fica para as prévias dos PRs.

- **HostGator:** o workflow `publicar-hostgator.yml` segue o deploy do Operis. Ele gera o build, envia um zip por FTPS para a pasta do domínio e chama `deploy/publicar.php` no servidor, que troca os arquivos. Roda a cada push na `main`, todo dia às 5h de Manaus (para itens novos da loja) e quando é rodado à mão.
- **O que o `publicar.php` faz:**
  - troca só o que o site publica (lista em `.publicado.json`) e apaga o que saiu do build;
  - não mexe em `operis`, `.well-known`, `cgi-bin` nem em outros arquivos que já estavam no servidor;
  - mantém no `.htaccess` novo os blocos gerados pelo cPanel. A versão do PHP fica ali, e o Operis herda essa versão.
- **O `deploy/.htaccess`:**
  - força `https://www`;
  - serve as páginas sem barra no fim;
  - manda itens novos da loja para `index.csr.html`;
  - usa o `404.html` para endereços que não existem;
  - mantém `index.php` como índice para o `/operis/`. As regras de rewrite não valem dentro de `/operis`.
  - redireciona as páginas do site antigo (`about.html`, `contato.html`, `servicos.html`...) para as novas e tira do ar `sendmail.php`, `teste/` e `error_log`.
- **SEO:** o `pnpm build` roda `scripts/pos-build.mjs`, que gera o `404.html` e o `sitemap.xml` com todas as páginas pré-renderizadas. O `public/robots.txt` traz também as regras do Operis, porque buscadores só leem o da raiz do domínio, e aponta os dois sitemaps. O `public/llms.txt` resume a empresa para assistentes de IA. A imagem que acompanha os links (`public/og-image.png`, 1200×630) sai de `scripts/og-image.html`; para gerar de novo, rode `node scripts/og-image.mjs`. Os itens da loja com foto usam a própria foto.
- **Configuração no GitHub:** em Settings → Environments → `production`, os mesmos secrets do Operis:
  - `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` e `FTP_PORT` (opcional), iguais aos do Operis;
  - `FTP_WEB_PATH` = `public_html/dg`;
  - `DEPLOY_TOKEN`, novo, diferente do token do Operis;
  - `DEPLOY_URL` = `https://www.dgcomputer.com.br/_publicar.php`.

  Para ligar a publicação, crie a variável de repositório `HOSTGATOR_ATIVO` com `true`.

- **Vercel:** só para as prévias. O `vercel.json` define o build estático e o fallback dos itens novos da loja, e manda `X-Robots-Tag: noindex` em tudo, para o Google não indexar as cópias em `*.vercel.app`.
- **Google Search Console:** o domínio é verificado pelo arquivo `public/google4e6987bb2e1b99cd.html`. Não apague esse arquivo, ou a verificação cai.
