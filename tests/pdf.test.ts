import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Browser } from "playwright-core";
import { biodata, pending } from "@/data/biodata";
import { buildBiodataView } from "@/lib/biodata-view";
import { generateAssets, launchBrowser, loadFonts } from "@/pdf/generate";
import { renderDocumentHtml } from "@/pdf/render";
import { sampleBiodata } from "./fixtures/sample-biodata";

const fonts = loadFonts();
const html = (draft: boolean, data = biodata) =>
  renderDocumentHtml({ view: buildBiodataView(data, { draft }), fonts, portraitSrc: null, preparedOn: "January 2027" });

describe("print document HTML", () => {
  it("contains the name in English and Bangla", () => {
    const doc = html(false);
    expect(doc).toContain("Anisul Islam");
    expect(doc).toContain("আনিসুল ইসলাম");
    expect(doc).toContain("বিবাহ বায়োডাটা");
  });

  it("never shows placeholders when published, and marks them in draft", () => {
    expect(html(false)).not.toContain("To add");
    const withGap = { ...biodata, family: { ...biodata.family, summary: pending("Family summary") } };
    expect(html(true, withGap)).toContain("To add: Family summary");
  });

  it("embeds every font so the PDF is self-contained", () => {
    const doc = html(false);
    for (const family of ["Cormorant", "Instrument", "TiroBangla", "NotoSerifBengali"]) {
      expect(doc).toContain(`font-family:"${family}"`);
    }
    expect(doc).not.toMatch(/url\((https?:|file:)/);
  });

  it("falls back to a monogram plate when there is no portrait", () => {
    const doc = html(false);
    expect(doc).toContain("cover-plate");
    expect(doc).not.toContain("<img");
  });
});

/** Loads a PDF with pdf.js and returns page sizes and text. */
async function readPdf(file: string) {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const doc = await pdfjs.getDocument({ data: new Uint8Array(readFileSync(file)), useSystemFonts: false }).promise;
  const pages: { width: number; height: number; text: string }[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const { width, height } = page.getViewport({ scale: 1 });
    const content = await page.getTextContent();
    const text = content.items.map((it) => ("str" in it ? it.str : "")).join(" ");
    pages.push({ width, height, text });
  }
  const meta = await doc.getMetadata();
  return { pages, title: (meta.info as { Title?: string }).Title };
}

const squash = (s: string) => s.replace(/\s+/g, "");

let browser: Browser | null = null;
let browserError = "";
const dir = mkdtempSync(path.join(tmpdir(), "biodata-pdf-"));

beforeAll(async () => {
  try {
    browser = await launchBrowser();
  } catch (e) {
    browserError = (e as Error).message;
    console.warn(`Skipping PDF generation checks: ${browserError}`);
  }
});

afterAll(async () => {
  await browser?.close();
  rmSync(dir, { recursive: true, force: true });
});

describe("generated PDF", () => {
  it("renders the published biodata on A4 with a cover and no placeholders", async (ctx) => {
    if (!browser) return ctx.skip();
    const file = path.join(dir, "published.pdf");
    const { pdfBytes } = await generateAssets({
      data: biodata,
      draft: false,
      pdfPath: file,
      browser,
      preparedOn: "January 2027",
    });
    const pdf = await readPdf(file);

    expect(pdf.title).toBe("Anisul Islam · Marriage Biodata");
    expect(pdf.pages.length).toBeGreaterThanOrEqual(2);
    for (const p of pdf.pages) {
      expect(Math.round(p.width)).toBe(595); // A4: 210 mm
      expect(Math.round(p.height)).toBe(842); // A4: 297 mm
    }
    const all = squash(pdf.pages.map((p) => p.text).join(" "));
    expect(squash(pdf.pages[0].text)).toContain("AnisulIslam");
    expect(all).toContain("Nevermarried");
    expect(all).toContain("SoftwareDeveloper");
    expect(all).not.toContain("Toadd");
    expect(pdfBytes).toBeLessThan(1_000_000);
  });

  it("adapts its length to a fully populated biodata", async (ctx) => {
    if (!browser) return ctx.skip();
    const file = path.join(dir, "sample.pdf");
    await generateAssets({ data: sampleBiodata, draft: false, pdfPath: file, browser, preparedOn: "January 2027" });
    const pdf = await readPdf(file);
    const all = squash(pdf.pages.map((p) => p.text).join(" "));

    expect(pdf.pages.length).toBeGreaterThan(2);
    for (const heading of [
      "PersonalDetails",
      "FamilyBackground",
      "Education",
      "Profession",
      "Interests&Values",
      "Contact",
    ]) {
      expect(all).toContain(heading);
    }
    // The last page is the closing, and every page after the cover is numbered.
    expect(squash(pdf.pages.at(-1)!.text)).toContain("Withwarmregards");
    expect(squash(pdf.pages[1].text)).toContain(`02/${String(pdf.pages.length).padStart(2, "0")}`);
  });
});
