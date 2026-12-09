import { getImageProps } from "next/image";

/** Paths the Next.js image optimizer can't or shouldn't resize: SVGs, data URLs and other sites. */
function passThrough(src: string) {
  return !src || src.endsWith(".svg") || src.startsWith("data:") || src.startsWith("http") || src.startsWith("blob:");
}

/**
 * src/srcSet/sizes for a plain <img>, served by the Next.js optimizer (AVIF or WebP, resized per screen).
 * Use it where a component keeps its own <img> (CSS object-fit, custom lazy loading) instead of next/image.
 */
export function responsiveImg(src: string, width: number, height: number, sizes: string, quality: 60 | 70 | 75 | 85 = 70) {
  if (passThrough(src)) return { src };
  const { props } = getImageProps({ src, alt: "", width, height, sizes, quality });
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
}

/** A small square thumbnail shown at `px` CSS pixels: 1x and 2x files instead of the full photo. */
export function thumbImg(src: string, px: number) {
  if (passThrough(src)) return { src };
  const { props } = getImageProps({ src, alt: "", width: px, height: px, quality: 70 });
  return { src: props.src, srcSet: props.srcSet };
}
