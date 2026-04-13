import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "@/test/render";
import { StudyLayout } from "./StudyLayout";

describe("StudyLayout", () => {
  it("renders skip link, compact top nav, and outlet", () => {
    renderWithProviders(
      <Routes>
        <Route element={<StudyLayout />}>
          <Route path="courses/:courseId/study" element={<main id="study-main">Lesson area</main>} />
        </Route>
      </Routes>,
      { initialEntries: ["/courses/1/study"] },
    );

    expect(screen.getByRole("link", { name: /skip to lesson list/i })).toHaveAttribute("href", "#study-main");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByText("Lesson area")).toBeInTheDocument();
  });
});
