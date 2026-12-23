# Dannia Tech Corner

[Português](README.md) · [Italiano](README.it.md) · **English**

**Explore. Learn. Build.**

Tech tools explained for people who are just starting out: what I tried, where I got stuck and what I learned.

Built with Next.js, React, TypeScript and Tailwind CSS.

**Live:** [dannia-tech-corner.vercel.app/en](https://dannia-tech-corner.vercel.app/en), in English, [Portuguese](https://dannia-tech-corner.vercel.app) and [Italian](https://dannia-tech-corner.vercel.app/it).

![Dannia Tech Corner home page in the dark theme](public/fichas/tech-corner.webp)

## Why this site exists

When I decided to get into tech, I felt I was missing a solid foundation. I had to look for each thing in a different place, and it was hard. That's why I'm building my own guide here, little by little, and sharing what I learn along the way.

## What already works

- **A catalog of 15 tools**, in six categories, each with its status: in use or tried.
- **Four complete tool pages**, with my own experience and a step-by-step guide: [Vercel](https://dannia-tech-corner.vercel.app/en/tools/vercel), [Netlify](https://dannia-tech-corner.vercel.app/en/tools/netlify), [WordPress](https://dannia-tech-corner.vercel.app/en/tools/wordpress) and [Supabase](https://dannia-tech-corner.vercel.app/en/tools/supabase). The other tools link to their official sites.
- **Search and category filter.** Both are kept in the page address, so the back button takes you to the same list.
- **Three languages**, each with its own address.
- **Light, dark or system theme**, saved in the browser.
- **Privacy:** no cookies or ads, and fonts served from the site itself.
- **For Google:** sitemap, an official address for each page and language tags.
- **Accessibility:** menus that work with the keyboard, visible focus, alternative text and less motion for people who prefer it.

## Roadmap

### ✅ Phase 1: the foundation (November 2026)

- [x] Home page for phone and desktop, with the Tech Corner identity
- [x] Light, dark or system theme
- [x] Six categories and the first 12 tools
- [x] Search that filters as you type

### ✅ Phase 2: content and languages (December 2026)

- [x] A dedicated page for each of the first four tools
- [x] Category filter and search across the whole catalog
- [x] Site in Portuguese, Italian and English
- [x] Accessibility, SEO and mobile review
- [x] Typography review, with fonts served from the site itself
- [x] Privacy page
- [x] Three more tools in the catalog: Figma, VS Code and GitHub

### ⏳ Next tool pages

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

### 💡 Ideas, with no deadline

- Complete the 23 tools on my original list (the catalog has 15 today)
- A page just for the catalog and one for each category
- Filters by price and status, and sorting by name or date
- A guides section

## Built with

- [Next.js](https://nextjs.org) (App Router) and [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) and CSS
- [Lucide](https://lucide.dev) for the icons
- [Vercel](https://vercel.com) for hosting and visit counts

The base came from [v0](https://v0.app), in November 2026. Since then, changes have been made in the code, one detail at a time.

## Running it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/DanniaLima/dania-tech-corner.git
cd dania-tech-corner
npm install
npm run dev
```

Then open [http://localhost:3000/en](http://localhost:3000/en).

Before publishing, check the types and the build:

```bash
npx tsc --noEmit
npm run build
```

The first command is needed because the build does not stop on type errors.

## How the project is organized

Folder names and code comments are in Portuguese, my first language.

| Folder                  | What's inside                                                             |
| ----------------------- | ------------------------------------------------------------------------- |
| `app/`                  | The pages: `(pt)` at the site root, `it` and `en`                         |
| `components/`           | The parts of the screen, such as the header, cards and tool pages         |
| `conteudo/textos/`      | The interface text, one file per language                                 |
| `conteudo/catalogo/`    | The tools in the catalog and the search keywords                          |
| `conteudo/ferramentas/` | The tool pages: Portuguese in the folder, translations in `it/` and `en/` |
| `conteudo/projetos*.ts` | The projects shown on the tool pages, one file per language               |
| `conteudo/privacidade/` | The privacy policy in each language                                       |
| `lib/`                  | The languages, the official address and the data for Google               |
| `public/`               | Images and logos                                                          |

Portuguese is the source. TypeScript points out almost any interface text that is missing in another language. A tool page that hasn't been translated yet is still available in Portuguese.

Every push to `main` publishes the new version on Vercel.

---

Built by [Dannia Lima](https://dannialima.netlify.app/), with curiosity. Tool names and logos belong to their owners.
