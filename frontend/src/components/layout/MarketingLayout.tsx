import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { RouteFallback } from "@/components/shared/RouteFallback";
import { TopNav } from "./TopNav";
import { Footer } from "./Footer";

export function MarketingLayout() {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      {!isHomePage && <TopNav />}
      <main id="main-content" className="flex-1">
        <div className={isHomePage ? "w-full" : "mx-auto w-full max-w-7xl px-4 py-8 md:py-10"}>
          <Suspense fallback={<RouteFallback />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
