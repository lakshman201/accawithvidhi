import { screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  contentTreeFixture,
  courseDetailFixture,
  courseListItemFixture,
  paginatedCoursesFixture,
} from "@/test/fixtures";
import { renderAppTree } from "@/test/render";
import App from "./App";

function jsonOk(body: unknown): Promise<Response> {
  return Promise.resolve(
    new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" } }),
  );
}

/** Covers catalog, course detail, study landing, and study tree fetches used across routes. */
function stubStandardCatalogFetch() {
  vi.mocked(fetch).mockImplementation((input: RequestInfo | URL) => {
    const url = new URL(String(input));
    const p = url.pathname;

    if (p.endsWith("/courses/7/content")) {
      return jsonOk(contentTreeFixture([{ id: 1, title: "L1", content_type: "video", can_access: true }]));
    }
    if (/\/courses\/[^/]+\/content$/.test(p)) {
      return jsonOk([]);
    }
    if (p.endsWith("/courses/app-smoke") || (/\/courses\/[^/]+$/.test(p) && !p.endsWith("/courses"))) {
      const slug = p.split("/").pop()!;
      if (slug !== "content") {
        return jsonOk(courseDetailFixture({ slug, title: "Smoke Course", is_enrolled: false }));
      }
    }
    if (p.endsWith("/courses")) {
      const ps = url.searchParams.get("page_size") ?? "12";
      if (ps === "6") {
        return jsonOk(paginatedCoursesFixture({ page_size: 6, items: [courseListItemFixture()], total: 1 }));
      }
      if (ps === "50") {
        return jsonOk(
          paginatedCoursesFixture({
            page_size: 50,
            items: [courseListItemFixture({ id: 7, slug: "app-smoke", title: "Hub Course" })],
            total: 1,
          }),
        );
      }
      if (ps === "100") {
        return jsonOk(
          paginatedCoursesFixture({
            page_size: 100,
            items: [courseListItemFixture({ id: 7, title: "Hub Course" })],
            total: 1,
          }),
        );
      }
      return jsonOk(paginatedCoursesFixture());
    }
    return Promise.reject(new Error(`unmocked fetch: ${String(input)}`));
  });
}

describe("App", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    window.history.pushState({}, "", "/");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.pushState({}, "", "/");
  });

   it("renders home with visible hero (full app shell)", async () => {
     stubStandardCatalogFetch();

     renderAppTree(<App />);

     expect(await screen.findByRole("heading", { name: /master acca/i })).toBeVisible();
   });

  it("redirects unknown paths to 404", async () => {
    stubStandardCatalogFetch();
    window.history.pushState({}, "", "/no-such-route");
    renderAppTree(<App />);
    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /page not found/i })).toBeInTheDocument();
    });
  });

  it("loads the courses catalog route", async () => {
    window.history.pushState({}, "", "/courses");
    stubStandardCatalogFetch();
    renderAppTree(<App />);
    expect(await screen.findByRole("heading", { name: /^courses$/i })).toBeInTheDocument();
  });

  it("loads login, register, and verify-email routes", async () => {
    stubStandardCatalogFetch();
    for (const path of ["/login", "/register", "/verify-email"]) {
      window.history.pushState({}, "", path);
      const { unmount } = renderAppTree(<App />);
      const label =
        path === "/login" ? /welcome back/i : path === "/register" ? /create account/i : /verify email/i;
      expect(await screen.findByText(label)).toBeInTheDocument();
      unmount();
    }
  });

  it("loads course detail and checkout shells", async () => {
    stubStandardCatalogFetch();
    window.history.pushState({}, "", "/courses/app-smoke");
    const { unmount } = renderAppTree(<App />);
    expect(await screen.findByRole("heading", { name: /smoke course/i })).toBeInTheDocument();
    unmount();

    window.history.pushState({}, "", "/courses/app-smoke/checkout");
    renderAppTree(<App />);
    expect(await screen.findByText(/sign in required/i)).toBeInTheDocument();
  });

  it("loads study landing and nested study hub", async () => {
    stubStandardCatalogFetch();
    window.history.pushState({}, "", "/study");
    const { unmount } = renderAppTree(<App />);
    expect(await screen.findByRole("heading", { name: /your study hub/i })).toBeInTheDocument();
    unmount();

    window.history.pushState({}, "", "/courses/7/study");
    renderAppTree(<App />);
    expect(await screen.findByRole("button", { name: /l1/i })).toBeInTheDocument();
  });
});
