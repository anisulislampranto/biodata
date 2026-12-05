import Image from "next/image";
import type { Portrait as PortraitData } from "@/data/types";
import { Monogram } from "@/components/shared/Monogram";

interface PortraitProps {
  portrait: PortraitData;
  monogram: string;
  name: string;
  draft: boolean;
  sizes: string;
}

/**
 * The portrait, set in an arched frame. Without an image it shows a composed
 * monogram plate instead: never a stand-in photograph.
 */
export function Portrait({ portrait, monogram, name, draft, sizes }: PortraitProps) {
  if (portrait.src) {
    return (
      <Image
        src={portrait.src}
        alt={portrait.alt}
        width={portrait.width}
        height={portrait.height}
        sizes={sizes}
        // The backdrop shows through photos with a transparent background.
        className="h-full w-full bg-paper-deep object-cover"
        style={{ objectPosition: portrait.focus ?? "50% 30%" }}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Monogram of ${name}; portrait not yet added`}
      className="relative flex h-full w-full flex-col items-center justify-center bg-forest text-paper"
    >
      {/* Concentric arches echo the frame and give the plate depth. */}
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const inset = 26 + i * 26;
          const w = 400 - inset * 2;
          return (
            <path
              key={i}
              d={`M ${inset} 500 L ${inset} ${200 + inset * 0.2} A ${w / 2} ${w / 2} 0 0 1 ${400 - inset} ${200 + inset * 0.2} L ${400 - inset} 500`}
              fill="none"
              stroke="var(--color-champagne)"
              strokeOpacity={0.22 - i * 0.03}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      <Monogram
        letter={monogram}
        size={132}
        color="var(--color-paper)"
        accent="var(--color-champagne)"
        className="relative"
      />
      <p className="eyebrow relative mt-6 text-champagne/80">{name}</p>
      {draft && (
        <p className="relative mt-4 max-w-[16rem] border border-dashed border-champagne/50 px-3 py-2 text-center text-xs leading-relaxed text-champagne">
          Portrait to be added: put a photo in <code>/public/portrait</code> and set <code>portrait.src</code> in{" "}
          <code>biodata.ts</code>
        </p>
      )}
    </div>
  );
}
