# Software studio restoration and SEO

Active review branch: `seo/software-studio-restoration`.

## Design baseline

The requested November 26, 2026 push is `24d625d`, the merge of PR #13. The November 29 photography portfolio redesign came afterward. This release restores the November 26 visual identity: Bricolage Grotesque and Instrument Sans, the original black/orange palette, light sticky header, illustrated work ticket, bordered project cards, process cards, founder portrait frame, and testimonial file layout. `client/src/styles/global.css` matches that commit exactly.

The existing, previously verified software SEO implementation in `6314962` used the same November 26 stylesheet and page composition. Its offer pages, service copy, technical metadata helpers, and inquiry categories were reused and inspected against the current business facts. This is a new forward commit on current `main`; published Git history is retained.

## Active services and proof

- Web design and website development share `/services/website-design-development/`. The page covers new sites, redesigns, responsive design, CMS, content migration, technical SEO foundations, launch, and handoff. It uses Your Friendly H2O Pros and Keystone Yoga as client proof.
- Custom app development uses `/services/custom-web-app-development/`. It covers browser-based web applications, MVPs, customer portals, internal tools, product design, and full-stack development. Tourpass and Boardstate are clearly identified as studio products, not client engagements. Native mobile work is subject to a separate feasibility discussion.
- `/services/` remains the hub, with `#websites`, `#apps`, `#commerce`, and `#maintenance`. E-commerce and ongoing support remain available without invented packages, prices, SLAs, or guarantees.
- The homepage retains “Better websites. Smarter apps. Built around your business.” Its supporting copy, metadata, services, selected work, founder copy, and first testimonial support websites and software. Navigation is Work, Services, About, and the existing inquiry CTA.
- The five active software case studies retain their URLs: H2O Pros, Tourpass, Adventures MD, Boardstate, and Keystone Yoga. Original case-study structure and images are restored. The corrected H2O Pros `www` destination is retained.
- The original Austin, Kristen, and Adriana testimonials are featured again. Later media review records are retained but not featured.

## Business facts and geography

Sudo Create is Shawn Papineau’s independent software studio, based in Plant City, Florida. Tampa Bay and Polk County are service areas; remote collaboration is available across the United States. The Services coverage section includes Plant City, Tampa, Brandon, Riverview, Valrico, FishHawk, Lakeland, and Winter Haven. These are coverage claims, not office locations or separate city landing pages.

No street address, storefront, phone, office hours, ranking guarantees, or quantified project results were invented. Shared metadata and JSON-LD describe the active software business consistently. The existing stable business and founder entity IDs are retained.

## Photography and video URL handling

Existing media URLs remain reachable as historical content, using the restored design:

- `/work/evolutionary-blades/`
- `/work/prana-eleven/`
- `/work/yaleo/`
- `/work/dark-horse-performance-and-recovery/`
- `/work/tampa-bay-coffee-and-arts-festival/`
- `/videos/`
- `/services/brand-photography/`
- `/services/event-photography-videography/`

These pages are unlisted and noindex. They are excluded from the homepage, Work, related-project lists, the primary URL sitemap, and the image sitemap. The former media service pages explain the change in direction and point visitors to the external photography portfolio and video archive. Archived project pages retain gallery links and Mux films but do not display a shoot inquiry CTA. Gallery links continue using `https://portfolio.sudocreate.studio` with their existing paths, including the previous hotfix. Media URLs are not redirected to an unrelated software landing page.

## Technical SEO and discovery

- Canonical host remains `https://www.sudocreate.studio`; public HTML page URLs use trailing slashes. Canonicals and social URLs omit query strings and fragments.
- Titles, descriptions, social metadata, and the original software sharing image describe websites and apps. There is one useful service page for closely related web design/development intent and a separate application page, rather than thin overlapping keyword pages.
- The shared graph contains the business and founder entities; offer pages add Service markup and breadcrumbs. Other interior pages also receive breadcrumbs. Schema and visible content use the real Plant City base and the same services.
- `/sitemap-index.xml` remains the submission URL. It references `/sitemap-0.xml` for active pages and `/sitemap-images.xml` for active project imagery. Archives, the legacy Work alias, and Thanks are excluded. `/robots.txt` keeps its existing crawl policy and full sitemap URL.
- `vercel.json` uses explicit public-page 308 redirects, the existing apex-to-www rule, the legacy Work alias, and `/sitemap.xml` to the primary index. Avoid broad API or asset normalization; no catch-all rewrite was added. Query strings pass through destinations that do not replace them. The Nginx alternative preserves queries using `$is_args$args`.
- `/llms.txt` now points to the active software services, client website work, studio applications, About, and Contact. Useful answers remain in public HTML; this directory is optional and makes no ranking promise.
- Existing responsive images and dimensions are retained. Both original Latin font files are preloaded; this resolved font-swap layout shifts found during local verification without changing the design stylesheet.
- A small existing web manifest and icons from the earlier software release are restored; these are browser polish, not an SEO strategy.

## Inquiries and measurement

The form uses the existing FormSubmit destination, subject, consent controls, and confirmed-success receipt. New website, Website redesign, Custom application, MVP or digital product, E-commerce website, Hosting/maintenance/ongoing support, and Something else are the active choices. Software CTA prefills work, and the previous `website` and `website-media` project-type values map to New website. Unsupported media-only prefills remain unselected rather than selecting a software offer on the visitor’s behalf.

Budget choices match the November 26 form. No prices or terms were introduced. Photography date/location fields are absent from the restored form.

The existing event convention remains: a confirmed `project_inquiry_submitted` maps to GA4 `generate_lead` and Meta `Lead` only with configured IDs and the relevant consent. Native validation, rejection/retry, duplicate prevention, one confirmed lead, and analytics privacy are tested using intercepted requests. Names, emails, budgets, and free-text answers are not added to event context. No live email or account reporting test was performed.

## Verification

Run from `client/`: `npm run check`, `npm run build`, `npm test`, and `git diff --check`. No standalone lint script is configured.

The production build generates 22 pages, including historical archives; the primary URL sitemap contains 12 active indexable pages. Astro/TypeScript reports zero errors, warnings, or hints. The 20-test Chromium suite covers initial HTML without JavaScript, unique metadata, canonical and internal links, local media, sitemap/robots/directory consistency, schema, archive noindex/exclusion, restored technology proof, software prefills, provider rejection/retry, duplicate guards, consented lead events, privacy, native form fallback, testimonial expansion, and public-route redirect configuration. Sampled layouts at 360, 390, 768, and 1440 pixels have no horizontal overflow and stay below the local 0.1 layout-shift regression threshold after font preloading.

Mock-enabled builds and test artifacts live in the system temporary directory under `sudo-create-software-seo/`; the normal production build, pre-existing `.seo-test-dist/`, and pre-existing `test-results/` are not used for those mocks. The tests block external browser requests. Local verification does not prove live FormSubmit inbox delivery, analytics account reporting, field Core Web Vitals, or Vercel edge behavior.

## Launch handoff

1. Review the restored homepage, service pages, software cases, inquiry flow, and archive policy, then use the normal PR/release process. Production, Google Business Profile, Search Console, analytics accounts, and DNS have not been changed by this implementation.
2. On the review deployment, verify 308 redirects and query preservation for both new service pages and `/contact?service=apps&utm_source=launch_test`. Check canonical host behavior, static assets, crawl headers, and preview protection. Astro preview is not Vercel’s edge router.
3. After release, confirm `https://www.sudocreate.studio/sitemap-index.xml` is successful in Search Console. Inspect Home and the two active service URLs; request recrawling/indexing where appropriate. Confirm media archives are noindex and excluded from sitemaps. Keep crawl access open so search engines can see the noindex change.
4. Review the business profile’s software/web services and actual Plant City base separately, without implying an office in each service area. Ensure public profiles and directory descriptions match the software focus.
5. Perform an approved inbox delivery test for New website, Redesign, Custom application/MVP, and support inquiries. Check one consented lead event after success and avoid competing automatic form measurement.
6. Measure qualified web design, web development, and application inquiries as the primary outcome. Review inquiry type and lead quality, relevant U.S. queries and landing pages, branded/nonbranded traffic, and available AI visibility/referral reports over consistent periods. The historical 244-impression/one-click Search Console export is context from an earlier release, not a current performance report. Avoid making ranking or lead guarantees from that small sample.

References: [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [Google redirects guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects), and [site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).
