import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { fetchCourseContentTree } from "@/api/studyHub";
import { fetchCourses } from "@/api/courses";
import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { contentTypeIcon } from "@/components/study/contentIcons";
import { Lock, Menu } from "lucide-react";
import type { ContentTreeItem } from "@/api/types";

function TreeList({
  rows,
  selectedId,
  onSelect,
}: {
  rows: ContentTreeItem[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}) {
  return (
    <ul className="space-y-1" role="list">
      {rows.map((row) => {
        const Icon = contentTypeIcon(row.content_type);
        const active = selectedId === row.id;
        return (
          <li key={row.id}>
            <button
              type="button"
              onClick={() => onSelect(row.id)}
              className={`flex w-full min-h-[44px] items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                active ? "bg-primary/10 text-primary" : "hover:bg-muted"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
              <span className="min-w-0 flex-1 truncate font-medium">{row.title}</span>
              {row.is_free && (
                <Badge variant="secondary" className="shrink-0 text-[10px]">
                  Free
                </Badge>
              )}
              {row.can_access ? (
                <span className="h-2 w-2 shrink-0 rounded-full bg-green-500" title="Accessible" />
              ) : (
                <Lock className="h-4 w-4 shrink-0 text-muted-foreground" aria-label="Locked" />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function StudyMain({
  courseTitle,
  rows,
  selectedId,
  onSelect,
}: {
  courseTitle: string;
  rows: ContentTreeItem[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}) {
  const selected = selectedId ? rows.find((r) => r.id === selectedId) : null;
  const done = rows.filter((r) => r.can_access).length;
  const pct = rows.length ? Math.round((done / rows.length) * 100) : 0;

  return (
    <div className="flex min-h-[60vh] flex-col gap-6 lg:flex-row lg:gap-0">
      <aside className="hidden w-[240px] shrink-0 border-r border-border/60 pr-4 lg:block">
        <p className="font-heading text-sm font-bold leading-tight text-foreground">{courseTitle}</p>
        <p className="mt-1 text-xs text-muted-foreground">Course content</p>
        <div className="mt-4">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Progress (accessible items)</p>
          <Progress value={pct} className="h-2" />
          <p className="mt-1 text-xs text-muted-foreground">
            {done} / {rows.length} items accessible to you
          </p>
        </div>
        <ScrollArea className="mt-6 h-[calc(100vh-280px)] pr-3">
          <TreeList rows={rows} selectedId={selectedId} onSelect={onSelect} />
        </ScrollArea>
      </aside>

      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="mb-4 w-full gap-2">
              <Menu className="h-4 w-4" />
              Course content
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[min(100vw-2rem,280px)]">
            <SheetHeader>
              <SheetTitle className="text-left">{courseTitle}</SheetTitle>
            </SheetHeader>
            <ScrollArea className="mt-6 h-[70vh]">
              <TreeList rows={rows} selectedId={selectedId} onSelect={onSelect} />
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>

      <main id="study-main" className="min-w-0 flex-1 rounded-xl border border-border/60 bg-card p-6 shadow-sm">
        {!selected && (
          <div>
            <h2 className="font-heading text-xl font-bold">Study Hub</h2>
            <p className="mt-2 text-muted-foreground">
              Select a lesson from the list. Video, note, and live viewers will connect here in a future release.
            </p>
          </div>
        )}
        {selected && (
          <div>
            <Badge variant="outline" className="mb-2">
              {selected.content_type}
            </Badge>
            <h2 className="font-heading text-2xl font-bold">{selected.title}</h2>
            <p className="mt-2 text-muted-foreground">
              {selected.can_access
                ? "You can access this item. Playback and documents will load here when wired to the content APIs."
                : "This item is locked—enroll or sign in as required."}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export function StudyHubPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const id = courseId ? parseInt(courseId, 10) : NaN;
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const { data: courses } = useQuery({
    queryKey: ["courses", "names"],
    queryFn: () => fetchCourses({ page: 1, page_size: 100, sort: "newest" }),
  });

  const courseTitle = courses?.items.find((c) => c.id === id)?.title ?? `Course #${id}`;

  const { data: rows, isLoading, isError, error } = useQuery({
    queryKey: ["content-tree", id],
    queryFn: () => fetchCourseContentTree(id),
    enabled: !Number.isNaN(id),
  });

  if (Number.isNaN(id)) {
    return <p className="text-destructive">Invalid course.</p>;
  }

  return (
    <>
      <PageHeader
        title="Study Hub"
        description="Lessons and materials for this course. Locked rows match API rules (401/403 when fetching content)."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Study Hub", to: "/study" },
          { label: courseTitle },
        ]}
      />

      {isLoading && (
        <div className="space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      )}
      {isError && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error instanceof Error ? error.message : "Could not load content."}
        </p>
      )}
      {!isLoading && !isError && rows && rows.length === 0 && (
        <p className="text-muted-foreground">No published content for this course.</p>
      )}
      {!isLoading && rows && rows.length > 0 && (
        <StudyMain courseTitle={courseTitle} rows={rows} selectedId={selectedId} onSelect={setSelectedId} />
      )}
    </>
  );
}

export function StudyHubLandingPage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["courses", "study-landing"],
    queryFn: () => fetchCourses({ page: 1, page_size: 50, sort: "newest" }),
  });

  return (
    <>
      <PageHeader
        title="Your Study Hub"
        description="Pick a course to see lessons, notes, videos, and live sessions in one place."
        crumbs={[{ label: "Home", to: "/" }, { label: "Study Hub" }]}
      />

      {isError && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error instanceof Error ? error.message : "Failed to load."}
        </p>
      )}

      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 w-full rounded-xl" />
          ))}
        </div>
      )}

      {!isLoading && data && data.items.length === 0 && <p className="text-muted-foreground">No courses yet.</p>}

      {!isLoading && data && data.items.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {data.items.map((c) => (
            <Card key={c.id} className="shadow-card transition-shadow hover:shadow-md">
              <CardContent className="p-6">
                <h2 className="font-heading text-lg font-bold">
                  <Link to={`/courses/${c.slug}`} className="hover:text-primary">
                    {c.title}
                  </Link>
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button asChild>
                    <Link to={`/courses/${c.id}/study`}>Continue studying</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to={`/courses/${c.slug}`}>Course page</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
