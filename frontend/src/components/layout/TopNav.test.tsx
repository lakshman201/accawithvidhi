import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "@/hooks/useTheme";
import { TopNav } from "./TopNav";
import { useAuth } from "@/hooks/useAuth";

vi.mock("@/hooks/useAuth", () => ({ useAuth: vi.fn() }));

const mockedUseAuth = vi.mocked(useAuth);

function renderNav(opts?: { compact?: boolean }) {
  return render(
    <ThemeProvider>
      <MemoryRouter>
        <TopNav compact={opts?.compact} />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe("TopNav", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows nav links for guests when not loading", () => {
    mockedUseAuth.mockReturnValue({
      user: null,
      loading: false,
      authenticated: false,
      refreshUser: vi.fn(),
      setUser: vi.fn(),
      logout: vi.fn(),
    });
    renderNav();
    expect(screen.getByRole("link", { name: /^home$/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /log in/i })).toBeInTheDocument();
  });

  it("hides auth buttons while loading", () => {
    mockedUseAuth.mockReturnValue({
      user: null,
      loading: true,
      authenticated: false,
      refreshUser: vi.fn(),
      setUser: vi.fn(),
      logout: vi.fn(),
    });
    renderNav();
    expect(screen.queryByRole("link", { name: /log in/i })).not.toBeInTheDocument();
  });

  it("shows user menu when authenticated", () => {
    mockedUseAuth.mockReturnValue({
      user: { id: 1, email: "a@b.com", full_name: "Ada Lovelace", role_id: 1, is_email_verified: true },
      loading: false,
      authenticated: true,
      refreshUser: vi.fn(),
      setUser: vi.fn(),
      logout: vi.fn(),
    });
    renderNav();
    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
  });

  it("toggles theme when the theme button is pressed", async () => {
    mockedUseAuth.mockReturnValue({
      user: null,
      loading: false,
      authenticated: false,
      refreshUser: vi.fn(),
      setUser: vi.fn(),
      logout: vi.fn(),
    });
    const user = userEvent.setup();
    renderNav();
    const btn = screen.getByRole("button", { name: /switch to dark mode/i });
    await user.click(btn);
    expect(screen.getByRole("button", { name: /switch to light mode/i })).toBeInTheDocument();
  });

  it("calls logout from the user dropdown", async () => {
    const logout = vi.fn().mockResolvedValue(undefined);
    mockedUseAuth.mockReturnValue({
      user: { id: 1, email: "a@b.com", full_name: "Ada Lovelace", role_id: 1, is_email_verified: true },
      loading: false,
      authenticated: true,
      refreshUser: vi.fn(),
      setUser: vi.fn(),
      logout,
    });
    const user = userEvent.setup();
    renderNav();
    await user.click(screen.getByRole("button", { name: /Ada Lovelace/i }));
    await user.click(await screen.findByRole("menuitem", { name: /^log out$/i }));
    expect(logout).toHaveBeenCalled();
  });

  it("opens the mobile sheet and shows auth actions for guests", async () => {
    mockedUseAuth.mockReturnValue({
      user: null,
      loading: false,
      authenticated: false,
      refreshUser: vi.fn(),
      setUser: vi.fn(),
      logout: vi.fn(),
    });
    const user = userEvent.setup();
    renderNav();
    const menu = screen.getByRole("button", { name: /open menu/i, hidden: true });
    await user.click(menu);
    expect(await screen.findByRole("link", { name: /^log in$/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^sign up$/i })).toBeInTheDocument();
  });

  it("uses compact header spacing when compact is set", () => {
    mockedUseAuth.mockReturnValue({
      user: null,
      loading: false,
      authenticated: false,
      refreshUser: vi.fn(),
      setUser: vi.fn(),
      logout: vi.fn(),
    });
    renderNav({ compact: true });
    expect(screen.getByRole("banner")).toHaveClass("py-2");
  });
});
