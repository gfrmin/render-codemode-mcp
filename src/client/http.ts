import { RenderApiError } from "../types/common.js";

export interface HttpConfig {
  apiKey: string;
  baseUrl: string;
}

export interface RequestOptions {
  params?: Record<string, string | string[] | number | boolean | undefined>;
  body?: unknown;
  timeout?: number;
}

const DEFAULT_BASE_URL = "https://api.render.com/v1";

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const buildQueryString = (
  params?: Record<string, string | string[] | number | boolean | undefined>,
): string => {
  if (!params) return "";
  const entries: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const v of value) entries.push(`${encodeURIComponent(key)}=${encodeURIComponent(v)}`);
    } else {
      entries.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
    }
  }
  return entries.length > 0 ? `?${entries.join("&")}` : "";
};

const parseRateLimitHeaders = (
  headers: Headers,
): { remaining: number; resetMs: number } | null => {
  const remaining = headers.get("ratelimit-remaining");
  const reset = headers.get("ratelimit-reset");
  if (remaining === null || reset === null) return null;
  return {
    remaining: parseInt(remaining, 10),
    resetMs: parseInt(reset, 10) * 1000,
  };
};

/** Create a low-level HTTP request function with auth, rate-limit retry, and error handling */
export const createHttpClient = (config: Partial<HttpConfig> & { apiKey: string }) => {
  const baseUrl = config.baseUrl ?? DEFAULT_BASE_URL;

  const request = async <T = unknown>(
    method: string,
    path: string,
    options: RequestOptions = {},
    retries = 3,
  ): Promise<T> => {
    const url = `${baseUrl}${path}${buildQueryString(options.params)}`;

    const response = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: options.timeout
        ? AbortSignal.timeout(options.timeout)
        : undefined,
    });

    // Handle rate limiting with backoff
    if (response.status === 429 && retries > 0) {
      const rateLimit = parseRateLimitHeaders(response.headers);
      const waitMs = rateLimit?.resetMs ?? 1000 * (4 - retries);
      await sleep(Math.min(waitMs, 60_000));
      return request(method, path, options, retries - 1);
    }

    // No content
    if (response.status === 204) return undefined as T;

    // Parse response body (handle non-JSON responses gracefully)
    const body = await response.text();
    let parsed: unknown;
    try {
      parsed = body ? JSON.parse(body) : undefined;
    } catch {
      // Non-JSON response (e.g. plain "Unauthorized")
      if (!response.ok) {
        throw new RenderApiError(
          response.status,
          `http_${response.status}`,
          body || `HTTP ${response.status}`,
        );
      }
      return undefined as T;
    }

    // Error responses
    if (!response.ok) {
      const obj = parsed as Record<string, string> | undefined;
      const message = obj?.message ?? obj?.error ?? `HTTP ${response.status}`;
      const code = obj?.id ?? `http_${response.status}`;
      throw new RenderApiError(response.status, code, message);
    }

    return parsed as T;
  };

  return { request };
};

export type HttpClient = ReturnType<typeof createHttpClient>;
