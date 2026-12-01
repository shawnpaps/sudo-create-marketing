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
      filter: (page) => !["/thanks", "/works"].includes(new URL(page).pathname.replace(/\/$/, "")),
      customSitemaps: ["https://www.sudocreate.studio/sitemap-images.xml"],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
