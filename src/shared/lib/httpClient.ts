function getApiBaseUrl(): string {
  const envUrl = (process.env.NEXT_PUBLIC_API_BASE_URL ?? '').trim().replace(/\/+$/, '')
  return envUrl || 'http://localhost:55717'
}

/** Thrown for any non-2xx reply, so callers can tell a 429 or 400 from a network failure. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    statusText: string,
  ) {
    super(`API request failed: ${status} ${statusText}`)
    this.name = 'ApiError'
  }
}

/** True when the server refused because of too many tries (HTTP 429). */
export const isRateLimited = (err: unknown) => err instanceof ApiError && err.status === 429

/**
 * Bearer header for the public-website endpoints. The token is public by design
 * (it ships in the browser bundle); it only opens the /api/public routes.
 */
export function publicWebsiteAuthHeaders(): Record<string, string> {
  const token = (process.env.NEXT_PUBLIC_PUBLIC_WEBSITE_BEARER_TOKEN ?? '').trim()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export type RequestOptions = RequestInit & {
  query?: Record<string, string | number | boolean | undefined | null>
}

const withQueryParams = (url: string, query?: RequestOptions['query']) => {
  if (!query) return url

  const searchParams = new URLSearchParams()

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null) return
    searchParams.set(key, String(value))
  })

  const queryString = searchParams.toString()
  return queryString ? `${url}?${queryString}` : url
}

export const apiRequest = async <T>(
  endpoint: string,
  { query, headers, ...options }: RequestOptions = {},
): Promise<T> => {
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const baseUrl = getApiBaseUrl()
  const url = withQueryParams(`${baseUrl}${normalizedEndpoint}`, query)
  const method = (options.method ?? 'GET').toString().toUpperCase()
  const jsonBody = method !== 'GET' && method !== 'HEAD'

  const response = await fetch(url, {
    ...options,
    headers: {
      ...(jsonBody ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
  })

  if (!response.ok) {
    throw new ApiError(response.status, response.statusText)
  }

  return response.json() as Promise<T>
}
