# Sudo Create website

The public Sudo Create website is a static Astro application. Projects are stored as Markdown in `src/content/projects/` and validated by `src/content.config.ts`.

## Project structure

```text
/
├── public/project-covers/
├── src/
│   ├── content/projects/
│   ├── content.config.ts
│   ├── components/
│   └── pages/
└── package.json
```

## Commands

Run these from `client/`:

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production site to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run check` | Check Astro and TypeScript |
| `npm test` | Build an isolated preview and run SEO, layout, and mocked inquiry tests |

Tests require Playwright Chromium (`npx playwright install chromium`). They build into the system temporary directory under `sudo-create-photography-seo/`, use a dummy FormSubmit destination and analytics IDs, and block all external browser requests. They preserve the normal `dist/`, `.seo-test-dist/`, and `test-results/`. There is no standalone lint script configured.

Canonical URLs use `https://www.sudocreate.studio` with trailing slashes for pages. `vercel.json` supplies permanent redirects on Vercel; `nginx.conf` supplies the page-path rules for the container. Astro preview verifies static output but cannot prove Vercel edge behavior. [Release handoff](../docs/photography-local-search-handoff.md)

## Add a project

Add a cover image to `public/project-covers/`, then copy an existing Markdown file in `src/content/projects/` and update its frontmatter and body. The work index and project route are generated automatically.
