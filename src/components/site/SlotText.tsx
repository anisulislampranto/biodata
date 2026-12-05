import type { Slot } from "@/lib/biodata-view";

/** Visible only in draft mode: a clearly marked gap, never mistaken for content. */
export function PendingMark({
  label,
  tone = "light",
  className = "",
}: {
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const colours =
    tone === "dark" ? "border-champagne/60 bg-paper/10 text-champagne" : "border-bronze/60 bg-champagne/25 text-bronze";
  return (
    <span
      data-pending
      className={`inline-flex items-baseline gap-2 border border-dashed px-2 py-0.5 font-sans text-[0.8125rem] leading-snug tracking-normal normal-case not-italic ${colours} ${className}`}
    >
      <span aria-hidden className="text-[0.625rem] font-semibold tracking-[0.18em] uppercase">
        To add
      </span>
      <span>{label}</span>
    </span>
  );
}

export function SlotText({ slot }: { slot: Slot }) {
  if (slot.kind === "pending") return <PendingMark label={slot.label} />;
  return <>{slot.value}</>;
}
