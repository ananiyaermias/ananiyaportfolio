/**
 * Shared black + gold atmosphere layer so sections flow into each other.
 * Drop as the first child inside a `relative` section.
 * `position` shifts the gold vignette to alternate sides for visual rhythm.
 */
type Props = {
  position?: "left" | "right" | "center";
  intensity?: "soft" | "medium";
  topHairline?: boolean;
  bottomFade?: boolean;
};

export const SectionAtmosphere = ({
  position = "center",
  intensity = "soft",
  topHairline = true,
  bottomFade = false,
}: Props) => {
  const x = position === "left" ? "20%" : position === "right" ? "80%" : "50%";
  const alpha = intensity === "medium" ? 0.14 : 0.09;

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at ${x} 30%, hsl(193 100% 50% / ${alpha}) 0%, rgba(0,0,0,0) 55%)`,
        }}
      />
      {topHairline && (
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[88%] max-w-5xl h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        />
      )}
      {bottomFade && (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black"
        />
      )}
    </>
  );
};
