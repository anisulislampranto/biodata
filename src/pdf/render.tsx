import { renderToStaticMarkup } from "react-dom/server";
import type { BiodataView } from "@/lib/biodata-view";
import { BiodataDocument } from "./BiodataDocument";
import { OgCard, ogStyles } from "./OgCard";
import { fontFaces, printStyles, type FontSources } from "./styles";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

interface RenderInput {
  view: BiodataView;
  fonts: FontSources;
  portraitSrc: string | null;
  preparedOn: string;
}

/** The complete, self-contained HTML for the printed biodata. */
export function renderDocumentHtml({ view, fonts, portraitSrc, preparedOn }: RenderInput): string {
  const body = renderToStaticMarkup(<BiodataDocument view={view} portraitSrc={portraitSrc} preparedOn={preparedOn} />);
  const title = `${view.identity.name.en} · Marriage Biodata`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<meta name="author" content="${escapeHtml(view.identity.name.en)}">
<meta name="subject" content="Marriage biodata">
<style>${fontFaces(fonts)}</style>
<style>${printStyles({ runningName: view.identity.name.en })}</style>
</head>
<body>${body}</body>
</html>`;
}

/** A square app icon: the English initial in the display serif, on forest green. */
export function renderIconHtml({ view, fonts, size }: { view: BiodataView; fonts: FontSources; size: number }): string {
  const radius = Math.round(size * 0.22);
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fontFaces(fonts)}
*{margin:0;padding:0}html,body{width:${size}px;height:${size}px;background:transparent}
div{width:${size}px;height:${size}px;border-radius:${radius}px;background:#26332a;color:#f4efe5;display:flex;align-items:center;justify-content:center;
font-family:"Cormorant",serif;font-weight:500;font-size:${Math.round(size * 0.66)}px;line-height:1;padding-bottom:${Math.round(size * 0.02)}px;box-sizing:border-box}
</style></head><body><div>${escapeHtml(view.identity.name.en.trim().charAt(0))}</div></body></html>`;
}

/** The HTML for the 1200×630 link-preview image. */
export function renderOgHtml({ view, fonts, portraitSrc }: Omit<RenderInput, "preparedOn">): string {
  const body = renderToStaticMarkup(<OgCard view={view} portraitSrc={portraitSrc} />);
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<style>${fontFaces(fonts)}</style><style>${ogStyles}</style></head><body>${body}</body></html>`;
}
