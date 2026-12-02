import { getCollection } from "astro:content";

export async function getPortfolioProjects() {
  return (await getCollection("projects", ({ data }) => !data.archived))
    .sort((a, b) => a.data.order - b.data.order);
}
