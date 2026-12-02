import { test, expect, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";

const canonicalHost = "https://www.sudocreate.studio";
const locs = (xml: string) => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

async function isolate(page: Page) {
  await page.route("**/*", (route) => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
}

test("indexable HTML, metadata, schema, internal links, and sitemap agree", async ({ browser, request }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await isolate(page);
  const index = await request.get("/sitemap-index.xml");
  expect(index.status()).toBe(200);
  const sitemapUrls = locs(await index.text());
  expect(sitemapUrls).toContain(`${canonicalHost}/sitemap-images.xml`);
  const urls = locs(await (await request.get("/sitemap-0.xml")).text());
  expect(urls).toEqual(expect.arrayContaining([
    `${canonicalHost}/services/website-design-development/`,
    `${canonicalHost}/services/custom-web-app-development/`,
    `${canonicalHost}/work/h2o-pros/`,
  ]));
  expect(urls.some((url) => /\/(thanks|works)\//.test(url))).toBe(false);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const links = new Set<string>();
  for (const url of urls) {
    expect(url.startsWith(canonicalHost)).toBe(true);
    expect(url.endsWith("/")).toBe(true);
    const path = new URL(url).pathname;
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    expect(response?.request().redirectedFrom(), path).toBeNull();
    await expect(page.locator("h1"), path).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(title).toBeTruthy();
    expect(description).toBeTruthy();
    expect(titles.has(title), title).toBe(false);
    expect(descriptions.has(description!), path).toBe(false);
    titles.add(title); descriptions.add(description!);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute("content", description!);
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText())["@graph"];
    const business = graph.filter((entry: Record<string, unknown>) => entry["@type"] === "Organization");
    expect(business).toHaveLength(1);
    expect(business[0]["@id"]).toBe(`${canonicalHost}/#business`);
    expect(business[0].location.address.addressLocality).toBe("Plant City");
    expect(graph.find((entry: Record<string, unknown>) => entry["@type"] === "Person")["@id"]).toBe(business[0].founder["@id"]);
    if (path.startsWith("/services/" ) && path !== "/services/") {
      expect(graph.find((entry: Record<string, unknown>) => entry["@type"] === "Service").url).toBe(url);
    }
    if (path !== "/") expect(graph.some((entry: Record<string, unknown>) => entry["@type"] === "BreadcrumbList")).toBe(true);
    const pageLinks = await page.locator('a[href^="/"]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")!));
    pageLinks.forEach((link) => links.add(link));
    const images = await page.locator("img").evaluateAll((nodes) => nodes.map((node) => ({ src: node.getAttribute("src"), width: Number(node.getAttribute("width")), height: Number(node.getAttribute("height")), alt: node.getAttribute("alt") })));
    for (const image of images) {
      expect(image.alt).not.toBeNull();
      expect(image.width).toBeGreaterThan(0); expect(image.height).toBeGreaterThan(0);
      if (image.src?.startsWith("/")) expect((await request.get(image.src)).status(), image.src).toBe(200);
    }
  }
  for (const link of links) {
    const url = new URL(link, "http://127.0.0.1:4322");
    expect(url.pathname.endsWith("/"), link).toBe(true);
    const response = await request.get(url.href, { maxRedirects: 0 });
    expect(response.status(), link).toBe(200);
    if (url.hash) {
      await page.goto(url.pathname);
      expect(await page.locator(`[id="${url.hash.slice(1)}"]`).count(), link).toBe(1);
    }
  }
  await page.goto("/thanks/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${canonicalHost}/sitemap-index.xml`);
  expect(robots).not.toContain("Disallow:");
  const llms = await (await request.get("/llms.txt")).text();
  expect(llms).toContain("https://www.sudocreate.studio/services/custom-web-app-development/");
  expect(llms).not.toContain("Photography");
  for (const match of llms.matchAll(/\]\((https:\/\/www\.sudocreate\.studio[^)]+)\)/g)) {
    expect((await request.get(new URL(match[1]).pathname, { maxRedirects: 0 })).status()).toBe(200);
  }
  const imageMap = await (await request.get("/sitemap-images.xml")).text();
  expect(imageMap).toContain("xmlns:image=");
  expect(imageMap).toContain("h2o-service.webp");
  for (const match of imageMap.matchAll(/<image:loc>(.*?)<\/image:loc>/g)) {
    expect((await request.get(new URL(match[1]).pathname)).status()).toBe(200);
  }
  await context.close();
});

test("restored technology positioning, proof, and preserved service anchors", async ({ page }) => {
  await isolate(page);
  await page.goto("/");
  await expect(page).toHaveTitle("Tampa Bay Web Design, Web & App Development | Sudo Create");
  await expect(page.locator("h1")).toContainText("Better websites.");
  await expect(page.locator("h1")).toContainText("Smarter apps.");
  await expect(page.locator(".hero-copy")).toContainText("Plant City");
  await expect(page.locator(".proof-strip")).toContainText("Kristen M.");
  await expect(page.locator(".work-ticket svg")).toHaveCount(1);
  await expect(page.locator(".brand-logo")).toHaveAttribute("src", "/sudo_black.png");
  await expect(page.locator('a[href="/work/evolutionary-blades/"]')).toHaveCount(0);
  await expect(page.locator('.nav-links a')).toHaveText(["Work", "Services", "About"]);
  await page.goto("/services/");
  for (const id of ["websites", "apps", "commerce", "maintenance"]) await expect(page.locator(`#${id}`)).toHaveCount(1);
  for (const city of ["Plant City", "Tampa", "Brandon", "Riverview", "Valrico", "FishHawk", "Lakeland", "Winter Haven"]) await expect(page.locator("#service-area-heading").locator("..")).toContainText(city);
  await page.goto("/work/");
  await expect(page.locator(".project-card")).toHaveCount(5);
  await expect(page.getByRole("heading", { name: "Tourpass", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Your Friendly H2O Pros", exact: true })).toBeVisible();
});

const archivePaths = ["/videos/", "/services/brand-photography/", "/services/event-photography-videography/", "/work/evolutionary-blades/", "/work/prana-eleven/", "/work/yaleo/", "/work/dark-horse-performance-and-recovery/", "/work/tampa-bay-coffee-and-arts-festival/"];
test("media URLs remain working noindex archives outside discovery", async ({ page, request }) => {
  await isolate(page);
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  for (const path of archivePaths) {
    expect(sitemap).not.toContain(`${canonicalHost}${path}`);
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${canonicalHost}${path}`);
    await expect(page.locator('a[href^="https://portfolio.sudocreate.studio/"]').first()).toBeVisible();
    await expect(page.locator('[data-discovery-call][data-placement="case-study"]')).toHaveCount(0);
  }
});

for (const width of [360, 390, 768, 1440]) {
  test(`mobile and desktop layout at ${width}px`, async ({ page }) => {
    await isolate(page);
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => {
      (window as any).layoutShifts = [];
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) if (!(entry as any).hadRecentInput) (window as any).layoutShifts.push((entry as any).value);
      }).observe({ type: "layout-shift", buffered: true });
    });
    for (const path of ["/", "/services/", "/services/website-design-development/", "/services/custom-web-app-development/", "/contact/", "/work/", "/work/h2o-pros/"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
      expect(await page.evaluate(() => (window as any).layoutShifts.reduce((sum: number, value: number) => sum + value, 0)), path).toBeLessThan(0.1);
      for (const frame of await page.locator(".project-video-media").all()) {
        const box = await frame.boundingBox();
        expect(box!.width / box!.height).toBeCloseTo(16 / 9, 1);
        const iframeBox = await frame.locator("iframe").boundingBox();
        expect(iframeBox!.height).toBeCloseTo(box!.height, 0);
      }
      if (width === 390 || width === 1440) {
        // Load the images a visitor would reveal while scrolling before visual QA.
        for (const img of await page.locator("img").all()) {
          await img.scrollIntoViewIfNeeded();
          await expect.poll(() => img.evaluate((node) => (node as HTMLImageElement).complete && (node as HTMLImageElement).naturalWidth > 0)).toBe(true);
        }
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: join(tmpdir(), "sudo-create-software-seo", `${width}-${path === "/" ? "home" : path.split("/").filter(Boolean).join("-")}.png`), fullPage: true });
      }
    }
    if (width < 760) {
      await page.goto("/");
      await expect(page.locator('.nav-links a').filter({ hasText: /^Services$/ })).toBeVisible();
    }
  });
}

test("no-JavaScript navigation and form remain available", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage(); await isolate(page);
  await page.goto("/contact/");
  await expect(page.locator('.nav-row a').filter({ hasText: /^Services$/ })).toBeVisible();
  await expect(page.locator("form[data-inquiry]")).toHaveAttribute("method", "POST");
  await expect(page.locator("form[data-inquiry]")).toHaveAttribute("action", "https://formsubmit.co/00000000000000000000000000000000");
  await context.close();
});

test("website testimonials and native mobile expansion are restored", async ({ page }) => {
  await isolate(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const rows = page.locator(".reference-slip");
  await expect(rows.locator("h3")).toHaveText(["Austin D.", "Kristen M.", "Adriana S."]);
  await expect(page.locator("#reviewer-wendy-t")).toHaveCount(0);
  const first = rows.first();
  await first.locator("summary").click();
  await expect(first.locator(".reference-mobile blockquote")).toBeVisible();
});

test("deployment redirects retain canonical convention without asset rewrites", async () => {
  const config = JSON.parse(await readFile("vercel.json", "utf8"));
  expect(config.trailingSlash).toBeUndefined();
  for (const path of ["/services/website-design-development", "/services/custom-web-app-development", "/contact"]) expect(config.redirects).toContainEqual({ source: path, destination: `${path}/`, permanent: true });
  expect(config.redirects.filter((rule: any) => !rule.has).some((rule: any) => rule.source.startsWith("/api") || rule.source.startsWith("/_astro"))).toBe(false);
  expect(config.redirects).toContainEqual({ source: "/works/", destination: "/work/", permanent: true });
  const hostRule = config.redirects.find((rule: any) => rule.has);
  expect(hostRule.has).toEqual([{ type: "host", value: "sudocreate.studio" }]);
  expect(hostRule.destination).toBe("https://www.sudocreate.studio/:path*");
  expect(config.rewrites).toBeUndefined();
});
