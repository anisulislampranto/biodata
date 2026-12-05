"use client";

import { Palette, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MONOGRAM_STYLES, type MonogramStyle } from "@/components/shared/Monogram";

/*
 * Design exploration, shown on the local preview only (never published).
 * Switches the whole page's theme and the monogram frame by setting
 * data-theme / data-mono on <html>; the choice is remembered in this browser.
 */

const THEMES = [
  { id: "folio", name: "Folio", note: "Ivory, forest, bronze", swatch: ["#f4efe5", "#26332a", "#9a7646"] },
  { id: "nakshi", name: "Nakshi", note: "Wedding-card maroon & gold", swatch: ["#f7eee5", "#6c1d2a", "#b07f38"] },
  { id: "moonlit", name: "Moonlit", note: "Night blue & moon gold", swatch: ["#0f1521", "#eadbb6", "#d2ad6d"] },
  { id: "modern", name: "Modern", note: "Clean white, sans, teal", swatch: ["#fafaf8", "#17403a", "#c4603a"] },
] as const;
type ThemeId = (typeof THEMES)[number]["id"];

const MONO_NAMES: Record<MonogramStyle, string> = {
  ring: "Ring",
  arch: "Arch",
  seal: "Seal",
  kantha: "Kantha",
  solid: "Solid",
};

const KEY = "biodata-design";

function apply(theme: ThemeId, mono: MonogramStyle) {
  const html = document.documentElement;
  if (theme === "folio") delete html.dataset.theme;
  else html.dataset.theme = theme;
  html.dataset.mono = mono;
}

function readSaved(): { theme: ThemeId; mono: MonogramStyle } {
  const fallback = { theme: "folio" as ThemeId, mono: "ring" as MonogramStyle };
  if (typeof window === "undefined") return fallback;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") as { theme?: ThemeId; mono?: MonogramStyle };
    return {
      theme: THEMES.some((x) => x.id === saved.theme) ? saved.theme! : fallback.theme,
      mono: MONOGRAM_STYLES.includes(saved.mono as MonogramStyle) ? saved.mono! : fallback.mono,
    };
  } catch {
    return fallback; // a corrupt saved value
  }
}

export function DesignSwitcher() {
  const [open, setOpen] = useState(false);
  // The panel starts closed, so server and client render the same markup.
  const [theme, setTheme] = useState<ThemeId>(() => readSaved().theme);
  const [mono, setMono] = useState<MonogramStyle>(() => readSaved().mono);

  // Re-apply the remembered choice to <html> after load.
  useEffect(() => apply(theme, mono), []); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (t: ThemeId, m: MonogramStyle) => {
    setTheme(t);
    setMono(m);
    apply(t, m);
    localStorage.setItem(KEY, JSON.stringify({ theme: t, mono: m }));
  };

  return (
    <div className="fixed right-4 bottom-4 z-[60] font-sans text-[13px] text-[#1c1b18] max-sm:bottom-24">
      {open ? (
        <div className="w-[17.5rem] rounded-lg border border-black/10 bg-white p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">Design preview</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close design preview"
              className="rounded p-1 hover:bg-black/5"
            >
              <X className="size-4" />
            </button>
          </div>

          <p className="mb-2 text-[11px] text-black/55">Whole page</p>
          <div className="grid grid-cols-2 gap-2">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => choose(t.id, mono)}
                aria-pressed={theme === t.id}
                className={`rounded-md border p-2 text-left transition-colors ${theme === t.id ? "border-black bg-black/[0.03]" : "border-black/10 hover:border-black/40"}`}
              >
                <span className="mb-1.5 flex gap-1" aria-hidden>
                  {t.swatch.map((c) => (
                    <span key={c} className="size-3.5 rounded-full border border-black/10" style={{ background: c }} />
                  ))}
                </span>
                <span className="block font-medium">{t.name}</span>
                <span className="block text-[11px] leading-snug text-black/55">{t.note}</span>
              </button>
            ))}
          </div>

          <p className="mt-4 mb-2 text-[11px] text-black/55">আ monogram</p>
          <div className="flex flex-wrap gap-1.5">
            {MONOGRAM_STYLES.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => choose(theme, m)}
                aria-pressed={mono === m}
                className={`rounded-full border px-3 py-1 transition-colors ${mono === m ? "border-black bg-black text-white" : "border-black/15 hover:border-black/50"}`}
              >
                {MONO_NAMES[m]}
              </button>
            ))}
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-black/50">
            Preview only: the published site and the PDF keep the current design until you pick one.
          </p>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 font-medium shadow-lg hover:shadow-xl"
        >
          <Palette className="size-4" />
          Designs
        </button>
      )}
    </div>
  );
}
