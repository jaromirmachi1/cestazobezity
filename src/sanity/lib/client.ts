import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "../env";

export const client = createClient({
  projectId: projectId || "unconfigured",
  dataset,
  apiVersion,
  // CDN = fast, cached reads for the public site. Turn off where you need fresh drafts.
  useCdn: true,
});

/**
 * Fetch content for server components. Returns `fallback` when Sanity isn't configured yet,
 * so pages keep working from src/content/site.ts until content is moved over.
 */
export async function sanityFetch<T>(query: string, params: QueryParams = {}, fallback: T): Promise<T> {
  if (!isSanityConfigured) return fallback;
  return client.fetch<T>(query, params);
}
