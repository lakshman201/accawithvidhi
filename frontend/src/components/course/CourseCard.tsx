import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { CourseListItem } from "@/api/types";
import { cn } from "@/lib/utils";

type Props = {
  course: CourseListItem;
  className?: string;
};

export function CourseCard({ course, className }: Props) {
  return (
    <Card
      className={cn(
        "group overflow-hidden border-border/80 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg",
        className,
      )}
    >
      <div
        className="h-32 bg-gradient-to-br from-primary/15 via-primary/5 to-accent/10"
        role="img"
        aria-hidden
        style={
          course.thumbnail_url
            ? { backgroundImage: `url(${course.thumbnail_url})`, backgroundSize: "cover", backgroundPosition: "center" }
            : undefined
        }
      />
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center gap-2">
          {course.category && (
            <Badge variant="secondary" className="font-normal">
              {course.category}
            </Badge>
          )}
          {course.is_enrolled && (
            <Badge className="bg-primary/10 text-primary hover:bg-primary/15">Enrolled</Badge>
          )}
        </div>
        <h3 className="font-heading text-lg font-bold leading-snug">
          <Link to={`/courses/${course.slug}`} className="hover:text-primary">
            {course.title}
          </Link>
        </h3>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {course.description
            ? `${course.description.slice(0, 140)}${course.description.length > 140 ? "…" : ""}`
            : "View outline and pricing."}
        </p>
        {course.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {course.tags.slice(0, 4).map((t) => (
              <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
        )}
        <p className="mt-3 font-mono text-lg font-semibold tabular-nums text-foreground">
          {course.price} <span className="text-sm font-medium text-muted-foreground">{course.currency}</span>
        </p>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 border-t pt-4">
        <Button asChild className="min-h-[44px] flex-1 sm:flex-none">
          <Link to={`/courses/${course.slug}`}>View details</Link>
        </Button>
        <Button variant="outline" asChild className="min-h-[44px] flex-1 sm:flex-none">
          <Link to={`/courses/${course.id}/study`}>Study Hub</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
