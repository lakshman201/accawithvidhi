import { Skeleton } from "@/components/ui/skeleton";

export function RouteFallback() {
  return (
    <div className="space-y-4 p-4">
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-6 w-1/2" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}
