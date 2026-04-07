import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, GraduationCap, Sparkles } from "lucide-react";
import { fetchCourses } from "@/api/courses";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course/CourseCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const fade = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

export function HomePage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["courses", "teaser"],
    queryFn: () => fetchCourses({ page: 1, page_size: 6, sort: "newest" }),
  });

  return (
    <div className="space-y-20 pb-8">
      <section className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-primary/90 via-primary to-primary/80 px-6 py-16 text-primary-foreground shadow-lg md:px-12 md:py-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.div initial={fade.initial} animate={fade.animate} transition={{ duration: 0.45 }}>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              ACCA & finance learning
            </p>
            <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight md:text-4xl lg:text-5xl">
              Master ACCA with structured courses and a focused Study Hub
            </h1>
            <p className="mt-5 text-lg text-primary-foreground/90 md:text-xl">
              Browse the catalog, enroll when you are ready, and learn with videos, notes, and live sessions in one
              place.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" variant="secondary" className="min-h-[48px] gap-2 text-primary" asChild>
                <Link to="/courses">
                  Explore courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="min-h-[48px] border-white/40 bg-transparent text-primary-foreground hover:bg-white/10"
                asChild
              >
                <Link to="/study">Go to Study Hub</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="grid gap-6 border-y border-border/60 py-10 sm:grid-cols-3">
        {[
          { n: "500+", l: "Learners (goal)" },
          { n: "20+", l: "Courses (goal)" },
          { n: "Live", l: "Sessions & support" },
        ].map((s) => (
          <div key={s.l} className="text-center">
            <p className="font-heading text-3xl font-bold text-primary">{s.n}</p>
            <p className="text-sm text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="how-title">
        <h2 id="how-title" className="font-heading text-2xl font-bold md:text-3xl">
          How it works
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              step: "1",
              title: "Browse",
              body: "Filter by topic, compare pricing, and read outlines before you commit.",
              icon: BookOpen,
            },
            {
              step: "2",
              title: "Enroll",
              body: "Unlock paid modules when you purchase—free items stay open where marked.",
              icon: GraduationCap,
            },
            {
              step: "3",
              title: "Study",
              body: "Use the Study Hub for videos, notes, live classes, and tests in one flow.",
              icon: Sparkles,
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-border/80 bg-card p-6 shadow-card transition-shadow hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-heading text-lg font-bold text-primary">
                {item.step}
              </div>
              <item.icon className="mt-4 h-6 w-6 text-accent" aria-hidden />
              <h3 className="mt-2 font-heading text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="catalog-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="catalog-title" className="font-heading text-2xl font-bold md:text-3xl">
              Popular courses
            </h2>
            <p className="mt-1 text-muted-foreground">From our published catalog—updated as new courses go live.</p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/courses">
              View all
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {isError && (
          <p className="mt-6 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error instanceof Error ? error.message : "Could not load courses."}
          </p>
        )}

        {isLoading && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-3 rounded-xl border p-4">
                <Skeleton className="h-32 w-full rounded-lg" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && !isError && data && data.items.length === 0 && (
          <p className="mt-8 text-muted-foreground">No published courses yet—check back soon.</p>
        )}

        {!isLoading && data && data.items.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="font-heading text-2xl font-bold md:text-3xl">Why study here</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { t: "Structured content", d: "Clear progression from basics to exam readiness." },
            { t: "Live classes", d: "Join sessions when scheduled—recordings where available." },
            { t: "Practice & notes", d: "MCQs, mocks, and PDFs aligned to your syllabus." },
            { t: "Trust-first UX", d: "Clean interface built for focus—no clutter." },
          ].map((x) => (
            <div key={x.t} className="rounded-xl border border-border/60 bg-muted/30 p-5">
              <h3 className="font-heading font-semibold">{x.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-accent px-6 py-12 text-center text-accent-foreground shadow-md">
        <h2 className="font-heading text-2xl font-bold">Ready to start?</h2>
        <p className="mx-auto mt-2 max-w-lg text-accent-foreground/95">Create a free account to track enrollment and access your Study Hub.</p>
        <Button size="lg" variant="secondary" className="mt-6 min-h-[48px] text-accent" asChild>
          <Link to="/register">Create free account</Link>
        </Button>
      </section>

      <section>
        <h2 className="font-heading text-xl font-bold">FAQ</h2>
        <Accordion type="single" collapsible className="mt-4 w-full">
          <AccordionItem value="a">
            <AccordionTrigger>Do I need an account to browse courses?</AccordionTrigger>
            <AccordionContent>No—catalog and course outlines are public. Sign in to see enrollment status and access gated content.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>What about free content?</AccordionTrigger>
            <AccordionContent>Items marked free in the outline are accessible according to the rules shown next to each lesson.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
}
