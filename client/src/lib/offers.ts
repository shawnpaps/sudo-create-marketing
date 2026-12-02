import type { ServiceCategory } from "./conversion";

export interface Offer {
  slug: string;
  service: ServiceCategory;
  name: string;
  title: string;
  description: string;
  heading: string;
  opening: string;
  audience: string;
  deliverables: string[];
  process: string;
  examples: { id: string; name: string; classification: string; copy: string }[];
  questions: [string, string][];
}

export const offers: Offer[] = [
  {
    slug: "website-design-development",
    service: "websites",
    name: "Website design and development",
    title: "Tampa Bay Web Design & Website Development | Sudo Create",
    description: "Custom web design, website development, and redesigns with Shawn Papineau. Based in Plant City, serving Tampa Bay, Polk County, and clients remotely.",
    heading: "Web design and development, built around your business.",
    opening: "Your website should explain what you do, give people a reason to trust you, and make it easy to get in touch. I’m Shawn Papineau, the founder of Sudo Create in Plant City, Florida. I design and build custom websites and redesigns for businesses in Tampa Bay and Polk County, with remote projects across the United States.",
    audience: "This is for service businesses, local studios, and founder-led companies whose website needs to carry more of the conversation. You might be starting from scratch, replacing an outdated site, or making a growing collection of pages easier for customers and your team to use.",
    deliverables: [
      "A page structure built around your services, customers, and the next action they need to take.",
      "Custom responsive design and website development, with clear navigation and inquiry or booking entry points.",
      "A CMS when your team needs to manage content regularly. Your Friendly H2O Pros uses structured content for services and locations; a smaller site may need less.",
      "A migration plan where needed: inventory useful content, map changed URLs, and agree how existing content moves before replacing the old site.",
      "Technical SEO at launch: page titles and descriptions, canonical URLs, sitemap and crawl checks, relevant structured data, and redirects for changed routes. Performance and accessibility inform the build.",
      "A walkthrough of the features you’ll use and a discussion of hosting, maintenance, and the next round of improvements.",
    ],
    process: "You work directly with me on discovery, page structure, design, and development. We review the direction before the build moves forward, then test the site and its important customer paths before launch. Scope includes the pages, content responsibilities, integrations, and review steps we agree together.",
    examples: [
      { id: "h2o-pros", name: "Your Friendly H2O Pros", classification: "Client website · Florida home services", copy: "A custom plumbing and water filtration website with dedicated service and location pages, booking entry points, and Payload CMS. It shows how a service business can organize a large service area without making visitors work to find help." },
      { id: "keystone-yoga", name: "Keystone Yoga", classification: "Client redesign · Brandon, Florida", copy: "A complete redesign for a Tampa Bay yoga studio, with clear paths to classes, events, and booking. Shawn worked directly with Kristen and walked her through the new features at handoff." },
    ],
    questions: [
      ["What drives the cost of a small-business website?", "The main drivers are the number of distinct page layouts, how much content needs to be written or moved, CMS needs, and integrations such as booking. A focused studio site like Keystone Yoga has different content needs from H2O Pros’ service and location system. Bring your current site and priorities; I’ll work through a scope before quoting."],
      ["When does a redesign need a rebuild?", "If the current platform can support your content, mobile experience, and customer paths, some parts may be worth keeping. A rebuild becomes useful when the templates or content model prevent those changes, or maintenance is getting in the way. We’ll look at the existing site before deciding, including which URLs and content should carry forward."],
      ["How long will the project take?", "The timeline follows the agreed scope, content readiness, integrations, and review turnaround. We’ll identify those dependencies and agree milestones before scheduling the build. There isn’t a single turnaround promised for every website."],
      ["Who owns and manages the finished website?", "We’ll spell out ownership, hosting and domain account access, third-party licenses, and handoff in the project agreement before work starts. If you need to update content yourself, we’ll identify those areas and include a CMS and walkthrough where appropriate."],
      ["What happens after launch?", "We’ll discuss who handles hosting, content changes, technical maintenance, and future features as part of the scope. Continued involvement depends on your platform and needs; hosting fees, subscriptions, and support expectations are agreed for the project. You can also inquire about support for an existing website."],
    ],
  },
  {
    slug: "custom-web-app-development",
    service: "apps",
    name: "Custom web application development",
    title: "Custom Web App & MVP Development in Tampa Bay | Sudo Create",
    description: "Custom web applications, MVPs, portals, and internal tools by Shawn Papineau. Based in Plant City, serving Tampa Bay and remote clients across the U.S.",
    heading: "Custom app development for real work.",
    opening: "Have an idea for a product, a customer portal, or an internal tool your team can’t find off the shelf? I’m Shawn Papineau, founder of Sudo Create in Plant City, Florida. I help founders and businesses shape the problem, design the experience, and build a browser-based application through launch, locally in Tampa Bay and Polk County and remotely across the United States.",
    audience: "This is for founders testing a first product and businesses with a specific workflow to improve. We start with who will use the application, what they need to accomplish, and what has to work in the first release. Tampa and Central Florida clients work directly with me, and remote collaboration is available across the United States.",
    deliverables: [
      "Product discovery and a defined first-release scope, with the core user journey and decisions that need testing.",
      "UX and interface design, prototypes where useful, and layouts that work in the browser on desktop and mobile.",
      "Full-stack web application development. Tourpass demonstrates account infrastructure, structured profiles, and search using React, Vite, and Convex.",
      "Customer portals and internal tools scoped around the information people need, the actions they take, and who should have access.",
      "An MVP that connects the essential journey from entry to a useful result, with later features kept in a separate backlog.",
      "Testing of agreed workflows, deployment, a handoff, and a plan for feedback and ongoing product development.",
    ],
    process: "I stay involved from the first conversation through product strategy, design, development, and launch. We make the important workflow visible early, review a working application as it takes shape, and agree what belongs in the release. Any integrations, access rules, or migration needs are investigated as part of scope.",
    examples: [
      { id: "tourpass", name: "Tourpass", classification: "Studio product · Music industry", copy: "A professional networking web application shaped around music-industry roles. Shawn’s work spans product strategy, interface design, and full-stack development, including profiles, search, authentication, and a separate public beta site." },
      { id: "boardstate", name: "Boardstate", classification: "Studio product · Tabletop gaming", copy: "A browser-based companion for Magic: The Gathering players. Game setup, code-based joining, and separate run-or-join draft entry points show how a focused interface can serve a specific setting." },
    ],
    questions: [
      ["What belongs in an MVP?", "One useful journey for a defined audience, with enough supporting behavior to complete it. Tourpass connects professional identity to search; Boardstate gives players clear setup and joining paths. We’ll identify the equivalent core task in your idea, decide how to evaluate it, and defer features that don’t help test that first release."],
      ["Can you build a customer portal or internal tool?", "Yes. These are scoped around your workflow, data, and access needs. Bring the task people repeat, the systems involved, and where the current process breaks down. We’ll determine the required screens, permissions, and integrations before committing to the build."],
      ["Is this browser-based application development?", "Yes. This offer focuses on web applications people use in a browser, including responsive interfaces for phones and larger screens. Tourpass and Boardstate are studio products that demonstrate the work. A native mobile app or device-specific requirement needs a separate feasibility discussion."],
      ["What determines cost and timing?", "The number of workflows, data relationships, user roles, integrations, and the work needed to test them drive scope. An MVP needs a clear boundary to be useful. We’ll investigate unknowns, agree release priorities, and set milestones once the requirements are understood; no fixed price or launch window is assumed."],
      ["What will I have access to after launch?", "We’ll agree code and design ownership, repository and hosting access, data responsibilities, third-party services, and handoff before development begins. Ongoing feature work and maintenance are scoped separately around what your application needs. Launch is also the point to review real feedback and choose the next improvements."],
    ],
  },
];
