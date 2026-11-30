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
| `npm run check` | Astro and TypeScript diagnostics |
| `npm test` | Redirect configuration checks and production-build browser regressions |

Install Chromium once for browser tests, inside the ignored dependency cache:

```bash
PLAYWRIGHT_BROWSERS_PATH=node_modules/.cache/ms-playwright npx playwright install chromium
```

`npm test` builds an isolated `.seo-test-dist/` with a dummy FormSubmit destination
and GA4 fixture ID, then serves it on port 4322. External browser requests are
blocked or mocked; no real inquiry is submitted. The normal `dist/` build stays
separate. There is no standalone lint script; use `npm run check` and
`git diff --check` for the current static and whitespace checks.

See the [SEO implementation and launch handoff](../docs/seo-tampa-search-visibility.md)
for route changes, business information decisions, and deployment checks.

## Add a project

Add a cover image to `public/project-covers/`, then copy an existing Markdown file in `src/content/projects/` and update its frontmatter and body. The work index and project route are generated automatically.
