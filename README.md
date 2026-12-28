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

## Adding a project

1. Add an entry to `data/projects.ts`. `name`, `description` and `tags` are required.
2. Optionally, save a 1200x675 WebP screenshot in `public/projects/` and set `image` to `/projects/<file>.webp`.

The Projects section and its menu link appear once the list has at least one entry.

## Project structure

- `app/` – layout, page, metadata and social preview image
- `components/` – page sections and navigation
- `data/projects.ts` – personal projects
- `public/` – images
- `styles/global.css` – Tailwind theme, breakpoints and animations

## Deployment

Every push to `main` lints, builds and publishes the site to GitHub Pages through [this workflow](.github/workflows/nextjs.yml).
