import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { paginatedCoursesFixture } from "@/test/fixtures";
import { renderWithProviders } from "@/test/render";
import { HomePage } from "./HomePage";

describe("HomePage", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

    function mockCoursesList() {
      vi.mocked(fetch).mockImplementation((input: RequestInfo | URL) => {
        const u = String(input);
        if (u.includes("/courses") && u.includes("page_size=6")) {
          return Promise.resolve(
            new Response(JSON.stringify(paginatedCoursesFixture({ total: 1 })), {
              status: 200,
              headers: { "Content-Type": "application/json" },
            }),
          );
        }
        return Promise.reject(new Error(`unmocked: ${u}`));
      });
    }

    it("renders hero heading visibly (regression: not stuck at opacity 0)", async () => {
      mockCoursesList();
      renderWithProviders(
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>,
        { initialEntries: ["/"] },
      );

      const h1 = await screen.findByRole("heading", {
        level: 1,
        name: /master acca with expert guidance/i,
      });
      expect(h1).toBeVisible();
      const opacity = window.getComputedStyle(h1).opacity;
      expect(parseFloat(opacity)).toBeGreaterThan(0.9);

      expect(screen.getByRole("link", { name: /explore programs/i })).toHaveAttribute("href", "/courses");
    });
});