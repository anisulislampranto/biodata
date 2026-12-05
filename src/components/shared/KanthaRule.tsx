import type { CSSProperties } from "react";

interface KanthaRuleProps {
  color?: string;
  className?: string;
  style?: CSSProperties;
  /** Hide the centre motif for a plain running-stitch line. */
  plain?: boolean;
}

/**
 * A divider drawn as a running stitch, after the stitching of nakshi kantha
 * quilts, with a small diamond at its centre. Shared by website and PDF.
 */
export function KanthaRule({ color = "currentColor", className, style, plain }: KanthaRuleProps) {
  const line = (
    <svg height="4" style={{ flex: 1, minWidth: 0, display: "block", overflow: "visible" }} aria-hidden>
      <line x1="0" y1="2" x2="100%" y2="2" stroke={color} strokeWidth="1" strokeDasharray="5 4" strokeLinecap="round" />
    </svg>
  );
  return (
    <div
      role="presentation"
      className={className}
      style={{ display: "flex", alignItems: "center", gap: 10, color, ...style }}
    >
      {line}
      {!plain && (
        <>
          <svg width="22" height="10" viewBox="0 0 22 10" aria-hidden style={{ flex: "none" }}>
            <circle cx="2" cy="5" r="1" fill={color} />
            <path d="M11 0.8 L15.2 5 L11 9.2 L6.8 5 Z" fill="none" stroke={color} strokeWidth="0.9" />
            <circle cx="11" cy="5" r="1.1" fill={color} />
            <circle cx="20" cy="5" r="1" fill={color} />
          </svg>
          {line}
        </>
      )}
    </div>
  );
}
