type AppEnv = {
  NEXT_PUBLIC_APP_URL: string;
  NEXT_PUBLIC_API_BASE_URL: string;
  NEXT_PUBLIC_APP_ENV: "development" | "test" | "production";
};

const VALID_APP_ENVS = ["development", "test", "production"] as const;

function optional(value: string | undefined, fallback: string): string {
  const resolved = (value ?? "").trim();
  return resolved || fallback;
}

function validateUrl(name: keyof AppEnv, value: string): string {
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("invalid protocol");
    }
    return value.replace(/\/$/, "");
  } catch {
    throw new Error(`${name} must be a valid http(s) URL`);
  }
}

function validateAppEnv(value: string): AppEnv["NEXT_PUBLIC_APP_ENV"] {
  if (!VALID_APP_ENVS.includes(value as AppEnv["NEXT_PUBLIC_APP_ENV"])) {
    throw new Error(`NEXT_PUBLIC_APP_ENV must be one of: ${VALID_APP_ENVS.join(", ")}`);
  }
  return value as AppEnv["NEXT_PUBLIC_APP_ENV"];
}

export function validateEnv(env: NodeJS.ProcessEnv): AppEnv {
  const appEnv = validateAppEnv(optional(env.NEXT_PUBLIC_APP_ENV, "development"));
  return {
    NEXT_PUBLIC_APP_ENV: appEnv,
    NEXT_PUBLIC_APP_URL: validateUrl(
      "NEXT_PUBLIC_APP_URL",
      optional(env.NEXT_PUBLIC_APP_URL, "http://localhost:3000"),
    ),
    NEXT_PUBLIC_API_BASE_URL: validateUrl(
      "NEXT_PUBLIC_API_BASE_URL",
      optional(env.NEXT_PUBLIC_API_BASE_URL, "http://localhost:3001/v1"),
    ),
  };
}

export const env = validateEnv(process.env);

export type { AppEnv };
