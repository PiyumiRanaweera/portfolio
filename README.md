# Piyumi Ranaweera — Portfolio

Personal portfolio site. Dark fintech theme, built with Vite + React 18, deployed on Vercel.

**Stack:** React 18 · Vite 6 · Plain CSS (custom design system, no UI library)

## Project structure

```
src/
  data/content.js      ← EDIT THIS: all text, links, numbers live here
  components/          ← one component per section
  index.css            ← design system (colors, type, layout)
public/
  screenshots/         ← put finsight-dashboard.png here
  cv.pdf               ← put your CV here (for the Download CV button)
```

## Before deploying — 3 things to update

1. **`src/data/content.js`** → replace `email` and `linkedin` with your real details.
2. **FinSight screenshot** → copy your best screenshot (dashboard dark mode) from the
   finsight repo's `docs/screenshots/` folder into `public/screenshots/` and name it
   `finsight-dashboard.png`. (If missing, the site shows a CSS mock instead — it won't break.)
3. **CV** → export your CV as PDF and save it as `public/cv.pdf`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel (step by step)

1. Create a new **public** GitHub repo called `portfolio` (no README, since this project has one).
2. In this folder, run:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/PiyumiRanaweera/portfolio.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) → sign in with GitHub.
4. Click **Add New → Project** → import the `portfolio` repo.
5. Vercel auto-detects Vite. Leave all settings as default → click **Deploy**.
6. In ~1 minute you get a live URL like `piyumi-portfolio.vercel.app`.
7. (Optional) **Settings → Domains** to add a custom domain.

Every future `git push` to `main` redeploys automatically.
