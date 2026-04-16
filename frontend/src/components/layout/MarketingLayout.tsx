import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { RouteFallback } from "@/components/shared/RouteFallback";
import { TopNav } from "./TopNav";
import { Footer } from "./Footer";
import { useTheme } from "@/hooks/useTheme";
import { Mail, Share2, GraduationCap, Sparkles, Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CalendarCheck2, BookOpen, Phone, Users } from "lucide-react";

const leftNavItems = [
  { label: "PLANNERS", to: "/planners", icon: CalendarCheck2 },
  { label: "TEST SERIES", to: "/test-series", icon: GraduationCap },
  { label: "MOCK EVALUATION", to: "/mock-evaluation", icon: Users },
];

const rightNavItems = [
  { label: "CONSULTATION CALL", to: "/consultation-call", icon: Phone },
  { label: "COURSES", to: "/courses-new", icon: BookOpen },
  { label: "ABOUT US", to: "/about-us", icon: Users },
];

function CustomHeader() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <>
      {/* Top Bar */}
      <div
        className={`w-full border-b text-white relative overflow-hidden ${
          isDark
            ? "border-transparent bg-[linear-gradient(90deg,#07131a_0%,#0a1d28_45%,#10293a_100%)]"
            : "border-transparent bg-[linear-gradient(90deg,#101a2f_0%,#1c2f5e_45%,#2a4b88_100%)]"
        }`}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-4 -right-20 w-40 h-40 bg-[#FDE68A]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-4 -left-20 w-32 h-32 bg-[#7C3AED]/10 rounded-full blur-3xl animate-pulse" />
        </div>
        <div className="mx-auto flex min-h-[46px] max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] md:text-sm relative z-10">
          <div className="flex items-center gap-4 md:gap-5">
            <a
              href="mailto:accawithvidhi15@gmail.com"
              className="inline-flex items-center gap-1.5 text-slate-100 transition-all duration-300 hover:text-[#FDE68A] hover:scale-105"
            >
              <Mail className="h-3.5 w-3.5" />
              accawithvidhi15@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            {[
              { href: "https://www.linkedin.com/in/vidhi-kapoor-585856193?utm_source=share_via&utm_content=profile&utm_medium=member_ios", icon: Share2, label: "LinkedIn" },
              { href: "https://youtube.com/playlist?list=PL4-XhsDzQdjwU_dpsPnTMdy6sc13KtyXl&si=Q98-BFm2b6Ua0Htw", icon: GraduationCap, label: "Youtube" },
              { href: "https://www.instagram.com/acca_with_vidhi?igsh=bGcwazEyZjQ3YzFx&utm_source=qr", icon: Sparkles, label: "Instagram" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-slate-100 transition-all duration-300 hover:scale-110 hover:bg-[#FDE68A]/25 hover:text-[#FDE68A] hover:shadow-[0_0_15px_rgba(253,230,138,0.3)]"
              >
                <social.icon className="h-3.5 w-3.5" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all duration-300 hover:scale-110 hover:border-[#FDE68A]/80 hover:bg-[#FDE68A]/20 hover:text-[#FDE68A] hover:shadow-[0_0_15px_rgba(253,230,138,0.3)]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Button
              size="sm"
              className={`h-8 rounded-full border px-4 text-xs font-semibold text-white shadow-none transition-all duration-300 hover:scale-105 ${
                isDark
                  ? "border-[#67E8F9]/35 bg-[#0ea5a0] hover:bg-[#14b8a6] hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]"
                  : "border-[#FDBA74]/50 bg-[#f97316] hover:bg-[#ea580c] hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
              }`}
              asChild
            >
              <Link to="/login">Login</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div
        className={`sticky top-0 z-50 w-full border-b relative overflow-hidden transition-all duration-500 ${
          isDark
            ? "border-transparent bg-[linear-gradient(180deg,#112538_0%,#132a3f_35%,#162f46_100%)] text-[#E6FFFA] shadow-[inset_0_1px_0_rgba(148,163,184,0.12)]"
            : "border-transparent bg-[linear-gradient(180deg,#dbeafe_0%,#e9f7ff_38%,#f7fcff_100%)] text-[#0f172a] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]"
        }`}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-gradient-to-br from-[#7C3AED]/5 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-gradient-to-tr from-[#D4AF37]/5 to-transparent rounded-full blur-3xl" />
        </div>
        <div className="mx-auto flex h-[108px] max-w-7xl items-center justify-between px-4 relative z-10">
          <nav className="flex items-center gap-2 text-[11px] font-medium tracking-wide sm:gap-4 sm:text-[12px] md:gap-8 md:text-[15px]">
            {!isDark &&
              leftNavItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="relative inline-flex items-center py-1 text-[#0f172a] transition-all duration-300 hover:text-[#7C3AED] hover:scale-105 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full focus-visible:outline-none focus-visible:after:w-full"
                >
                  {item.label}
                </Link>
              ))}
            {isDark &&
              leftNavItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-label={item.label}
                  title={item.label}
                  className="group relative inline-flex h-10 items-center overflow-hidden rounded-full border border-[#8FA4B9]/40 bg-[#243140] px-3 text-[#E8F0F7] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:max-w-[220px] hover:border-[#D4AF37]/60 hover:bg-[#3B2F1A]/70 hover:text-[#FDE68A] hover:shadow-[0_0_20px_rgba(212,175,55,0.28)] focus-visible:max-w-[220px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] after:absolute after:bottom-[5px] after:left-3 after:h-[2px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:w-[calc(100%-24px)] focus-visible:after:w-[calc(100%-24px)]"
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:ml-2 group-hover:max-w-[170px] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[170px] group-focus-visible:opacity-100">
                    {item.label}
                  </span>
                </Link>
              ))}
          </nav>
          <Link
            to="/"
            className={`relative flex h-[82px] w-[82px] items-center justify-center rounded-full border-2 text-[9px] font-bold text-white transition-all duration-500 hover:scale-110 ${
              isDark
                ? "border-[#67e8f9] bg-[#0891b2] shadow-[0_0_0_1px_#164e63] hover:shadow-[0_0_30px_rgba(103,232,249,0.4)]"
                : "border-white bg-[#0ea5a4] shadow-[0_0_0_1px_#7dd3fc] hover:shadow-[0_0_30px_rgba(14,165,164,0.4)]"
            }`}
          >
            <span className="absolute inset-x-2 top-1/2 -translate-y-1/2 border-t border-b border-white/70 py-0.5 text-center">
              AccawithVidhi
            </span>
          </Link>
          <nav className="flex items-center gap-2 text-[11px] font-medium tracking-wide sm:gap-4 sm:text-[12px] md:gap-8 md:text-[15px]">
            {!isDark &&
              rightNavItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="relative inline-flex items-center py-1 text-[#0f172a] transition-all duration-300 hover:text-[#7C3AED] hover:scale-105 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full focus-visible:outline-none focus-visible:after:w-full"
                >
                  {item.label}
                </Link>
              ))}
            {isDark &&
              rightNavItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-label={item.label}
                  title={item.label}
                  className="group relative inline-flex h-10 items-center overflow-hidden rounded-full border border-[#8FA4B9]/40 bg-[#243140] px-3 text-[#E8F0F7] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:max-w-[220px] hover:border-[#D4AF37]/60 hover:bg-[#3B2F1A]/70 hover:text-[#FDE68A] hover:shadow-[0_0_20px_rgba(212,175,55,0.28)] focus-visible:max-w-[220px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] after:absolute after:bottom-[5px] after:left-3 after:h-[2px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:w-[calc(100%-24px)] focus-visible:after:w-[calc(100%-24px)]"
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:ml-2 group-hover:max-w-[170px] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[170px] group-focus-visible:opacity-100">
                    {item.label}
                  </span>
                </Link>
              ))}
          </nav>
        </div>
      </div>
    </>
  );
}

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
      <CustomHeader />
      <main id="main-content" className="flex-1 w-full">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
