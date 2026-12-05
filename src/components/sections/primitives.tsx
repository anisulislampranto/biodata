import type { ReactNode } from "react";
import type { Slot } from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";
import { PendingMark, SlotText } from "@/components/site/SlotText";

/** A lead paragraph set large in the display serif. */
export function Lead({ slot, className = "" }: { slot: Slot | null; className?: string }) {
  if (!slot) return null;
  return (
    <Reveal>
      <p
        className={`font-display text-[1.5rem] leading-[1.45] text-ink-soft sm:text-[1.75rem] lg:text-[1.9375rem] lg:leading-[1.4] ${className}`}
      >
        <SlotText slot={slot} />
      </p>
    </Reveal>
  );
}

/** Small bilingual sub-heading inside a section. */
export function SubHeading({ children, bn }: { children: ReactNode; bn?: string }) {
  return (
    <h3 className="mb-5 flex items-baseline justify-between gap-4">
      <span className="eyebrow text-ink">{children}</span>
      {bn && (
        <span lang="bn" className="font-bangla text-sm text-olive">
          {bn}
        </span>
      )}
    </h3>
  );
}

/** Renders a list-valued slot, or its pending marker in draft mode. */
export function ListSlot({
  slot,
  render,
}: {
  slot: Slot<readonly string[]> | null;
  render: (items: readonly string[]) => ReactNode;
}) {
  if (!slot) return null;
  if (slot.kind === "pending") return <PendingMark label={slot.label} />;
  return <>{render(slot.value)}</>;
}

export function Stack({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-14 sm:gap-16">{children}</div>;
}
