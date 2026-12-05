import type { SectionContent, VisibleSection } from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";
import { KanthaRule } from "@/components/shared/KanthaRule";
import { SectionFrame } from "@/components/site/SectionFrame";
import { SlotText } from "@/components/site/SlotText";
import { ListSlot } from "./primitives";

/** An open letter, set as a handwritten-feeling page on raised paper. */
export function LetterSection({ section, content }: { section: VisibleSection; content: SectionContent["letter"] }) {
  const { salutation, paragraphs, closing, signature } = content;
  return (
    <SectionFrame section={section}>
      <Reveal>
        <article className="relative border border-line bg-paper-raised px-6 py-10 shadow-[0_1px_0_rgb(28_27_24/0.04),0_24px_48px_-32px_rgb(28_27_24/0.25)] sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          {salutation && (
            <p className="font-display text-[1.625rem] leading-snug text-ink italic sm:text-[1.875rem]">
              <SlotText slot={salutation} />
            </p>
          )}
          <ListSlot
            slot={paragraphs}
            render={(xs) => (
              <div className="mt-7 flex flex-col gap-6 sm:mt-9">
                {xs.map((x) => (
                  <p
                    key={x}
                    className="font-display text-[1.25rem] leading-[1.65] text-ink-soft sm:text-[1.375rem] lg:text-[1.4375rem]"
                  >
                    {x}
                  </p>
                ))}
              </div>
            )}
          />
          {(closing || signature) && (
            <div className="mt-12 sm:mt-14">
              <KanthaRule plain className="w-24 text-bronze/60" />
              {closing && (
                <p className="mt-6 font-display text-[1.25rem] text-ink-muted italic sm:text-[1.375rem]">
                  <SlotText slot={closing} />
                </p>
              )}
              {signature && (
                <p className="mt-2 font-display text-[2.25rem] leading-tight text-forest italic sm:text-[2.75rem]">
                  <SlotText slot={signature} />
                </p>
              )}
            </div>
          )}
        </article>
      </Reveal>
    </SectionFrame>
  );
}
