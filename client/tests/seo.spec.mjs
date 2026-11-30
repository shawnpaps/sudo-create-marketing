import { test, expect } from "@playwright/test";

const origin = "https://www.sudocreate.studio";
const offers = ["/services/website-design-development/", "/services/custom-web-app-development/"];

test.beforeEach(async ({ context }) => {
  // Prevent any production form or analytics traffic, even if a test fails early.
  await context.route(/^https?:\/\/(?!127\.0\.0\.1(?::|\/))/, (route) => route.abort());
});

test("sitemap routes have unique initial HTML metadata, canonical links, and consistent schema", async ({ page, request }) => {
  const index = await request.get("/sitemap-index.xml");
  expect(index.status()).toBe(200);
  expect(await index.text()).toContain(`${origin}/sitemap-0.xml`);
  const xml = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  expect(urls).toHaveLength(12);
  expect(xml).not.toContain("<lastmod>");
  for (const url of urls) expect(url).not.toMatch(/thanks|works\/|\?/);
  const titles = new Set(); const descriptions = new Set();
  for (const url of urls) {
    expect(url.startsWith(origin)).toBe(true);
    const path = new URL(url).pathname;
    expect(path.endsWith("/")).toBe(true);
    const response = await page.goto(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["x-robots-tag"] ?? "").not.toContain("noindex");
    const html = await response.text();
    expect(html).toMatch(/<h1[^>]*>/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(titles.has(title)).toBe(false); expect(descriptions.has(description)).toBe(false);
    titles.add(title); descriptions.add(description);
    for (const [selector, value] of [["og:title", title], ["og:description", description], ["og:url", url]]) {
      await expect(page.locator(`meta[property="${selector}"]`)).toHaveAttribute("content", value);
    }
    for (const property of ["og:image", "twitter:image"]) {
      const image = await page.locator(`meta[property="${property}"],meta[name="${property}"]`).getAttribute("content");
      expect(image.startsWith(`${origin}/`)).toBe(true);
      expect((await request.get(new URL(image).pathname)).status()).toBe(200);
    }
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())["@graph"];
    const businesses = graph.filter((node) => node["@id"] === `${origin}/#business`);
    expect(businesses).toHaveLength(1);
    expect(businesses[0].founder["@id"]).toBe(`${origin}/#shawn-papineau`);
    const links = await page.locator('a[href^="/"]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")));
    for (const href of links) {
      expect(new URL(href, origin).pathname.endsWith("/")).toBe(true);
      const target = new URL(href, origin);
      if (target.hash && target.pathname === path) await expect(page.locator(`[id="${target.hash.slice(1)}"]`)).toHaveCount(1);
    }
    if (offers.includes(path)) {
      expect(html).toContain("Before we start.");
      expect(html).toContain("after launch");
      expect(graph.find((node) => node["@type"] === "Service").provider["@id"]).toBe(`${origin}/#business`);
      expect(graph.find((node) => node["@type"] === "BreadcrumbList").itemListElement.at(-1).item).toBe(url);
    }
  }
  for (const path of offers) expect(urls).toContain(`${origin}${path}`);
  await page.goto("/thanks/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
});

test("offers are linked from home, hub and relevant case studies; legacy anchors work", async ({ page }) => {
  for (const path of ["/", "/services/"]) {
    await page.goto(path);
    for (const offer of offers) expect(await page.locator(`a[href="${offer}"]`).count()).toBeGreaterThan(0);
  }
  for (const id of ["websites", "apps", "commerce", "maintenance"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  for (const [id, path] of [["h2o-pros", offers[0]], ["keystone-yoga", offers[0]], ["tourpass", offers[1]], ["boardstate", offers[1]]]) {
    await page.goto(`/work/${id}/`);
    await expect(page.locator(`a[href="${path}"]`)).toHaveCount(1);
    await expect(page.locator("main")).toContainText("Shawn");
  }
});

test("robots, llms directory, manifest, square icons and favicon resolve", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.headers()["content-type"]).toContain("text/plain");
  expect(await robots.text()).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap-index.xml\n`);
  const llms = await request.get("/llms.txt");
  expect(llms.headers()["content-type"]).toContain("text/plain");
  for (const [, url] of (await llms.text()).matchAll(/\]\((https:\/\/[^)]+)\)/g)) {
    expect(url.startsWith(origin)).toBe(true);
    expect((await request.get(new URL(url).pathname)).status()).toBe(200);
  }
  const manifest = await (await request.get("/manifest.webmanifest")).json();
  expect(manifest.start_url).toBe("/");
  for (const icon of manifest.icons) {
    const response = await request.get(icon.src);
    expect(response.status()).toBe(200);
    const png = await response.body();
    const size = Number(icon.sizes.split("x")[0]);
    expect(png.readUInt32BE(16)).toBe(size); expect(png.readUInt32BE(20)).toBe(size);
  }
  for (const path of ["/favicon.svg", "/favicon.ico"]) expect((await request.get(path)).status()).toBe(200);
});

for (const [query, value] of [
  ["service=websites", "new-website"], ["service=apps", "custom-application"],
  ["service=commerce", "ecommerce"], ["service=maintenance", "website-maintenance"],
  ["service=websites&project_type=website-redesign", "website-redesign"],
  ["service=apps&project_type=mvp", "mvp"],
  ["service=unknown&project_type=unknown", ""],
  ["service=__proto__", ""],
]) {
  test(`contact prefill ${query} keeps a clean canonical`, async ({ page }) => {
    await page.goto(`/contact/?${query}&utm_source=bing`);
    await expect(page.locator('[name="project_type"]')).toHaveValue(value);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}/contact/`);
    expect(new URL(page.url()).searchParams.get("utm_source")).toBe("bing");
  });
}

async function fillInquiry(page) {
  await page.getByLabel("Name", { exact: true }).fill("SEO Test Person");
  await page.getByLabel("Email address").fill("seo-test@example.invalid");
  await page.getByLabel("Tell me a little about your project").fill("Private test project message");
}

test("validation, rejection, retry and duplicate clicks produce one confirmed lead", async ({ page }) => {
  const events = []; const calls = [];
  await page.exposeFunction("recordConversion", (detail) => events.push(detail));
  await page.addInitScript(() => document.addEventListener("sudo:conversion", (event) => window.recordConversion(event.detail)));
  let result = { success: false }; let sends = 0;
  await page.route("https://formsubmit.co/ajax/**", async (route) => {
    sends++; calls.push(route.request().postDataJSON());
    await new Promise((resolve) => setTimeout(resolve, 100));
    await route.fulfill({ json: result });
  });
  await page.goto("/contact/?service=maintenance");
  await page.locator('button[type="submit"]').first().click();
  expect(sends).toBe(0);
  await fillInquiry(page);
  await page.locator("[data-inquiry]").evaluate((form) => {
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  await expect(page.locator("[data-form-error]")).toContainText("couldn’t confirm");
  expect(sends).toBe(1);
  await expect(page.getByLabel("Name", { exact: true })).toHaveValue("SEO Test Person");
  expect(events.filter((e) => e.event === "project_inquiry_submitted")).toHaveLength(0);
  result = { success: "true" };
  await page.locator('button[type="submit"]').first().click();
  await expect(page.locator("[data-inquiry-success]")).toBeVisible();
  await expect(page.locator("[data-inquiry-success] h2")).toBeFocused();
  await page.locator("[data-inquiry]").evaluate((form) => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
  expect(sends).toBe(2);
  expect(calls[1].project_type).toBe("Hosting, maintenance, or ongoing support");
  const leads = events.filter((e) => e.event === "project_inquiry_submitted");
  expect(leads).toHaveLength(1); expect(leads[0].service_category).toBe("maintenance");
  expect(JSON.stringify(events)).not.toMatch(/SEO Test Person|seo-test@example|Private test project/);
  expect(await page.evaluate(() => window.dataLayer)).toBeUndefined();
});

test("opted-in GA4 retains service landing context and sends one nonpersonal generate_lead", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("sudo-privacy-preferences", JSON.stringify({ analytics: true, marketing: false }));
  });
  await page.route("https://www.googletagmanager.com/**", (route) => route.fulfill({ body: "", contentType: "application/javascript" }));
  await page.route("https://formsubmit.co/ajax/**", (route) => route.fulfill({ json: { success: true } }));
  await page.goto(`${offers[1]}?utm_source=bing&utm_campaign=tampa-apps`);
  await page.locator('[data-discovery-call][data-placement="offer-hero"]').click();
  await fillInquiry(page);
  await page.locator('button[type="submit"]').first().click();
  await expect(page.locator("[data-inquiry-success]")).toBeVisible();
  const layer = await page.evaluate(() => (window.dataLayer ?? []).map((args) => [...args]));
  const leads = layer.filter((args) => args[0] === "event" && args[1] === "generate_lead");
  expect(leads).toHaveLength(1);
  expect(leads[0][2]).toMatchObject({ service_category: "apps", origin_route: "/services/custom-web-app-development", utm_source: "bing", utm_campaign: "tampa-apps" });
  expect(JSON.stringify(layer)).not.toMatch(/SEO Test Person|seo-test@example|Private test project|service=|utm_source=/);
});

test("offers remain readable at phone width and contact keeps native POST fallback", async ({ page, browser }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of offers) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  const context = await browser.newContext({ javaScriptEnabled: false });
  const fallback = await context.newPage();
  await fallback.goto("http://127.0.0.1:4322/contact/");
  await expect(fallback.locator("[data-inquiry]")).toHaveAttribute("method", "POST");
  await expect(fallback.locator("[data-inquiry]")).toHaveAttribute("action", "https://formsubmit.co/00000000000000000000000000000000");
  await context.close();
});
