export const siteUrl = "https://www.sudocreate.studio";
export const portfolioUrl = "https://portfolio.sudocreate.studio/";
export const serviceAreas = ["Plant City", "Tampa", "Brandon", "Riverview", "Valrico", "FishHawk", "Lakeland", "Winter Haven"];
export const locationLine = "Based in Plant City, Florida. Serving Tampa Bay and Polk County.";
export const studioDescription = "Commercial and brand photography, event photography and videography, brand video, and live music coverage by Shawn Papineau. Based in Plant City, serving Tampa Bay and Polk County.";

export const business = {
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#business`,
  name: "Sudo Create",
  url: `${siteUrl}/`,
  description: studioDescription,
  logo: `${siteUrl}/sudo_black.png`,
  image: `${siteUrl}/case-study-media/evo-social.jpg`,
  email: "hello@sudocreate.studio",
  address: { "@type": "PostalAddress", addressLocality: "Plant City", addressRegion: "FL", addressCountry: "US" },
  areaServed: [...serviceAreas, "Tampa Bay", "Polk County"].map((name) => ({ "@type": "Place", name: `${name}, Florida` })),
  founder: { "@id": `${siteUrl}/#shawn-papineau` },
  sameAs: [portfolioUrl, "https://www.instagram.com/shawnpaps/", "https://www.linkedin.com/in/shawn-papineau"],
  knowsAbout: ["Commercial and brand photography", "Event photography and videography", "Brand video", "Live music photography", "Web design"],
};

export function serviceSchema(name: string, path: string, description: string) {
  return {
    "@type": "Service",
    "@id": `${siteUrl}${path}#service`,
    name,
    url: `${siteUrl}${path}`,
    description,
    provider: { "@id": business["@id"] },
    areaServed: business.areaServed,
  };
}
