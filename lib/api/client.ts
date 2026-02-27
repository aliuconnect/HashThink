import { apiUrl } from "./config";

type RequestConfig = RequestInit & { params?: Record<string, string> };

function buildUrl(path: string, params?: Record<string, string>): string {
  const base = apiUrl(path);
  if (!params || Object.keys(params).length === 0) return base;
  const search = new URLSearchParams(params).toString();
  return `${base}${base.includes("?") ? "&" : "?"}${search}`;
}

async function request<T>(
  path: string,
  config: RequestConfig = {},
): Promise<T> {
  const { params, ...init } = config;
  const url = buildUrl(path, params);
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  get: <T>(path: string, params?: Record<string, string>) =>
    request<T>(path, { method: "GET", params }),

  patch: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "PATCH", body: JSON.stringify(body) }),
};
