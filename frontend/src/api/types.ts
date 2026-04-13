export type PaginatedCourses = {
  items: CourseListItem[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
};

export type CourseListItem = {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  price: string;
  currency: string;
  category: string | null;
  tags: string[];
  thumbnail_url: string | null;
  is_enrolled: boolean;
};

export type ContentOutlineItem = {
  id: number;
  title: string;
  content_type: string;
  is_free: boolean;
  can_access: boolean;
};

export type CourseDetail = {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  price: string;
  currency: string;
  category: string | null;
  tags: string[];
  thumbnail_url: string | null;
  is_enrolled: boolean | null;
  outline: ContentOutlineItem[];
};

export type ContentTreeItem = {
  id: number;
  title: string;
  content_type: string;
  is_free: boolean;
  can_access: boolean;
};
