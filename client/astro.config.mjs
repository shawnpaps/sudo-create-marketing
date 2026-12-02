// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.sudocreate.studio",
  trailingSlash: "always",
  integrations: [
    react(),
    sitemap({
      filter: (page) => ![
        "/thanks", "/works", "/videos",
        "/services/brand-photography", "/services/event-photography-videography",
        "/work/evolutionary-blades", "/work/prana-eleven", "/work/yaleo",
        "/work/dark-horse-performance-and-recovery", "/work/tampa-bay-coffee-and-arts-festival",
      ].includes(new URL(page).pathname.replace(/\/$/, "")),
      customSitemaps: ["https://www.sudocreate.studio/sitemap-images.xml"],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
