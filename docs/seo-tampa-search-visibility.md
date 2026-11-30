# Tampa search visibility implementation

Branch: `seo/tampa-search-visibility`. Prepared on November 30, 2026.

## Verified audit findings

The checked-out app is a static Astro site with Tailwind v4, Markdown project
collections, a shared metadata layout, and FormSubmit inquiries. No AGENTS.md
instructions were found in the repository or its ancestor directories. The README
documents Vercel with `client/` as the project root; Docker/Nginx is an alternative.

Production checks confirmed that `/contact?service=websites&utm_source=seo-audit`
returned 200 without a slash redirect. `/robots.txt` returned plain text with public
crawl access and the absolute sitemap-index URL; `/sitemap-index.xml` returned XML;
`/sitemap.xml` returned 404. No `X-Robots-Tag` was present in those responses. The
homepage HTML had its canonical on `https://www.sudocreate.studio/` and no robots
meta restriction. No training-crawler policy or preview header configuration was
present in the repository. The existing wildcard robots policy remains unchanged,
including access for OAI-SearchBot. Hosting-level preview protections are untouched.

The form already required both HTTP success and an explicit FormSubmit success
response. Its confirmed-submission event already mapped to GA4 `generate_lead` and
Meta `Lead`, behind the existing configuration and opt-in controls. This flow was
preserved. The analytics route allowlist now recognizes the new service pages,
and inquiry initialization has an additional guard against duplicate listeners.

## Routes and implementation

| Route | Change |
| --- | --- |
| `/` | Tampa title, description and social metadata; founder/location/service opening; direct service links |
| `/services/website-design-development/` | New website and redesign offer, CMS/migration, launch SEO, local work, scope/cost/timing/ownership/support answers |
| `/services/custom-web-app-development/` | New browser-based app/MVP/portal/tool offer; clearly labeled Tourpass and Boardstate studio products; buyer answers |
| `/services/` | Website-first overview; existing `#websites`, `#apps`, `#commerce` anchors retained; new `#maintenance` and inquiry option; commerce remains secondary |
| `/about/`, `/contact/` | Founder/location/coverage and support inquiry copy; clean contact canonical for every query variant |
| `/work/h2o-pros/`, `/work/keystone-yoga/`, `/work/tourpass/`, `/work/boardstate/` | Clarified role/deliverables, existing factual evidence, descriptive service-page backlinks |
| `/manifest.webmanifest`, `/icons/sudo-{192,512}.png` | Small manifest, home start URL, original logo on accessible paper background, square PNGs; shared head links |
| `/llms.txt` | Optional plain-text directory to canonical HTML services, founder, selected projects and contact |
| `/sitemap-index.xml`, `/sitemap-0.xml` | Generated sitemap remains primary; 12 canonical public HTML URLs; no query, receipt or legacy redirect URLs, and no speculative lastmod dates |
| Slashless public routes, `/works`, `/works/`, `/sitemap.xml` | Explicit permanent redirects in Vercel and Nginx; no API or asset catch-all |

Shared metadata and schema live in `client/src/lib/site.ts` and
`client/src/layouts/BaseLayout.astro`. One stable `/#business` Organization entity
references Shawn at `/#shawn-papineau`. The existing social profiles identify Shawn,
so they are attached to the Person entity. No street address, storefront, hours,
phone, unverified business listing, or rating claim was added. Service and breadcrumb
markup appears on the two offers and matches visible content.

Offer content is in `client/src/lib/offers.ts`, rendered by
`OfferPage.astro` and `pages/services/[slug].astro`. The hub/home service catalog is
in `lib/services.ts`. The four project Markdown files and shared case-study template
carry the evidence and backlinks. Navigation, footer, and discovery links use
canonical trailing slashes. `conversion.ts` supplies the maintenance category to
the prefill, approved select values, submission-label validation, and analytics.

Vercel uses `client/vercel.json`, with `npm ci` explicitly selected to match the
documented npm workflow. Both npm and pnpm locks include the new check/test tools.
Only named public routes are redirected; global trailingSlash normalization is
deliberately absent from Vercel to keep APIs outside the rule. Astro generates
directory-based pages with trailing slashes. Vercel's permanent redirects use 308
and pass query strings through when the destination has no replacement query;
Nginx explicitly retains `$is_args$args`.
[Vercel redirect documentation](https://vercel.com/docs/routing/redirects/configuration-redirects).

## Business information decisions

- Maintenance stays on the services hub. Existing copy supports discussing ongoing
  support, but does not define a substantive package. Before publishing a dedicated
  maintenance page, confirm eligible platforms/existing sites, included work,
  hosting ownership/provider charges, backup/security responsibilities, update
  cadence, response hours/targets, exclusions, pricing, billing and cancellation.
- Timelines, ownership, third-party costs and support are discussed as matters to
  agree in project scope. No fixed rates, delivery window or response SLA was added.
  The optional contact budget selections are inquiry preferences, not published
  studio pricing.
- No extra regional pages were created. Brandon provides real Tampa Bay proof in
  Keystone Yoga; Florida service-area work is shown through H2O Pros. The site
  describes Tampa, Central Florida and remote US coverage without claiming extra offices.
- No new commercial metrics were invented. The existing H2O sitemap counts are
  explicitly described as a documented project review, rather than a live promise
  or a lead result. Tourpass and Boardstate remain studio products.

## Verification

From `client/`, run `npm run check`, `npm run build`, and `npm test`.

- Astro Check: zero errors, warnings or hints across 35 files.
- Production build: 14 generated HTML pages, including both direct service routes;
  12 indexable sitemap entries. Main content, buyer answers and metadata are in
  initial HTML.
- Two Node redirect configuration checks and 14 Chromium browser tests passed.
  Coverage includes unique titles/descriptions, canonical/social URLs, JSON-LD
  references, sitemap membership, internal links/anchors, robots, llms URLs, manifest
  icon dimensions, favicons, all existing service prefills plus maintenance,
  invalid-prefill fallback, form validation/rejection/retry, duplicate submits,
  success focus, optional analytics, campaign context, and one nonpersonal GA4 lead.
- Phone-width checks found no overflow on the two new offers. Native no-JavaScript
  POST remains intact. Browser traffic to external services is blocked or mocked;
  no production message or analytics event was sent.
- `git diff --check` passed. The repo has no standalone lint configuration/script;
  Astro Check provides its configured code diagnostics.

The redirect tests validate configuration scope and Vercel's documented query
pass-through contract. Astro preview does not execute Vercel edge rules. Vercel
runtime behavior and Nginx configuration execution therefore remain deployment
checks; neither a deployment nor an Nginx runtime was used for these tests.

## Launch handoff

After review, merge and deploy through the normal Vercel workflow. Do not publish
the `.seo-test-dist/` fixture; production output is `dist/`.

1. Confirm both new service URLs return 200 directly. Check homepage and offer
   titles, canonical tags, JSON-LD and shared images on the deployed build. Confirm
   there is no production robots or `X-Robots-Tag` noindex, while preview deployments
   keep their intended protection.
2. Request `/contact?service=maintenance&project_type=website-maintenance&utm_source=bing&utm_campaign=tampa-test`.
   Expect 308 to the slash URL with every query value preserved, followed by the
   clean canonical and correct form selection. Check the website/app variants,
   `/works`, and `/sitemap.xml`, which should redirect permanently to the sitemap
   index. Confirm APIs/assets are unaffected. Repeat if deploying the Nginx image.
3. Check the sitemap's 12 canonical URLs, robots plain text, llms directory,
   manifest and icons on the deployed origin. There should be no preview/API/query
   URLs in the sitemap and no invented lastmod dates.
4. Use an approved FormSubmit test destination to verify inbox delivery and provider
   activation. `PUBLIC_FORMSUBMIT_ID` selects the destination at build time. Local
   mocks prove client behavior, not mail delivery.
5. If GA4 is desired, set `PUBLIC_GA4_MEASUREMENT_ID` for the build, keep the existing
   consent controls, disable automatic form/user-provided data collection, and
   verify one `generate_lead` in DebugView after an approved successful inquiry.
   Mark it as a key event. Never send names, email addresses, budgets or free text
   to analytics. Without provider configuration, the local `sudo:conversion` event
   remains available and the form still operates. See `conversion-refinement.md`
   for the full existing provider and privacy configuration.
6. In the Google Search Console property covering `https://www.sudocreate.studio`,
   submit or confirm `https://www.sudocreate.studio/sitemap-index.xml`. An already
   submitted sitemap does not require resubmission for every page edit. Use URL
   Inspection on both new service URLs, test the live page, and request indexing.
   After recrawling, check Google's selected canonical and indexing status.
   Requests help discovery; they do not guarantee indexing or immediate rankings.
   [Google recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
7. Submit/confirm the same sitemap in Bing Webmaster Tools and inspect the new URLs.
   Review the Google Business Profile's accurate primary category/services and its
   canonical website link (`https://www.sudocreate.studio/`). Do not add an unverified
   office or change categories without checking the real business offering.
8. Record a dated baseline of confirmed discovery requests and qualified inquiries
   by service/source. Track inquiry quality separately from event counts. Also
   baseline Search Console Tampa/service impressions and clicks, Tampa Maps
   visibility from consistent locations/queries, and named AI-search prompts with
   dated citations/linked URLs. Review consistently after launch; do not treat a
   sitemap, manifest, llms file or schema as a ranking/citation guarantee.

These account-side steps are handoff items. No Search Console, Bing, Google
Business Profile, hosting-account, or analytics-account settings were changed.
