import { apiGet } from "./client";
import type { ContentTreeItem } from "./types";

export function fetchCourseContentTree(courseId: number): Promise<ContentTreeItem[]> {
  return apiGet<ContentTreeItem[]>(`/courses/${courseId}/content`);
}
