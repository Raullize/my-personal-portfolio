<h1 align="center"> Personal Portfolio </h1>

<p align="center">
<img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
<img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white"/>
<img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white"/>
<img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white"/>
</p>

## Description

Personal portfolio of **Raul Lize**, Software Engineer. The site presents professional experience, academic background, projects, and contact information in a responsive, animated interface with Portuguese and English support.

## Features

- **Responsive design** for mobile, tablet, and desktop.
- **Internationalization (i18n)** with Portuguese (`pt-BR`) and English (`en-US`).
- **Smooth animations** with Framer Motion.
- **Sections**: About, Professional Experience, Education, Projects, and Contact.
- **Project galleries** with multiple images and autoplay.
- **Downloadable CVs** in Portuguese and English.
- **Static metadata** for SEO, with title and description.

## Technologies

- Next.js 15 (App Router)
- TypeScript 6
- React 19
- Tailwind CSS 3
- Framer Motion
- Lucide React
- Custom i18n implementation

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm (or use `npx pnpm@10`)

### Installation

```bash
npx pnpm@10 install
```

### Running locally

```bash
npx pnpm@10 dev
```

The application will be available at `http://localhost:3000`.

### Build and production

```bash
npx pnpm@10 build
npx pnpm@10 start
```

### Type checking

```bash
npx pnpm@10 typecheck
```

### Linting

```bash
npx pnpm@10 lint
```

### Full local verification

```bash
npx pnpm@10 verify
```

Runs `pnpm lint`, `pnpm typecheck` and `pnpm build` through `scripts/verify.mjs`.

## Workflow documentation

- [`docs/README.md`](docs/README.md) - product, technical and workflow documentation index.
- [`docs/backlog.md`](docs/backlog.md) - ordered list of upcoming features.
- [`docs/features/README.md`](docs/features/README.md) - feature artifacts (`spec.md`, `plan.md`, `delivery.md`).
- [`AGENTS.md`](AGENTS.md) - entry point for the AI-assisted feature workflow.

## CVs

The CVs are available as PDF files in `public/`:

- `public/cv-raul-pt-br.pdf` — Portuguese CV
- `public/cv-raul-en.pdf` — English CV

They are served directly by the site's CV download buttons.

## Project Structure

```text
src/
  app/            # App Router layout, page, global styles and API route
  components/     # Page sections and UI components
  hooks/          # Language context
  i18n/           # pt-BR and en-US translations
  config/         # Portfolio settings and curated LinkedIn posts
  lib/            # Shared helpers
public/
  favicon.svg / favicon.ico / apple-touch-icon.png  # Browser and device icons
  icons/          # Language flags and institution logos
  projects/       # Project covers and gallery screenshots
  cv-*.pdf        # Downloadable CVs
docs/             # Product, technical and feature workflow documentation
scripts/          # Reproducible local verification commands
.agents/          # Rules, prompts and skills for AI-assisted delivery
tsconfig.json     # TypeScript compiler options and path aliases
AGENTS.md         # Entry point for AI assistants
```

`public/projects` has one cover per project plus extra screenshots used by the multi-image galleries (Armazém Girassol, MIRC and CareFlow).

## Configuration

General settings are in `src/config/portfolio.ts`:

- `openToWork`: when `true`, the final contact section states you're open to new opportunities; when `false`, it shows the contact options only.
- `githubUsername`: GitHub user displayed in the "Building in public" contributions section.
- `linkedinUrl`: LinkedIn profile linked from the "Building in public" section.
- `contributionMonths`: number of months (1–12) shown in the contributions graph.

The contributions data is fetched server-side from GitHub's public contributions page, with a cached fallback, by `src/app/api/github-contributions/route.ts`. LinkedIn posts shown in that section are curated in `src/config/linkedinPosts.ts`.

## Author

- **Raul Lize**
- Email: [raullizeteixeira@gmail.com](mailto:raullizeteixeira@gmail.com)
- LinkedIn: [linkedin.com/in/raullizeteixeira](https://www.linkedin.com/in/raullizeteixeira/)
- GitHub: [github.com/Raullize](https://github.com/Raullize)
- Portfolio: [raul-lize-portfolio.vercel.app](https://raul-lize-portfolio.vercel.app)
