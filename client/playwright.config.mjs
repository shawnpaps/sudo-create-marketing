import { defineConfig } from "@playwright/test";
import { fileURLToPath } from "node:url";

// Keep the browser and test build inside ignored repository directories.
process.env.PLAYWRIGHT_BROWSERS_PATH ??= fileURLToPath(new URL("./node_modules/.cache/ms-playwright", import.meta.url));

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.mjs",
  workers: 1,
  use: { baseURL: "http://127.0.0.1:4322", browserName: "chromium" },
  webServer: {
    command: "npm run build -- --outDir .seo-test-dist && npm run preview -- --outDir .seo-test-dist --host 127.0.0.1 --port 4322",
    url: "http://127.0.0.1:4322",
    reuseExistingServer: false,
    env: { PUBLIC_GA4_MEASUREMENT_ID: "G-SUDOTEST123", PUBLIC_META_PIXEL_ID: "", PUBLIC_FORMSUBMIT_ID: "00000000000000000000000000000000" },
  },
});
