import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import { toast } from "sonner";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "@/test/render";
import { RegisterPage } from "./RegisterPage";

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

describe("RegisterPage", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows mismatch when passwords differ", async () => {
    renderWithProviders(
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
      </Routes>,
      { initialEntries: ["/register"] },
    );
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/full name/i), "N");
    await user.type(screen.getByLabelText(/^email$/i), "n@test.com");
    await user.type(screen.getByLabelText(/^password$/i), "password12");
    await user.type(screen.getByLabelText(/confirm/i), "password99");
    await user.click(screen.getByRole("button", { name: /sign up|create/i }));
    expect(await screen.findByText(/passwords do not match/i)).toBeInTheDocument();
  });

  it("registers and navigates to verify", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ message: "registered", debug_otp: "123456" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    renderWithProviders(
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-email" element={<p>Verify screen</p>} />
      </Routes>,
      { initialEntries: ["/register"] },
    );
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/full name/i), "N");
    await user.type(screen.getByLabelText(/^email$/i), "n@test.com");
    await user.type(screen.getByLabelText(/^password$/i), "password12");
    await user.type(screen.getByLabelText(/confirm/i), "password12");
    await user.click(screen.getByRole("button", { name: /sign up|create/i }));
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalled();
    });
    expect(toast.info).toHaveBeenCalled();
    expect(await screen.findByText(/verify screen/i)).toBeInTheDocument();
  });

  it("surfaces API errors", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ error: { message: "Email taken" } }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }),
    );
    renderWithProviders(
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
      </Routes>,
      { initialEntries: ["/register"] },
    );
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/full name/i), "N");
    await user.type(screen.getByLabelText(/^email$/i), "n@test.com");
    await user.type(screen.getByLabelText(/^password$/i), "password12");
    await user.type(screen.getByLabelText(/confirm/i), "password12");
    await user.click(screen.getByRole("button", { name: /sign up|create/i }));
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Email taken");
    });
  });
});
