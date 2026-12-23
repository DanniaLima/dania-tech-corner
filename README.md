# Dannia Tech Corner

**Explore. Learn. Build.**

Ferramentas de tecnologia explicadas para quem está começando: o que eu testei, onde travei e o que aprendi.

**No ar:** [dannia-tech-corner.vercel.app](https://dannia-tech-corner.vercel.app), em [português](https://dannia-tech-corner.vercel.app), [italiano](https://dannia-tech-corner.vercel.app/it) e [inglês](https://dannia-tech-corner.vercel.app/en).

![Página inicial do Dannia Tech Corner no tema escuro](public/fichas/tech-corner.webp)

## Por que este site existe

Quando decidi entrar nessa área, senti falta de uma base sólida. Tive que buscar cada coisa em um lugar diferente, e foi difícil. Por isso vou construindo aqui, aos poucos, o meu próprio guia, e compartilho o que vou aprendendo.

## O que já funciona

- **Catálogo com 12 ferramentas**, em seis categorias, cada uma com o seu estado: em uso, testado ou em pesquisa.
- **Quatro fichas completas**, com a minha experiência e um passo a passo: [Vercel](https://dannia-tech-corner.vercel.app/tools/vercel), [Netlify](https://dannia-tech-corner.vercel.app/tools/netlify), [WordPress](https://dannia-tech-corner.vercel.app/tools/wordpress) e [Supabase](https://dannia-tech-corner.vercel.app/tools/supabase). As outras ferramentas levam ao site oficial.
- **Busca e filtro por categoria.** Os dois ficam no endereço da página, então o botão voltar mantém a lista.
- **Três idiomas**, cada um com o seu endereço.
- **Tema claro, escuro ou o do sistema**, guardado no navegador.
- **Privacidade:** sem cookies nem anúncios, com as fontes no próprio site.
- **Para o Google:** sitemap, endereço oficial de cada página e indicação dos idiomas.
- **Acessibilidade:** menus que funcionam pelo teclado, foco visível, textos alternativos e respeito a quem prefere menos movimento.

## Tecnologias

- [Next.js](https://nextjs.org) (App Router) e [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) e CSS
- [Lucide](https://lucide.dev) para os ícones
- [Vercel](https://vercel.com) para a hospedagem e a contagem de visitas

A base inicial saiu do [v0](https://v0.app), em novembro de 2026. De lá para cá, o site foi mudando no código, um detalhe de cada vez.

## Como rodar no seu computador

É preciso ter o [Node.js](https://nodejs.org) 20.9 ou mais novo.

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

| Pasta                   | O que tem                                                 |
| ----------------------- | --------------------------------------------------------- |
| `app/`                  | As páginas: `(pt)` na raiz do site, `it` e `en`           |
| `components/`           | As partes da tela, como cabeçalho, cartões e fichas       |
| `conteudo/textos/`      | Os textos fixos, um arquivo por idioma                    |
| `conteudo/catalogo/`    | As ferramentas do catálogo e as palavras da busca         |
| `conteudo/ferramentas/` | As fichas: português na pasta, traduções em `it/` e `en/` |
| `conteudo/privacidade/` | A política de privacidade em cada idioma                  |
| `lib/`                  | Os idiomas, o endereço oficial e os dados para o Google   |
| `public/`               | Imagens e logos                                           |

O português é o modelo. Se faltar um texto fixo em outro idioma, o TypeScript avisa. Uma ficha ainda sem tradução continua acessível em português.

Cada push na `main` publica a versão nova no Vercel.

## Próximo passo

- [ ] Escrever as fichas das outras oito ferramentas do catálogo.

## In italiano

Strumenti tech spiegati a chi sta iniziando: cosa ho provato, dove mi sono bloccata e cosa ho imparato. [Leggi il sito in italiano](https://dannia-tech-corner.vercel.app/it).

## In English

Tech tools explained for people who are just starting out: what I tried, where I got stuck and what I learned. [Read the site in English](https://dannia-tech-corner.vercel.app/en).

---

Desenvolvido por [Dannia Lima](https://dannialima.netlify.app/), com curiosidade. Os nomes e logos das ferramentas pertencem aos seus donos.
