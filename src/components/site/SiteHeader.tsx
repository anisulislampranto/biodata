"use client";

import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { VisibleSection } from "@/lib/biodata-view";
import { Monogram } from "@/components/shared/Monogram";
import { DownloadButton } from "./DownloadButton";
import { useActiveSection, useScrolledPast } from "./useActiveSection";

interface SiteHeaderProps {
  name: string;
  monogram: string;
  sections: readonly VisibleSection[];
  pdfFileName: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteHeader({ name, monogram, sections, pdfFileName }: SiteHeaderProps) {
  const ids = useMemo(() => sections.map((s) => s.id), [sections]);
  const active = useActiveSection(ids);
  const scrolled = useScrolledPast(24);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    menuButton.current?.focus();
  }, []);

  // Navigating from the menu: release the scroll lock first, then scroll, so
  // the jump isn't swallowed while the panel animates away.
  const navigate = useCallback((id: string) => {
    setOpen(false);
    document.body.style.overflow = "";
    const target = document.getElementById(id);
    if (!target) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    target.focus({ preventScroll: true });
    history.pushState(null, "", `#${id}`);
  }, []);

  return (
    <>
      <a
        href={`#${sections[0]?.id ?? "top"}`}
        className="eyebrow fixed top-3 left-3 z-[60] -translate-y-24 bg-ink px-4 py-3 text-paper transition-transform focus:translate-y-0"
      >
        Skip to biodata
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-[var(--ease-editorial)] ${
          scrolled ? "border-b border-line bg-paper/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[4.5rem] lg:px-12">
          <a href="#top" className="flex items-center gap-3 text-ink" aria-label={`${name}: back to top`}>
            <Monogram letter={monogram} size={34} accent="var(--color-bronze)" switchable />
            <span className="font-display text-[1.25rem] leading-none tracking-[0.01em]">{name}</span>
          </a>

          <nav aria-label="Biodata sections" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {sections.map((s) => {
                const isActive = active === s.id;
                return (
                  <li key={s.id} className="relative">
                    <a
                      href={`#${s.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`eyebrow flex items-baseline gap-1.5 py-2 text-[0.625rem] transition-colors duration-500 ${
                        isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      <span className="font-display text-[0.8125rem] tracking-normal text-bronze normal-case italic">
                        {s.number}
                      </span>
                      {s.navLabel}
                    </a>
                    {isActive && (
                      <m.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-bronze"
                        transition={{ duration: 0.6, ease: EASE }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <DownloadButton fileName={pdfFileName} />
            </div>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="eyebrow flex h-11 items-center gap-2.5 px-1 text-ink xl:hidden"
            >
              <span>Contents</span>
              <Menu className="size-5" strokeWidth={1.25} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <MobileMenu
            sections={sections}
            active={active}
            onClose={close}
            onNavigate={navigate}
            name={name}
            monogram={monogram}
            pdfFileName={pdfFileName}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({
  sections,
  active,
  onClose,
  onNavigate,
  name,
  monogram,
  pdfFileName,
}: {
  sections: readonly VisibleSection[];
  active: string | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
  name: string;
  monogram: string;
  pdfFileName: string;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("button, a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      // Keep focus inside the dialog.
      const focusable = panel.current.querySelectorAll<HTMLElement>("a, button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <m.div
      ref={panel}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Biodata contents"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.75, ease: EASE }}
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-forest text-paper"
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-5 sm:px-8">
        <span className="flex items-center gap-3">
          <Monogram
            letter={monogram}
            size={34}
            accent="var(--color-champagne)"
            solidInk="var(--color-forest)"
            switchable
          />
          <span className="font-display text-[1.25rem] leading-none">{name}</span>
        </span>
        <button type="button" onClick={onClose} className="eyebrow flex h-11 items-center gap-2.5 px-1 text-champagne">
          Close
          <X className="size-5" strokeWidth={1.25} aria-hidden />
        </button>
      </div>

      <nav aria-label="Biodata sections" className="flex-1 px-5 pt-6 pb-8 sm:px-8">
        <p className="eyebrow mb-4 text-champagne/70">In this biodata</p>
        <ul className="border-t border-paper/15">
          {sections.map((s, i) => (
            <m.li
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.05, ease: EASE }}
              className="border-b border-paper/15"
            >
              <a
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(s.id);
                }}
                aria-current={active === s.id ? "location" : undefined}
                className="flex items-baseline gap-4 py-4"
              >
                <span className="w-7 font-display text-base text-champagne italic">{s.number}</span>
                <span className="flex-1 font-display text-[1.875rem] leading-none">{s.title}</span>
                <span lang="bn" className="hidden font-bangla text-sm text-paper/60 xs:inline">
                  {s.titleBn}
                </span>
              </a>
            </m.li>
          ))}
        </ul>
      </nav>

      <div className="shrink-0 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8">
        <DownloadButton
          fileName={pdfFileName}
          variant="light"
          size="lg"
          className="w-full"
          label="Download Biodata (PDF)"
        />
      </div>
    </m.div>
  );
}
