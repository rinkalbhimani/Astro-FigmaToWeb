import { createClient, type SanityClient } from '@sanity/client';

export interface SanityConfig {
  projectId: string;
  dataset: string;
  apiVersion: string;
}

/**
 * Reads public Sanity connection settings from environment variables.
 * Throws a clear error if required configuration is missing at query time.
 */
export function getSanityConfig(): SanityConfig {
  const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID?.trim();
  const dataset = import.meta.env.PUBLIC_SANITY_DATASET?.trim() || 'production';
  const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION?.trim() || '2025-01-01';

  if (!projectId) {
    throw new Error(
      'Missing PUBLIC_SANITY_PROJECT_ID. Copy .env.example to .env and set your Sanity project ID.'
    );
  }

  return { projectId, dataset, apiVersion };
}

/**
 * Returns a public Sanity client for published content queries.
 */
export function getSanityClient(): SanityClient {
  const { projectId, dataset, apiVersion } = getSanityConfig();

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: import.meta.env.PROD,
  });
}

/**
 * Returns a server-only Sanity client using SANITY_API_READ_TOKEN when present.
 * Never call this from client-side browser code.
 */
export function getSanityServerClient(): SanityClient {
  if (!import.meta.env.SSR) {
    throw new Error('getSanityServerClient() must only be called in server-side Astro code.');
  }

  const { projectId, dataset, apiVersion } = getSanityConfig();
  const token = import.meta.env.SANITY_API_READ_TOKEN?.trim();

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: !token && import.meta.env.PROD,
    ...(token ? { token } : {}),
  });
}
