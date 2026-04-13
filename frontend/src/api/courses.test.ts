import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchCourseBySlug, fetchCourses } from "./courses";

describe("courses API", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("fetchCourses builds query string", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          items: [],
          total: 0,
          page: 2,
          page_size: 10,
          total_pages: 0,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    await fetchCourses({ page: 2, page_size: 10, sort: "price_asc", category: "x", tag: "y" });
    const url = String(vi.mocked(fetch).mock.calls[0][0]);
    expect(url).toContain("page=2");
    expect(url).toContain("page_size=10");
    expect(url).toContain("sort=price_asc");
    expect(url).toContain("category=x");
    expect(url).toContain("tag=y");
  });

  it("fetchCourses omits empty params", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify({ items: [], total: 0, page: 1, page_size: 12, total_pages: 0 }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    await fetchCourses();
    const url = String(vi.mocked(fetch).mock.calls[0][0]);
    expect(url).toMatch(/\/courses\/?$/);
  });

  it("fetchCourseBySlug encodes slug", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } }),
    );
    await fetchCourseBySlug("a/b");
    expect(String(vi.mocked(fetch).mock.calls[0][0])).toContain(encodeURIComponent("a/b"));
  });
});
