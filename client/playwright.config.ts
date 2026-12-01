import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

if (!process.env.PLAYWRIGHT_BROWSERS_PATH && existsSync("node_modules/.cache/ms-playwright")) {
  process.env.PLAYWRIGHT_BROWSERS_PATH = "node_modules/.cache/ms-playwright";
}

export default defineConfig({
  testDir: "./tests",
  outputDir: join(tmpdir(), "sudo-create-photography-seo", "results"),
  workers: 2,
  use: { baseURL: "http://127.0.0.1:4322", browserName: "chromium", trace: "retain-on-failure" },
  webServer: {
    command: "npm run build -- --config tests/astro.config.mjs && npm run preview -- --config tests/astro.config.mjs --host 127.0.0.1 --port 4322",
    url: "http://127.0.0.1:4322",
    reuseExistingServer: false,
    env: { PUBLIC_FORMSUBMIT_ID: "00000000000000000000000000000000", PUBLIC_GA4_MEASUREMENT_ID: "G-SUDOTEST", PUBLIC_META_PIXEL_ID: "999999999" },
  },
});
