# Sudo Create portfolio redesign

Historical handoff. The current site restores the November 26 software design; see [the active restoration handoff](software-restoration-seo.md).

Review branch `redesign/sudo-create-portfolio` starts from `main` at `24d625d`.

## Routes

- Home (`/`) leads with Evolutionary Blades photography, followed by Prana Eleven, Evolutionary Blades, Yaleo, and H2O Pros in Selected work.
- Work (`/work/`) adds Adventures, Memories, and Destinations, Keystone Yoga, and Dark Horse under More client work. Tourpass and Boardstate sit below under Studio projects. The `/works/` alias still opens Work.
- The seven client cases are `/work/prana-eleven/`, `/work/evolutionary-blades/`, `/work/yaleo/`, `/work/h2o-pros/`, `/work/adventures-md/`, `/work/keystone-yoga/`, and `/work/dark-horse-performance-and-recovery/`. The Tourpass and Boardstate case URLs remain available.
- `/services/` covers Web Design, Photography, and Video, plus custom builds and FAQs. `#websites`, `#commerce`, and `#apps` still land on relevant content.
- `/about/` introduces Shawn and his work across design, software, photography, and video. `/contact/` uses the existing FormSubmit workflow, with Website, Photography, Video, Website + Photo/Video, and Other. Legacy app links select Other and commerce links select Website. The older project-type values also map into the new options.

Case copy comes from the Case study draft sections in Notion and established site content. The H2O Pros link uses the letter O in the verified domain. The studio’s existing Astro Markdown collection supplies all cases. A case can use `draft: true` to stay out of Work, related work, and the generated case routes.

## Media checklist

| Project | In the review build | Assets and approvals still needed |
| --- | --- | --- |
| Prana Eleven | Text-led cover, Peerspace listing, gallery link, walkthrough placeholder | Approved wide waterfront still for the homepage and case cover, 4–8 distinct interior, outdoor and detail stills, asset-specific alt text, and a walkthrough poster. Confirm whether there is a separately approved founder interview version. |
| Evolutionary Blades | Five local Plant City refresh photographs with responsive derivatives and descriptive alt text. The headlights still is the homepage feature. | Confirm portfolio reuse with the client before publication if needed. A website screenshot is optional. |
| Yaleo | Text-led cover, Layton gallery link, two recap placeholders | Approved wide stage cover, edited Layton stills with alt text, and separate posters for the two recaps. |
| Your Friendly H2O Pros | Existing homepage, service, county, and mobile captures with alt text | Existing captures and verified live site are ready for review. |
| Adventures, Memories, and Destinations | Existing homepage, destination, and mobile captures with alt text | Existing captures and verified live site are ready for review. |
| Keystone Yoga | Text-led cover and verified live site | Approved current site captures with alt text. A comparison needs the original site capture and permission to use it. |
| Dark Horse Performance and Recovery | Text-led cover, event gallery link, event video placeholder | Approved Florida’s Strongest cover and event gallery images with alt text, event video poster, confirmed Webflow URL, and an approved website capture if available. |

The text-led cards use the studio’s branded share image. Set `socialImage` on the relevant project when an approved share crop is ready. The gallery links are outbound references. Portfolio assets live in `client/public/case-study-media/`.

## Video and future Mux entries

The ordered `videoSlots` array lives in each project file under [client/src/content/projects/](../client/src/content/projects/). Every rendered slot reserves 16:9. The `poster` object accepts `src`, `width`, `height`, `alt`, and an optional `small` variant. Leave `alt` empty when the still repeats the adjacent caption without adding information.

| Project file and slot ID | Poster file in this build | Caption and transcript to prepare |
| --- | --- | --- |
| `prana-eleven.md` · `property-walkthrough` | Pending | Prana Eleven property walkthrough. Caption any narration or meaningful audio and provide a text walkthrough of the spaces shown. |
| `prana-eleven.md` · optional `founder-interview` | Pending approval of a separate edit | Wendy Tiller on founding Prana Eleven. Caption the interview and prepare a speaker-attributed transcript. |
| `yaleo.md` · `layton-recap-1` | Pending | Yaleo live in Layton, recap 1. Caption any speech and meaningful audio, and describe the visual highlights. |
| `yaleo.md` · `layton-recap-2` | Pending | Yaleo live in Layton, recap 2. Prepare captions and a description for this edit. |
| `dark-horse-performance-and-recovery.md` · `floridas-strongest-2026` | Pending | Florida’s Strongest 2026 event video. Caption any speech and meaningful audio, and describe the events shown. |

When the approved edits are ready, extend `videoSlots` in [content.config.ts](../client/src/content.config.ts) with the public Mux playback ID and caption and transcript references. Add those values to the matching slots above. In [work/[id].astro](../client/src/pages/work/%5Bid%5D.astro), swap [VideoPlaceholder.astro](../client/src/components/VideoPlaceholder.astro) for the player on slots with approved playback. Keep the same title, poster, ratio, and document position. The current pages make no playback requests.

## Previews and verification

- [Homepage at 1440 px](portfolio-previews/home-desktop.jpg) and [homepage at 360 px](portfolio-previews/home-mobile.jpg)
- [Work index at 1440 px](portfolio-previews/work-desktop.jpg) and [contact page at 360 px](portfolio-previews/contact-mobile.jpg)

The Astro production build generated 16 pages. Astro diagnostics checked 31 files with zero errors, warnings, or hints. The repository has no lint or test script.

Chromium checked 15 content routes at 360, 768, and 1440 CSS pixels. The checks covered heading and page overflow, 200% text size at 360 px, 30 axe scans on phone and desktop, retained case and service anchors, the Work redirect, the sitemap and canonicals, and portfolio navigation with JavaScript disabled. Project content generated four video placeholders across three cases and made zero playback or other outbound asset requests during this check.

The contact checks covered keyboard entry, required fields, the honeypot, 12 inquiry queries, the inline error and successful retry, confirmation focus, and conversion events. A local browser fixture intercepted both test requests. Production email delivery remains unverified.

### Homepage performance

Median of three local Lighthouse runs per build and device. The baseline is the static build from `24d625d`. These measurements use local preview servers.

| Device | Metric | Baseline | Redesign |
| --- | --- | ---: | ---: |
| Phone | Lighthouse performance | 100 | 96 |
| Phone | Largest Contentful Paint | 1.02 s | 1.99 s |
| Phone | Total Blocking Time | 4 ms | 200 ms |
| Phone | Cumulative Layout Shift | 0.019 | 0.017 |
| Phone | Transfer | 479 KiB | 317 KiB |
| Desktop | Lighthouse performance | 100 | 100 |
| Desktop | Largest Contentful Paint | 0.27 s | 0.51 s |
| Desktop | Total Blocking Time | 0 ms | 0 ms |
| Desktop | Cumulative Layout Shift | 0.043 | 0.011 |
| Desktop | Transfer | 479 KiB | 297 KiB |

Largest Contentful Paint took longer at both widths. Mobile blocking time varied across runs, from 13 to 387 ms on the redesign. Both builds were measured without configured analytics vendors.
