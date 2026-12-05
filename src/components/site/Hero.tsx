"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { BiodataView } from "@/lib/biodata-view";
import { KanthaRule } from "@/components/shared/KanthaRule";
import { DownloadButton } from "./DownloadButton";

const EASE = [0.22, 1, 0.36, 1] as const;

interface HeroProps {
  identity: BiodataView["identity"];
  keyFacts: BiodataView["keyFacts"];
  firstSectionId: string;
  pdfFileName: string;
}

/** A line of display type that rises out of a mask. */
function MaskLine({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className={`inline-block overflow-hidden pb-[0.08em] align-bottom ${className ?? ""}`}>
      <m.span
        className="inline-block"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.25, delay, ease: EASE }}
      >
        {children}
      </m.span>
    </span>
  );
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: EASE },
});

/**
 * The title page: a centred, type-led composition in the manner of the PDF
 * cover. Name, then who and where, the introduction, and the key facts.
 */
export function Hero({ identity, keyFacts, firstSectionId, pdfFileName }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const glyphY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const [first, ...rest] = identity.name.en.split(" ");

  return (
    <section ref={ref} id="top" aria-label="Introduction" className="relative isolate overflow-hidden">
      {/* Oversized Bangla initial, barely there, drifting slower than the page. */}
      <m.div
        aria-hidden
        style={{ y: glyphY }}
        className="pointer-events-none absolute top-[8vh] left-1/2 -z-10 -translate-x-1/2 font-bangla text-[110vw] leading-none text-ink/[0.02] select-none lg:text-[52vw]"
      >
        {identity.monogram}
      </m.div>

      <div className="mx-auto flex min-h-[100svh] max-w-[88rem] flex-col px-5 pt-24 pb-14 sm:px-8 sm:pt-28 lg:px-12 lg:pt-28 lg:pb-12">
        {/* Masthead: names the document before anything else. */}
        <m.div
          {...fadeUp(0.1)}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line-strong pb-3"
        >
          <p className="flex items-baseline gap-3">
            <span className="eyebrow text-ink">Marriage Biodata</span>
            <span aria-hidden className="text-bronze">
              ·
            </span>
            <span lang="bn" className="font-bangla text-[0.9375rem] text-olive">
              বিবাহ বায়োডাটা
            </span>
          </p>
          <p className="eyebrow hidden text-ink-muted sm:block">{identity.location}</p>
        </m.div>

        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center lg:py-8">
          <h1 className="font-display leading-[0.9] font-light tracking-[-0.025em] text-ink">
            <span className="sr-only">{identity.name.en}</span>
            <span aria-hidden className="block text-[clamp(4rem,21vw,7.5rem)] lg:text-[clamp(6.5rem,8.6vw,9rem)]">
              <MaskLine delay={0.25}>{first}</MaskLine>{" "}
              <MaskLine delay={0.4} className="italic">
                {rest.join(" ")}
              </MaskLine>
            </span>
          </h1>

          <m.p
            {...fadeUp(0.7)}
            lang="bn"
            className="mt-4 font-bangla text-[1.75rem] leading-tight text-forest sm:mt-5 sm:text-[2.25rem]"
          >
            {identity.name.bn}
          </m.p>

          <m.div {...fadeUp(0.85)} className="mt-7 flex w-full flex-col items-center">
            <KanthaRule className="w-full max-w-[18rem] text-bronze/70" />
            <p className="eyebrow mt-5 flex flex-wrap justify-center gap-x-3 gap-y-1 text-ink-muted">
              <span className="whitespace-nowrap">{identity.profession}</span>
              <span aria-hidden className="hidden text-bronze sm:inline">
                ·
              </span>
              <span className="whitespace-nowrap">{identity.location}</span>
            </p>
          </m.div>

          <m.p
            {...fadeUp(1)}
            className="mt-7 max-w-[46rem] font-display text-[1.3125rem] leading-[1.5] text-ink-soft italic sm:text-[1.5rem]"
          >
            {identity.introduction}
          </m.p>

          {keyFacts.length > 0 && (
            <m.dl
              {...fadeUp(1.15)}
              className="mt-10 grid w-full max-w-[52rem] grid-cols-2 border-y border-line-strong sm:grid-cols-4 lg:mt-8"
            >
              {keyFacts.map((f, i) => (
                <div
                  key={f.label}
                  className={`px-3 py-5 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
                >
                  <dt className="eyebrow text-[0.625rem] text-ink-muted">{f.label}</dt>
                  <dd className="figures mt-2 font-display text-lg leading-snug text-ink">{f.value}</dd>
                </div>
              ))}
            </m.dl>
          )}

          <m.div
            {...fadeUp(1.3)}
            className="mt-10 flex w-full flex-col items-center gap-5 sm:w-auto sm:flex-row sm:gap-8 lg:mt-8"
          >
            <DownloadButton fileName={pdfFileName} variant="solid" size="lg" className="w-full sm:w-auto" />
            <a
              href={`#${firstSectionId}`}
              className="eyebrow border-b border-ink/30 pb-1 text-ink transition-colors hover:border-bronze hover:text-bronze"
            >
              Read the biodata
            </a>
          </m.div>
        </div>
      </div>
    </section>
  );
}
