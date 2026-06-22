# Abdul Aziz — Portfolio

Personal portfolio built with **React + Vite + Tailwind CSS v4**, with **Material Symbols** icons,
a bilingual **EN / ID** toggle, and **dark / light** mode.

## Develop

```bash
npm install
npm run dev      # local dev server (http://localhost:5173)
```

## Build

```bash
npm run build    # outputs static site to dist/
npm run preview  # preview the production build locally
```

## Deploy to Netlify

The repo includes `netlify.toml`, so Netlify auto-detects everything.

**Option A — drag & drop:** run `npm run build`, then drag the `dist/` folder onto
https://app.netlify.com/drop.

**Option B — Git (recommended):** push this folder to GitHub, then in Netlify
"Add new site → Import from Git". Build command `npm run build`, publish directory `dist`.
