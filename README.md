# Jesus Torres – Portfolio

Personal portfolio, live at [jesustorres38.github.io](https://jesustorres38.github.io/).

Built with [Next.js](https://nextjs.org/) (static export), React, TypeScript and [Tailwind CSS](https://tailwindcss.com/).

## Getting started

Requires Node.js 26, the version used in CI.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Generate the static site in `out/` |
| `npx serve out` | Preview the generated site |

## Project structure

- `app/` – layout, page, metadata and social preview image
- `components/` – page sections and navigation
- `public/` – images
- `styles/global.css` – Tailwind theme, breakpoints and animations

## Deployment

Every push to `main` lints, builds and publishes the site to GitHub Pages through [this workflow](.github/workflows/nextjs.yml).
