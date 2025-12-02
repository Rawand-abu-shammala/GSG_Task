import type { CharactersResponse, Character, Episode } from "../types";

const BASE = "https://rickandmortyapi.com/api";

/**
 * Build a full URL from a path and optional query params.
 * - Ignores params that are `undefined`, `null` or empty string.
 * - Accepts `path` with or without a leading slash.
 */
function buildUrl(path: string, params?: Record<string, any>) {
  const safePath = path.startsWith("/") ? path : `/${path}`;
  const u = new URL(`${BASE}${safePath}`);

  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") {
        u.searchParams.append(k, String(v));
      }
    });
  }

  return u.toString();
}

/**
 * Helper: fetch + robust error handling + JSON/text parsing.
 * - Tries to parse JSON when response is JSON-like, otherwise falls back to text.
 * - Throws an Error with the best available message when response.ok is false.
 */
async function fetchJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init);

  // try to read body as text first (safer), then parse JSON if appropriate
  const contentType = res.headers.get("content-type") || "";
  const bodyText = await res.text().catch(() => "");

  let body: any;
  if (contentType.includes("application/json")) {
    try {
      body = bodyText ? JSON.parse(bodyText) : null;
    } catch {
      // parsing failed — keep raw text
      body = bodyText;
    }
  } else {
    body = bodyText;
  }

  if (!res.ok) {
    const message = (body && (body.error || body.message)) || res.statusText || "Request failed";
    throw new Error(String(message));
  }

  // If the response was JSON-like but parsing failed above, attempt JSON.parse as a last resort
  if (contentType.includes("application/json") && typeof body === "string" && body) {
    try {
      return JSON.parse(body) as T;
    } catch {
      // fall through to return body as any
    }
  }

  return body as T;
}

/**
 * Get paginated characters. `name` is optional filter.
 */
export async function getCharacters(page = 1, name?: string): Promise<CharactersResponse> {
  const url = buildUrl("/character", { page, name });
  return fetchJson<CharactersResponse>(url);
}

/**
 * Get a single character by id.
 */
export async function getCharacter(id: string | number): Promise<Character> {
  const url = `${BASE}/character/${id}`;
  return fetchJson<Character>(url);
}

/**
 * Get episodes by IDs. The API accepts `/episode/1,2,3` and returns either
 * an array or a single object when only one id is requested.
 *
 * We:
 * - normalize ids to strings,
 * - filter out invalid/empty values,
 * - return an array always (even when single episode returned).
 */
export async function getEpisodesByIds(ids: Array<number | string>): Promise<Episode[]> {
  const sanitized = ids
    .map((i) => String(i).trim())
    .filter((s) => s.length > 0)
    // remove any NaN-like values when converted back to number
    .filter((s) => !Number.isNaN(Number(s)));

  if (sanitized.length === 0) return [];

  const idsStr = sanitized.join(",");
  const url = `${BASE}/episode/${idsStr}`;

  const data = await fetchJson<Episode | Episode[]>(url);
  return Array.isArray(data) ? data : [data];
}
