import { ArrowDown } from "lucide-react";
import { assets } from "@/config/assets";

type Variant = "outline" | "solid" | "light";

const variants: Record<Variant, string> = {
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-paper",
  solid: "bg-forest text-paper hover:bg-ink",
  light: "bg-champagne text-forest hover:bg-paper",
};

interface DownloadButtonProps {
  /** Suggested file name for the saved PDF. */
  fileName: string;
  variant?: Variant;
  size?: "sm" | "lg";
  label?: string;
  className?: string;
}

/** A plain link to the pre-built PDF: no script needed, works everywhere. */
export function DownloadButton({
  fileName,
  variant = "outline",
  size = "sm",
  label = "Download Biodata",
  className = "",
}: DownloadButtonProps) {
  const sizing =
    size === "lg"
      ? "gap-4 px-8 py-5 text-[0.75rem] tracking-[0.2em]"
      : "gap-2.5 px-4 py-2.5 text-[0.6875rem] tracking-[0.18em]";
  return (
    <a
      href={assets.pdfPath}
      download={fileName}
      type="application/pdf"
      className={`group inline-flex items-center justify-center font-sans font-medium whitespace-nowrap uppercase transition-colors duration-500 ease-[var(--ease-editorial)] ${sizing} ${variants[variant]} ${className}`}
    >
      <span>{label}</span>
      <span aria-hidden className="relative inline-flex overflow-hidden">
        <ArrowDown
          className="size-3.5 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:translate-y-[140%]"
          strokeWidth={1.5}
        />
        <ArrowDown
          className="absolute size-3.5 -translate-y-[140%] transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:translate-y-0"
          strokeWidth={1.5}
        />
      </span>
      <span className="sr-only">(PDF)</span>
    </a>
  );
}
