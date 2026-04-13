import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { RouteFallback } from "@/components/shared/RouteFallback";
import { TopNav } from "./TopNav";

export function StudyLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#study-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to lesson list
      </a>
      <TopNav compact />
      <div className="flex min-h-0 flex-1 flex-col">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  );
}
