import type { CourseDetail } from "@/api/types";

export function courseDetailFixture(overrides: Partial<CourseDetail> = {}): CourseDetail {
  return {
    id: 42,
    title: "ACCA F1",
    slug: "acca-f1",
    description: "Intro",
    price: "99.00",
    currency: "INR",
    category: null,
    tags: [],
    thumbnail_url: null,
    is_enrolled: false,
    outline: [],
    ...overrides,
  };
}
