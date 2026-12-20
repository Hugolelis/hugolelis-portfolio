<img src="public/favicon.svg" alt="Hugo Lelis logo" width="120">

# Hugo Lelis Portfolio

> Bilingual (PT/EN) personal portfolio of a backend-focused software developer, built with React and TypeScript, with dark and light themes and no UI or routing library.

<div align="left">

[![Status](https://img.shields.io/badge/Status-Live-2ea44f?style=for-the-badge&labelColor=161616&logoColor=white)](https://hugolelis-dev.vercel.app)
[![Version](https://img.shields.io/badge/Version-3.0.0-fe7d37?style=for-the-badge&labelColor=161616&logoColor=white)]()
[![License](https://img.shields.io/badge/License-MIT-007ec6?style=for-the-badge&labelColor=161616&logoColor=white)](LICENSE)

</div>

<details>
<summary><strong>Table of Contents</strong></summary>

- [About](#about)
- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture & Design Decisions](#architecture--design-decisions)
- [Getting Started](#getting-started)
- [Editing the Content](#editing-the-content)
- [Author](#author)
- [License](#license)

</details>

---

## About

This is the site I use to present my projects, certificates and background. I built it as a small single-page app with as few moving parts as possible: React is the only runtime dependency, routing is a few lines of `pushState`, and all content lives in typed data files, so adding a project or a certificate never touches a component.

The main goal was to keep the site fast and easy to maintain while still supporting two languages and two themes, with every page reachable by its own URL.

---

## Demo

**Live site:** [hugolelis-dev.vercel.app](https://hugolelis-dev.vercel.app)

---

## Features

| Capability | Description |
|---|---|
| **Projects** | Home section (`#projetos`) with all the case studies; each card opens its own page with the problem, the decision behind the solution, the key features and links to the code and the deploy |
| **Certificates** | Home section (`#certificados`) with all the courses; each card opens the PDF in a modal, with a `.webp` preview for the card |
| **Home** | Introduction over an animated node network, projects, certificates and the books I'm currently reading; the menu links scroll to each section |
| **About** | Short bio, interests and a career timeline |
| **Contact** | Modal with GitHub, LinkedIn, email and the résumé (opens in a PDF viewer) |
| **i18n** | Portuguese and English, switched from the header |
| **Themes** | Light and dark; the first visit follows the browser language and the system theme, and the choice is then saved in the browser |

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [React 19](https://react.dev) | UI |
| [TanStack Router](https://tanstack.com/router) | Routing; Home ships in the main bundle, About and Project load on demand |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling, with the theme colors exposed as utilities |
| [TypeScript](https://www.typescriptlang.org) | Type checking, including the content data files |
| [Vite](https://vite.dev) | Dev server and production build |
| [ESLint](https://eslint.org) | Linting |
| [Vercel](https://vercel.com) | Hosting |

---

## Architecture & Design Decisions

```
.
├── public/            # Static files: favicon, résumé, certificate PDFs, project images, book covers
├── src/
│   ├── components/    # Shared UI: cards, modals, footer, icons
│   ├── pages/         # Home (with the Projects, Certificates and Books sections), About, Project
│   ├── data/          # Projects, certificates, stack, timeline and books
│   ├── context/       # Language and theme state
│   ├── hooks/         # Small reusable hooks
│   ├── helpers/       # Plain helper functions: class joining, shuffle, storage access, project slug
│   ├── theme/         # Global styles: tokens, fonts, base and the CSS Tailwind can't express (entry: theme/index.css)
│   ├── i18n.ts        # All interface text, in Portuguese and English
│   └── router/        # One file per route in routes/, and router.ts, which only assembles them (TanStack Router)
├── vercel.json        # Sends every path to index.html
└── README.md
```

**Why this shape:**

- **Content as data:** projects, certificates and books are typed objects in `src/data/`. Each project carries its texts in both languages, and its URL (`/projetos/<slug>`) is derived from the English title, so a new project needs no extra field.
- **Code-based routes:** each file in `src/router/routes/` declares one route (root, home, about, project and the old list paths, which redirect to the anchors), and `router/router.ts` only assembles the tree. Home is in the main bundle because it is the entry page; About and Project are `lazyRouteComponent`s. Unknown paths, and project slugs that don't exist, render a 404 page (`NotFound`, marked `noindex`). The menu links to `/#projetos` and `/#certificados` from any page, and `vercel.json` rewrites every path to `index.html` so deep links work on refresh.
- **Tailwind on top of CSS variables:** colors are CSS variables switched by a `data-theme` attribute and mapped in `@theme`, so `bg-bg`, `text-mute` and `border-line` follow the theme without `dark:` variants. A small inline script in `index.html` sets the theme before React loads, which avoids a flash of the wrong theme. Layout and typography are utilities in the components; what stays as CSS in `src/theme/components/` is what depends on an ancestor's state (`.reveal.in`, card hover), pseudo-element rails, the 3D book shelf and scroll-driven animations.
- **Self-hosted fonts:** Inter and JetBrains Mono (latin subset) come from `@fontsource`, so the first paint no longer waits for a stylesheet from another origin.
- **Context for preferences:** language and theme live in one context and are saved to `localStorage` (wrapped in `try/catch` for private mode).

**Known limitations:**

- Routes are in Portuguese (`/sobre`, `/projetos/<slug>`, `/#projetos`, `/#livros`, `/#certificados`) and are the same for both languages. The old `/projetos` and `/certificados` paths redirect to the anchors.
- There is no server side rendering or prerendering, so the page content is only available after JavaScript runs. For the same reason every path answers HTTP 200 (`vercel.json` rewrites to `index.html`), so the 404 page is a client-side screen; it sets `noindex` so search engines don't index it.
- There are no automated tests; type checking and linting are the only checks.

---

## Getting Started

### Prerequisites

- Node.js 20.19 or newer (required by Vite 8)
- npm

### Installation

```bash
git clone https://github.com/Hugolelis/hugolelis-portfolio.git
cd hugolelis-portfolio
npm install
```

### Running locally

```bash
npm run dev
```

| Script | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

### Deployment

Connect the repository to Vercel. No extra configuration is needed: the build command is `npm run build` and the output directory is `dist/`.

---

## Editing the Content

| What | Where |
|---|---|
| Projects | [src/data/projects.ts](src/data/projects.ts) (texts in PT and EN) |
| Certificates | [src/data/certificates.ts](src/data/certificates.ts) (course names in PT and EN); put the PDF and its `.webp` preview in `public/courses/` |
| Books | [src/data/books.ts](src/data/books.ts); covers in `public/books/` (`coverEn` is the English edition's cover, used when the site is in English) |
| Stack, timeline and books | [src/data/](src/data/) |
| Interface text | [src/i18n.ts](src/i18n.ts) |
| Theme colors, fonts and the custom CSS | [src/theme/](src/theme/) (`index.css` is the entry that `main.tsx` imports) |
| Routes | [src/router/](src/router/) (`routes/` has one file per route) |

---

## Author

<a href="https://github.com/Hugolelis"><img src="https://github.com/Hugolelis.png?size=144" width="72" height="72" alt="Hugolelis" title="Hugolelis" /></a>

---

## License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for more information.
