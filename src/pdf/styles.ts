/**
 * Print design system for the PDF. Units are millimetres and points; the page
 * is A4. Independent of the website's Tailwind styles by design.
 */

const css = String.raw;

/** Escapes a value for use inside a CSS string literal. */
const cssString = (s: string) => `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, " ")}"`;

export interface PrintStyleOptions {
  runningName: string;
}

export function printStyles({ runningName }: PrintStyleOptions): string {
  return css`
    :root {
      --paper: #fffdf8;
      --ivory: #f3ede1;
      --ink: #1c1b18;
      --ink-soft: #46433c;
      --muted: #625b4f;
      --forest: #26332a;
      --olive: #5c6646;
      --bronze: #9a7646;
      --champagne: #dccaa6;
      --line: rgba(28, 27, 24, 0.16);
      --line-strong: rgba(28, 27, 24, 0.34);
      --serif: "Cormorant", "TiroBangla", Georgia, serif;
      --sans: "Instrument", "NotoSerifBengali", system-ui, sans-serif;
      --bangla: "TiroBangla", "NotoSerifBengali", serif;
    }

    /* ── Pages ───────────────────────────────────────────────── */

    @page {
      size: A4;
      margin: 22mm 20mm 20mm 20mm;
      background: #fffdf8;

      @top-left {
        content: "MARRIAGE BIODATA";
        font-family: "Instrument", sans-serif;
        font-size: 7.5pt;
        letter-spacing: 0.24em;
        color: #736c5f;
        vertical-align: bottom;
        padding-bottom: 5mm;
      }
      @top-right {
        content: "বিবাহ বায়োডাটা";
        font-family: "TiroBangla", serif;
        font-size: 9.5pt;
        color: #5c6646;
        vertical-align: bottom;
        padding-bottom: 5mm;
      }
      @bottom-left {
        content: ${cssString(runningName)};
        font-family: "Cormorant", serif;
        font-style: italic;
        font-size: 11pt;
        color: #46433c;
        vertical-align: top;
        padding-top: 5mm;
      }
      @bottom-right {
        content: counter(page, decimal-leading-zero) "  /  " counter(pages, decimal-leading-zero);
        font-family: "Instrument", sans-serif;
        font-size: 8pt;
        letter-spacing: 0.14em;
        color: #9a7646;
        vertical-align: top;
        padding-top: 5mm;
      }
    }

    @page cover {
      margin: 0;
      @top-left {
        content: none;
      }
      @top-right {
        content: none;
      }
      @bottom-left {
        content: none;
      }
      @bottom-right {
        content: none;
      }
    }

    /* ── Base ────────────────────────────────────────────────── */

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    body {
      background: var(--paper);
      color: var(--ink);
      font-family: var(--sans);
      font-size: 11pt;
      line-height: 1.5;
      font-kerning: normal;
      text-rendering: geometricPrecision;
      orphans: 3;
      widows: 3;
    }

    [lang="bn"] {
      font-family: var(--bangla);
    }

    .eyebrow {
      font-family: var(--sans);
      font-size: 8pt;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
    }

    .keep {
      break-inside: avoid;
    }
    .nowrap {
      white-space: nowrap;
    }
    .italic {
      font-style: italic;
    }

    .pending {
      display: inline-block;
      border: 0.6pt dashed var(--bronze);
      padding: 0.3mm 1.6mm;
      font-family: var(--sans);
      font-size: 8.5pt;
      font-style: normal;
      color: var(--bronze);
      letter-spacing: 0;
      text-transform: none;
    }

    /* ── Cover ───────────────────────────────────────────────── */

    .cover {
      page: cover;
      width: 210mm;
      height: 297mm;
      padding: 11mm;
      background: var(--paper);
      break-after: page;
      overflow: hidden;
    }

    .cover-frame {
      height: 100%;
      border: 0.75pt solid var(--bronze);
      padding: 2.2mm;
    }

    .cover-inner {
      position: relative;
      height: 100%;
      border: 0.4pt solid rgba(154, 118, 70, 0.55);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 13mm 20mm 10mm;
    }

    .cover-masthead {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.2mm;
    }
    .cover-masthead .eyebrow {
      color: var(--ink);
      font-size: 8.5pt;
      letter-spacing: 0.34em;
    }
    .cover-masthead-bn {
      font-size: 12pt;
      color: var(--olive);
      line-height: 1.3;
    }

    .cover-portrait {
      position: relative;
      width: 70mm;
      height: 87.5mm;
      margin: 10mm auto 0;
    }
    .cover-portrait-frame {
      position: absolute;
      inset: 0;
      transform: translate(3mm, 3mm);
      border: 0.6pt solid rgba(154, 118, 70, 0.7);
      border-radius: 35mm 35mm 0 0;
    }
    .cover-portrait-arch {
      position: absolute;
      inset: 0;
      border-radius: 35mm 35mm 0 0;
      overflow: hidden;
      background: var(--ivory);
    }
    .cover-portrait-arch img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .cover-plate {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .cover-plate-lines {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .cover-plate svg:not(.cover-plate-lines) {
      position: relative;
    }

    .cover-name {
      margin-top: 11mm;
      font-family: var(--serif);
      font-weight: 400;
      font-size: 40pt;
      line-height: 1;
      letter-spacing: -0.01em;
      color: var(--ink);
    }
    .cover-name-bn {
      margin-top: 3mm;
      font-size: 18pt;
      line-height: 1.35;
      color: var(--forest);
    }
    .cover-role {
      color: var(--ink-soft);
    }
    .cover-role .sep {
      color: var(--bronze);
      padding: 0 1.5mm;
    }

    .cover-intro {
      margin-top: 5.5mm;
      max-width: 128mm;
      font-family: var(--serif);
      font-style: italic;
      font-size: 14pt;
      line-height: 1.5;
      color: var(--ink-soft);
    }

    .cover-facts {
      margin-top: auto;
      width: 100%;
      display: flex;
      border-top: 0.5pt solid var(--line-strong);
      border-bottom: 0.5pt solid var(--line-strong);
    }
    .cover-facts > div {
      flex: 1;
      padding: 3.6mm 2mm 3.4mm;
    }
    .cover-facts > div + div {
      border-left: 0.5pt solid var(--line);
    }
    .cover-facts dt {
      font-size: 7.5pt;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .cover-facts dd {
      margin-top: 1.2mm;
      font-family: var(--serif);
      font-variant-numeric: lining-nums;
      font-size: 13pt;
      line-height: 1.2;
      color: var(--ink);
    }

    .cover-date {
      margin-top: 5mm;
      font-family: var(--serif);
      font-style: italic;
      font-size: 10.5pt;
      color: var(--muted);
    }

    /* ── Sections ────────────────────────────────────────────── */

    .section {
      margin-bottom: 8mm;
    }
    .section:last-child {
      margin-bottom: 0;
    }

    .section-head {
      display: flex;
      align-items: baseline;
      gap: 4mm;
      padding-bottom: 2.6mm;
      margin-bottom: 4.5mm;
      border-bottom: 0.75pt solid var(--ink);
      break-after: avoid;
      break-inside: avoid;
    }
    .section-number {
      font-family: var(--serif);
      font-style: italic;
      font-weight: 300;
      font-size: 20pt;
      line-height: 1;
      color: var(--bronze);
    }
    .section-title {
      font-family: var(--serif);
      font-weight: 400;
      font-size: 21pt;
      line-height: 1.05;
      color: var(--ink);
    }
    .section-title-bn {
      margin-left: auto;
      font-size: 12pt;
      color: var(--olive);
    }

    .lead {
      /* A long paragraph may continue on the next page, but never leaves a
         line or two stranded on either side. */
      orphans: 3;
      widows: 3;
      font-family: var(--serif);
      font-size: 14.5pt;
      line-height: 1.5;
      color: var(--ink-soft);
      margin-bottom: 5mm;
    }

    .subhead {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 2.4mm;
      font-family: var(--sans);
      font-size: 8pt;
      font-weight: 600;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--ink);
      break-after: avoid;
    }
    .subhead [lang="bn"] {
      font-size: 10pt;
      font-weight: 400;
      letter-spacing: 0;
      text-transform: none;
      color: var(--olive);
    }

    .group {
      margin-bottom: 6mm;
    }
    .rows + .group {
      margin-top: 6mm;
    }
    .group + .rows {
      margin-top: 2mm;
    }

    /* Label : Value table, the classic biodata form, typeset. */
    .rows {
      width: 100%;
      border-collapse: collapse;
      border-top: 0.5pt solid var(--line-strong);
    }
    .rows tr {
      break-inside: avoid;
    }
    .rows th,
    .rows td {
      padding: 1.6mm 0 1.5mm;
      border-bottom: 0.5pt solid var(--line);
      vertical-align: baseline;
      text-align: left;
    }
    .rows th {
      width: 58mm;
      padding-right: 6mm;
      font-weight: 400;
    }
    .rows .label {
      display: block;
      font-size: 7.8pt;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--muted);
      line-height: 1.5;
    }
    .rows .label-bn {
      display: block;
      margin-top: 0.4mm;
      font-size: 9.5pt;
      line-height: 1.3;
      color: var(--muted);
    }
    .rows td {
      font-family: var(--serif);
      font-variant-numeric: lining-nums;
      font-size: 14pt;
      line-height: 1.3;
      color: var(--ink);
    }
    .rows .value-bn {
      display: block;
      margin-top: 0.6mm;
      font-family: var(--bangla);
      font-size: 12pt;
      color: var(--ink-soft);
    }

    /* People: parents, siblings, contacts. Block columns break cleanly in Chrome. */
    .people {
      display: flex;
      flex-wrap: wrap;
      gap: 4mm 10mm;
    }
    .person,
    .contact {
      flex: 1 1 70mm;
      border-top: 0.5pt solid var(--line-strong);
      padding-top: 2.6mm;
    }
    .person-relation {
      font-size: 7.8pt;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .person-relation [lang="bn"] {
      font-size: 9.5pt;
      letter-spacing: 0;
      text-transform: none;
      color: var(--olive);
    }
    .person-name {
      margin-top: 1.4mm;
      font-family: var(--serif);
      font-size: 16.5pt;
      line-height: 1.2;
    }
    .person-detail {
      margin-top: 0.8mm;
      font-size: 11pt;
      color: var(--ink-soft);
    }
    .person-note {
      font-family: var(--serif);
      font-style: italic;
      font-size: 12pt;
      color: var(--muted);
    }

    .education .edu-year {
      width: 30mm;
      font-family: var(--serif);
      font-weight: 300;
      font-variant-numeric: lining-nums;
      font-size: 18pt;
      line-height: 1;
      color: var(--bronze);
    }
    .edu-title {
      font-size: 15.5pt;
      line-height: 1.2;
    }
    .edu-subject {
      font-style: italic;
      font-size: 13pt;
      color: var(--ink-soft);
    }
    .edu-institution {
      margin-top: 0.8mm;
      font-family: var(--sans);
      font-size: 8pt;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .edu-result {
      font-family: var(--sans);
      font-size: 10.5pt;
      color: var(--ink-soft);
    }

    .plain-list {
      list-style: none;
      border-top: 0.5pt solid var(--line);
    }
    .plain-list li {
      padding: 2mm 0;
      border-bottom: 0.5pt solid var(--line);
      font-family: var(--serif);
      font-size: 13.5pt;
    }

    .interests {
      font-family: var(--serif);
      font-style: italic;
      font-size: 16pt;
      line-height: 1.5;
    }
    .interests .dot {
      font-style: normal;
      font-size: 6pt;
      color: var(--bronze);
      vertical-align: middle;
      padding: 0 1.5mm;
    }

    .letter {
      /* One sheet: the letter is never split across pages. */
      break-inside: avoid;
      padding: 7mm 9mm 8mm;
      background: #faf6ec;
      border: 0.5pt solid var(--line);
    }
    .letter-salutation {
      font-family: var(--serif);
      font-style: italic;
      font-size: 15pt;
      color: var(--ink);
      margin-bottom: 4mm;
    }
    .letter-paragraph {
      font-family: var(--serif);
      font-size: 13.5pt;
      line-height: 1.55;
      color: var(--ink-soft);
      margin-bottom: 3mm;
      orphans: 3;
      widows: 3;
    }
    .letter-closing {
      margin-top: 6mm;
      font-family: var(--serif);
      font-style: italic;
      font-size: 13.5pt;
      color: var(--muted);
      break-after: avoid;
    }
    .letter-signature {
      font-family: var(--serif);
      font-style: italic;
      font-size: 20pt;
      color: var(--forest);
    }
    .values {
      list-style: none;
      counter-reset: value;
      border-top: 0.5pt solid var(--line);
    }
    .values li {
      counter-increment: value;
      display: flex;
      gap: 4mm;
      padding: 2mm 0;
      border-bottom: 0.5pt solid var(--line);
      font-family: var(--serif);
      font-size: 13.5pt;
      break-inside: avoid;
    }
    .values li::before {
      content: counter(value, lower-roman) ".";
      flex: none;
      width: 7mm;
      font-style: italic;
      color: var(--bronze);
    }

    /* ── Closing ─────────────────────────────────────────────── */

    .closing {
      padding-top: 0;
    }
    .closing-message {
      font-family: var(--serif);
      font-size: 14pt;
      line-height: 1.45;
      color: var(--ink-soft);
      max-width: 160mm;
    }
    /* Three to a row: uncles and similar groups read as one generation. */
    .people.trio {
      gap: 4mm 7mm;
    }
    .people.trio .person {
      flex: 1 1 44mm;
    }
    .group-note {
      margin: -1mm 0 3mm;
      font-family: var(--serif);
      font-style: italic;
      font-size: 12.5pt;
      color: var(--muted);
    }
    .contacts {
      margin-top: 6mm;
    }
    .contact-line {
      display: flex;
      align-items: center;
      gap: 2.2mm;
      margin-top: 1.6mm;
      font-family: var(--serif);
      font-variant-numeric: lining-nums;
      font-size: 13.5pt;
    }
    .contact-line a.contact-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 6.4mm;
      height: 6.4mm;
      border: 0.5pt solid var(--line-strong);
      border-radius: 50%;
      color: var(--bronze);
    }
    .contact-action svg {
      width: 3.6mm;
      height: 3.6mm;
    }
    .fallback-note {
      margin-top: 4mm;
      padding-top: 3mm;
      border-top: 0.5pt solid var(--line);
      max-width: 120mm;
      font-size: 10.5pt;
      color: var(--muted);
    }
    .signoff {
      margin-top: 6mm;
      text-align: center;
      break-inside: avoid;
    }
    .signoff-text {
      font-family: var(--serif);
      font-style: italic;
      font-size: 15pt;
      color: var(--ink);
    }

    /* Reading text: Cormorant's regular weight is hairline-thin once a page
       is shrunk onto a phone screen, so body copy is set a step heavier. */
    .cover-intro,
    .lead,
    .rows td,
    .person-note,
    .plain-list li,
    .interests,
    .values li,
    .closing-message,
    .contact-line,
    .group-note {
      font-weight: 500;
    }
  `;
}

export interface FontSources {
  cormorantNormal: string;
  cormorantItalic: string;
  instrumentNormal: string;
  instrumentItalic: string;
  tiroBangla: string;
  notoBengali: string;
}

/** @font-face rules with the fonts inlined, so the print is self-contained. */
export function fontFaces(f: FontSources): string {
  const face = (family: string, src: string, style: string, weight: string) =>
    `@font-face{font-family:"${family}";src:url(${src}) format("woff2");font-style:${style};font-weight:${weight};font-display:block;}`;
  return [
    face("Cormorant", f.cormorantNormal, "normal", "300 700"),
    face("Cormorant", f.cormorantItalic, "italic", "300 700"),
    face("Instrument", f.instrumentNormal, "normal", "400 700"),
    face("Instrument", f.instrumentItalic, "italic", "400 700"),
    face("TiroBangla", f.tiroBangla, "normal", "400"),
    face("NotoSerifBengali", f.notoBengali, "normal", "100 900"),
  ].join("\n");
}
