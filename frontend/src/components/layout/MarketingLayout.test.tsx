import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "@/test/render";
import { MarketingLayout } from "./MarketingLayout";

describe("MarketingLayout", () => {
  it("renders outlet inside main with top nav", () => {
    renderWithProviders(
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route path="/courses" element={<p>Inside</p>} />
        </Route>
      </Routes>,
      { initialEntries: ["/courses"] },
    );
    expect(screen.getByText("Inside")).toBeInTheDocument();
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });
});
