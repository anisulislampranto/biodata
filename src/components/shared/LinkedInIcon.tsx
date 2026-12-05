import type { CSSProperties } from "react";

/**
 * A line icon of LinkedIn's "in" mark, drawn to match the Lucide icons used
 * elsewhere. Shared by website and PDF.
 */
export function LinkedInIcon({
  className,
  style,
  strokeWidth = 1.25,
}: {
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" />
      <path d="M7.5 10.5V17" />
      <circle cx="7.5" cy="7.25" r="0.6" fill="currentColor" />
      <path d="M11.5 17v-6.5" />
      <path d="M11.5 13.25a2.75 2.75 0 0 1 5.5 0V17" />
    </svg>
  );
}
