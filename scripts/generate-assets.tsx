/**
 * Generates the downloadable PDF and the link-preview image from biodata.ts.
 *
 *   npm run assets                → public/biodata.pdf, public/og.png, src/app/icon.png
 *   npm run assets -- --draft     → drafts/biodata-draft.pdf, with pending fields marked
 *   npm run assets -- --html      → also writes the print HTML to drafts/ for debugging
 *   npm run assets -- --optional  → if no browser is available but a PDF already
 *                                   exists, warn and keep it (used by `prebuild`)
 *
 * Needs an installed Chrome, Edge or Chromium (driven by playwright-core).
 * Set CHROME_PATH to use a specific browser binary.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { biodata } from "@/data/biodata";
import { generateAssets, launchBrowser } from "@/pdf/generate";

const root = path.resolve(__dirname, "..");
const args = new Set(process.argv.slice(2));
const draft = args.has("--draft");
const optional = args.has("--optional");

const publicDir = path.join(root, "public");
const draftsDir = path.join(root, "drafts");
const pdfPath = draft ? path.join(draftsDir, "biodata-draft.pdf") : path.join(publicDir, "biodata.pdf");
const ogPath = path.join(publicDir, "og.png");
const rel = (p: string) => path.relative(root, p);
const log = (msg: string) => console.log(`[assets] ${msg}`);

async function main() {
  mkdirSync(path.dirname(pdfPath), { recursive: true });

  let browser;
  try {
    browser = await launchBrowser();
  } catch (e) {
    if (optional && existsSync(pdfPath)) {
      log(`WARNING: ${(e as Error).message}`);
      log(`Keeping the existing ${rel(pdfPath)}. Regenerate it with \`npm run assets\` where Chrome is installed.`);
      return;
    }
    throw e;
  }
  log(`Using ${browser.browserType().name()} ${browser.version()}`);

  try {
    const { html, pdfBytes } = await generateAssets({
      data: biodata,
      draft,
      pdfPath,
      ogPath: draft ? undefined : ogPath,
      iconDir: draft ? undefined : path.join(root, "src/app"),
      preparedOn: process.env.BIODATA_PREPARED_ON,
      browser,
    });
    log(`Wrote ${rel(pdfPath)} (${Math.round(pdfBytes / 1024)} KB)${draft ? " [draft]" : ""}`);
    if (!draft) log(`Wrote ${rel(ogPath)}, src/app/icon.png, src/app/apple-icon.png`);
    if (args.has("--html")) {
      mkdirSync(draftsDir, { recursive: true });
      const htmlPath = path.join(draftsDir, `${path.basename(pdfPath, ".pdf")}.html`);
      writeFileSync(htmlPath, html);
      log(`Wrote ${rel(htmlPath)}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error(`[assets] ${(e as Error).message}`);
  process.exit(1);
});
