import { apiGet } from "./client";
import type { CourseDetail, PaginatedCourses } from "./types";

export function fetchCourses(params?: {
  page?: number;
  page_size?: number;
  sort?: string;
  category?: string;
  tag?: string;
}): Promise<PaginatedCourses> {
  const sp = new URLSearchParams();
  if (params?.page) sp.set("page", String(params.page));
  if (params?.page_size) sp.set("page_size", String(params.page_size));
  if (params?.sort) sp.set("sort", params.sort);
  if (params?.category) sp.set("category", params.category);
  if (params?.tag) sp.set("tag", params.tag);
  const q = sp.toString();
  return apiGet<PaginatedCourses>(`/courses${q ? `?${q}` : ""}`);
}

export function fetchCourseBySlug(slug: string): Promise<CourseDetail> {
  return apiGet<CourseDetail>(`/courses/${encodeURIComponent(slug)}`);
}
