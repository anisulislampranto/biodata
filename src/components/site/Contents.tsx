import type { VisibleSection } from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";

/**
 * A magazine-style table of contents after the cover. It tells a family at a
 * glance what this biodata covers, and doubles as navigation.
 */
export function Contents({ sections }: { sections: readonly VisibleSection[] }) {
  return (
    <nav aria-label="Contents" className="mx-auto max-w-[88rem] px-5 pb-14 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
      <Reveal>
        <div className="flex items-baseline justify-between border-t border-line-strong pt-4">
          <p className="eyebrow text-ink">In this biodata</p>
          <p lang="bn" className="font-bangla text-sm text-olive">
            সূচিপত্র
          </p>
        </div>
        <ol className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 xl:gap-x-5">
          {sections.map((s) => (
            <li key={s.id} className="border-b border-line sm:border-t sm:border-b-0">
              <a
                href={`#${s.id}`}
                className="group flex h-full items-baseline gap-4 py-3.5 sm:flex-col sm:gap-5 sm:pt-5 sm:pb-8"
              >
                <span className="font-display text-xl text-bronze italic transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:-translate-y-0.5">
                  {s.number}
                </span>
                <span className="flex flex-1 flex-col gap-1">
                  <span className="font-display text-[1.375rem] leading-tight text-ink decoration-bronze/60 decoration-1 underline-offset-[6px] group-hover:underline">
                    {s.title}
                  </span>
                  <span lang="bn" className="font-bangla text-[0.8125rem] text-ink-muted">
                    {s.titleBn}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </Reveal>
    </nav>
  );
}
