export const siteOrigin = "https://www.sudocreate.studio";
export const studioDescription = "Web design, web development, and custom web applications by Shawn Papineau. Based in Plant City, Florida, serving Tampa Bay, Polk County, and clients across the U.S.";
export const portfolioUrl = "https://portfolio.sudocreate.studio/";
export const locationLine = "Based in Plant City, Florida. Serving Tampa Bay and Polk County, with remote projects across the United States.";
export const localMarkets = ["Plant City", "Tampa", "Brandon", "Riverview", "Valrico", "FishHawk", "Lakeland", "Winter Haven"];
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
  ...localMarkets.map((name) => ({ "@type": "Place", name: `${name}, Florida` })),
  { "@type": "Place", name: "Tampa Bay, Florida" },
  { "@type": "Place", name: "Polk County, Florida" },
  { "@type": "Country", name: "United States" },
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
    location: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Plant City", addressRegion: "FL", addressCountry: "US" } },
    areaServed: serviceAreas,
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
