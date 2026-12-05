import type { PersonView, SectionContent, VisibleSection } from "@/lib/biodata-view";
import { isPending } from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";
import { DetailRows } from "@/components/site/DetailRows";
import { SectionFrame } from "@/components/site/SectionFrame";
import { PendingMark, SlotText } from "@/components/site/SlotText";
import { Lead, Stack, SubHeading } from "./primitives";

function Person({ person, large }: { person: PersonView; large?: boolean }) {
  return (
    <div className="border-t border-line-strong pt-5">
      <p className="flex items-baseline gap-3">
        <span className="eyebrow text-ink-muted">{person.relation}</span>
        {person.relationBn && (
          <span lang="bn" className="font-bangla text-sm text-olive">
            {person.relationBn}
          </span>
        )}
      </p>
      {person.name && (
        <p
          className={`mt-3 font-display leading-tight text-ink ${large ? "text-[2rem] sm:text-[2.375rem]" : "text-[1.625rem]"}`}
        >
          <SlotText slot={person.name} />
        </p>
      )}
      {person.occupation && (
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
          <SlotText slot={person.occupation} />
        </p>
      )}
      {person.note && (
        <p className="mt-1 font-display text-lg text-ink-muted italic">
          <SlotText slot={person.note} />
        </p>
      )}
    </div>
  );
}

export function FamilySection({ section, content }: { section: VisibleSection; content: SectionContent["family"] }) {
  const { summary, parents, siblings, relatives, rows } = content;
  return (
    <SectionFrame section={section}>
      <Stack>
        <Lead slot={summary} />

        {parents.length > 0 && (
          <Reveal>
            <SubHeading bn="পিতা-মাতা">Parents</SubHeading>
            <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
              {parents.map((p) => (
                <Person key={p.relation} person={p} large />
              ))}
            </div>
          </Reveal>
        )}

        {siblings && (
          <Reveal>
            <SubHeading bn={content.siblingsHeading.bn}>{content.siblingsHeading.en}</SubHeading>
            {isPending(siblings) ? (
              <PendingMark label={siblings.label} />
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-12">
                {siblings.map((s, i) => (
                  <Person key={`${s.relation}-${i}`} person={s} />
                ))}
              </div>
            )}
          </Reveal>
        )}

        {relatives.map((g) => (
          <Reveal key={g.title}>
            <SubHeading bn={g.titleBn ?? undefined}>{g.title}</SubHeading>
            {g.note && (
              <p className="-mt-2 mb-8 font-display text-lg text-ink-muted italic">
                <SlotText slot={g.note} />
              </p>
            )}
            <div
              className={`grid gap-8 sm:grid-cols-2 sm:gap-12 ${g.members.length === 3 ? "lg:grid-cols-3 lg:gap-10" : ""}`}
            >
              {g.members.map((m, i) => (
                <Person key={`${m.relation}-${i}`} person={m} />
              ))}
            </div>
          </Reveal>
        ))}

        {rows.length > 0 && (
          <Reveal>
            <DetailRows rows={rows} />
          </Reveal>
        )}
      </Stack>
    </SectionFrame>
  );
}
