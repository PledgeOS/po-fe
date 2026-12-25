import { createRequestId } from "./request-context";

export type ClientErrorReport = {
  message: string;
  name?: string;
  stack?: string;
  requestId?: string;
  context?: Record<string, unknown>;
  url?: string;
  userAgent?: string;
  timestamp: string;
};

function normalizeError(error: unknown): Pick<ClientErrorReport, "message" | "name" | "stack"> {
  if (error instanceof Error) return { message: error.message, name: error.name, stack: error.stack };
  if (typeof error === "string") return { message: error, name: "Error" };
  return { message: "Unknown client error", name: "UnknownError" };
}

export async function reportClientError(
  error: unknown,
  context?: Record<string, unknown>,
  requestId: string = createRequestId(),
): Promise<ClientErrorReport> {
  const report: ClientErrorReport = {
    ...normalizeError(error),
    requestId,
    context,
    url: typeof window !== "undefined" ? window.location.href : undefined,
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
    timestamp: new Date().toISOString(),
  };

  const endpoint = process.env.NEXT_PUBLIC_ERROR_REPORT_URL;
  if (endpoint) {
    try {
      await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Request-Id": requestId },
        body: JSON.stringify(report),
        keepalive: true,
      });
    } catch {
      // avoid throwing from reporter
    }
  } else if (process.env.NODE_ENV !== "production") {
    console.error("[client-error]", report);
  }

  return report;
}
