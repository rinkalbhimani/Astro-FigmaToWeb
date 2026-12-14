import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url';
import { getSanityConfig } from './client';

/**
 * Returns a configured Sanity image URL builder for responsive CDN image transforms.
 */
export function urlFor(source: SanityImageSource) {
  const { projectId, dataset } = getSanityConfig();
  return createImageUrlBuilder({ projectId, dataset }).image(source);
}
