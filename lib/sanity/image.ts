import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { sanityClient } from "./client";

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlForImage(source: SanityImageSource) {
  if (!builder) {
    throw new Error("Sanity is not configured");
  }

  return builder.image(source);
}

export function getImageUrl(
  source: SanityImageSource | null | undefined,
): string | undefined {
  if (!source) return undefined;
  return urlForImage(source).url();
}
