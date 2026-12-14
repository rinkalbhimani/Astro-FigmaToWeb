import type { QueryParams } from '@sanity/client';
import { getSanityClient, getSanityServerClient } from '../client';

export interface FetchSanityOptions {
  params?: QueryParams;
  useServerClient?: boolean;
}

/**
 * Tagged template helper for GROQ queries so editor tooling can recognize GROQ syntax.
 */
export function groq(strings: TemplateStringsArray, ...values: unknown[]): string {
  return String.raw({ raw: strings }, ...values);
}

/**
 * Executes a typed GROQ query against Sanity using the configured client.
 */
export async function fetchSanity<TResult>(
  query: string,
  options: FetchSanityOptions = {}
): Promise<TResult> {
  const { params = {}, useServerClient = false } = options;
  const client = useServerClient ? getSanityServerClient() : getSanityClient();

  return client.fetch<TResult>(query, params);
}

export * from './blog';
