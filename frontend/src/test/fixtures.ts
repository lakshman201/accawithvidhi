import type { ContentTreeItem, CourseDetail, CourseListItem, PaginatedCourses } from "@/api/types";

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

export function courseListItemFixture(overrides: Partial<CourseListItem> = {}): CourseListItem {
  return {
    id: 1,
    title: "Sample Course",
    slug: "sample-course",
    description: "Short description for tests.",
    price: "49.00",
    currency: "INR",
    category: "ACCA",
    tags: ["F1", "intro"],
    thumbnail_url: null,
    is_enrolled: false,
    ...overrides,
  };
}

export function paginatedCoursesFixture(overrides: Partial<PaginatedCourses> = {}): PaginatedCourses {
  return {
    items: [courseListItemFixture()],
    total: 1,
    page: 1,
    page_size: 12,
    total_pages: 1,
    ...overrides,
  };
}

export function contentTreeFixture(items: Partial<ContentTreeItem>[] = [{}]): ContentTreeItem[] {
  return items.map((o, i) => ({
    id: o.id ?? i + 1,
    title: o.title ?? `Lesson ${i + 1}`,
    content_type: o.content_type ?? "video",
    is_free: o.is_free ?? false,
    can_access: o.can_access ?? true,
  }));
}
