// A fill-the-parent image that lets the browser pick the smallest file that is
// sharp enough. next/image can't do this here because the static export runs
// with `images.unoptimized`, so every visitor would get the one original file.
// Expects `<base>-640.webp`, `<base>-1200.webp` and `<base>-1800.webp`.
const WIDTHS = [640, 1200, 1800] as const;

export function ResponsiveImage({
  base,
  alt,
  sizes,
  priority = false,
  className,
}: {
  base: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      sizes={sizes}
      srcSet={WIDTHS.map((w) => `${base}-${w}.webp ${w}w`).join(", ")}
      src={`${base}-1200.webp`}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`absolute inset-0 h-full w-full ${className ?? ""}`}
    />
  );
}
