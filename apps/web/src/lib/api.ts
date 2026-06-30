/**
 * Typed fetch wrapper for the FastAPI backend.
 *
 * Centralizes base-URL resolution, JSON encoding, and error handling so route
 * handlers and server components never hand-roll `fetch` boilerplate. Throws a
 * structured {@link ApiError} on non-2xx responses.
 */

const BASE_URL = process.env.API_URL ?? 'http://localhost:8000';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly body: unknown,
  ) {
    super(`API request failed with status ${status}`);
    this.name = 'ApiError';
  }
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  /** Disable Next.js fetch caching for this call. */
  noStore?: boolean;
}

export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, noStore, headers, ...rest } = options;

  const response = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    headers: {
      'content-type': 'application/json',
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    ...(noStore ? { cache: 'no-store' } : {}),
  });

  const raw = await response.text();
  const parsed = raw ? safeParse(raw) : null;

  if (!response.ok) {
    throw new ApiError(response.status, parsed);
  }
  return parsed as T;
}

function safeParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
