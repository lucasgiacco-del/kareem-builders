type LogoProps = {
  /** Circle border opacity variant — brighter in navbar, softer in footer */
  variant?: "bright" | "muted";
};

/**
 * Brand mark. The circle is a fixed square so it stays a true circle, and the
 * "K" is centered with leading-none + a tiny optical nudge so the serif glyph
 * sits visually centered rather than baseline-centered.
 */
export default function Logo({ variant = "bright" }: LogoProps) {
  const border = variant === "bright" ? "border-gold/60" : "border-gold/40";

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${border} transition-colors duration-300 group-hover:border-gold`}
      >
        <span className="font-display text-[19px] font-semibold leading-none text-gold translate-y-[0.5px]">
          K
        </span>
      </div>
      <div className="leading-none">
        <div className="font-display text-base font-semibold tracking-[0.18em] text-white">
          KAREEM
        </div>
        <div className="mt-1 font-body text-[9px] uppercase tracking-[0.3em] text-gold/70">
          Builders
        </div>
      </div>
    </div>
  );
}
