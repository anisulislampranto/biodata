import type { CSSProperties } from "react";

interface MonogramProps {
  letter: string;
  size?: number;
  color?: string;
  accent?: string;
  fontFamily?: string;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

/**
 * A Bangla initial set inside a fine double ring with four stitch points.
 * Now used only on the placeholder plates shown when there is no portrait.
 * Plain SVG, so the website and the PDF share it.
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
}: MonogramProps) {
  const label = title ?? undefined;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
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
      <text
        x="50"
        y="51"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={fontFamily}
        fontSize="46"
        fill={color}
      >
        {letter}
      </text>
    </svg>
  );
}
