import type { ReactNode } from "react";
import type { VisibleSection } from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";

interface SectionFrameProps {
  section: VisibleSection;
  children: ReactNode;
  /** Optional line beneath the title, e.g. a short framing sentence. */
  lede?: ReactNode;
  /** Optional content under the title in the folio column, e.g. the portrait. */
  aside?: ReactNode;
}

/**
 * Two-column editorial spread: a sticky folio column carrying the section
 * number and bilingual title, and a content column. Collapses to a stacked
 * header on small screens.
 */
export function SectionFrame({ section, children, lede, aside }: SectionFrameProps) {
  const headingId = `${section.id}-title`;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="relative mx-auto max-w-[88rem] px-5 outline-none sm:px-8 lg:px-12"
    >
      <div className="grid grid-cols-1 gap-x-12 border-t border-line-strong pt-10 pb-20 sm:pt-14 sm:pb-28 lg:grid-cols-12 lg:pb-36">
        <header className="mb-10 lg:col-span-4 lg:mb-0">
          <div className="lg:sticky lg:top-28">
            <Reveal y={16}>
              <div className="flex items-baseline gap-4 lg:block">
                <span className="font-display text-[2.75rem] leading-none font-light text-bronze italic lg:text-[4.5rem]">
                  {section.number}
                </span>
                <div className="lg:mt-6">
                  <h2
                    id={headingId}
                    className="font-display text-[2.25rem] leading-[1.02] font-normal tracking-[-0.01em] text-ink sm:text-[2.75rem] lg:text-[3.25rem]"
                  >
                    {section.title}
                  </h2>
                  <p lang="bn" className="mt-2 font-bangla text-[1.0625rem] text-olive lg:mt-3 lg:text-lg">
                    {section.titleBn}
                  </p>
                </div>
              </div>
              {lede && <div className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ink-muted">{lede}</div>}
            </Reveal>
            {aside && <div className="mt-10 lg:mt-12">{aside}</div>}
          </div>
        </header>
        <div className="lg:col-span-8 lg:pt-3">{children}</div>
      </div>
    </section>
  );
}
