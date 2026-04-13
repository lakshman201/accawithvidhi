import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { PageHeader } from "./PageHeader";

describe("PageHeader", () => {
  it("renders title and description", () => {
    render(
      <MemoryRouter>
        <PageHeader title="T" description="D" />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "T" })).toBeInTheDocument();
    expect(screen.getByText("D")).toBeInTheDocument();
  });

  it("renders breadcrumb links and current page", () => {
    render(
      <MemoryRouter>
        <PageHeader title="X" crumbs={[{ label: "Home", to: "/" }, { label: "Here" }]} />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByText("Here")).toBeInTheDocument();
  });
});
