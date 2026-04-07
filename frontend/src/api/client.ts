const baseUrl = import.meta.env.VITE_API_URL as string;

const ACCESS_KEY = "access_token";

export function getAccessToken(): string | null {
  if (typeof localStorage === "undefined") return null;
  return localStorage.getItem(ACCESS_KEY);
}

export function setAccessToken(token: string | null): void {
  if (typeof localStorage === "undefined") return;
  if (token) localStorage.setItem(ACCESS_KEY, token);
  else localStorage.removeItem(ACCESS_KEY);
}

function authHeaders(): HeadersInit {
  const token = getAccessToken();
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

export type ApiErrorBody = {
  error?: { code?: string; message?: string };
};

async function parseError(res: Response): Promise<Error> {
  const body = (await res.json().catch(() => ({}))) as ApiErrorBody;
  const msg = body?.error?.message ?? res.statusText;
  return new Error(msg || `Request failed (${res.status})`);
}

export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    method: "GET",
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...authHeaders(),
      ...init?.headers,
    },
  });
  if (!res.ok) throw await parseError(res);
  return res.json() as Promise<T>;
}

export async function apiPostJson<TBody extends object, TRes>(
  path: string,
  body: TBody,
  init?: RequestInit,
): Promise<TRes> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...authHeaders(),
      ...init?.headers,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw await parseError(res);
  return res.json() as Promise<TRes>;
}

export async function apiPostEmpty(path: string, init?: RequestInit): Promise<void> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...authHeaders(),
      ...init?.headers,
    },
  });
  if (!res.ok) throw await parseError(res);
}

export function getApiBaseUrl(): string {
  return baseUrl;
}
