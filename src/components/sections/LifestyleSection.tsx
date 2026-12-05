import { Fragment } from "react";
import type { SectionContent, VisibleSection } from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";
import { DetailRows } from "@/components/site/DetailRows";
import { SectionFrame } from "@/components/site/SectionFrame";
import { Lead, ListSlot, Stack, SubHeading } from "./primitives";

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];

export function LifestyleSection({
  section,
  content,
}: {
  section: VisibleSection;
  content: SectionContent["lifestyle"];
}) {
  return (
    <SectionFrame section={section}>
      <Stack>
        <Lead slot={content.about} />

        {content.interests && (
          <Reveal>
            <SubHeading bn="শখ ও আগ্রহ">Interests</SubHeading>
            <ListSlot
              slot={content.interests}
              render={(items) => (
                <p className="border-t border-line pt-6 font-display text-[1.75rem] leading-[1.5] text-ink italic sm:text-[2.25rem]">
                  {items.map((item, i) => (
                    <Fragment key={item}>
                      {i > 0 && (
                        <>
                          {" "}
                          <span aria-hidden className="mx-2 align-middle text-[0.5em] text-bronze not-italic">
                            ◆
                          </span>{" "}
                        </>
                      )}
                      <span className="whitespace-nowrap">{item}</span>
                    </Fragment>
                  ))}
                </p>
              )}
            />
          </Reveal>
        )}

        {content.values && (
          <Reveal>
            <SubHeading bn="মূল্যবোধ">Values</SubHeading>
            <ListSlot
              slot={content.values}
              render={(items) => (
                <ol className="border-t border-line">
                  {items.map((item, i) => (
                    <li
                      key={item}
                      className="grid grid-cols-[2.5rem_1fr] items-baseline border-b border-line py-5 sm:grid-cols-[3.5rem_1fr]"
                    >
                      <span className="font-display text-lg text-bronze italic">{ROMAN[i] ?? i + 1}.</span>
                      <span className="font-display text-[1.375rem] leading-snug text-ink sm:text-[1.5rem]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            />
          </Reveal>
        )}

        {content.rows.length > 0 && (
          <Reveal>
            <DetailRows rows={content.rows} />
          </Reveal>
        )}
      </Stack>
    </SectionFrame>
  );
}
