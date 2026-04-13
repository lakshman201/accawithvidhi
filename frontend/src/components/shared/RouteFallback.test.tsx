import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RouteFallback } from "./RouteFallback";

describe("RouteFallback", () => {
  it("renders skeleton placeholders", () => {
    const { container } = render(<RouteFallback />);
    expect(container.querySelectorAll('[data-slot="skeleton"]').length).toBeGreaterThan(0);
  });
});
