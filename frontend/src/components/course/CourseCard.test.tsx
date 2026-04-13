import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { courseListItemFixture } from "@/test/fixtures";
import { CourseCard } from "./CourseCard";

describe("CourseCard", () => {
  it("links to detail and study hub", () => {
    const course = courseListItemFixture({ slug: "s1", id: 7, title: "My Course" });
    render(
      <MemoryRouter>
        <CourseCard course={course} />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "My Course" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view details/i })).toHaveAttribute("href", "/courses/s1");
    expect(screen.getByRole("link", { name: /study hub/i })).toHaveAttribute("href", "/courses/7/study");
  });

  it("shows enrolled badge and truncates long description", () => {
    const long = "x".repeat(200);
    const course = courseListItemFixture({
      is_enrolled: true,
      description: long,
      category: "Cat",
    });
    render(
      <MemoryRouter>
        <CourseCard course={course} />
      </MemoryRouter>,
    );
    expect(screen.getByText("Enrolled")).toBeInTheDocument();
    expect(screen.getByText("Cat")).toBeInTheDocument();
    expect(screen.getByText(/…$/)).toBeInTheDocument();
  });

  it("uses placeholder when no description", () => {
    const course = courseListItemFixture({ description: null });
    render(
      <MemoryRouter>
        <CourseCard course={course} />
      </MemoryRouter>,
    );
    expect(screen.getByText(/view outline and pricing/i)).toBeInTheDocument();
  });
});
