/** Shown only in draft mode, so the "to add" markers are never mistaken for the published page. */
export function DraftBanner() {
  return (
    <div
      role="note"
      className="fixed right-4 bottom-4 z-[45] max-w-[19rem] border border-dashed border-bronze bg-paper-raised/95 px-4 py-3 text-xs leading-relaxed text-ink-soft shadow-lg backdrop-blur max-sm:inset-x-0 max-sm:top-16 max-sm:bottom-auto max-sm:max-w-none max-sm:border-x-0 max-sm:py-1.5 max-sm:text-center max-sm:shadow-none"
    >
      <p className="eyebrow text-[0.625rem] text-bronze sm:mb-1">Draft preview</p>
      <p className="max-sm:hidden">
        Fields marked <span className="font-semibold text-bronze">To add</span> are still pending in{" "}
        <code>src/data/biodata.ts</code>. They are hidden on the published site and in the PDF.
      </p>
    </div>
  );
}
