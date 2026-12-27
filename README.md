# Vipul Kumar — Personal Portfolio & Resume

Personal portfolio built with **React + Vite + TypeScript** using a warm charcoal dark (`#141312`), soft amber gold (`#D4A154`), and warm ivory (`#F2ECE4`) theme, paired with a standalone one-page printable A4 resume (`/resume.html`).

- **Live site:** https://ezvipul.github.io/
- **Printable resume:** https://ezvipul.github.io/resume.html

## Features

- **Overview** — Hero with portrait, Personal Portfolio project details, About section, Education history (GL Bajaj ECE, DAV Koyla Nagar 2025, Guru Gobind Singh Public School 2023), and Contact links with one-click email copy.
- **Career Trajectory** — Clickable node map connecting Vipul's profile, education, live project, tools, and external links.
- **Quick Search (`Ctrl+K` / `Cmd+K`)** — Keyboard search across views, sections, projects, and links.
- **One-Page A4 Resume (`/resume.html`)** — Ready to view, print, or save as PDF from the browser.

## Updating Content

- **`src/data/portfolio.ts`** — Profile, projects, education, skills, links, and Career Trajectory items.
- **`public/resume.html`** — Standalone printable resume page.
- **`public/images/`** — Optimized portrait and project cover images.

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

Push to `main` to rebuild and deploy to GitHub Pages via `.github/workflows/deploy.yml`.
