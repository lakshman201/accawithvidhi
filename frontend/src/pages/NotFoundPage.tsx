import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <p className="font-heading text-8xl font-extrabold text-primary/20">404</p>
      <h1 className="mt-4 font-heading text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted-foreground">The page you are looking for does not exist or was moved.</p>
      <Button asChild className="mt-8 min-h-[48px]">
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  );
}
