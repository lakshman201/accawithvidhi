import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiGet, apiPostEmpty, apiPostJson, getAccessToken, getApiBaseUrl, setAccessToken } from "./client";

function jsonResponse(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    statusText: status === 200 ? "OK" : "Bad",
    headers: { "Content-Type": "application/json", ...headers },
  });
}

describe("client storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns null when no token", () => {
    expect(getAccessToken()).toBeNull();
  });

  it("round-trips access token", () => {
    setAccessToken("abc");
    expect(getAccessToken()).toBe("abc");
    setAccessToken(null);
    expect(getAccessToken()).toBeNull();
  });

  it("exposes configured API base URL", () => {
    expect(getApiBaseUrl()).toBe("http://test.local/api/v1");
  });
});

describe("client fetch helpers", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("apiGet merges bearer header when token present", async () => {
    setAccessToken("tok");
    vi.mocked(fetch).mockResolvedValue(jsonResponse({ ok: true }));
    const out = await apiGet<{ ok: boolean }>("/ping");
    expect(out.ok).toBe(true);
    expect(fetch).toHaveBeenCalledWith(
      "http://test.local/api/v1/ping",
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: "Bearer tok" }),
      }),
    );
  });

  it("apiGet throws with API error message", async () => {
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse({ error: { code: "x", message: "Nope" } }, 400),
    );
    await expect(apiGet("/bad")).rejects.toThrow("Nope");
  });

  it("apiGet uses status and status code when error JSON has no message", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse({}, 418, {}));
    await expect(apiGet("/tea")).rejects.toThrow(/418|Bad|Request failed/i);
  });

  it("apiGet falls back when error body is not JSON", async () => {
    vi.mocked(fetch).mockResolvedValue(new Response("plain", { status: 502, statusText: "Bad Gateway" }));
    await expect(apiGet("/bad")).rejects.toThrow(/Bad Gateway|Request failed/);
  });

  it("apiPostJson posts JSON body", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse({ id: 1 }));
    const res = await apiPostJson<{ a: number }, { id: number }>("/x", { a: 1 });
    expect(res.id).toBe(1);
    const call = vi.mocked(fetch).mock.calls[0];
    expect(call[1]).toMatchObject({
      method: "POST",
      body: JSON.stringify({ a: 1 }),
    });
  });

  it("apiPostEmpty resolves on success", async () => {
    vi.mocked(fetch).mockResolvedValue(new Response(null, { status: 204 }));
    await expect(apiPostEmpty("/out")).resolves.toBeUndefined();
  });

  it("apiPostEmpty throws on failure", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse({ error: { message: "fail" } }, 500));
    await expect(apiPostEmpty("/out")).rejects.toThrow("fail");
  });
});
