import type { RowView } from "@/lib/biodata-view";
import { SlotText } from "./SlotText";

/**
 * The classic biodata "Label : Value" table, set editorially: English label
 * with its Bangla counterpart, a hairline between rows, values in the serif.
 */
export function DetailRows({ rows, columns = 1 }: { rows: readonly RowView[]; columns?: 1 | 2 }) {
  if (rows.length === 0) return null;
  return (
    <dl className={columns === 2 ? "grid border-t border-line md:grid-cols-2 md:gap-x-12" : "border-t border-line"}>
      {rows.map((row) => (
        <div
          key={row.label}
          className="group grid grid-cols-[minmax(7.5rem,40%)_1fr] items-baseline gap-x-5 border-b border-line py-4 transition-colors duration-500 sm:py-5"
        >
          <dt className="flex flex-col gap-1">
            <span className="eyebrow text-ink-muted transition-colors duration-500 group-hover:text-bronze">
              {row.label}
            </span>
            {row.labelBn && (
              <span lang="bn" className="text-[0.8125rem] leading-none text-ink-muted/80">
                {row.labelBn}
              </span>
            )}
          </dt>
          <dd className="figures font-display text-[1.3125rem] leading-snug text-ink sm:text-[1.5rem]">
            <SlotText slot={row.value} />
            {row.valueBn && row.value.kind === "value" && (
              <span lang="bn" className="mt-1 block font-bangla text-[1.0625rem] text-ink-soft">
                {row.valueBn}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
