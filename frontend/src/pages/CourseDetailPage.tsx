import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { fetchCourseBySlug } from "@/api/courses";
import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { contentTypeIcon } from "@/components/study/contentIcons";
import { Lock, Unlock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { authenticated } = useAuth();

  const { data: course, isLoading, isError, error } = useQuery({
    queryKey: ["course", slug],
    queryFn: () => fetchCourseBySlug(slug!),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-1/2 max-w-md" />
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-destructive">
        {error instanceof Error ? error.message : "Course not found."}{" "}
        <Link to="/courses" className="font-medium underline">
          Back to catalog
        </Link>
      </div>
    );
  }
  const currentCourse = course;

  return (
    <>
      <PageHeader
        title={currentCourse.title}
        description={currentCourse.description ?? undefined}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Courses", to: "/courses" },
          { label: currentCourse.title },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="outline">Outline</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-6 space-y-4">
              {currentCourse.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {currentCourse.tags.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
              )}
              <p className="text-muted-foreground">
                {currentCourse.description ?? "No long description yet—see the outline for published modules."}
              </p>
              <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
                <h3 className="font-heading font-semibold">What you will get</h3>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
                  <li>Videos, notes, and live sessions as published in the outline</li>
                  <li>Free items are labeled; paid items unlock with enrollment</li>
                  <li>Study Hub keeps everything for this course in one place</li>
                </ul>
              </div>
            </TabsContent>
            <TabsContent value="outline" className="mt-6">
              {currentCourse.outline.length === 0 && <p className="text-muted-foreground">No published items yet.</p>}
              <ul className="space-y-2">
                {currentCourse.outline.map((row) => {
                  const Icon = contentTypeIcon(row.content_type);
                  return (
                    <li
                      key={row.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/80 bg-card px-4 py-3"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                        <span>
                          <span className="font-medium">{row.title}</span>
                          <span className="ml-2 text-sm text-muted-foreground">
                            ({row.content_type}
                            {row.is_free ? ", free" : ""})
                          </span>
                        </span>
                      </span>
                      <Badge variant={row.can_access ? "secondary" : "outline"} className="gap-1">
                        {row.can_access ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                        {row.can_access ? "Open" : "Locked"}
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            </TabsContent>
          </Tabs>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="font-heading text-xl">Enroll</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="font-mono text-3xl font-bold tabular-nums">
                {currentCourse.price}{" "}
                <span className="text-lg font-medium text-muted-foreground">{currentCourse.currency}</span>
              </p>
              {currentCourse.is_enrolled === true && <Badge className="bg-primary/10 text-primary hover:bg-primary/15">You are enrolled</Badge>}
              {currentCourse.is_enrolled === false && (
                <p className="text-sm text-muted-foreground">Not enrolled yet. Complete checkout to unlock paid items.</p>
              )}
              {currentCourse.is_enrolled === null && <p className="text-sm text-muted-foreground">Sign in to check enrollment.</p>}
              {currentCourse.is_enrolled === true ? (
                <Button className="w-full min-h-[48px]" variant="accent" asChild>
                  <Link to={`/courses/${currentCourse.id}/study`}>Open Study Hub</Link>
                </Button>
              ) : authenticated ? (
                <Button className="w-full min-h-[48px]" variant="accent" asChild>
                  <Link to={`/courses/${currentCourse.slug}/checkout`}>Continue to checkout</Link>
                </Button>
              ) : (
                <Button className="w-full min-h-[48px]" variant="accent" asChild>
                  <Link to="/login" state={{ from: { pathname: `/courses/${currentCourse.slug}/checkout` } }}>
                    Log in to buy
                  </Link>
                </Button>
              )}
              <Button variant="outline" className="w-full min-h-[48px]" asChild>
                <Link to="/courses">All courses</Link>
              </Button>
              <p className="text-xs text-muted-foreground">Checkout opens on a dedicated page with clear success and error states.</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </>
  );
}
