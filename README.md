# Marriage Biodata — Anisul Islam

A digital marriage biodata (বিবাহ বায়োডাটা): a single-page website, plus a separately designed A4 PDF that families can save, print or forward on WhatsApp.

- **Website:** Next.js 16 (App Router, statically generated), React 19, Tailwind CSS 4, Motion.
- **PDF:** a separate print document with its own layout, rendered by Chromium. Chromium shapes Bangla correctly, so conjuncts and vowel signs come out right.
- **One source of truth:** [`src/data/biodata.ts`](src/data/biodata.ts) feeds the website, the PDF and the link preview.

## Editing the biodata

All personal information lives in **`src/data/biodata.ts`**.

1. Replace a placeholder with the real value:
   ```ts
   name: pending("Father's name"),      // before
   name: "Md. Example Rahman",          // after
   ```
2. Delete any row you don't want to show.
3. Run `npm run dev` to preview. In development every unfilled field appears as a dashed **To add** marker, so you can see what is still missing.
4. Run `npm run assets` to regenerate the PDF, preview image and icons. `npm run build` does this too.

**Nothing pending is ever published.** On the live site and in the PDF, unfilled fields are left out. A section with nothing filled in, such as Family or Partner Preferences, is hidden along with its link in the contents.

Section order and titles (English and Bangla) are in [`src/data/sections.ts`](src/data/sections.ts).

### Adding a portrait

1. Put the photo in `public/portrait/`, e.g. `public/portrait/anisul.jpg`. A tall image of about 4:5 works best.
2. In `biodata.ts` set `portrait.src: "/portrait/anisul.jpg"` with its real `width` and `height`. Adjust `focus`, e.g. `"50% 30%"`, to keep the face well placed in the arched frame.
3. Run `npm run assets`. The PDF gets a print-sized copy (about 300 dpi), and the link preview uses it too.

Until a portrait is added, the website and PDF show a monogram plate (the Bangla initial আ), never a stand-in photo.

### Contact details

Anything in `biodata.ts` is published to whoever has the link. Add phone numbers or emails only if you are happy for them to be shared. Set `whatsapp: true` on a phone contact to add a "Message on WhatsApp" link. With no contacts configured, the closing section asks readers to reach out through the person who shared the biodata.

## Commands

| Command                                                 | What it does                                                                             |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `npm run dev`                                           | Development server with draft markers                                                    |
| `npm run assets`                                        | Regenerate `public/biodata.pdf`, `public/og.png`, `src/app/icon.png`                     |
| `npm run assets -- --draft`                             | Draft PDF with pending fields marked, in `drafts/` (not published)                       |
| `npm run build`                                         | Regenerates assets, then builds the static site                                          |
| `npm start`                                             | Serve the production build                                                               |
| `npm test`                                              | Unit tests and PDF tests (the PDF tests need Chrome or Chromium)                         |
| `npm run test:e2e`                                      | Browser tests against a running server (`E2E_BASE_URL`, default `http://localhost:3000`) |
| `npm run typecheck` · `npm run lint` · `npm run format` | Static checks and formatting                                                             |

### PDF generation needs Chrome

`npm run assets` drives an installed **Google Chrome, Microsoft Edge or Chromium** through `playwright-core`. Set `CHROME_PATH` to use a specific binary.

The generated `public/biodata.pdf` is meant to be committed. On a host with no browser, such as some CI or deployment builds, `prebuild` keeps the committed PDF and prints a warning instead of failing. Regenerate it locally after editing the data.

The generator stops with an error, rather than producing a bad PDF, if any font fails to load or the cover content overflows its page.

## Configuration

| Variable                 | Default                          | Purpose                                                  |
| ------------------------ | -------------------------------- | -------------------------------------------------------- |
| `SITE_URL`               | `http://localhost:3000`          | Public URL, used for link previews (WhatsApp, Messenger) |
| `BIODATA_DRAFT`          | `true` in dev, `false` in builds | Show or hide the "To add" markers                        |
| `BIODATA_ALLOW_INDEXING` | `false`                          | Let search engines index the page                        |
| `BIODATA_PREPARED_ON`    | current month                    | Date printed on the PDF cover, e.g. `"January 2027"`     |

**Privacy defaults:** the page sends `noindex` and `robots.txt` disallows crawling, because a biodata is shared by link rather than advertised. There is no analytics, tracking, API, database or form. The site is fully static.

## Project structure

```
src/
  data/         biodata.ts (content) · sections.ts (order, titles) · types.ts
  lib/          biodata-view.ts: resolves pending fields and visible sections for web + PDF
  config/       site.ts (env-driven settings) · assets.ts (public asset paths)
  components/
    shared/     Monogram, KanthaRule: plain SVG used by both website and PDF
    site/       header, hero, contents, portrait, detail rows, download button
    sections/   one component per biodata section
    motion/     Reveal, MotionProvider (honours prefers-reduced-motion)
  pdf/          BiodataDocument + styles.ts (print design system) · OgCard · generate.ts
  fonts/        self-hosted Cormorant Garamond, Instrument Sans, Tiro Bangla, Noto Serif Bengali (SIL OFL)
scripts/        generate-assets.tsx
tests/          view-model, PDF and end-to-end tests; fixtures/ holds a fictional sample biodata
```

## Design notes

- **Visual identity, "Folio":** warm paper, deep ink, forest green and a quiet bronze. Cormorant Garamond for display, Instrument Sans for labels, Tiro Bangla for Bangla.
- **Cultural details:** dividers drawn as a running stitch after nakshi kantha embroidery; an arched portrait frame; every section titled in English and Bangla.
- **Biodata conventions kept:** "Label : Value" detail tables, conventional section order (personal → family → education → profession → interests → partner preferences → contact) and a modest treatment of profession.
- **PDF:** an invitation-style cover with an inset double frame, running heads, page numbers as "02 / 05", rows that never split across pages, and headings kept with their content.
