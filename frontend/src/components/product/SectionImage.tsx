import { GALLERY_BLUR } from "@/data/gallery-blur";
import { responsiveImg } from "@/lib/img";
import { cn } from "@/lib/utils";

const SIZES = "(min-width: 1024px) 50vw, 100vw";

/**
 * Full-width section photo at the file's real ratio.
 * The frame clips only when the photo would be taller than 80svh.
 * row: side-by-side cards share a 4:3 crop from 640px up.
 */
export function SectionImage({
  src,
  alt,
  width,
  height,
  row = false,
  bleed = false,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  row?: boolean;
  bleed?: boolean;
  className?: string;
}) {
  const blur = GALLERY_BLUR[src];
  return (
    <div
      className={cn(
        "kd-section-frame overflow-hidden bg-sage",
        bleed ? "kd-section-bleed" : "w-full rounded-2xl",
        row && "kd-section-frame-row rounded-none border-0",
        className,
      )}
    >
      <img
        {...responsiveImg(src, width, height, SIZES, 70)}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={cn("kd-section-photo bg-sage", row && "kd-section-photo-row")}
        style={{
          backgroundImage: blur ? `url("${blur}")` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
    </div>
  );
}
