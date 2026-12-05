import type { SectionContent, VisibleSection } from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";
import { DetailRows } from "@/components/site/DetailRows";
import { SectionFrame } from "@/components/site/SectionFrame";
import { Lead, Stack } from "./primitives";

export function ProfessionSection({
  section,
  content,
}: {
  section: VisibleSection;
  content: SectionContent["profession"];
}) {
  return (
    <SectionFrame section={section}>
      <Stack>
        <Lead slot={content.summary} />
        {content.rows.length > 0 && (
          <Reveal>
            <DetailRows rows={content.rows} />
          </Reveal>
        )}
      </Stack>
    </SectionFrame>
  );
}
