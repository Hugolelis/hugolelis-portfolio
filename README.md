<img src="public/favicon.svg" alt="Hugo Lelis logo" width="120">

# Hugo Lelis Portfolio

> Bilingual (PT/EN) personal portfolio of a backend-focused software developer, built with React and TypeScript, with dark and light themes and no UI library.

<div align="left">

[![Status](https://img.shields.io/badge/Status-Live-2ea44f?style=for-the-badge&labelColor=161616&logoColor=white)](https://hugolelis-dev.vercel.app)
[![Version](https://img.shields.io/badge/Version-3.0.0-6e7378?style=for-the-badge&labelColor=161616&logoColor=white)]()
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

This is the site I use to present my projects, certificates and background. I built it as a small single-page app with as few moving parts as possible: React and TanStack Router are the only libraries that run in the browser, there is no UI kit, and all content lives in typed data files, so adding a project or a certificate never touches a component.

The main goal was to keep the site fast and easy to maintain while still supporting two languages and two themes, with every page reachable by its own URL.

---

## Demo

**Live site:** [hugolelis-dev.vercel.app](https://hugolelis-dev.vercel.app)

---

## Features

| Capability | Description |
|---|---|
| **Projects** | Home section (`#projetos`) with all the case studies as a deck: on wide screens each project pins to the top and the next one slides over it; each one opens its own page with the problem, the decision behind the solution, the key features and a link to the code |
| **Certificates** | Home section (`#certificados`) with all the courses in a list; each row opens the PDF in a modal |
| **Home** | Introduction with the logo drawn as a 3D piece that opens on scroll (hidden on phones), a summary of my focus and what I use, projects, certificates and the books I'm currently reading; the menu links scroll to each section |
| **About** | Short bio, experience, tech stack and interests |
| **Contact** | Closing panel of every page (`#contato`), always dark, with the email, page links, LinkedIn, GitHub and the résumé (opens in a PDF viewer); the logo that opens at the top of the home page is put back together here |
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
│   ├── components/    # Shared UI: header, section layout, project card, PDF and gallery dialogs, contact footer, icons
│   ├── pages/         # Home (with the Projects, Certificates and Books sections), About, Project
│   ├── data/          # Projects, certificates, stack, timeline, books and the menu links
│   ├── context/       # Language and theme state
│   ├── helpers/       # Plain helper functions: class joining, shuffle, storage access, project slug, scroll motion
│   ├── theme/         # Global styles: tokens, fonts, base and the CSS Tailwind can't express (entry: theme/index.css)
│   ├── i18n.ts        # All interface text, in Portuguese and English
│   └── router/        # One file per route in routes/, and router.ts, which only assembles them (TanStack Router)
├── vercel.json        # Sends every path to index.html
└── README.md
```

**Why this shape:**

- **Content as data:** projects, certificates and books are typed objects in `src/data/`. Each project carries its texts in both languages, and its URL (`/projetos/<slug>`) is derived from the English title, so a new project needs no extra field.
- **Code-based routes:** each file in `src/router/routes/` declares one route (root, home, about, project and the old list paths, which redirect to the anchors), and `router/router.ts` only assembles the tree. Home is in the main bundle because it is the entry page; About and Project are `lazyRouteComponent`s. Unknown paths, and project slugs that don't exist, render a 404 page (`NotFound`, marked `noindex`). The menu links to `/#projetos` and `/#certificados` from any page, and `vercel.json` rewrites every path to `index.html` so deep links work on refresh.
- **One grid, no accent color:** every page uses the same four-column grid, with the section title in the first column and the content in the other three (`Section`). The palette is neutral on purpose: the color comes from the project screens, each on a muted backdrop of its own (`color` in `data/projects.ts`), and from the book covers.
- **Scroll motion with two variables:** `helpers/scrollMotion.ts` writes `--in` (how far an element has risen into the screen) on every `[data-scroll]` element and `--out` (how much of it has left or been covered) on `data-scroll="out"` ones, only when the value changes and only until the element's own effect is over, and the CSS decides what they do: lines draw themselves, content rises, the project deck stacks, the first book opens. It is JavaScript because Firefox still has no `animation-timeline`. With reduced motion it never starts and everything is in place from the beginning.
- **Tailwind on top of CSS variables:** colors are CSS variables switched by a `data-theme` attribute and mapped in `@theme`, so `bg-bg`, `text-mute` and `border-line` follow the theme without `dark:` variants. A small inline script in `index.html` sets the theme before React loads, which avoids a flash of the wrong theme. Layout and typography are utilities in the components; what stays as CSS in `src/theme/components/` is what repeats across pages (buttons, row lists, image panels) or what utilities express badly: the dialogs, the 3D book shelf, the logo and the scroll motion.
- **Self-hosted font:** Albert Sans, a single variable file (latin subset), comes from `@fontsource`, so the first paint no longer waits for a stylesheet from another origin.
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
| Projects | [src/data/projects.ts](src/data/projects.ts) (texts in PT and EN; `color` is the backdrop of the screenshots). Each screenshot is a 2560px `NN.webp` with a 1280px copy named `NN-1280.webp`, which phones and regular screens load; without the copy the site falls back to the original |
| Certificates | [src/data/certificates.ts](src/data/certificates.ts) (course names in PT and EN); put the PDF in `public/courses/` |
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
