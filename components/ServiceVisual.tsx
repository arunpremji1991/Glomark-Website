import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SERVICE_SLUGS, type ServiceSlug } from "@/lib/site";

// Higgsfield-generated abstract stills (see README) — one per service, in
// the brand palette, echoing the logo's arc motif. Sits behind a lime
// glyph mark so every card keeps the same signature accent regardless of
// the underlying artwork.
export function ServiceVisual({
  slug,
  alt,
  className,
  priority = false,
  sizes,
}: {
  slug: ServiceSlug;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes: string;
}) {
  if (!SERVICE_SLUGS.includes(slug)) return null;
  return (
    <ResponsiveImage
      base={`/media/services/${slug}`}
      alt={alt}
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className ?? ""}`}
    />
  );
}
