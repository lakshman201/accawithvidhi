import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider, useAuth } from "./useAuth";
import { setAccessToken } from "@/api/client";

function Probe() {
  const { authenticated, loading, user } = useAuth();
  if (loading) return <span>loading</span>;
  return <span data-testid="state">{authenticated ? user?.email : "guest"}</span>;
}

describe("AuthProvider", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sets guest when no token", async () => {
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );
    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent("guest");
    });
  });

  it("loads user when token valid", async () => {
    setAccessToken("tok");
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          id: 1,
          email: "u@test.com",
          full_name: "User",
          role_id: 1,
          is_email_verified: true,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );
    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent("u@test.com");
    });
  });

  it("clears invalid token", async () => {
    setAccessToken("bad");
    vi.mocked(fetch).mockResolvedValue(new Response(JSON.stringify({ error: { message: "Unauthorized" } }), { status: 401 }));
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );
    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent("guest");
    });
    expect(localStorage.getItem("access_token")).toBeNull();
  });

  it("logs out and clears the session token", async () => {
    setAccessToken("tok");
    vi.mocked(fetch)
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 1,
            email: "u@test.com",
            full_name: "User",
            role_id: 1,
            is_email_verified: true,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(new Response(null, { status: 204 }));

    function LogoutProbe() {
      const { logout, loading, authenticated } = useAuth();
      if (loading) return <span>loading</span>;
      return (
        <div>
          <span data-testid="state">{authenticated ? "in" : "out"}</span>
          <button type="button" onClick={() => void logout()}>
            logout
          </button>
        </div>
      );
    }

    render(
      <AuthProvider>
        <LogoutProbe />
      </AuthProvider>,
    );
    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent("in");
    });
    screen.getByRole("button", { name: /logout/i }).click();
    await waitFor(() => {
      expect(screen.getByTestId("state")).toHaveTextContent("out");
    });
    expect(localStorage.getItem("access_token")).toBeNull();
  });
});
