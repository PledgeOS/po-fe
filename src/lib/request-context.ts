export const REQUEST_ID_HEADER = "x-request-id";

export function createRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `req_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`;
}

export function getOrCreateRequestId(existing?: string | null): string {
  const value = (existing ?? "").trim();
  return value || createRequestId();
}
