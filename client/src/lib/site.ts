export const siteOrigin = "https://www.sudocreate.studio";
export const studioDescription = "Sudo Create is Shawn Papineau’s founder-led Tampa Bay studio for custom website design, development, and redesigns, with web applications and ongoing support.";
export const businessId = `${siteOrigin}/#business`;
export const founderId = `${siteOrigin}/#shawn-papineau`;

export function canonicalUrl(path: string) {
  const url = new URL(path, siteOrigin);
  url.search = "";
  url.hash = "";
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  return url.href;
}

export const serviceAreas = [
  { "@type": "City", name: "Tampa" },
  { "@type": "Place", name: "Tampa Bay, Florida" },
  { "@type": "Place", name: "Central Florida" },
];

// Organization fits a remote-capable studio without publishing an unverified
// street address, storefront, opening hours, or Google Business Profile ID.
export const businessGraph = [
  {
    "@type": "Organization",
    "@id": businessId,
    name: "Sudo Create",
    url: `${siteOrigin}/`,
    description: studioDescription,
    email: "hello@sudocreate.studio",
    logo: `${siteOrigin}/sudo_black.png`,
    founder: { "@id": founderId },
    areaServed: [...serviceAreas, { "@type": "Country", name: "United States" }],
    knowsAbout: ["Custom website design and development", "Website redesigns", "Web application development", "Website maintenance", "E-commerce development"],
  },
  {
    "@type": "Person",
    "@id": founderId,
    name: "Shawn Papineau",
    url: `${siteOrigin}/about/`,
    jobTitle: "Founder, designer and developer",
    worksFor: { "@id": businessId },
    sameAs: ["https://www.instagram.com/shawnpaps/", "https://www.linkedin.com/in/shawn-papineau"],
  },
];

export interface Breadcrumb { name: string; path: string }

export function breadcrumbSchema(items: Breadcrumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: canonicalUrl(path),
    })),
  };
}
