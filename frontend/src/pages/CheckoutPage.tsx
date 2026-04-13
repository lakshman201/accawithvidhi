import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { useCallback, useState } from "react";
import { fetchCourseBySlug } from "@/api/courses";
import type { CreateOrderResponse } from "@/api/payments";
import { createMockOrder, verifyMockPayment } from "@/api/payments";
import { PageHeader } from "@/components/shared/PageHeader";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

type Phase = "review" | "creating" | "pay" | "verifying" | "success" | "error";

export function CheckoutPage() {
  const { slug } = useParams<{ slug: string }>();
  const queryClient = useQueryClient();
  const { authenticated, loading: authLoading } = useAuth();

  const [phase, setPhase] = useState<Phase>("review");
  const [order, setOrder] = useState<CreateOrderResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const checkoutPath = slug ? `/courses/${slug}/checkout` : "/courses";

  const { data: course, isLoading, isError, error } = useQuery({
    queryKey: ["course", slug],
    queryFn: () => fetchCourseBySlug(slug!),
    enabled: !!slug,
  });

  const resetToReview = useCallback(() => {
    setPhase("review");
    setOrder(null);
    setErrorMessage(null);
  }, []);

  async function handleCreateOrder(): Promise<void> {
    if (!course) return;
    setErrorMessage(null);
    setPhase("creating");
    try {
      const o = await createMockOrder(course.id);
      if (!o.debug_gateway_payment_id || !o.debug_signature) {
        throw new Error("Mock checkout payload missing from server.");
      }
      setOrder(o);
      setPhase("pay");
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : "Could not create order.");
      setPhase("error");
    }
  }

  async function handleCompletePayment(): Promise<void> {
    if (!order?.debug_gateway_payment_id || !order.debug_signature) {
      setErrorMessage("Order data is incomplete. Start again.");
      setPhase("error");
      return;
    }
    setErrorMessage(null);
    setPhase("verifying");
    try {
      await verifyMockPayment(order.order_id, order.debug_gateway_payment_id, order.debug_signature);
      await queryClient.invalidateQueries({ queryKey: ["course", slug] });
      setPhase("success");
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : "Payment verification failed.");
      setPhase("error");
    }
  }

  if (!slug) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Invalid link</AlertTitle>
        <AlertDescription>
          <Link to="/courses" className="font-medium underline">
            Back to catalog
          </Link>
        </AlertDescription>
      </Alert>
    );
  }

  if (isLoading || authLoading) {
    return (
      <div className="mx-auto max-w-lg space-y-4 py-4">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    );
  }

  if (isError || !course) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Course not found</AlertTitle>
        <AlertDescription>
          {error instanceof Error ? error.message : "We could not load this course."}{" "}
          <Link to="/courses" className="font-medium underline">
            Browse courses
          </Link>
        </AlertDescription>
      </Alert>
    );
  }

  if (!authenticated) {
    return (
      <>
        <PageHeader
          title="Checkout"
          description="Sign in to complete your purchase."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Courses", to: "/courses" },
            { label: course.title, to: `/courses/${course.slug}` },
            { label: "Checkout" },
          ]}
        />
        <Card className="mx-auto max-w-lg shadow-card">
          <CardHeader>
            <CardTitle className="font-heading text-xl">Sign in required</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>You need an account to enroll and pay for this course.</p>
            <Button className="w-full min-h-[48px]" asChild>
              <Link to="/login" state={{ from: { pathname: checkoutPath } }} replace>
                Log in
              </Link>
            </Button>
            <p className="text-center">
              New here?{" "}
              <Link to="/register" className="font-medium text-primary hover:underline">
                Create an account
              </Link>
            </p>
          </CardContent>
        </Card>
      </>
    );
  }

  if (course.is_enrolled === true) {
    return (
      <>
        <PageHeader
          title="Already enrolled"
          description="You already have access to this course."
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Courses", to: "/courses" },
            { label: course.title, to: `/courses/${course.slug}` },
            { label: "Checkout" },
          ]}
        />
        <Card className="mx-auto max-w-lg border-primary/20 shadow-card">
          <CardContent className="flex flex-col items-center gap-4 pt-8 pb-8 text-center">
            <CheckCircle2 className="h-12 w-12 text-primary" aria-hidden />
            <p className="font-heading text-lg font-semibold">You are enrolled in {course.title}</p>
            <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
              <Button asChild className="min-h-[48px]">
                <Link to={`/courses/${course.id}/study`}>Open Study Hub</Link>
              </Button>
              <Button variant="outline" asChild className="min-h-[48px]">
                <Link to={`/courses/${course.slug}`}>Course page</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </>
    );
  }

  const isCreating = phase === "creating";
  const isVerifying = phase === "verifying";

  return (
    <>
      <PageHeader
        title="Checkout"
        description="Mock payment flow — no real card charge. Production will use a payment gateway."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Courses", to: "/courses" },
          { label: course.title, to: `/courses/${course.slug}` },
          { label: "Checkout" },
        ]}
      />

      <div className="mx-auto max-w-lg space-y-6">
        {phase === "error" && errorMessage && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Something went wrong</AlertTitle>
            <AlertDescription className="space-y-3">
              <p>{errorMessage}</p>
              <div className="flex flex-wrap gap-2">
                <Button type="button" size="sm" variant="secondary" onClick={resetToReview}>
                  Try again
                </Button>
                <Button type="button" size="sm" variant="outline" asChild>
                  <Link to={`/courses/${course.slug}`}>Back to course</Link>
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {phase === "success" && (
          <Card className="border-primary/20 shadow-card">
            <CardContent className="flex flex-col items-center gap-4 pt-10 pb-10 text-center">
              <CheckCircle2 className="h-14 w-14 text-primary" aria-hidden />
              <div>
                <p className="font-heading text-xl font-bold">Payment successful</p>
                <p className="mt-2 text-sm text-muted-foreground">Your enrollment is active. You can open the Study Hub anytime.</p>
              </div>
              <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
                <Button asChild className="min-h-[48px]" variant="accent">
                  <Link to={`/courses/${course.id}/study`}>Go to Study Hub</Link>
                </Button>
                <Button variant="outline" asChild className="min-h-[48px]">
                  <Link to={`/courses/${course.slug}`}>View course</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {phase !== "success" && (
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="font-heading text-lg">Order summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium text-foreground">{course.title}</p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
                  {course.price} <span className="text-base font-medium text-muted-foreground">{course.currency}</span>
                </p>
              </div>
              <Separator />
              {(phase === "review" || phase === "creating") && (
                <p className="text-sm text-muted-foreground">
                  Step 1 of 2: confirm the course and price, then we will create a test order on the server.
                </p>
              )}
              {(phase === "pay" || phase === "verifying") && order && (
                <div className="rounded-lg border border-border/80 bg-muted/30 p-4 text-sm">
                  <p className="font-medium text-foreground">Step 2 of 2: mock payment</p>
                  <p className="mt-2 text-muted-foreground">
                    Order <span className="font-mono text-foreground">#{order.order_id}</span> — gateway ref{" "}
                    <span className="break-all font-mono text-xs text-foreground">{order.gateway_order_id}</span>
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    In production this step would open Razorpay (or similar). Here we only verify the mock signature.
                  </p>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex flex-col gap-2 border-t pt-6 sm:flex-row sm:justify-end">
              <Button type="button" variant="outline" className="w-full min-h-[48px] sm:w-auto" asChild>
                <Link to={`/courses/${course.slug}`}>Cancel</Link>
              </Button>
              {(phase === "review" || phase === "creating") && (
                <Button
                  type="button"
                  className="w-full min-h-[48px] sm:w-auto"
                  variant="accent"
                  onClick={() => void handleCreateOrder()}
                  disabled={isCreating}
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating order…
                    </>
                  ) : (
                    "Continue to payment"
                  )}
                </Button>
              )}
              {(phase === "pay" || phase === "verifying") && order && (
                <Button
                  type="button"
                  className="w-full min-h-[48px] sm:w-auto"
                  variant="accent"
                  onClick={() => void handleCompletePayment()}
                  disabled={isVerifying}
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying…
                    </>
                  ) : (
                    "Complete mock payment"
                  )}
                </Button>
              )}
              {(phase === "creating" || phase === "verifying") && (
                <span className="sr-only" aria-live="polite">
                  {phase === "creating" ? "Creating order" : "Verifying payment"}
                </span>
              )}
            </CardFooter>
          </Card>
        )}
      </div>
    </>
  );
}
