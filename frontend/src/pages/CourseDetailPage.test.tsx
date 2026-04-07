import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import * as coursesApi from "@/api/courses";
import { useAuth } from "@/hooks/useAuth";
import { CourseDetailPage } from "@/pages/CourseDetailPage";
import { courseDetailFixture } from "@/test/fixtures";

vi.mock("@/hooks/useAuth", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/api/courses", () => ({
  fetchCourseBySlug: vi.fn(),
}));

const mockedUseAuth = vi.mocked(useAuth);
const mockedFetchCourse = vi.mocked(coursesApi.fetchCourseBySlug);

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

function renderDetail(slugPath: string) {
  const client = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[slugPath]}>
        <Routes>
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("CourseDetailPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("links authenticated users to the dedicated checkout route", async () => {
    mockedUseAuth.mockReturnValue({ ...authDefaults(), authenticated: true });
    mockedFetchCourse.mockResolvedValue(courseDetailFixture({ slug: "acca-f1", is_enrolled: false }));
    renderDetail("/courses/acca-f1");

    await waitFor(() => {
      expect(mockedFetchCourse).toHaveBeenCalledWith("acca-f1");
    });

    const checkout = await screen.findByRole("link", { name: /continue to checkout/i });
    expect(checkout).toHaveAttribute("href", "/courses/acca-f1/checkout");
  });

  it("sends guests to login with checkout as the return target", async () => {
    mockedUseAuth.mockReturnValue({ ...authDefaults(), authenticated: false });
    mockedFetchCourse.mockResolvedValue(courseDetailFixture({ slug: "acca-f1", is_enrolled: null }));
    renderDetail("/courses/acca-f1");

    const buy = await screen.findByRole("link", { name: /log in to buy/i });
    expect(buy).toHaveAttribute("href", "/login");
  });

  it("shows Study Hub when already enrolled", async () => {
    mockedUseAuth.mockReturnValue({ ...authDefaults(), authenticated: true });
    mockedFetchCourse.mockResolvedValue(courseDetailFixture({ id: 99, is_enrolled: true }));
    renderDetail("/courses/acca-f1");

    const hub = await screen.findByRole("link", { name: /open study hub/i });
    expect(hub).toHaveAttribute("href", "/courses/99/study");
  });
});
