import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("merges class names and resolves tailwind conflicts", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("handles conditional classes", () => {
    const showHidden = false;
    const showBlock = true;
    expect(cn("base", showHidden && "hidden", showBlock && "block")).toBe("base block");
    
    const showHiddenTrue = true;
    const showBlockFalse = false;
    expect(cn("base", showHiddenTrue && "hidden", showBlockFalse && "block")).toBe("base hidden");
  });
});
