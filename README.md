# Sudo Create

Sudo Create is Shawn Papineau’s independent web design, web development, and custom application studio. Based in Plant City, Florida, the studio serves Tampa Bay and Polk County and works remotely with clients across the United States.

This repository contains the public Astro site in `client/`. Project case studies live alongside the code as Markdown content and are validated by an Astro content collection.

## Local development

Use Node 22 LTS and npm.

```bash
cd client
npm install
npm run dev
```

The site runs at `http://localhost:4321`.

## Adding a project

1. When you have approved media, add it to `client/public/case-study-media/` with responsive sizes and descriptive alt text.
2. Create a Markdown file in `client/src/content/projects/`.
3. Fill in the validated frontmatter and write the case study below it. Use `classification` for client work or studio products, `featured` to select projects for the homepage, and `archived: true` for a historical project that should remain reachable but stay out of Work, homepage proof, related-project lists, and sitemaps. Archived pages are noindex. Set `service` when the case maps to an inquiry category. The optional `coverSmall` field supplies a 720w version of the cover. Use `socialImage` for an approved project-specific sharing image. [Software restoration handoff](docs/software-restoration-seo.md)

The homepage and work index are generated from the collection automatically. The project filename becomes its URL: `boardstate.md` becomes `/work/boardstate/`.

## Vercel deployment

Create one Vercel project from this repository.

- Root directory: `client`
- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`

## Before production deploy

See the [software restoration and SEO handoff](docs/software-restoration-seo.md) for the November 26 design baseline, current service pages, verification, archive handling, and launch checklist.

1. Confirm the case-study pages, project links, and any outstanding media approvals.
2. Run an approved FormSubmit submission with the intended destination and confirm the email arrives from that environment. Activate the destination if FormSubmit requires it.
3. Verify the homepage, project index, one project detail page, and inline inquiry confirmation on mobile and desktop. See [conversion and verification notes](docs/conversion-refinement.md) for optional analytics configuration and release checks.

## Customer references

Reusable reviews live in `client/src/content/testimonials/*.md`, using the same Astro
content-collection architecture as projects. Keep the complete review verbatim in the
Markdown body. Frontmatter defines `displayName`, nullable `role` and `company`,
`rating` (1–5), optional `source`, `featured`, and `sortOrder`.

Case studies can reference a review by its `testimonial` ID or supply an attributed excerpt
in the project’s `quote` field. Use public-facing abbreviated
names only; do not add private reviewer names to filenames, frontmatter, or bodies.
Business-owner roles and organizations should only be added when supplied by the
reviewer. Content changes are published with the normal Astro build/deploy.
