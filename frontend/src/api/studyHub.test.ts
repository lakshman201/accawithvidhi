import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchCourseContentTree } from "./studyHub";

describe("studyHub API", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("fetchCourseContentTree hits course content endpoint", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify([{ id: 1, title: "L", content_type: "video", is_free: false, can_access: true }]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    const rows = await fetchCourseContentTree(99);
    expect(rows).toHaveLength(1);
    expect(String(vi.mocked(fetch).mock.calls[0][0])).toContain("/courses/99/content");
  });
});
