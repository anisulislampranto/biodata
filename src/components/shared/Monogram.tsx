import type { CSSProperties, ReactNode } from "react";

/** Frame styles for the Bangla initial. "ring" is the default (and the PDF's). */
export const MONOGRAM_STYLES = ["ring", "arch", "seal", "kantha", "solid"] as const;
export type MonogramStyle = (typeof MONOGRAM_STYLES)[number];

interface MonogramProps {
  letter: string;
  size?: number;
  color?: string;
  accent?: string;
  fontFamily?: string;
  className?: string;
  style?: CSSProperties;
  title?: string;
  /**
   * Website only: render every frame style and let the page pick one with
   * `html[data-mono]` (see the design switcher). The PDF always uses "ring".
   */
  switchable?: boolean;
  /** Letter colour on the filled "solid" frame. */
  solidInk?: string;
}

function Letter({
  letter,
  fontFamily,
  fill,
  y = 51,
  size = 46,
}: {
  letter: string;
  fontFamily: string;
  fill: string;
  y?: number;
  size?: number;
}) {
  return (
    <text
      x="50"
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={fontFamily}
      fontSize={size}
      fill={fill}
    >
      {letter}
    </text>
  );
}

/** Each frame is drawn in a 100 × 100 box. */
function frames(accent: string): Record<MonogramStyle, ReactNode> {
  return {
    // A fine double ring with four stitch points.
    ring: (
      <>
        <circle cx="50" cy="50" r="47" fill="none" stroke={accent} strokeWidth="0.8" />
        <circle cx="50" cy="50" r="42.5" fill="none" stroke={accent} strokeWidth="0.5" strokeDasharray="2.2 2.6" />
        {[0, 90, 180, 270].map((deg) => (
          <rect
            key={deg}
            x="48.4"
            y="1.4"
            width="3.2"
            height="3.2"
            fill={accent}
            transform={`rotate(${deg} 50 50) rotate(45 50 3)`}
          />
        ))}
      </>
    ),
    // The portrait's arch, as a doorway.
    arch: (
      <>
        <path d="M14 97 V48 A36 36 0 0 1 86 48 V97 Z" fill="none" stroke={accent} strokeWidth="0.9" />
        <path
          d="M20 92 V49 A30 30 0 0 1 80 49 V92 Z"
          fill="none"
          stroke={accent}
          strokeWidth="0.5"
          strokeDasharray="2.2 2.6"
        />
        <circle cx="50" cy="9" r="1.6" fill={accent} />
      </>
    ),
    // A wax-seal rosette: twelve beads around a heavy ring.
    seal: (
      <>
        <circle cx="50" cy="50" r="44" fill="none" stroke={accent} strokeWidth="2.2" />
        <circle cx="50" cy="50" r="39" fill="none" stroke={accent} strokeWidth="0.5" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx="50" cy="2.5" r="2" fill={accent} transform={`rotate(${i * 30} 50 50)`} />
        ))}
      </>
    ),
    // A nakshi-kantha diamond: running stitch inside a turned square.
    kantha: (
      <>
        <rect
          x="17"
          y="17"
          width="66"
          height="66"
          fill="none"
          stroke={accent}
          strokeWidth="0.9"
          transform="rotate(45 50 50)"
        />
        <rect
          x="22.5"
          y="22.5"
          width="55"
          height="55"
          fill="none"
          stroke={accent}
          strokeWidth="0.7"
          strokeDasharray="3 2.4"
          transform="rotate(45 50 50)"
        />
        {[0, 90, 180, 270].map((deg) => (
          <circle key={deg} cx="50" cy="0.8" r="1.6" fill={accent} transform={`rotate(${deg} 50 50)`} />
        ))}
      </>
    ),
    // A filled medallion.
    solid: (
      <>
        <circle cx="50" cy="50" r="48" fill={accent} />
        <circle
          cx="50"
          cy="50"
          r="43"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="0.5"
          strokeDasharray="2.2 2.6"
        />
      </>
    ),
  };
}

/**
 * A Bangla initial set in a ceremonial frame: the visual signature of the
 * biodata. Plain SVG with no framework styling, so the website and the PDF
 * share it.
 */
export function Monogram({
  letter,
  size = 48,
  color = "currentColor",
  accent = "currentColor",
  fontFamily = "var(--font-bangla)",
  className,
  style,
  title,
  switchable,
  solidInk = "var(--color-paper)",
}: MonogramProps) {
  const label = title ?? undefined;
  const all = frames(accent);
  const letterFor = (s: MonogramStyle) => (
    <Letter
      letter={letter}
      fontFamily={fontFamily}
      fill={s === "solid" ? solidInk : color}
      y={s === "arch" ? 58 : 51}
      size={s === "kantha" ? 34 : s === "arch" ? 40 : 46}
    />
  );
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={{ overflow: "visible", ...style }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {switchable ? (
        MONOGRAM_STYLES.map((s) => (
          <g key={s} data-mono-frame={s}>
            {all[s]}
            {letterFor(s)}
          </g>
        ))
      ) : (
        <>
          {all.ring}
          {letterFor("ring")}
        </>
      )}
    </svg>
  );
}
