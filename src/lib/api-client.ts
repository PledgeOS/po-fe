export type ApiError = {
  name: "ApiError";
  message: string;
  status: number | null;
  code?: string;
  details?: unknown;
  requestId?: string;
};

export type ApiResult<T> = { data: T; error: null } | { data: null; error: ApiError };

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  timeoutMs?: number;
};

const DEFAULT_TIMEOUT_MS = 15000;

function getBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001/v1").trim();
  return raw.replace(/\/$/, "");
}

function createRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `req_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`;
}

function normalizeError(input: unknown, status: number | null, requestId?: string): ApiError {
  if (input && typeof input === "object") {
    const obj = input as Record<string, unknown>;
    const message =
      typeof obj.message === "string"
        ? obj.message
        : Array.isArray(obj.message)
          ? obj.message.filter((m) => typeof m === "string").join(", ")
          : "Request failed";
    return {
      name: "ApiError",
      message,
      status,
      code: typeof obj.code === "string" ? obj.code : typeof obj.error === "string" ? obj.error : undefined,
      details: obj.details ?? obj.errors ?? undefined,
      requestId: typeof obj.requestId === "string" ? obj.requestId : requestId,
    };
  }
  return { name: "ApiError", message: "Request failed", status, requestId };
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const url = `${getBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  const requestId = createRequestId();

  try {
    const headers = new Headers(options.headers);
    if (options.body !== undefined && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    if (!headers.has("Accept")) headers.set("Accept", "application/json");
    if (!headers.has("X-Request-Id")) headers.set("X-Request-Id", requestId);

    const response = await fetch(url, {
      ...options,
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: options.signal ?? controller.signal,
    });

    const responseRequestId = response.headers.get("x-request-id") ?? requestId;
    const contentType = response.headers.get("content-type") ?? "";
    const isJson = contentType.includes("application/json");
    const payload = isJson ? await response.json().catch(() => null) : await response.text().catch(() => null);

    if (!response.ok) {
      return { data: null, error: normalizeError(payload, response.status, responseRequestId) };
    }

    return { data: payload as T, error: null };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return { data: null, error: { name: "ApiError", message: "Request timed out", status: null, code: "TIMEOUT", requestId } };
    }
    return {
      data: null,
      error: {
        name: "ApiError",
        message: error instanceof Error ? error.message : "Network request failed",
        status: null,
        code: "NETWORK_ERROR",
        requestId,
      },
    };
  } finally {
    clearTimeout(timeout);
  }
}

export const apiClient = {
  get<T>(path: string, options?: RequestOptions) {
    return apiRequest<T>(path, { ...options, method: "GET" });
  },
  post<T>(path: string, body?: unknown, options?: RequestOptions) {
    return apiRequest<T>(path, { ...options, method: "POST", body });
  },
  put<T>(path: string, body?: unknown, options?: RequestOptions) {
    return apiRequest<T>(path, { ...options, method: "PUT", body });
  },
  patch<T>(path: string, body?: unknown, options?: RequestOptions) {
    return apiRequest<T>(path, { ...options, method: "PATCH", body });
  },
  delete<T>(path: string, options?: RequestOptions) {
    return apiRequest<T>(path, { ...options, method: "DELETE" });
  },
};
