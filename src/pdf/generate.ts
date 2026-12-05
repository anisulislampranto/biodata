/**
 * Node-only: renders a biodata to PDF (and optionally the link-preview PNG)
 * using an installed Chromium-based browser. Used by scripts/generate-assets.tsx
 * and by the PDF tests.
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { chromium, type Browser } from "playwright-core";
import type { Biodata } from "@/data/types";
import { buildBiodataView } from "@/lib/biodata-view";
import { renderDocumentHtml, renderIconHtml, renderOgHtml } from "./render";
import type { FontSources } from "./styles";

const ROOT = path.resolve(__dirname, "../..");

const dataUri = (file: string, mime: string) => `data:${mime};base64,${readFileSync(file).toString("base64")}`;

export function loadFonts(): FontSources {
  const f = (name: string) => dataUri(path.join(ROOT, "src/fonts", name), "font/woff2");
  return {
    cormorantNormal: f("cormorant-garamond-latin-wght-normal.woff2"),
    cormorantItalic: f("cormorant-garamond-latin-wght-italic.woff2"),
    instrumentNormal: f("instrument-sans-latin-wght-normal.woff2"),
    instrumentItalic: f("instrument-sans-latin-wght-italic.woff2"),
    tiroBangla: f("tiro-bangla-bengali-400-normal.woff2"),
    notoBengali: f("noto-serif-bengali-bengali-wght-normal.woff2"),
  };
}

/** Portrait resized for print (≈300 dpi at its printed size) to keep the PDF small. */
export async function loadPortrait(src: string | null): Promise<string | null> {
  if (!src) return null;
  const file = path.join(ROOT, "public", src.replace(/^\//, ""));
  if (!existsSync(file)) {
    throw new Error(`portrait.src is "${src}" but public${src} does not exist.`);
  }
  try {
    const sharp = (await import("sharp")).default;
    const buf = await sharp(file)
      .rotate()
      .resize({ width: 900, height: 1125, fit: "cover", withoutEnlargement: true })
      // JPEG has no transparency: fill a cut-out background with the site's
      // warm backdrop (--color-paper-deep) rather than black.
      .flatten({ background: "#ebe4d6" })
      .jpeg({ quality: 84, mozjpeg: true })
      .toBuffer();
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    const ext = path.extname(file).slice(1).toLowerCase();
    return dataUri(file, ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg");
  }
}

export async function launchBrowser(): Promise<Browser> {
  const attempts: [string, () => Promise<Browser>][] = [];
  if (process.env.CHROME_PATH) {
    attempts.push(["CHROME_PATH", () => chromium.launch({ executablePath: process.env.CHROME_PATH })]);
  }
  attempts.push(
    ["Google Chrome", () => chromium.launch({ channel: "chrome" })],
    ["Microsoft Edge", () => chromium.launch({ channel: "msedge" })],
    ["Playwright Chromium", () => chromium.launch()],
  );
  const errors: string[] = [];
  for (const [name, launch] of attempts) {
    try {
      return await launch();
    } catch (e) {
      errors.push(`${name}: ${(e as Error).message.split("\n")[0]}`);
    }
  }
  throw new Error(`No Chromium-based browser found.\n  ${errors.join("\n  ")}`);
}

export interface GenerateOptions {
  data: Biodata;
  draft: boolean;
  pdfPath: string;
  /** Also render the 1200×630 preview image here. */
  ogPath?: string;
  /** Also render the site icons (icon.png, apple-icon.png) into this folder. */
  iconDir?: string;
  preparedOn?: string;
  browser?: Browser;
}

export interface GenerateResult {
  html: string;
  pdfBytes: number;
}

export async function generateAssets(opts: GenerateOptions): Promise<GenerateResult> {
  const view = buildBiodataView(opts.data, { draft: opts.draft });
  const fonts = loadFonts();
  const portraitSrc = await loadPortrait(opts.data.portrait.src);
  const preparedOn =
    opts.preparedOn ?? new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(new Date());
  const html = renderDocumentHtml({ view, fonts, portraitSrc, preparedOn });

  const browser = opts.browser ?? (await launchBrowser());
  try {
    const page = await browser.newPage();
    await page.emulateMedia({ media: "print" });
    await page.setContent(html, { waitUntil: "load" });

    // Fallback faces load lazily, so request each one explicitly before checking.
    // Fail loudly rather than ship a PDF with substitute fonts or broken Bangla.
    const missing = await page.evaluate(async () => {
      const faces = [
        ["12px Cormorant", "Aa"],
        ["italic 12px Cormorant", "Aa"],
        ["12px Instrument", "Aa"],
        ["12px TiroBangla", "আনিসুল"],
        ["12px NotoSerifBengali", "আনিসুল"],
      ];
      await Promise.all(faces.map(([font, text]) => document.fonts.load(font, text)));
      return faces.filter(([font, text]) => !document.fonts.check(font, text)).map(([font]) => font);
    });
    if (missing.length) throw new Error(`Fonts failed to load: ${missing.join(", ")}`);

    // The cover is one fixed page: make sure nothing spills off it.
    const coverOverflow = await page.evaluate(() => {
      const inner = document.querySelector(".cover-inner");
      const last = inner?.lastElementChild;
      if (!inner || !last) return 0;
      return Math.max(0, last.getBoundingClientRect().bottom - inner.getBoundingClientRect().bottom);
    });
    if (coverOverflow > 0.5) {
      throw new Error(`Cover content overflows by ${coverOverflow.toFixed(1)}px. Shorten the introduction.`);
    }

    await page.pdf({ path: opts.pdfPath, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    await page.close();

    if (opts.ogPath) {
      const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
      await og.setContent(renderOgHtml({ view, fonts, portraitSrc }), { waitUntil: "load" });
      await og.evaluate(() => document.fonts.ready);
      await og.screenshot({ path: opts.ogPath, type: "png" });
      await og.close();
    }

    if (opts.iconDir) {
      for (const [file, size] of [
        ["icon.png", 512],
        ["apple-icon.png", 180],
      ] as const) {
        const icon = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
        await icon.setContent(renderIconHtml({ view, fonts, size }), { waitUntil: "load" });
        await icon.evaluate(() => document.fonts.ready);
        await icon.screenshot({ path: path.join(opts.iconDir, file), type: "png", omitBackground: true });
        await icon.close();
      }
    }

    return { html, pdfBytes: statSync(opts.pdfPath).size };
  } finally {
    if (!opts.browser) await browser.close();
  }
}
