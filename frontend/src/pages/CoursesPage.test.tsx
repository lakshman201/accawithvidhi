import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { courseListItemFixture, paginatedCoursesFixture } from "@/test/fixtures";
import { renderWithProviders } from "@/test/render";
import { CoursesPage } from "./CoursesPage";

describe("CoursesPage", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("lists courses and paginates", async () => {
    const items = Array.from({ length: 12 }, (_, i) =>
      courseListItemFixture({ id: i + 1, slug: `c${i}`, title: `Course ${i}` }),
    );
    const page2Items = items.map((x, i) => ({ ...x, id: x.id + 100, title: `Page2-${i}`, slug: `p2-${i}` }));
     vi.mocked(fetch).mockImplementation((input: RequestInfo | URL) => {
       const u = new URL(String(input));
       if (!u.pathname.endsWith("/courses")) return Promise.reject(new Error("bad path"));
       const page = Number(u.searchParams.get("page") ?? "1");
       const body =
         page === 1
           ? paginatedCoursesFixture({ items, total: 24, page: 1, page_size: 12, total_pages: 2 })
           : paginatedCoursesFixture({
               items: page2Items,
               total: 24,
               page: 2,
               page_size: 12,
               total_pages: 2,
             });
       return Promise.resolve(
         new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" } }),
       );
     });

    renderWithProviders(
      <Routes>
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>,
      { initialEntries: ["/courses"] },
    );

    expect(await screen.findByRole("heading", { name: /courses/i })).toBeInTheDocument();
    expect(await screen.findByText("Course 0")).toBeInTheDocument();

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /next/i }));
    expect(await screen.findByText("Page2-0")).toBeInTheDocument();
    expect(screen.getByText(/page 2 of 2/i)).toBeInTheDocument();
  });

  it("shows error state", async () => {
    vi.mocked(fetch).mockRejectedValue(new Error("down"));
    renderWithProviders(
      <Routes>
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>,
      { initialEntries: ["/courses"] },
    );
    expect(await screen.findByText("down")).toBeInTheDocument();
  });

  it("shows loading skeletons before data arrives", () => {
    vi.mocked(fetch).mockImplementation(() => new Promise(() => {}));
    renderWithProviders(
      <Routes>
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>,
      { initialEntries: ["/courses"] },
    );
    expect(document.querySelectorAll(".animate-pulse").length).toBeGreaterThan(0);
  });

  it("shows empty catalog copy", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify(paginatedCoursesFixture({ items: [], total: 0, total_pages: 0 })), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    renderWithProviders(
      <Routes>
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>,
      { initialEntries: ["/courses"] },
    );
    expect(await screen.findByText(/no courses match your filters/i)).toBeInTheDocument();
  });

  it("uses singular course count for one result", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify(paginatedCoursesFixture({ total: 1, items: [courseListItemFixture()] })), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    renderWithProviders(
      <Routes>
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>,
      { initialEntries: ["/courses"] },
    );
    expect(await screen.findByText("1 course")).toBeInTheDocument();
  });

  it("changes sort and resets to page 1", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify(paginatedCoursesFixture()), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    const user = userEvent.setup();
    renderWithProviders(
      <Routes>
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>,
      { initialEntries: ["/courses"] },
    );
    await screen.findByRole("heading", { name: /courses/i });
    await user.click(screen.getByRole("combobox"));
    await user.click(await screen.findByRole("option", { name: /price ↑/i }));
    await waitFor(() => {
      const call = vi.mocked(fetch).mock.calls.find((c) => String(c[0]).includes("sort=price_asc"));
      expect(call).toBeTruthy();
    });
  });
});
