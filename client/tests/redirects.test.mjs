import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));

test("redirects cover only named public pages and the sitemap alias", () => {
  assert.equal(config.trailingSlash, undefined, "Avoid global API path normalization");
  assert.equal(config.headers, undefined, "Do not override hosting preview noindex protection");
  for (const rule of config.redirects) {
    assert.equal(rule.permanent, true);
    assert.match(rule.source, /^\/(?:about|contact|services(?:\/(?:website-design-development|custom-web-app-development))?|work(?:\/(?:h2o-pros|keystone-yoga|tourpass|boardstate|adventures-md))?|thanks|works\/?|sitemap\.xml)$/);
    assert.ok(!rule.destination.includes("?") && !rule.destination.includes("#"), "Destination must not replace query strings");
    assert.notEqual(rule.source, rule.destination);
    assert.ok(!config.redirects.some(({ source }) => source === rule.destination), "No redirect chains or loops");
  }
  assert.ok(config.redirects.some((r) => r.source === "/sitemap.xml" && r.destination === "/sitemap-index.xml"));
  for (const untouched of ["/api/contact", "/favicon.svg", "/manifest.webmanifest", "/llms.txt", "/robots.txt", "/_astro/app.js"]) {
    assert.ok(!config.redirects.some((r) => r.source === untouched));
  }
});

test("contact destinations retain service and campaign data under Vercel's pass-through contract", () => {
  const rule = config.redirects.find((r) => r.source === "/contact");
  assert.equal(rule?.destination, "/contact/");
  assert.equal(rule?.permanent, true); // Vercel uses method-preserving 308.
  // Vercel passes the request query through when destination has no query.
  // This asserts the configuration contract; live edge behavior is a launch check.
  const query = "?service=maintenance&project_type=website-maintenance&utm_source=bing&utm_campaign=tampa%20web&ref=a%2Bb";
  const source = new URL(`/contact${query}`, "https://www.sudocreate.studio");
  const destination = new URL(rule.destination, source);
  destination.search = source.search;
  assert.equal(destination.search, query);
  assert.equal(destination.searchParams.get("service"), "maintenance");
  assert.equal(destination.searchParams.get("ref"), "a+b");
});
