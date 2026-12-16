# AGENTS.md

> Este arquivo é a fonte de verdade para qualquer agente de IA que trabalhe neste repositório.
> Leia-o inteiro antes de escrever código. Em caso de dúvida, siga o que está aqui.

## 1. Visão geral

- Repositório: `jeff-portfolio`
- Tipo: web app de pacote único (single-package)
- Produto: **portfólio de fotografia** para o fotógrafo Jeff
- Idioma do site: **português do Brasil** (`lang="pt-BR"`). Código, nomes de arquivos, variáveis e commits em **inglês**
- Páginas (exatamente três):

| Rota | Nome no menu | Papel |
| --- | --- | --- |
| `/` | Trabalhos | Home. Galeria com as fotos já feitas pelo fotógrafo |
| `/sobre` | Sobre | Apresentação do fotógrafo (foto de retrato, texto, destaques) |
| `/contato` | Contato | Links para Instagram e WhatsApp |

- Objetivo de design: **a foto é a protagonista**. Interface mínima, tipografia editorial, muito espaço em branco (ou escuro), zero distração.

## 2. Regras inegociáveis

1. **Nenhuma imagem dentro do repositório.** Não adicione arquivos `.jpg`, `.png`, `.webp`, `.avif`, `.svg` decorativos nem baixe fotos. Todas as imagens vivem na **nuvem** e são referenciadas por URL.
2. **Toda imagem vem de um arquivo JSON local** (`src/data/works.json`). O frontend lê esse arquivo em build time. Nenhum componente pode ter URL de imagem hardcoded.
3. **O JSON inicial é um template** com imagens aleatórias e determinísticas de `https://picsum.photos/seed/<seed>/<w>/<h>`. O dono vai trocar manualmente pelas URLs reais depois. A estrutura do JSON deve tornar essa troca trivial.
4. **100% estático (SSG).** Nenhuma chamada a API externa, nenhum `fetch` em runtime, nenhum banco, nenhum Route Handler dinâmico, nenhum Server Action, nenhum formulário com backend.
5. **Não use APIs dinâmicas do Next.js** (`cookies()`, `headers()`, `searchParams`, `draftMode()`, `connection()`) nem `export const dynamic = "force-dynamic"`. Isso quebraria a geração estática.
6. **Não adicione dependências sem necessidade.** Antes de instalar um pacote, verifique se o problema se resolve com React, Tailwind ou CSS puro. Proibido adicionar bibliotecas de UI, animação ou lightbox pesadas sem aprovação do dono do projeto.
7. **Não invente dados pessoais.** Nome, bio, usuário do Instagram e número de WhatsApp são **placeholders** marcados com `TODO` em `src/data/site.json`.

## 3. Stack (já instalada, não altere versões)

- Framework: Next.js (`next@15.5.29`), App Router
- UI: React (`react@19.1.0`, `react-dom@19.1.0`)
- Linguagem: TypeScript (strict mode)
- Estilo: Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/postcss`), tokens em `@theme` dentro de `globals.css`
- Lint/format: Biome (`@biomejs/biome@2.2.0`)
- Gerenciador: npm (`package-lock.json`). Não use yarn/pnpm/bun

## 4. Skills do projeto

O diretório `.agents/` contém skills.

1. **Antes de começar**, liste `.agents/` e leia o `SKILL.md` (ou equivalente) de cada skill relevante para a tarefa (por exemplo: Next.js, React, Tailwind, design de interface, acessibilidade, SEO).
2. Aplique as skills pertinentes durante a implementação.
3. Se uma skill conflitar com as **Regras inegociáveis** (seção 2) ou com a arquitetura estática deste arquivo, **este arquivo prevalece**.
4. Se nenhuma skill for relevante, siga as boas práticas oficiais do Next.js 15 e do React 19.

## 5. Estrutura alvo do projeto

```
.agents/                      # skills (somente leitura, não editar)
public/                       # vazio de imagens (pode ficar sem uso)
src/
├── app/
│   ├── layout.tsx            # layout raiz: fonts, metadata base, Header, Footer, lang="pt-BR"
│   ├── page.tsx              # Trabalhos (Home)
│   ├── sobre/page.tsx        # Sobre
│   ├── contato/page.tsx      # Contato
│   ├── not-found.tsx         # 404 simples e coerente com o design
│   ├── sitemap.ts            # sitemap estático
│   ├── robots.ts             # robots estático
│   └── globals.css           # Tailwind import + tokens do tema
├── components/
│   ├── site-header.tsx       # logo/nome + navegação (Trabalhos, Sobre, Contato)
│   ├── site-footer.tsx       # redes + copyright
│   ├── nav-link.tsx          # client component: marca link ativo (usePathname)
│   ├── photo-grid.tsx        # grid/masonry de fotos de uma coleção
│   ├── photo-card.tsx        # foto individual (next/image)
│   ├── lightbox.tsx          # client component: visualização ampliada
│   └── social-link.tsx       # link de Instagram / WhatsApp
├── data/
│   ├── works.json            # imagens agrupadas em coleções (template)
│   └── site.json             # nome, bio, contatos, SEO (placeholders)
├── lib/
│   ├── works.ts              # funções tipadas que leem works.json
│   ├── site.ts               # leitura tipada de site.json
│   └── links.ts              # builders de URL (WhatsApp, Instagram)
└── types/
    └── portfolio.ts          # tipos: Photo, Collection, WorksData, SiteData
next.config.ts
tsconfig.json                 # alias "@/*" -> "src/*"; habilitar "resolveJsonModule"
biome.json
postcss.config.mjs
```

Mantenha essa organização. Não crie pastas extras sem motivo claro.

## 6. Modelo de dados

### 6.1 `src/data/works.json`

Imagens **agrupadas em coleções**. Cada coleção representa uma série/tema de trabalho.

```json
{
  "collections": [
    {
      "id": "retratos",
      "title": "Retratos",
      "description": "Texto curto opcional sobre a série.",
      "photos": [
        {
          "id": "retratos-01",
          "src": "https://picsum.photos/seed/jeff-retratos-01/1600/1067",
          "alt": "Descrição objetiva da foto, em português",
          "width": 1600,
          "height": 1067,
          "title": "Título opcional",
          "year": 2025,
          "location": "São Paulo, SP"
        }
      ]
    }
  ]
}
```

Regras do template:

- Crie **4 coleções** (ex.: `retratos`, `urbano`, `natureza`, `viagens`) com **6 a 8 fotos cada**.
- Misture proporções para testar o layout: paisagem (`1600x1067`), retrato (`1067x1600`) e quadrada (`1400x1400`). O par `width`/`height` do JSON **deve** bater com a URL do picsum.
- Use `seed` único por foto (`jeff-<colecao>-<nn>`) para que as imagens sejam estáveis entre builds.
- `alt` é obrigatório e descritivo, nunca vazio nem "imagem".
- Campos opcionais: `title`, `year`, `location`, `blurDataURL`. A UI não pode quebrar se estiverem ausentes.
- `id` único em todo o arquivo.

### 6.2 `src/data/site.json`

```json
{
  "name": "Jeff",
  "tagline": "TODO: frase curta de posicionamento",
  "seo": {
    "title": "Jeff | Fotografia",
    "description": "TODO: descrição de até 160 caracteres",
    "url": "https://TODO-dominio.com.br"
  },
  "about": {
    "headline": "TODO: título da página Sobre",
    "paragraphs": ["TODO: parágrafo 1", "TODO: parágrafo 2", "TODO: parágrafo 3"],
    "portrait": {
      "src": "https://picsum.photos/seed/jeff-portrait/1200/1500",
      "alt": "Retrato do fotógrafo",
      "width": 1200,
      "height": 1500
    },
    "highlights": [{ "label": "Anos de experiência", "value": "TODO" }]
  },
  "contact": {
    "instagram": { "handle": "TODO_usuario", "url": "https://instagram.com/TODO_usuario" },
    "whatsapp": { "number": "55TODO", "message": "Olá! Vi seu portfólio e gostaria de conversar." }
  }
}
```

### 6.3 Tipos e acesso aos dados

- Defina todos os tipos em `src/types/portfolio.ts` e **tipe a leitura dos JSONs** em `src/lib/` (não use `any`; use `satisfies`/cast controlado em um único ponto).
- Componentes recebem dados por props; apenas `page.tsx` e `lib/` importam os JSONs.
- Para o link de WhatsApp, use `https://wa.me/<numero-so-digitos>?text=<mensagem-encodeURIComponent>` gerado em `lib/links.ts`.

## 7. Especificação das páginas

### 7.1 Trabalhos (`/`)

- Server Component, estático.
- Cabeçalho curto (nome + tagline) e **seções por coleção** (título + descrição + grid de fotos). Âncoras por `id` da coleção, com um índice discreto no topo para navegar entre elas.
- Grid responsivo preservando a proporção real das fotos (masonry por CSS columns ou grid; sem cortar as fotos desnecessariamente). 1 coluna no mobile, 2 no tablet, 3 no desktop.
- Cada foto abre em **lightbox** (client component pequeno): fechar com `Esc` e clique fora, navegar com setas do teclado e botões, foco preso no modal, `aria-modal`, texto `alt` mantido. Sem biblioteca externa.
- Performance: `next/image` com `width`/`height` do JSON, `sizes` correto, `priority` apenas nas 2 a 3 primeiras fotos acima da dobra, restante `loading="lazy"`.

### 7.2 Sobre (`/sobre`)

- Layout editorial em duas colunas no desktop (retrato + texto) e empilhado no mobile.
- Conteúdo vem de `site.json > about`: headline, parágrafos, retrato e destaques (números/fatos curtos).
- Tom em primeira pessoa, humano e direto. Finalizar com um CTA discreto para `/contato`.

### 7.3 Contato (`/contato`)

- Apenas **dois canais**: Instagram e WhatsApp, apresentados como links grandes e claros (ícone + rótulo + handle/número formatado).
- Sem formulário, sem e-mail, sem mapa.
- Links externos com `target="_blank"` e `rel="noopener noreferrer"`.
- Ícones em SVG inline (componente React), sem pacote de ícones.

### 7.4 Elementos globais

- **Header**: nome do fotógrafo à esquerda (link para `/`) e navegação `Trabalhos · Sobre · Contato`. Link ativo destacado via `aria-current="page"`. No mobile, menu simples e acessível (sem dependência externa).
- **Footer**: Instagram, WhatsApp e `© <ano> <nome>`. O ano deve ser calculado em build.
- `not-found.tsx` com link de volta para a home.

## 8. Direção de design

Referências de **direção visual** (inspiração, não copiar layout, textos ou imagens):

- <https://www.chrisburkard.com/Pages/About>: página Sobre editorial, grande presença do retrato, narrativa em primeira pessoa, tipografia forte.
- <https://www.brandonwoelfel.com/about-1>: apresentação pessoal limpa, retrato + texto curto, links diretos para redes.

Diretrizes:

- Fotos em primeiro plano; moldura de UI mínima. Evite sombras pesadas, gradientes chamativos e animações exageradas.
- Paleta neutra (fundo claro ou escuro com texto de alto contraste). Defina os tokens em `@theme` no `globals.css` (cores, fontes, espaçamentos de container).
- Tipografia: no máximo **2 famílias** via `next/font` (uma serifada ou display para títulos, uma sans para texto). Defina `display: "swap"`.
- Animações discretas (fade/opacity ao carregar, hover sutil), sempre respeitando `prefers-reduced-motion`.
- Mobile-first. Teste mentalmente 360px, 768px e 1280px.
- Se existir skill de design em `.agents/`, use-a para refinar a estética dentro dessas diretrizes.

## 9. Imagens remotas e SSG

- Use `next/image` para todas as fotos.
- Em `next.config.ts`, configure `images.remotePatterns` para `picsum.photos` (template) e deixe um bloco comentado com `TODO` para o domínio real da nuvem (S3, Cloudinary, R2, etc.).
- **Decisão de deploy** (padrão: não alterar):
  - Padrão: build normal do Next.js, onde todas as rotas devem ser pré-renderizadas como estáticas (marcadas com `○` no output do `npm run build`).
  - Se o dono confirmar hospedagem puramente estática (GitHub Pages, S3, Cloudflare Pages sem runtime), habilite `output: "export"` e `images: { unoptimized: true }` ou um `loader` customizado para o CDN. Não faça isso por conta própria.
- Não use `<img>` cru, exceto se houver justificativa documentada em comentário.

## 10. SEO, acessibilidade e qualidade

- Metadata por página com a Metadata API (`export const metadata`), título e descrição derivados de `site.json`; Open Graph e `twitter` básicos; `metadataBase` com `seo.url`.
- `sitemap.ts` e `robots.ts` estáticos listando `/`, `/sobre` e `/contato` (use `export const dynamic = "force-static"`).
- HTML semântico (`header`, `nav`, `main`, `section`, `footer`), uma `h1` por página, hierarquia de headings correta.
- Navegação 100% por teclado, foco visível, contraste mínimo WCAG AA, `alt` em todas as fotos.
- Server Components por padrão. Use `"use client"` **somente** em `lightbox.tsx`, `nav-link.tsx` e no menu mobile, sempre no menor componente possível.
- TypeScript estrito: sem `any`, sem `@ts-ignore`, sem `as` desnecessário.
- Siga o Biome (`biome.json`). Não desative regras para fazer o código passar.

## 11. Como trabalhar (roteiro)

1. Leia este arquivo e as skills relevantes em `.agents/`.
2. Crie `src/types/portfolio.ts`, `src/data/*.json` e `src/lib/*`.
3. Configure `next.config.ts` (remotePatterns), `tsconfig.json` (`resolveJsonModule`) e os tokens/fontes em `globals.css`/`layout.tsx`.
4. Implemente os componentes globais (Header, Footer) e depois as páginas, na ordem: Trabalhos, Sobre, Contato.
5. Implemente `sitemap.ts`, `robots.ts` e `not-found.tsx`.
6. Rode `npm run lint` e `npm run build` e corrija tudo. Confirme que as três rotas saem como estáticas.
7. Entregue um resumo curto com: arquivos criados, decisões tomadas, pontos `TODO` pendentes para o dono e como trocar as imagens pelo JSON real.

## 12. Definição de pronto

- [ ] Três páginas funcionando: `/`, `/sobre`, `/contato`.
- [ ] Nenhum arquivo de imagem no repositório; todas as fotos vêm de URLs no JSON.
- [ ] `works.json` com 4 coleções de template (picsum, com `seed`) e tipado.
- [ ] `site.json` com placeholders `TODO` claramente identificáveis.
- [ ] Nenhum `fetch` em runtime, nenhuma API dinâmica; `npm run build` mostra todas as rotas estáticas.
- [ ] Lightbox acessível funcionando (teclado + clique).
- [ ] Links de Instagram e WhatsApp corretos e com `rel="noopener noreferrer"`.
- [ ] `npm run lint` e `npm run build` sem erros nem warnings relevantes.
- [ ] Layout responsivo e sem layout shift nas imagens (width/height definidos).

## 13. Fora de escopo (não implementar)

Blog, loja, login, CMS, painel admin, formulário de contato com envio, newsletter, analytics/trackers, i18n com múltiplos idiomas, modo escuro alternável (a menos que seja pedido), testes e2e, e qualquer integração com API externa.

## 14. Estrutura atual do repositório (ponto de partida)

- `src/app/` - código-fonte do App Router
- `src/app/layout.tsx` - layout raiz, metadata e fontes
- `src/app/page.tsx` - entrypoint da home
- `src/app/globals.css` - estilos globais, import do Tailwind, tokens do tema
- `public/` - assets estáticos (não colocar imagens do portfólio aqui)
- `next.config.ts` - configuração do Next.js
- `tsconfig.json` - configurações TypeScript (`@/*` -> `src/*`)
- `biome.json` - lint e formatação
- `postcss.config.mjs` - plugin PostCSS para Tailwind

## 15. Scripts NPM

- `npm run dev` - servidor de desenvolvimento (Turbopack)
- `npm run build` - build de produção (Turbopack)
- `npm run start` - servidor de produção
- `npm run lint` - checagem com Biome
- `npm run format` - formatação com Biome