import type { HttpClient, RequestOptions } from "./http.js";

/**
 * Render's list endpoints return arrays of { cursor: string, <resource>: T }.
 * This helper extracts resources and follows cursors to fetch all pages.
 */
export const paginateAll = async <T>(
  client: HttpClient,
  method: string,
  path: string,
  options: RequestOptions = {},
  resourceKey?: string,
): Promise<T[]> => {
  const all: T[] = [];
  let cursor: string | undefined;

  do {
    const params = { ...options.params, ...(cursor ? { cursor } : {}), limit: "100" };
    const page = await client.request<Array<Record<string, unknown>>>(
      method,
      path,
      { ...options, params },
    );

    if (!Array.isArray(page) || page.length === 0) break;

    for (const item of page) {
      cursor = item.cursor as string;
      // The resource is the non-cursor key
      if (resourceKey) {
        all.push(item[resourceKey] as T);
      } else {
        // Auto-detect: find the first key that isn't "cursor"
        const key = Object.keys(item).find((k) => k !== "cursor");
        if (key) all.push(item[key] as T);
      }
    }

    // If we got fewer items than the limit, we're done
    if (page.length < 100) break;
  } while (cursor);

  return all;
};

/** Fetch a single page, returning items and the next cursor */
export const paginatePage = async <T>(
  client: HttpClient,
  method: string,
  path: string,
  options: RequestOptions = {},
  resourceKey?: string,
): Promise<{ items: T[]; cursor: string | undefined }> => {
  const page = await client.request<Array<Record<string, unknown>>>(
    method,
    path,
    options,
  );

  if (!Array.isArray(page) || page.length === 0) {
    return { items: [], cursor: undefined };
  }

  const items: T[] = [];
  let lastCursor: string | undefined;

  for (const item of page) {
    lastCursor = item.cursor as string;
    if (resourceKey) {
      items.push(item[resourceKey] as T);
    } else {
      const key = Object.keys(item).find((k) => k !== "cursor");
      if (key) items.push(item[key] as T);
    }
  }

  return { items, cursor: lastCursor };
};
