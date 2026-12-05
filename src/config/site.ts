/**
 * Site-level settings. Personal content lives in `src/data/biodata.ts`.
 *
 * Environment variables (all optional):
 *   SITE_URL                    Public URL, used for link previews. e.g. https://biodata.example.com
 *   BIODATA_DRAFT=true|false    Show "to be added" slots for pending fields.
 *                               Defaults to true in `next dev`, false in production builds.
 *   BIODATA_ALLOW_INDEXING=true Allow search engines to index the page (off by default).
 */

import { biodata } from "@/data/biodata";
import { assets } from "./assets";

const { name, profession, location } = biodata.identity;

const env = process.env;

export const siteConfig = {
  ...assets,
  /** Name the PDF is saved under, e.g. "Anisul-Islam-Marriage-Biodata.pdf". */
  pdfFileName: `${name.en.trim().split(/\s+/).join("-")}-Marriage-Biodata.pdf`,
  url: env.SITE_URL ?? "http://localhost:3000",
  title: `${name.en} · Marriage Biodata`,
  description: `Marriage biodata of ${name.en} (${name.bn}), ${profession.toLowerCase()} from ${location}: personal details, family background and profession.`,
  /**
   * A biodata is shared by link with families, not advertised. Indexing stays
   * off unless explicitly enabled, so personal details don't appear in search.
   */
  allowIndexing: env.BIODATA_ALLOW_INDEXING === "true",
} as const;

export function isDraftMode(): boolean {
  if (env.BIODATA_DRAFT === "true") return true;
  if (env.BIODATA_DRAFT === "false") return false;
  return env.NODE_ENV === "development";
}
