"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { DownloadButton } from "./DownloadButton";

/**
 * On phones and tablets the header has no room for the download link, so a
 * slim bar rises once the reader is past the cover, and steps aside when the
 * closing section (with its own large button) is on screen.
 */
export function FloatingDownload({ pdfFileName, closingId }: { pdfFileName: string; closingId: string }) {
  const [pastHero, setPastHero] = useState(false);
  const [atClosing, setAtClosing] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const closing = document.getElementById(closingId);
    const observer = new IntersectionObserver(([entry]) => setAtClosing(entry.isIntersecting), {
      threshold: 0.05,
    });
    if (closing) observer.observe(closing);
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [closingId]);

  const visible = pastHero && !atClosing;

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={{ y: "120%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "120%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden"
        >
          <DownloadButton
            fileName={pdfFileName}
            variant="solid"
            label="Download Biodata (PDF)"
            className="w-full py-4 shadow-[0_12px_40px_-12px_rgb(28_27_24/0.5)]"
          />
        </m.div>
      )}
    </AnimatePresence>
  );
}
