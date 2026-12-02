import type { APIRoute } from "astro";
import { getPortfolioProjects } from "../lib/portfolio";
import { siteOrigin } from "../lib/site";

const escapeXml = (value: string) => value.replace(/[<>&'\"]/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[char]!);

export const GET: APIRoute = async () => {
  const projects = await getPortfolioProjects();
  const entries = projects.filter(({ data }) => !data.archived && data.gallery.length > 0).map(({ id, data }) => {
    const images = data.gallery.map((image) => `<image:image><image:loc>${escapeXml(new URL(image.src, siteOrigin).href)}</image:loc><image:title>${escapeXml(image.alt)}</image:title>${image.caption ? `<image:caption>${escapeXml(image.caption)}</image:caption>` : ""}</image:image>`).join("");
    return `<url><loc>${siteOrigin}/work/${id}/</loc>${images}</url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${entries.join("")}</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
