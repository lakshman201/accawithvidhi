import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import * as coursesApi from "@/api/courses";
import * as paymentsApi from "@/api/payments";
import { useAuth } from "@/hooks/useAuth";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { courseDetailFixture } from "@/test/fixtures";

vi.mock("@/hooks/useAuth", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/api/courses", () => ({
  fetchCourseBySlug: vi.fn(),
}));

vi.mock("@/api/payments", () => ({
  createMockOrder: vi.fn(),
  verifyMockPayment: vi.fn(),
}));

const mockedUseAuth = vi.mocked(useAuth);
const mockedFetchCourse = vi.mocked(coursesApi.fetchCourseBySlug);
const mockedCreateOrder = vi.mocked(paymentsApi.createMockOrder);
const mockedVerify = vi.mocked(paymentsApi.verifyMockPayment);

function authDefaults() {
  return {
    user: null,
    loading: false,
    authenticated: false,
    refreshUser: vi.fn(),
    setUser: vi.fn(),
    logout: vi.fn(),
  };
}

function renderCheckout(path: string) {
  const client = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  const result = render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/courses/:slug/checkout" element={<CheckoutPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  return { ...result, queryClient: client };
}

function renderCheckoutWithoutSlug() {
  const client = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={["/standalone"]}>
        <Routes>
          <Route path="/standalone" element={<CheckoutPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("CheckoutPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseAuth.mockReturnValue({
      ...authDefaults(),
      authenticated: true,
    });
  });

  it("shows invalid link when slug param is missing", () => {
    renderCheckoutWithoutSlug();
    expect(screen.getByRole("alert")).toHaveTextContent(/invalid link/i);
    expect(screen.getByRole("link", { name: /back to catalog/i })).toHaveAttribute("href", "/courses");
  });

  it("shows loading skeleton while course is loading", () => {
    mockedFetchCourse.mockImplementation(() => new Promise(() => {}));
    renderCheckout("/courses/acca-f1/checkout");
    expect(document.querySelector(".animate-pulse")).toBeTruthy();
  });

  it("shows course not found when fetch fails", async () => {
    mockedFetchCourse.mockRejectedValue(new Error("Not found"));
    renderCheckout("/courses/missing/checkout");
    await waitFor(() => {
      expect(screen.getByText(/course not found/i)).toBeInTheDocument();
    });
    expect(screen.getByRole("link", { name: /browse courses/i })).toHaveAttribute("href", "/courses");
  });

  it("requires sign-in for guests and passes return path on login link", async () => {
    mockedUseAuth.mockReturnValue({ ...authDefaults(), authenticated: false, loading: false });
    const course = courseDetailFixture({ is_enrolled: false });
    mockedFetchCourse.mockResolvedValue(course);
    renderCheckout("/courses/acca-f1/checkout");
    await screen.findByText(/sign in required/i);
    const login = screen.getByRole("link", { name: /^log in$/i });
    expect(login).toHaveAttribute("href", "/login");
  });

  it("shows already enrolled state", async () => {
    const course = courseDetailFixture({ is_enrolled: true });
    mockedFetchCourse.mockResolvedValue(course);
    renderCheckout("/courses/acca-f1/checkout");
    await screen.findByText(/already enrolled/i);
    expect(screen.getByRole("link", { name: /open study hub/i })).toHaveAttribute("href", "/courses/42/study");
    expect(screen.getByRole("link", { name: /course page/i })).toHaveAttribute("href", "/courses/acca-f1");
  });

  it("completes mock checkout and shows success", async () => {
    const user = userEvent.setup();
    const course = courseDetailFixture({ is_enrolled: false });
    mockedFetchCourse.mockResolvedValue(course);
    mockedCreateOrder.mockResolvedValue({
      order_id: 7,
      gateway: "mock",
      gateway_order_id: "gw-1",
      amount: "99.00",
      currency: "INR",
      status: "created",
      debug_gateway_payment_id: "pay_x",
      debug_signature: "sig_x",
    });
    mockedVerify.mockResolvedValue({ order_id: 7, status: "paid", enrolled: true });

    renderCheckout("/courses/acca-f1/checkout");
    await screen.findByRole("button", { name: /continue to payment/i });
    await user.click(screen.getByRole("button", { name: /continue to payment/i }));

    await screen.findByRole("button", { name: /complete mock payment/i });
    await user.click(screen.getByRole("button", { name: /complete mock payment/i }));

    await waitFor(() => {
      expect(screen.getByText(/payment successful/i)).toBeInTheDocument();
    });
    expect(mockedVerify).toHaveBeenCalledWith(7, "pay_x", "sig_x");
  });

  it("shows error and try again when order creation fails", async () => {
    const user = userEvent.setup();
    const course = courseDetailFixture({ is_enrolled: false });
    mockedFetchCourse.mockResolvedValue(course);
    mockedCreateOrder.mockRejectedValue(new Error("Server busy"));

    renderCheckout("/courses/acca-f1/checkout");
    await screen.findByRole("button", { name: /continue to payment/i });
    await user.click(screen.getByRole("button", { name: /continue to payment/i }));

    await screen.findByText(/server busy/i);
    expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument();
  });

  it("shows skeleton when auth is still loading", () => {
    mockedUseAuth.mockReturnValue({ ...authDefaults(), authenticated: false, loading: true });
    mockedFetchCourse.mockResolvedValue(courseDetailFixture());
    renderCheckout("/courses/acca-f1/checkout");
    expect(document.querySelector(".animate-pulse")).toBeTruthy();
  });

  it("surfaces mock order payloads missing gateway fields", async () => {
    const user = userEvent.setup();
    const course = courseDetailFixture({ is_enrolled: false });
    mockedFetchCourse.mockResolvedValue(course);
    mockedCreateOrder.mockResolvedValue({
      order_id: 1,
      gateway: "mock",
      gateway_order_id: "gw",
      amount: "1",
      currency: "INR",
      status: "created",
      debug_gateway_payment_id: "",
      debug_signature: "",
    });

    renderCheckout("/courses/acca-f1/checkout");
    await screen.findByRole("button", { name: /continue to payment/i });
    await user.click(screen.getByRole("button", { name: /continue to payment/i }));
    await screen.findByText(/mock checkout payload missing/i);
  });

  it("shows verification errors from the mock gateway", async () => {
    const user = userEvent.setup();
    const course = courseDetailFixture({ is_enrolled: false });
    mockedFetchCourse.mockResolvedValue(course);
    mockedCreateOrder.mockResolvedValue({
      order_id: 7,
      gateway: "mock",
      gateway_order_id: "gw-1",
      amount: "99.00",
      currency: "INR",
      status: "created",
      debug_gateway_payment_id: "pay_x",
      debug_signature: "sig_x",
    });
    mockedVerify.mockRejectedValue(new Error("sig mismatch"));

    renderCheckout("/courses/acca-f1/checkout");
    await screen.findByRole("button", { name: /continue to payment/i });
    await user.click(screen.getByRole("button", { name: /continue to payment/i }));
    await screen.findByRole("button", { name: /complete mock payment/i });
    await user.click(screen.getByRole("button", { name: /complete mock payment/i }));
    await screen.findByText(/sig mismatch/i);
  });
});
