interface LogoProps {
  name: string;
  /** "light" on the dark menu panel. */
  tone?: "dark" | "light";
}

/** The wordmark: the name written as a signature (Mrs Saint Delafield). */
export function Logo({ name, tone = "dark" }: LogoProps) {
  return (
    <span
      style={{ fontFamily: "var(--font-signature), cursive" }}
      className={`-ml-1 text-[2.5rem] leading-none whitespace-nowrap ${tone === "light" ? "text-paper" : "text-forest"}`}
    >
      {name}
    </span>
  );
}
