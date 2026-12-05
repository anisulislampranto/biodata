import type { BiodataView, SectionContent, VisibleSection } from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";
import { DetailRows } from "@/components/site/DetailRows";
import { Portrait } from "@/components/site/Portrait";
import { SectionFrame } from "@/components/site/SectionFrame";

export function PersonalSection({
  section,
  content,
  portrait,
  identity,
  draft,
}: {
  section: VisibleSection;
  content: SectionContent["personal"];
  portrait: BiodataView["portrait"];
  identity: BiodataView["identity"];
  draft: boolean;
}) {
  return (
    <SectionFrame
      section={section}
      aside={
        <Reveal>
          {/* The portrait: an arch with an offset hairline frame. */}
          <figure className="relative mx-auto w-[min(72vw,19rem)] -translate-x-1.5 lg:mx-0 lg:w-full lg:max-w-[19rem] lg:translate-x-0">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full border border-bronze/55"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-paper-deep">
              <Portrait
                portrait={portrait}
                monogram={identity.monogram}
                name={identity.name.en}
                draft={draft}
                sizes="(min-width: 1024px) 19rem, 72vw"
              />
            </div>
          </figure>
        </Reveal>
      }
    >
      <Reveal>
        <DetailRows rows={content.rows} />
      </Reveal>
    </SectionFrame>
  );
}
