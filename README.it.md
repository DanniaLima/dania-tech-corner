# Dannia Tech Corner

[Português](README.md) · **Italiano** · [English](README.en.md)

**Explore. Learn. Build.**

Strumenti tech spiegati a chi sta iniziando: cosa ho provato, dove mi sono bloccata e cosa ho imparato.

Fatto con Next.js, React, TypeScript e Tailwind CSS.

**Online:** [dannia-tech-corner.vercel.app/it](https://dannia-tech-corner.vercel.app/it), in italiano, [portoghese](https://dannia-tech-corner.vercel.app) e [inglese](https://dannia-tech-corner.vercel.app/en).

![Pagina iniziale di Dannia Tech Corner con il tema scuro](public/fichas/tech-corner.webp)

## Perché esiste questo sito

Quando ho deciso di entrare in questo settore, mi è mancata una base solida. Ho dovuto cercare ogni cosa in un posto diverso, ed è stato difficile. Per questo sto costruendo qui, poco a poco, la mia guida, e condivido quello che imparo.

## Cosa funziona già

- **Catalogo con 15 strumenti**, in sei categorie, ognuno con il suo stato: in uso o provato.
- **Quattro schede complete**, con la mia esperienza e una guida passo passo: [Vercel](https://dannia-tech-corner.vercel.app/it/tools/vercel), [Netlify](https://dannia-tech-corner.vercel.app/it/tools/netlify), [WordPress](https://dannia-tech-corner.vercel.app/it/tools/wordpress) e [Supabase](https://dannia-tech-corner.vercel.app/it/tools/supabase). Gli altri strumenti portano al sito ufficiale.
- **Ricerca e filtro per categoria.** Restano entrambi nell'indirizzo della pagina, così il pulsante Indietro ti riporta allo stesso elenco.
- **Tre lingue**, ognuna con il suo indirizzo.
- **Tema chiaro, scuro o quello del sistema**, salvato nel browser.
- **Privacy:** niente cookie né pubblicità, con i font caricati dal sito stesso.
- **Per Google:** sitemap, indirizzo ufficiale di ogni pagina e indicazione delle lingue.
- **Accessibilità:** menu utilizzabili da tastiera, focus visibile, testi alternativi e animazioni ridotte per chi le preferisce così.

## Roadmap

### ✅ Fase 1: la base (novembre 2026)

- [x] Pagina iniziale per telefono e computer, con l'identità di Tech Corner
- [x] Tema chiaro, scuro o quello del sistema
- [x] Sei categorie e i primi 12 strumenti
- [x] Ricerca che filtra mentre si scrive

### ✅ Fase 2: contenuti e lingue (dicembre 2026)

- [x] Una pagina per ciascuno dei primi quattro strumenti
- [x] Filtro per categoria e ricerca in tutto il catalogo
- [x] Sito in portoghese, italiano e inglese
- [x] Revisione di accessibilità, SEO e versione per telefono
- [x] Tipografia rivista, con i font caricati dal sito stesso
- [x] Pagina sulla privacy
- [x] Altri tre strumenti nel catalogo: Figma, VS Code e GitHub

### ⏳ Prossime schede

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

### 💡 Idee, senza scadenza

- Completare i 23 strumenti della mia lista iniziale (oggi il catalogo ne ha 15)
- Una pagina solo per il catalogo e una per ogni categoria
- Filtri per prezzo e per stato, e ordinamento per nome o data
- Una sezione di guide

## Tecnologie

- [Next.js](https://nextjs.org) (App Router) e [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) e CSS
- [Lucide](https://lucide.dev) per le icone
- [Vercel](https://vercel.com) per l'hosting e il conteggio delle visite

La base è nata con [v0](https://v0.app), nel novembre 2026. Da allora le modifiche si fanno nel codice, un dettaglio alla volta.

## Come avviarlo sul tuo computer

Serve [Node.js](https://nodejs.org) 20.9 o una versione più recente.

```bash
git clone https://github.com/DanniaLima/dania-tech-corner.git
cd dania-tech-corner
npm install
npm run dev
```

Poi apri [http://localhost:3000/it](http://localhost:3000/it).

Prima di pubblicare, controlla i tipi e la build:

```bash
npx tsc --noEmit
npm run build
```

Il primo comando serve perché la build non si ferma in caso di errori di tipo.

## Come è organizzato il progetto

Le cartelle e i commenti nel codice sono in portoghese, la mia lingua.

| Cartella                | Cosa contiene                                                      |
| ----------------------- | ------------------------------------------------------------------ |
| `app/`                  | Le pagine: `(pt)` alla radice del sito, `it` ed `en`               |
| `components/`           | Le parti dell'interfaccia, come intestazione, riquadri e schede    |
| `conteudo/textos/`      | I testi fissi, un file per lingua                                  |
| `conteudo/catalogo/`    | Gli strumenti del catalogo e le parole della ricerca               |
| `conteudo/ferramentas/` | Le schede: portoghese nella cartella, traduzioni in `it/` ed `en/` |
| `conteudo/projetos*.ts` | I progetti che compaiono nelle schede, un file per lingua          |
| `conteudo/privacidade/` | L'informativa sulla privacy in ogni lingua                         |
| `lib/`                  | Le lingue, l'indirizzo ufficiale e i dati per Google               |
| `public/`               | Immagini e loghi                                                   |

La versione portoghese fa da modello. TypeScript segnala quasi tutti i testi fissi che mancano in un'altra lingua. Una scheda non ancora tradotta resta disponibile in portoghese.

Ogni push su `main` pubblica la nuova versione su Vercel.

---

Sviluppato da [Dannia Lima](https://dannialima.netlify.app/), con curiosità. I nomi e i loghi degli strumenti appartengono ai rispettivi proprietari.
