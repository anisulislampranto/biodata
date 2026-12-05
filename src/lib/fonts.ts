import localFont from "next/font/local";

/*
 * Fonts are self-hosted from src/fonts so the website and the PDF use exactly
 * the same files, and builds never depend on a font CDN. All are SIL OFL.
 */

export const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-latin-wght-normal.woff2", style: "normal", weight: "300 700" },
    { path: "../fonts/cormorant-garamond-latin-wght-italic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const instrument = localFont({
  src: [
    { path: "../fonts/instrument-sans-latin-wght-normal.woff2", style: "normal", weight: "400 700" },
    { path: "../fonts/instrument-sans-latin-wght-italic.woff2", style: "italic", weight: "400 700" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

export const tiroBangla = localFont({
  src: "../fonts/tiro-bangla-bengali-400-normal.woff2",
  variable: "--font-tiro-bangla",
  display: "swap",
});

export const notoBengali = localFont({
  src: "../fonts/noto-serif-bengali-bengali-wght-normal.woff2",
  variable: "--font-noto-bengali",
  weight: "100 900",
  display: "swap",
  preload: false,
});

/** Handwritten signature face, used only for the logo wordmark. */
export const signature = localFont({
  src: "../fonts/mrs-saint-delafield-latin-400-normal.woff2",
  variable: "--font-signature",
  display: "swap",
});

export const fontVariables = [cormorant, instrument, tiroBangla, notoBengali, signature].map((f) => f.variable).join(" ");
