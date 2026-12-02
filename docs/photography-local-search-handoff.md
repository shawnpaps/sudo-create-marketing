# Photography and local search release

Historical handoff. The active positioning and launch notes are in [the software restoration handoff](software-restoration-seo.md).

Review branch: `seo/photography-local-search`. This release starts from the redesigned `main` checkout. Production deployment, DNS, Search Console, Google Business Profile, Mux account changes, and analytics account changes are left for launch. No live inquiries were submitted.

## Positioning and routes

Sudo Create is Shawn Papineau’s visual media studio, based in Plant City, Florida. Tampa Bay and Polk County are service areas. Shared coverage names Plant City, Tampa, Brandon, Riverview, Valrico, FishHawk, Lakeland, and Winter Haven. Individual city pages are deferred.

- `/` preserves “Visual media marketing for small businesses.” and the redesigned layout. The supporting copy, title, description, social metadata, services, founder copy, and earliest testimonial now lead with photography and video. Evolutionary Blades, Prana Eleven, the festival, and Yaleo precede website work.
- `/services/brand-photography/` covers audience, shoot planning, uses, combined media, inquiries, and travel. Three existing Evolutionary Blades WebP selects have responsive sizes, descriptive alt text, and Plant City captions. Prana Eleven supplies a Tampa case study, client quote, and Mux walkthrough.
- `/services/event-photography-videography/` covers stills, recap films, combined coverage, and live music. It includes existing festival, Florida’s Strongest, and Yaleo films and links to the full case studies and gallery references.
- `/services/` remains the hub. Its existing `#photography`, `#video`, `#websites`, `#commerce`, and `#faq-heading` anchors remain; `#apps` is restored within web design. New `#photography-video` covers events. Brand video points to `/videos/`; web design remains available after media.
- `/work/tampa-bay-coffee-and-arts-festival/` adds an event-video case based on the existing 2025 and 2026 recap films and “Why Coffee & Art” portfolio entry. The exact festival venue/city is not supplied in the repo, so no shoot location is invented.
- Existing case-study URLs remain. Added facts and service links distinguish Evolutionary Blades in Plant City, Prana Eleven in Tampa, and Yaleo at Kenley Amphitheatre in Layton, Utah. Dark Horse’s Kansas City studio is separate from the Florida’s Strongest event; the competition’s exact city is unverified.
- Navigation’s Photography link goes to the main-site brand photography page. The new photography portfolio destination is `https://portfolio.sudocreate.studio/`, linked from Home, Work, Footer, and both service pages.
- `/about/`, `/contact/`, and Footer identify Plant City as the base.

## Inquiry and measurement

The existing FormSubmit destination, notification subject, budget options, confirmation handling, and privacy preferences are preserved. `Photography + Video` uses `photography-video` in both `project_type` and `service` query parameters. `combined` still means Website + Photo/Video. Website, photography, video, commerce, apps, and legacy project-type mappings remain functional.

Optional `shoot_date` and `shoot_location` fields travel in the normal FormSubmit payload, including its no-JavaScript POST fallback. The shared project-type allowlist covers UI, prefills, content validation, and submission. No local API handler exists; the existing client handler submits directly to FormSubmit.

The existing `project_inquiry_submitted` event maps to GA4 `generate_lead` and Meta `Lead` only after an HTTP success with an explicit provider success value. Pending/duplicate submissions are guarded. Form names, email, message, date, and location are never placed in analytics context. New service and video paths are admitted to the existing sanitized route attribution. Vendor events still require configured public IDs and consent.

## Search, schema, and media

- Canonical host remains `https://www.sudocreate.studio`; page paths and internal links use trailing slashes. Canonicals omit queries and fragments. Astro and sitemap configuration agree.
- `client/vercel.json` declares trailing-slash normalization, the apex-to-www permanent redirect, and `/works/` to `/work/`. Host scoping leaves preview hostnames outside the production-host redirect. File extensions are exempt from Vercel’s trailing-slash normalization. There are no current API routes or new catch-all rewrites.
- `client/nginx.conf` declares permanent page-path and legacy Work redirects for the alternate container deployment. Those rules explicitly carry `$is_args$args` and exclude API and asset paths.
- `/sitemap-index.xml` remains primary, with indexable pages in `/sitemap-0.xml` and original project imagery in `/sitemap-images.xml`. `/thanks/` remains noindex and excluded; the legacy Work alias is excluded.
- `/robots.txt` is unchanged: public crawling is allowed, including OAI-SearchBot, and the full primary sitemap URL is present. There were no repo training-crawler exclusions or preview protection rules to change. Preserve any account-level preview protection during launch.
- One stable `/#business` entity and one linked `/#shawn-papineau` founder entity appear in the shared JSON-LD graph. Address contains only the verified city, state, and country. No street address, opening hours, review rating markup, or unverified location claims were added. Service pages add Service markup; interior pages add breadcrumbs.
- `/llms.txt` is a small directory of maintained public pages, with consistent facts. Useful answers also live in public service-page HTML. It makes no claim to improve rankings. A manifest was not needed for this release.
- Existing original photographs retain WebP responsive derivatives and intrinsic dimensions. The mobile header now has its final footprint before JavaScript initializes, with a working no-JavaScript navigation fallback. Video frames use intrinsic aspect ratios and an absolutely positioned iframe to avoid sizing changes.
- Mux playback IDs remain unchanged. Poster URLs use a stable playback ID and frame time. Direct checks returned HTTP 200 for the 2025 festival recap and Evolutionary Blades promo HLS manifests. Both exposed caption tracks; sampled WebVTT segments describe upbeat music. Those players now advertise caption availability. No unverified spoken transcript was created.

## Google review selection

Read the live [Sudo Create Google Maps reviews](https://www.google.com/maps?cid=15423602874166342156) on December 1, 2026. Google Business Profile notifications in connected business Gmail helped locate the listing; published wording was checked in expanded Google Maps reviews, not reconstructed from truncated email previews.

Homepage order is Wendy T., Sonny N., Drayton S., Jeremy C., then Adriana S. The first four describe photography, video, brand presentation, or filming a working business; Adriana retains one web-design reference. Austin and Kristen are no longer featured on Home. Their records remain, and Kristen’s Keystone Yoga case-study review remains available. Personal and pet photography reviews were not selected for this commercial positioning.

New review files retain the complete wording and original punctuation. Public-facing names remain abbreviated. No new organizations or roles were inferred for Sonny, Drayton, or Jeremy. Wendy’s Prana Eleven attribution already exists in the case study. Selected mobile excerpts are verbatim and validated against the stored full review during build. New entries link to the verified Google listing. No Google reviews were added, removed, replied to, or otherwise changed in the account.

## Verification and boundaries

Run from `client/`:

```sh
npm run check
npm run build
npm test
git diff --check
```

The repo originally supplied only build/dev/preview scripts. This branch adds a declared Astro/TypeScript checker and Playwright suite; no standalone lint configuration exists. npm and pnpm lockfiles include the test tools.

Final checks: Astro/TypeScript reported zero errors, warnings, or hints; the static production build generated 20 pages; all 20 Playwright tests passed; `git diff --check` passed. No live email or vendor analytics request was sent by the suite.

The suite uses an isolated production build in the system temporary directory, a dummy FormSubmit destination and analytics IDs, and blocked external browser requests. It does not overwrite `dist/` or the pre-existing untracked `.seo-test-dist/` and `test-results/`. It checks initial HTML with JavaScript disabled, all indexable pages, unique metadata, canonical and internal URLs, local media, sitemap/robots/llms links, entity IDs, service markup, inquiry prefills, form validation, failure/retry, duplicate prevention, success focus, vendor lead counts, analytics privacy, and review expansion.

Layout coverage samples Home, Services, both new service pages, Contact, Videos, and Prana Eleven at 360, 390, 768, and 1440 pixels. Screenshots are saved in the temporary test folder. The test asserts no horizontal overflow, video frames remain 16:9, and observed local initial layout shift stays below 0.1. This is a local regression check, not field Core Web Vitals evidence. Automated layout tests block external Mux frames; direct source checks supplement them but do not prove full live playback on every device.

Vercel rules are checked as configuration; Astro preview is not Vercel’s edge router. Confirm actual 308 responses, query preservation, asset access, and no preview-host redirect loop on a Vercel review deployment before launch. Live inbox delivery and vendor account reporting remain launch checks.

## Outstanding media and URL checks

- The supplied new portfolio hostname failed TLS verification from this environment; a native Helium browser visit also returned `ERR_CONNECTION_RESET`. Existing gallery requests returned certificate errors, 404, or 503. The follow-up gallery hotfix changes all four case-study deep links to `portfolio.sudocreate.studio`, preserving their existing paths, as directed by Shawn. The earlier connection failures are historical verification results; recheck the new URLs after deployment.
- Prana Eleven, Yaleo, festival, and Florida’s Strongest approved stills are absent locally. Their existing text-led cards and public Mux films remain. Supply cleared stills and responsive derivatives for a later visual expansion. Evolutionary Blades’ existing public-site selects were reused; retain the earlier handoff’s reuse-approval check before production publication if applicable.
- Shawn confirmed original film publication dates are unavailable. Dedicated watch pages, VideoObject markup, and video sitemap entries are deferred until accurate publication dates and complete metadata can be verified. Do not substitute the shoot year, file timestamp, or this release’s date. Existing `/videos/` remains public and linked. Caption availability is separate from publication-date completeness.

## Launch checklist

1. Review the branch and media rights, resolve the portfolio TLS/gallery issues, and verify deployed canonical redirects with `?service=photography-video&utm_source=launch_test` intact. Check `/robots.txt`, XML sitemaps, local assets, and preview protections. Deploy only through the normal approved release flow.
2. Submit `https://www.sudocreate.studio/sitemap-index.xml` in Search Console. Inspect Home, both new service URLs, and the festival case; confirm direct 200 responses, canonical selection, crawlability, and rendered content. Review structured data with Google’s testing tools.
3. Review Google Business Profile categories, photography/video services, actual Plant City base, service-area business settings, and the eight target markets. Keep Tampa Bay and Polk County as service areas. Leave account edits to Shawn or the launch operator.
4. Run an approved FormSubmit delivery test for photo-only, video-only, combined media, and website inquiries. Verify notification delivery, optional fields, one consented `generate_lead` after success, and no personal form data in vendor events. Disable competing automatic form measurement if configuring GA4 as described in the existing conversion handoff.
5. Record the provided historical Search Console context: 244 Web impressions and one click; 180 of the 187 impressions attributed to visible queries concerned web/software/IT, and two concerned photography/video. This is historical context supplied for the release, not a refreshed baseline export.
6. Track qualified photography and video inquiries as the primary outcome, with project-type mix and lead quality reviewed manually. Separately monitor U.S. photo/video query impressions and clicks, the new service pages, Image and Video search, and available AI visibility reports or identifiable AI referral traffic. Use consistent periods and note the small starting sample. Do not treat `llms.txt` requests, ranking movement, or undifferentiated form submissions as qualified leads.

Routing reference: [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json#trailingslash) and [redirect query behavior](https://vercel.com/docs/routing/redirects). Video handoff reference: [Google VideoObject documentation](https://developers.google.com/search/docs/appearance/structured-data/video).
