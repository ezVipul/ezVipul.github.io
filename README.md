# Studio Portfolio (React + Vite + TypeScript)

A bespoke, warm creative-studio personal portfolio crafted for a student or early-career technologist.

## Quick Customization

Almost everything you need to change lives in **one file**:

1. **`src/data/portfolio.ts`** — Search for `TODO` to update:
   - Your name, monogram, location, availability, and email
   - Hero headline & value proposition
   - Projects & full case studies (`Context → Problem → Approach → Architecture → Measurable Result`)
   - Bio, capabilities, experience/education timeline, quote, and recognition
   - Social & project links (set `isPlaceholder: false` once you add a live `https://...` URL)
2. **`public/images/`** — Replace the cohesive placeholder studio images with your own portrait (`hero-portrait.jpg`, 3:4 vertical) and project screenshots (4:3 horizontal).
3. **`public/resume.html`** — Either edit this printable HTML sheet or drop your exported `resume.pdf` into `public/` and update `resumeUrl` in `src/data/portfolio.ts`.
4. **`index.html`** — Update the `<title>`, meta description, and Open Graph tags.
5. **`src/styles/tokens.css`** — Adjust colors, fonts, or spacing custom properties if you want to tweak the palette.

## Run Locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

To type-check and build for production:

```bash
npm run build
npm run preview
```

## Deploy

Deploy the `dist/` folder easily on any static host:

- **Vercel:** Push to GitHub → import repository → framework auto-detects **Vite** → Deploy.
- **Netlify:** Push to GitHub → Build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** Set `base: '/<repo-name>/'` in `vite.config.ts` and publish `dist/` via GitHub Actions.
