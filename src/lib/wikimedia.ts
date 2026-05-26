import { imageManifest, type ImageKey } from "@/lib/data/image-manifest";

export type ImageWidth = 800 | 1280 | 1920;

/** Build a Wikimedia thumbnail URL from a canonical direct upload URL. */
export function thumbFromDirect(direct: string, width: number): string {
  try {
    // Use the encoded filename segment from the direct URL as-is — Wikimedia
    // already provides correct encoding and re-encoding via URL.pathname breaks commas.
    const match = direct.match(
      /upload\.wikimedia\.org\/wikipedia\/commons\/([a-f0-9])\/([a-f0-9]{2})\/([^?]+)/i
    );
    if (!match) return direct;
    const [, h1, h2, file] = match;
    return `https://upload.wikimedia.org/wikipedia/commons/thumb/${h1}/${h2}/${file}/${width}px-${file}`;
  } catch {
    return direct;
  }
}

/**
 * Fast, correct image URLs — pre-resolved direct Wikimedia Commons links.
 */
export function artImage(key: ImageKey, width: ImageWidth = 1280): string {
  const entry = imageManifest[key];
  if (!entry?.direct) {
    if (typeof window !== "undefined") {
      console.warn(`Unknown image key: ${key}`);
    }
    return "";
  }
  // Some Commons files reject sub-1280 thumb widths (HTTP 400); 1280 still scales down in CSS.
  const thumbWidth = width === 800 ? 1280 : width;
  return thumbFromDirect(entry.direct, thumbWidth);
}

export function artImageDirect(key: ImageKey): string {
  return imageManifest[key]?.direct ?? "";
}
