import { test, expect, type Page } from "@playwright/test";

async function prepare(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem("sudo-privacy-preferences", JSON.stringify({ analytics: true, marketing: true }));
    (window as any).conversions = [];
    document.addEventListener("sudo:conversion", (event) => (window as any).conversions.push((event as CustomEvent).detail));
  });
  // Fail closed: neither email nor analytics ever leaves this local test.
  await page.route("**/*", (route) => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
}

async function fill(page: Page) {
  await page.getByLabel("Name", { exact: true }).fill("Local Test Person");
  await page.getByLabel("Email address").fill("local-test@example.invalid");
  await page.getByLabel("Tell me a little about your project").fill("Private test message, never analytics.");
}

const inquiryCases = [
  ["service=photography", "photography", "Photography", "photography"],
  ["service=video", "video", "Video", "video"],
  ["service=photography-video", "photography-video", "Photography + Video", "photography-video"],
  ["project_type=photography-video", "photography-video", "Photography + Video", "photography-video"],
  ["service=websites", "website", "Website", "websites"],
  ["service=combined", "website-media", "Website + Photo/Video", "combined"],
  ["project_type=website-redesign", "website", "Website", "websites"],
  ["service=commerce", "website", "Website", "commerce"],
  ["project_type=mvp", "other", "Other", "apps"],
] as const;

for (const [query, value, label, service] of inquiryCases) {
  test(`prefill and confirmed inquiry: ${query}`, async ({ page }) => {
    await prepare(page);
    const payloads: Record<string, string>[] = [];
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    await page.route("https://formsubmit.co/**", async (route) => {
      expect(route.request().url()).toBe("https://formsubmit.co/ajax/00000000000000000000000000000000");
      expect(route.request().method()).toBe("POST");
      payloads.push(route.request().postDataJSON());
      await gate;
      await route.fulfill({ json: { success: "true" } });
    });
    await page.goto(`/contact/?${query}`);
    await expect(page.getByLabel("Project type")).toHaveValue(value);
    await fill(page);
    await page.getByLabel("Shoot date").fill("2027-02-14");
    await page.getByLabel("Shoot location").fill("Private venue test");
    await page.getByRole("button", { name: "Request a discovery call", exact: true }).click();
    await expect.poll(() => payloads.length).toBe(1);
    await expect(page.locator('button[type="submit"]').filter({ hasText: "Sending" })).toBeDisabled();
    // Duplicate submit while pending must not deliver twice or emit a lead.
    await page.locator("[data-inquiry]").dispatchEvent("submit");
    expect(payloads).toHaveLength(1);
    expect(await page.evaluate(() => (window as any).conversions.filter((event: any) => event.event === "project_inquiry_submitted"))).toHaveLength(0);
    expect(await page.evaluate(() => ((window as any).dataLayer ?? []).filter((args: any) => args[1] === "generate_lead"))).toHaveLength(0);
    release();
    await expect(page.locator("[data-inquiry-success]")).toBeVisible();
    await expect(page.locator("[data-inquiry-success] h2")).toBeFocused();
    expect(payloads[0].project_type).toBe(label);
    expect(payloads[0].shoot_date).toBe("2027-02-14");
    expect(payloads[0].shoot_location).toBe("Private venue test");
    await page.locator("[data-inquiry]").dispatchEvent("submit");
    expect(payloads).toHaveLength(1);
    const events = await page.evaluate(() => (window as any).conversions);
    const leads = events.filter((event: any) => event.event === "project_inquiry_submitted");
    expect(leads).toHaveLength(1);
    expect(leads[0].service_category).toBe(service);
    const vendor = await page.evaluate(() => ({ ga: ((window as any).dataLayer ?? []).map((args: IArguments) => Array.from(args)), meta: (window as any).fbq?.queue ?? [] }));
    expect(vendor.ga.filter((args: unknown[]) => args[1] === "generate_lead")).toHaveLength(1);
    expect(vendor.meta.filter((args: unknown[]) => args[0] === "trackSingle" && args[2] === "Lead")).toHaveLength(1);
    const analytics = JSON.stringify({ events, vendor });
    for (const privateValue of ["Local Test Person", "local-test@example.invalid", "Private test message", "Private venue test", "2027-02-14"]) expect(analytics).not.toContain(privateValue);
  });
}

test("validation, unconfirmed response, network error, and retry", async ({ page }) => {
  await prepare(page);
  let calls = 0;
  await page.route("https://formsubmit.co/**", async (route) => {
    calls++;
    if (calls === 1) await route.fulfill({ json: { success: false } });
    else if (calls === 2) await route.abort();
    else await route.fulfill({ json: { success: true } });
  });
  await page.goto("/contact/?service=photography-video&utm_source=local_test");
  const submit = page.getByRole("button", { name: "Request a discovery call", exact: true });
  await submit.click();
  expect(calls).toBe(0);
  await fill(page);
  await submit.click();
  await expect(page.locator("[data-form-error]")).toContainText("couldn’t confirm");
  await expect(page.getByLabel("Name", { exact: true })).toHaveValue("Local Test Person");
  await expect(page.locator("[data-inquiry-success]")).toBeHidden();
  await submit.click();
  await expect.poll(() => calls).toBe(2);
  await expect(submit).toBeEnabled();
  expect(await page.evaluate(() => (window as any).conversions.filter((event: any) => event.event === "project_inquiry_submitted"))).toHaveLength(0);
  await submit.click();
  await expect(page.locator("[data-inquiry-success]")).toBeVisible();
  const leads = await page.evaluate(() => (window as any).conversions.filter((event: any) => event.event === "project_inquiry_submitted"));
  expect(leads).toHaveLength(1);
  expect(leads[0].utm_source).toBe("local_test");
});

test("unknown prefill stays unselected and switching type changes lead context", async ({ page }) => {
  await prepare(page);
  await page.route("https://formsubmit.co/**", (route) => route.fulfill({ json: { success: true } }));
  await page.goto("/contact/?project_type=untrusted");
  await expect(page.getByLabel("Project type")).toHaveValue("");
  await page.getByLabel("Project type").selectOption("photography-video");
  await fill(page);
  await page.getByRole("button", { name: "Request a discovery call", exact: true }).click();
  await expect(page.locator("[data-inquiry-success]")).toBeVisible();
  const leads = await page.evaluate(() => (window as any).conversions.filter((event: any) => event.event === "project_inquiry_submitted"));
  expect(leads[0].service_category).toBe("photography-video");
});
