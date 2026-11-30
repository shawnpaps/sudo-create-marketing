// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { siteOrigin } from "./src/lib/site.ts";

export default defineConfig({
  site: siteOrigin,
  trailingSlash: "always",
  integrations: [
    react(),
    // Only canonical public HTML routes, excluding files and receipt/redirect pages.
    sitemap({ filter: (page) => /^\/(?:about\/|contact\/|services\/(?:[a-z0-9-]+\/)?|work\/(?:[a-z0-9-]+\/)?)?$/.test(new URL(page).pathname) }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
