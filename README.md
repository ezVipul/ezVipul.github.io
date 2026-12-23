# Vipul Kumar — Personal Portfolio & ModernCV Resume

Interactive dual-mode dark obsidian (`#020205`) and cyan (`#22D3EE`) systems portfolio built with **React + Vite + TypeScript**, paired with a standalone single-page A4 **ModernCV** printable resume (`/resume.html`).

- **Live site:** https://ezvipul.github.io/
- **Printable resume:** https://ezvipul.github.io/resume.html

## Features

- **`[ STANDARD_VIEW ]`** — Editorial dark-mode hero with calibrated portrait frame, live build & template project grid with filters, System Overview & capabilities (`MOD_01`–`MOD_03`), Education Ledger (GL Bajaj ECE, DAV Koyla Nagar 2025, Guru Gobind Singh Public School 2023), and Signal Endpoint contact footer with one-click copy email.
- **`[ NEURAL_MAP ]`** — Interactive SVG constellation node graph connecting education, live build, capabilities, GitHub, LinkedIn, and resume nodes with a live inspector panel.
- **`>_ SEARCH_PORTFOLIO` (`Ctrl+K` / `Cmd+K`)** — Keyboard-navigable command palette across views, sections, builds, and links.
- **Standalone A4 Resume (`/resume.html`)** — ModernCV one-page print layout with `Print / Save as PDF`.

## Customize

1. **`src/data/portfolio.ts`** — Single source of truth for profile, projects, education, skills, links, and `neuralNodes` (search `TODO` to replace sample template slots).
2. **`public/resume.html`** — Search `TODO` to fill in scores, clubs, certificates, and future projects.
3. **`public/images/`** — Replace `hero-portrait.jpg` (1:1 square recommended) or project visuals (4:3).

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

Push to `main` to trigger automatic rebuild and deployment to GitHub Pages via `.github/workflows/deploy.yml`.
