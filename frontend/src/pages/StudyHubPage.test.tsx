import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contentTreeFixture, courseListItemFixture, paginatedCoursesFixture } from "@/test/fixtures";
import { renderWithProviders } from "@/test/render";
import { StudyHubLandingPage, StudyHubPage } from "./StudyHubPage";

describe("StudyHubLandingPage", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows landing error copy", async () => {
    vi.mocked(fetch).mockRejectedValue(new Error("hub-down"));
    renderWithProviders(
      <Routes>
        <Route path="/study" element={<StudyHubLandingPage />} />
      </Routes>,
      { initialEntries: ["/study"] },
    );
    expect(await screen.findByText("hub-down")).toBeInTheDocument();
  });

  it("shows skeletons while loading", () => {
    vi.mocked(fetch).mockImplementation(() => new Promise(() => {}));
    renderWithProviders(
      <Routes>
        <Route path="/study" element={<StudyHubLandingPage />} />
      </Routes>,
      { initialEntries: ["/study"] },
    );
    expect(document.querySelector(".animate-pulse")).toBeTruthy();
  });

  it("shows empty catalog message", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify(paginatedCoursesFixture({ items: [], total: 0 })), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    renderWithProviders(
      <Routes>
        <Route path="/study" element={<StudyHubLandingPage />} />
      </Routes>,
      { initialEntries: ["/study"] },
    );
    expect(await screen.findByText(/no courses yet/i)).toBeInTheDocument();
  });

  it("lists courses with continue link", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify(
          paginatedCoursesFixture({
            items: [courseListItemFixture({ id: 3, slug: "s", title: "T" })],
          }),
        ),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    renderWithProviders(
      <Routes>
        <Route path="/study" element={<StudyHubLandingPage />} />
      </Routes>,
      { initialEntries: ["/study"] },
    );
    expect(await screen.findByText("T")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /continue studying/i })).toHaveAttribute("href", "/courses/3/study");
  });
});

describe("StudyHubPage", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows invalid course without id", () => {
    renderWithProviders(
      <Routes>
        <Route path="/courses/:courseId/study" element={<StudyHubPage />} />
      </Routes>,
      { initialEntries: ["/courses/not-num/study"] },
    );
    expect(screen.getByText(/invalid course/i)).toBeInTheDocument();
  });

  it("loads tree and selects item", async () => {
    const tree = contentTreeFixture([
      { id: 10, title: "Lesson A", content_type: "video", can_access: true },
    ]);
     vi.mocked(fetch).mockImplementation((input: RequestInfo | URL) => {
       const u = String(input);
       if (u.includes("/courses?") && u.includes("page_size=100")) {
         return Promise.resolve(
           new Response(
             JSON.stringify(paginatedCoursesFixture({ items: [courseListItemFixture({ id: 5, title: "TC" })] })),
             { status: 200, headers: { "Content-Type": "application/json" } },
           ),
         );
       }
       if (u.includes("/courses/5/content")) {
         return Promise.resolve(
           new Response(JSON.stringify(tree), { status: 200, headers: { "Content-Type": "application/json" } }),
         );
       }
       return Promise.reject(new Error(u));
     });

    renderWithProviders(
      <Routes>
        <Route path="/courses/:courseId/study" element={<StudyHubPage />} />
      </Routes>,
      { initialEntries: ["/courses/5/study"] },
    );

    const user = userEvent.setup();
    const btn = await screen.findByRole("button", { name: /lesson a/i });
    await user.click(btn);
    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Lesson A" })).toBeInTheDocument();
    });
  });

  it("shows tree error state", async () => {
      vi.mocked(fetch).mockImplementation((input: RequestInfo | URL) => {
       const u = String(input);
       if (u.includes("/courses?") && u.includes("page_size=100")) {
         return Promise.resolve(
           new Response(
             JSON.stringify(paginatedCoursesFixture({ items: [courseListItemFixture({ id: 2, title: "T2" })] })),
             { status: 200, headers: { "Content-Type": "application/json" } },
           ),
         );
       }
       if (u.includes("/courses/2/content")) {
         return Promise.reject(new Error("tree fail"));
       }
       return Promise.reject(new Error(u));
     });
    renderWithProviders(
      <Routes>
        <Route path="/courses/:courseId/study" element={<StudyHubPage />} />
      </Routes>,
      { initialEntries: ["/courses/2/study"] },
    );
    expect(await screen.findByText("tree fail")).toBeInTheDocument();
  });

  it("shows empty content message", async () => {
      vi.mocked(fetch).mockImplementation((input: RequestInfo | URL) => {
       const u = String(input);
       if (u.includes("/courses?") && u.includes("page_size=100")) {
         return Promise.resolve(
           new Response(
             JSON.stringify(paginatedCoursesFixture({ items: [courseListItemFixture({ id: 3 })] })),
             { status: 200, headers: { "Content-Type": "application/json" } },
           ),
         );
       }
       if (u.includes("/courses/3/content")) {
         return Promise.resolve(new Response(JSON.stringify([]), { status: 200, headers: { "Content-Type": "application/json" } }));
       }
       return Promise.reject(new Error(u));
     });
    renderWithProviders(
      <Routes>
        <Route path="/courses/:courseId/study" element={<StudyHubPage />} />
      </Routes>,
      { initialEntries: ["/courses/3/study"] },
    );
    expect(await screen.findByText(/no published content for this course/i)).toBeInTheDocument();
  });

  it("shows locked marker when an item is not accessible", async () => {
    const tree = contentTreeFixture([{ id: 20, title: "Locked L", content_type: "video", can_access: false }]);
      vi.mocked(fetch).mockImplementation((input: RequestInfo | URL) => {
       const u = String(input);
       if (u.includes("/courses?") && u.includes("page_size=100")) {
         return Promise.resolve(
           new Response(
             JSON.stringify(paginatedCoursesFixture({ items: [courseListItemFixture({ id: 4 })] })),
             { status: 200, headers: { "Content-Type": "application/json" } },
           ),
         );
       }
       if (u.includes("/courses/4/content")) {
         return Promise.resolve(
           new Response(JSON.stringify(tree), { status: 200, headers: { "Content-Type": "application/json" } }),
         );
       }
       return Promise.reject(new Error(u));
     });
    const user = userEvent.setup();
    renderWithProviders(
      <Routes>
        <Route path="/courses/:courseId/study" element={<StudyHubPage />} />
      </Routes>,
      { initialEntries: ["/courses/4/study"] },
    );
    const btn = await screen.findByRole("button", { name: /locked l/i });
    await user.click(btn);
    expect(await screen.findByText(/this item is locked/i)).toBeInTheDocument();
  });
});
