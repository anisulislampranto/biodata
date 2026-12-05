import type { SectionContent, VisibleSection } from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";
import { SectionFrame } from "@/components/site/SectionFrame";
import { SlotText } from "@/components/site/SlotText";
import { ListSlot, Stack, SubHeading } from "./primitives";

export function EducationSection({
  section,
  content,
}: {
  section: VisibleSection;
  content: SectionContent["education"];
}) {
  return (
    <SectionFrame section={section}>
      <Stack>
        {content.entries.length > 0 && (
          <ol className="border-t border-line-strong">
            {content.entries.map((e, i) => (
              <li key={i} className="border-b border-line">
                <Reveal
                  delay={i * 0.06}
                  className="grid grid-cols-[4.5rem_1fr] gap-x-5 py-7 sm:grid-cols-[7.5rem_1fr] sm:gap-x-8 sm:py-9"
                >
                  <p className="font-display text-[1.75rem] leading-none font-light text-bronze sm:text-[2.5rem]">
                    {e.year ? <SlotText slot={e.year} /> : <span aria-hidden>·</span>}
                  </p>
                  <div className="flex flex-col gap-2">
                    {e.qualification && (
                      <p className="font-display text-[1.625rem] leading-tight text-ink sm:text-[2rem]">
                        <SlotText slot={e.qualification} />
                      </p>
                    )}
                    {e.subject && (
                      <p className="font-display text-lg text-ink-soft italic">
                        <SlotText slot={e.subject} />
                      </p>
                    )}
                    {e.institution && (
                      <p className="eyebrow mt-1 leading-relaxed text-ink-muted">
                        <SlotText slot={e.institution} />
                      </p>
                    )}
                    {e.result && (
                      <p className="text-[0.9375rem] text-ink-soft">
                        <SlotText slot={e.result} />
                      </p>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        )}

        {content.additional && (
          <Reveal>
            <SubHeading bn="অতিরিক্ত সার্টিফিকেশন">Additional certifications</SubHeading>
            <ListSlot
              slot={content.additional}
              render={(items) => (
                <ul className="border-t border-line">
                  {items.map((item) => (
                    <li key={item} className="border-b border-line py-4 font-display text-xl text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            />
          </Reveal>
        )}
      </Stack>
    </SectionFrame>
  );
}
