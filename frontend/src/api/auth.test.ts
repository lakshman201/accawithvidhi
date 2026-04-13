import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchMe, googleAuthUrl, login, logout, register, verifyEmail } from "./auth";
import { getAccessToken, setAccessToken } from "./client";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("auth API", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("login stores token and returns payload", async () => {
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse({ access_token: "at", token_type: "bearer", expires_in: 900 }),
    );
    const r = await login("a@b.com", "secret");
    expect(r.access_token).toBe("at");
    expect(getAccessToken()).toBe("at");
  });

  it("register posts full_name", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse({ message: "ok", debug_otp: "111111" }));
    const r = await register("N", "a@b.com", "password12");
    expect(r.message).toBe("ok");
    expect(r.debug_otp).toBe("111111");
  });

  it("verifyEmail posts code", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse({ message: "verified" }));
    await expect(verifyEmail("a@b.com", "123456")).resolves.toEqual({ message: "verified" });
  });

  it("fetchMe uses GET", async () => {
    setAccessToken("t");
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse({ id: 1, email: "a@b.com", full_name: "A", role_id: 2, is_email_verified: true }),
    );
    const me = await fetchMe();
    expect(me.email).toBe("a@b.com");
  });

  it("logout clears token even when request fails", async () => {
    setAccessToken("x");
    vi.mocked(fetch).mockRejectedValue(new Error("network"));
    await expect(logout()).rejects.toThrow("network");
    expect(getAccessToken()).toBeNull();
  });

  it("logout clears token on success", async () => {
    setAccessToken("x");
    vi.mocked(fetch).mockResolvedValue(new Response(null, { status: 204 }));
    await logout();
    expect(getAccessToken()).toBeNull();
  });

  it("googleAuthUrl uses VITE_API_URL", () => {
    expect(googleAuthUrl()).toBe("http://test.local/api/v1/auth/google");
  });
});
