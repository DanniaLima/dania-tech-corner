# Dannia Tech Corner

**Português** · [Italiano](README.it.md) · [English](README.en.md)

**Explore. Learn. Build.**

Ferramentas de tecnologia explicadas para quem está começando: o que eu testei, onde travei e o que aprendi.

Feito com Next.js, React, TypeScript e Tailwind CSS.

**No ar:** [dannia-tech-corner.vercel.app](https://dannia-tech-corner.vercel.app), em português, [italiano](https://dannia-tech-corner.vercel.app/it) e [inglês](https://dannia-tech-corner.vercel.app/en).

![Página inicial do Dannia Tech Corner no tema escuro](public/fichas/tech-corner.webp)

## Por que este site existe

Quando decidi entrar nessa área, senti falta de uma base sólida. Tive que buscar cada coisa em um lugar diferente, e foi difícil. Por isso vou construindo aqui, aos poucos, o meu próprio guia, e compartilho o que vou aprendendo.

## O que já funciona

- **Catálogo com 15 ferramentas**, em seis categorias, cada uma com o seu estado: em uso ou testado.
- **Quatro fichas completas**, com a minha experiência e um passo a passo: [Vercel](https://dannia-tech-corner.vercel.app/tools/vercel), [Netlify](https://dannia-tech-corner.vercel.app/tools/netlify), [WordPress](https://dannia-tech-corner.vercel.app/tools/wordpress) e [Supabase](https://dannia-tech-corner.vercel.app/tools/supabase). As outras ferramentas levam ao site oficial.
- **Busca e filtro por categoria.** Os dois ficam no endereço da página, então o botão voltar mantém a lista.
- **Três idiomas**, cada um com o seu endereço.
- **Tema claro, escuro ou o do sistema**, guardado no navegador.
- **Privacidade:** sem cookies nem anúncios, com as fontes no próprio site.
- **Para o Google:** sitemap, endereço oficial de cada página e indicação dos idiomas.
- **Acessibilidade:** menus que funcionam pelo teclado, foco visível, textos alternativos e respeito a quem prefere menos movimento.

## Roadmap

### ✅ Fase 1: a base (novembro de 2026)

- [x] Página inicial para celular e computador, com a identidade do Tech Corner
- [x] Tema claro, escuro ou o do sistema
- [x] Seis categorias e as primeiras 12 ferramentas
- [x] Busca que filtra enquanto a pessoa digita

### ✅ Fase 2: conteúdo e idiomas (dezembro de 2026)

- [x] Uma página para cada uma das quatro primeiras ferramentas
- [x] Filtro por categoria e busca no catálogo inteiro
- [x] Site em português, italiano e inglês
- [x] Revisão de acessibilidade, SEO e celular
- [x] Tipografia revista, com as fontes no próprio site
- [x] Página de privacidade
- [x] Mais três ferramentas no catálogo: Figma, VS Code e GitHub

### ⏳ Próximas fichas

- [ ] IntelliJ IDEA
- [ ] Spring Boot
- [ ] VS Code
- [ ] GitHub
- [ ] Bolt.new
- [ ] Lovable
- [ ] Midjourney
- [ ] Canva
- [ ] Figma
- [ ] Flexbox Froggy
- [ ] Runway

### 💡 Ideias, sem prazo

- Completar as 23 ferramentas da minha lista original (hoje o catálogo tem 15)
- Uma página só para o catálogo e uma para cada categoria
- Filtros por preço e por estado, e ordem por nome ou data
- Uma seção de guias

## Tecnologias

- [Next.js](https://nextjs.org) (App Router) e [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) e CSS
- [Lucide](https://lucide.dev) para os ícones
- [Vercel](https://vercel.com) para a hospedagem e a contagem de visitas

A base saiu do [v0](https://v0.app), em novembro de 2026. De lá para cá, o site foi mudando no código, um detalhe de cada vez.

## Como rodar no seu computador

É preciso ter o [Node.js](https://nodejs.org) na versão 20.9 ou mais nova.

```bash
git clone https://github.com/DanniaLima/dania-tech-corner.git
cd dania-tech-corner
npm install
npm run dev
```

Depois, abra [http://localhost:3000](http://localhost:3000).

Antes de publicar, confira os tipos e o build:

```bash
npx tsc --noEmit
npm run build
```

O primeiro comando é necessário porque o build não para quando há erro de tipo.

## Como o projeto está organizado

| Pasta                   | O que tem                                                  |
| ----------------------- | ---------------------------------------------------------- |
| `app/`                  | As páginas: `(pt)` na raiz do site, `it` e `en`            |
| `components/`           | As partes da tela, como cabeçalho, cartões e fichas        |
| `conteudo/textos/`      | Os textos fixos, um arquivo por idioma                     |
| `conteudo/catalogo/`    | As ferramentas do catálogo e as palavras da busca          |
| `conteudo/ferramentas/` | As fichas: português na pasta, traduções em `it/` e `en/`  |
| `conteudo/projetos*.ts` | Os projetos que aparecem nas fichas, um arquivo por idioma |
| `conteudo/privacidade/` | A política de privacidade em cada idioma                   |
| `lib/`                  | Os idiomas, o endereço oficial e os dados para o Google    |
| `public/`               | Imagens e logos                                            |

O português é o modelo. O TypeScript aponta quase todo texto fixo que falta em outro idioma. Uma ficha ainda sem tradução continua acessível em português.

Cada push na `main` publica a versão nova no Vercel.

---

Desenvolvido por [Dannia Lima](https://dannialima.netlify.app/), com curiosidade. Os nomes e logos das ferramentas pertencem aos seus donos.
