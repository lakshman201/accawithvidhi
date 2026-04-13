import { ClipboardList, FileText, Play, Radio } from "lucide-react";
import { describe, expect, it } from "vitest";
import { contentTypeIcon } from "./contentIcons";

describe("contentTypeIcon", () => {
  it("maps video note live test types", () => {
    expect(contentTypeIcon("VIDEO")).toBe(Play);
    expect(contentTypeIcon("note")).toBe(FileText);
    expect(contentTypeIcon("LIVE_CLASS")).toBe(Radio);
    expect(contentTypeIcon("MCQ_TEST")).toBe(ClipboardList);
  });

  it("defaults unknown types to FileText", () => {
    expect(contentTypeIcon("unknown")).toBe(FileText);
  });
});
