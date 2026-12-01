import { defineConfig } from "astro/config";
import { join } from "node:path";
import { tmpdir } from "node:os";
import config from "../astro.config.mjs";

// Isolate the mock-enabled build from dist and any pre-existing test artifacts.
export default defineConfig({
  ...config,
  outDir: join(tmpdir(), "sudo-create-photography-seo", "dist"),
  cacheDir: join(tmpdir(), "sudo-create-photography-seo", "astro"),
});
