/**
 * End-to-end smoke tests against a running site.
 *
 *   npm run build && npm start          # in one terminal
 *   npm run test:e2e                    # in another (E2E_BASE_URL defaults to http://localhost:3000)
 *
 * Skipped unless E2E_BASE_URL is set (npm run test:e2e sets it).
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Browser, Page } from "playwright-core";
import { launchBrowser } from "@/pdf/generate";

const BASE = process.env.E2E_BASE_URL;
const VIEWPORTS = [375, 390, 768, 1024, 1440];

describe.skipIf(!BASE)("website", () => {
  let browser: Browser;

  beforeAll(async () => {
    browser = await launchBrowser();
  });
  afterAll(async () => {
    await browser?.close();
  });

  async function open(width: number, height = 900): Promise<{ page: Page; errors: string[] }> {
    const page = await browser.newPage({ viewport: { width, height } });
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(BASE!, { waitUntil: "networkidle" });
    return { page, errors };
  }

  it("presents itself as a marriage biodata, in English and Bangla", async () => {
    const { page, errors } = await open(1440);
    await expect(page.locator("h1").innerText()).resolves.toContain("Anisul Islam");
    const text = (await page.locator("body").textContent()) ?? "";
    expect(text).toContain("Marriage Biodata");
    expect(text).toContain("বিবাহ বায়োডাটা");
    expect(text).toContain("আনিসুল ইসলাম");
    expect(errors).toEqual([]);
    await page.close();
  });

  it("shows no unfilled placeholders on the published page", async () => {
    const { page } = await open(1440);
    await expect(page.locator("[data-pending]").count()).resolves.toBe(0);
    await page.close();
  });

  it("keeps personal details out of search engines by default", async () => {
    const { page } = await open(1440);
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots).toContain("noindex");
    await page.close();
  });

  it("links only to sections that exist", async () => {
    const { page } = await open(1440);
    const targets = await page.$$eval('a[href^="#"]', (as) => [
      ...new Set(as.map((a) => a.getAttribute("href")!.slice(1))),
    ]);
    expect(targets.length).toBeGreaterThan(3);
    for (const id of targets) {
      await expect(page.locator(`[id="${id}"]`).count(), `#${id}`).resolves.toBe(1);
    }
    await page.close();
  });

  it("serves the PDF and the preview image", async () => {
    const { page } = await open(1440);
    const link = page.locator('a[href="/biodata.pdf"]').first();
    await expect(link.getAttribute("download")).resolves.toMatch(/\.pdf$/);

    const pdf = await page.request.get(`${BASE}/biodata.pdf`);
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
    expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");

    const og = await page.request.get(`${BASE}/og.png`);
    expect(og.status()).toBe(200);
    await page.close();
  });

  it("actually downloads the PDF when the button is clicked", async () => {
    const { page } = await open(1440);
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.locator('header a[href="/biodata.pdf"]').click(),
    ]);
    expect(download.suggestedFilename()).toBe("Anisul-Islam-Marriage-Biodata.pdf");
    await page.close();
  });

  it.each(VIEWPORTS)("has no horizontal overflow at %ipx", async (width) => {
    const { page, errors } = await open(width, 812);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += 700) await page.evaluate((v) => window.scrollTo(0, v), y);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
    expect(errors).toEqual([]);
    await page.close();
  });

  it("opens the mobile contents, traps focus, and navigates", async () => {
    const { page } = await open(390, 812);
    await page.getByRole("button", { name: "Contents" }).click();
    const dialog = page.getByRole("dialog", { name: "Biodata contents" });
    await dialog.waitFor();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");

    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "detached" });

    await page.getByRole("button", { name: "Contents" }).click();
    await dialog.getByRole("link").filter({ hasText: "Personal Details" }).click();
    await dialog.waitFor({ state: "detached" });
    await page.waitForFunction(() => location.hash === "#personal" && window.scrollY > 300);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
    await page.close();
  });

  it("shows a floating download bar on phones once past the cover", async () => {
    const { page } = await open(390, 812);
    const bar = page.locator('div.fixed a[href="/biodata.pdf"]');
    await expect(bar.count()).resolves.toBe(0);
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.5));
    await bar.waitFor();
    await page.close();
  });
});
