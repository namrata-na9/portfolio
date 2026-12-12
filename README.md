# Namrata Nag — portfolio

My personal site: experience, projects, a blog, and a small game hidden in a black hole.
It's also where I'm learning to build things from scratch: a game engine, a rich-text
editor and an in-browser AI chatbot that runs in a Web Worker.

**Live site:** https://namrata-na9.github.io/portfolio/

## Features

- **Typewriter headline** that types itself out on load (and respects reduced motion).
- **"Do not click me" black hole.** Clicking it releases orange aliens. Click them away before
  they crash into each other: 3 crashes and the void collapses. Aliens escape faster and faster,
  up to 50. Built with the Canvas API and `requestAnimationFrame`.
- **Three themes**: Void (dark), Paper (light) and Nebula (violet), plus System, which follows
  your OS. Colours are CSS variables, so switching theme causes no React re-render.
- **Blog** routes (`/blog`, `/blog/:slug`) that are code-split and load only when opened.

## Tech stack

| | |
|---|---|
| UI | React 19, TypeScript 7 |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 (`@theme` tokens + CSS variables per theme) |
| Routing | React Router 8 |
| Hosting | GitHub Pages, served from the `gh-pages` branch |

## Run it locally

Needs Node 24 (see `.nvmrc`).

```bash
nvm use
npm install
npm run dev        # http://localhost:5173
```

## Build and deploy

```bash
npm run build         # type-check, then build to dist/ (served from "/")
npm run build:pages   # build for GitHub Pages at /portfolio/, with a 404.html fallback
```

The output in `dist/` is minified and ready to upload to any static host.

The live site is the `dist/` folder, published to the `gh-pages` branch. To release a change:

```bash
npm run build:pages
git add -A && git commit -m "Describe the change"
git push              # source code + dist/ to main
npm run deploy        # dist/ only, to the gh-pages branch
```

GitHub Pages is set to **Deploy from a branch → `gh-pages` / root**.

## Project structure

```
src/
├── components/   page sections (Hero, Work, Lab…), Galaxy + AlienGame, ThemeSwitcher
├── pages/        Home, BlogList, BlogPost, NotFound
├── data/         site text, experience, projects, posts: edit these to change content
├── assets/       project screenshots
├── theme.ts      saving and applying the theme
└── index.css     Tailwind setup and the three themes
public/           copied into dist/ as is (.nojekyll stops GitHub Pages running Jekyll)
dist/             minified production build, published to the gh-pages branch
```

## Roadmap

- [ ] Game engine package, used by the black-hole game
- [ ] Rich-text editor package, used to write the blog
- [ ] AI chatbot with model inference in a Web Worker
