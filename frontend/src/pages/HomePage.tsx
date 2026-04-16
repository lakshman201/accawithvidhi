import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  BookOpen,
  Building2,
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileCheck,
  GraduationCap,
  Heart,
  Library,
  Mail,
  Moon,
  Phone,
  Sparkles,
  Star,
  Sun,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useTheme } from "@/hooks/useTheme";
import { FaLinkedin, FaYoutube, FaInstagram } from "react-icons/fa";

export function HomePage() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  const highlightCards = [
    {
      title: "Personalized Mentorship",
      description: "Providing personalized mentoring since 2021",
      icon: Users,
    },
    {
      title: "Large Community",
      description: "Engaging community of 15,000+ members",
      icon: Sparkles,
    },
    {
      title: "Success Stories",
      description: "Helping students create inspirational success stories",
      icon: Star,
    },
  ];

  const leftNavItems = [
    { label: "PLANNERS", to: "/study", icon: CalendarCheck2 },
    { label: "TEST SERIES", to: "/courses", icon: GraduationCap },
    { label: "MOCK EVALUATION", to: "/courses", icon: Star },
  ];

  const rightNavItems = [
    { label: "CONSULTATION CALL", to: "/study", icon: Phone },
    { label: "COURSES", to: "/courses", icon: BookOpen },
    { label: "ABOUT US", to: "/courses", icon: Users },
  ];

  const heroSlides = useMemo(
    () => [
      {
        title: "Master ACCA with Expert Guidance",
        subtitle: "Structured learning paths, personalized mentorship, and proven results",
        cta: "Explore Programs",
      },
      {
        title: "Achieve Your ACCA Dream",
        subtitle: "From study planners to mock evaluations—everything you need in one place",
        cta: "Start Learning",
      },
      {
        title: "Build Exam Confidence Faster",
        subtitle: "Test series, strategy sessions, and performance analytics for every attempt",
        cta: "View All Courses",
      },
    ],
    [],
  );

  const goToPreviousHeroSlide = () => {
    setActiveHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToNextHeroSlide = () => {
    setActiveHeroSlide((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <div className="pb-8 overflow-hidden">
      {/* Top Bar */}
      <section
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
            <a href="tel:+919266746466" className="inline-flex items-center gap-1.5 text-slate-100 transition-all duration-300 hover:text-[#FDE68A] hover:scale-105">
              <Phone className="h-3.5 w-3.5" />
              +91 9266746466
            </a>
            <span className="hidden text-slate-300/60 md:inline">|</span>
            <a
              href="mailto:beingacca@gmail.com"
              className="hidden items-center gap-1.5 text-slate-100/95 transition-all duration-300 hover:text-[#FDE68A] hover:scale-105 sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5" />
              beingacca@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            {[
              { href: "https://www.linkedin.com/", icon: FaLinkedin, label: "LinkedIn" },
              { href: "https://www.youtube.com/", icon: FaYoutube, label: "Youtube" },
              { href: "https://www.instagram.com/", icon: FaInstagram, label: "Instagram" },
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
      </section>

      {/* Navigation Bar */}
      <section
        className={`w-full border-b relative overflow-hidden transition-all duration-500 ${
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
          <div
            className={`relative flex h-[82px] w-[82px] items-center justify-center rounded-full border-2 text-[9px] font-bold text-white transition-all duration-500 hover:scale-110 ${
              isDark
                ? "border-[#67e8f9] bg-[#0891b2] shadow-[0_0_0_1px_#164e63] hover:shadow-[0_0_30px_rgba(103,232,249,0.4)]"
                : "border-white bg-[#0ea5a4] shadow-[0_0_0_1px_#7dd3fc] hover:shadow-[0_0_30px_rgba(14,165,164,0.4)]"
            }`}
          >
            <span className="absolute inset-x-2 top-1/2 -translate-y-1/2 border-t border-b border-white/70 py-0.5 text-center">
              BEING ACCA
            </span>
          </div>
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
      </section>

      {/* Hero Section */}
      <section className={`relative overflow-hidden px-4 pb-[72px] pt-7 md:pt-8 transition-all duration-700 ${isDark ? "bg-[#222E3B]" : "bg-[#FFFFFF]"}`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute right-[15%] top-[20%] w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#2a4b88]/20" : "bg-[#7C3AED]/10"} blur-3xl animate-pulse`} />
          <div className={`absolute left-[10%] bottom-[20%] w-48 h-48 rounded-full transition-all duration-1000 ${isDark ? "bg-[#6D8196]/20" : "bg-[#D4AF37]/10"} blur-3xl animate-pulse`} />
        </div>
        
        <div className="mx-auto grid min-h-[350px] max-w-7xl items-center gap-6 lg:min-h-[390px] lg:grid-cols-[1fr_1fr] relative z-10">
          <button
            type="button"
            onClick={goToPreviousHeroSlide}
            aria-label="Previous hero slide"
            className="absolute left-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded bg-black/15 text-white transition-all duration-300 hover:scale-110 hover:bg-black/30 md:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="text-center">
            <h1 className={`font-heading text-4xl font-extrabold leading-[1.15] transition-all duration-500 md:text-6xl animate-fade-in-up ${isDark ? "text-[#B8CCDE]" : "text-[#6D8196]"}`}>
              {heroSlides[activeHeroSlide].title}
            </h1>
            <p className={`mx-auto mt-4 max-w-xl font-heading text-3xl font-bold leading-tight transition-all duration-500 md:text-4xl animate-fade-in-up ${isDark ? "text-[#F2F6FA]" : "text-[#111]"}`}>
              {heroSlides[activeHeroSlide].subtitle}
            </p>
            <div className="mt-6 animate-fade-in-up">
              <Button
                className={`h-11 rounded-full px-7 text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  isDark ? "bg-[#7E97AF] hover:bg-[#6F889F]" : "bg-[#6D8196] hover:bg-[#5f7387]"
                }`}
                asChild
              >
                <Link to="/courses">{heroSlides[activeHeroSlide].cta}</Link>
              </Button>
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 animate-fade-in-up">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveHeroSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === activeHeroSlide
                      ? isDark
                        ? "w-8 bg-[#B8CCDE]"
                        : "w-8 bg-[#6D8196]"
                      : "w-2.5 bg-black/20 hover:bg-black/35 hover:scale-125"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="relative mx-auto h-[270px] w-full max-w-[430px]">
            {activeHeroSlide === 0 && (
              <>
                <div className={`absolute right-[128px] top-11 h-[200px] w-[106px] rounded-[58px] transition-all duration-700 ${isDark ? "bg-[#5F7488]" : "bg-[#8c9daf]"} animate-slide-in-right`} />
                <div className={`absolute right-[64px] top-9 h-[205px] w-[106px] rounded-[58px] transition-all duration-700 ${isDark ? "bg-[#4F6377]" : "bg-[#778ba0]"} animate-slide-in-right`} />
                <div className={`absolute right-0 top-3 h-[232px] w-[132px] rounded-[68px] transition-all duration-700 ${isDark ? "bg-[#3E5062]" : "bg-[#6D8196]"} animate-slide-in-right`} />
                <div className="absolute bottom-1 left-8 right-4 h-10 rounded-full bg-black/20 blur-xl" />
              </>
            )}
          </div>
          <button
            type="button"
            onClick={goToNextHeroSlide}
            aria-label="Next hero slide"
            className="absolute right-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded bg-black/15 text-white transition-all duration-300 hover:scale-110 hover:bg-black/30 md:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Highlight Cards */}
      <section className="relative z-10 mx-auto -mt-[76px] max-w-7xl px-4">
        <div className="grid gap-5 md:grid-cols-3">
          {highlightCards.map((item, index) => (
            <article
              key={item.title}
              className={`rounded-lg border-b-4 px-7 pb-8 pt-12 text-center shadow-[0_20px_40px_rgba(3,15,39,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(3,15,39,0.2)] animate-fade-in-up ${
                isDark ? "border-[#A9BED3] bg-[#25313E]/95 backdrop-blur-sm text-[#EAF1F8]" : "border-[#6D8196] bg-white/95 backdrop-blur-sm"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full transition-all duration-500 hover:scale-110 hover:rotate-6 ${isDark ? "bg-[#1C2430]" : "bg-[#FFFFE3]"}`}>
                <item.icon className="h-9 w-9 text-[#f1eeee]" />
              </div>
              <h2 className={`mt-8 font-heading text-[22px] font-medium leading-tight ${isDark ? "text-[#EFF4F9]" : "text-[#111]"}`}>{item.title}</h2>
              <div className={`mx-auto mt-5 h-[3px] w-12 ${isDark ? "bg-[#778DA3]" : "bg-[#e1e1e1]"}`} />
              <p className={`mt-5 text-[18px] ${isDark ? "text-[#C6D3E0]" : "text-[#5b5b5b]"}`}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Section Divider */}
      <div className={`relative h-24 overflow-hidden ${isDark ? "bg-[#222E3B]" : "bg-[#FFFFE3]"}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`w-full h-full ${isDark ? "bg-gradient-to-b from-[#222E3B] to-[#1c2f5e]" : "bg-gradient-to-b from-[#FFFFE3] to-[#6D8196]/10"}`} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex justify-center">
          <svg className="w-full h-12" viewBox="0 0 1200 48" preserveAspectRatio="none">
            <path d="M0,48 Q300,0 600,24 T1200,48 V48 H0Z" fill={isDark ? "#1c2f5e" : "#ffffff"} className="transition-colors duration-500" />
          </svg>
        </div>
      </div>

      {/* Main Content Sections Container */}
      <div className="space-y-0">
        {/* About Us Section */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
          ? "bg-gradient-to-br from-[#1c2f5e] via-[#2a4b88] to-[#6D8196]"
          : "bg-gradient-to-br from-[#FFFFE3] via-[#FFFFE3] to-[#6D8196]/30"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-0 right-0 w-96 h-96 rounded-full transition-all duration-1000 ${isDark ? "bg-[#D4AF37]/10" : "bg-[#7C3AED]/10"} blur-3xl`} />
            <div className={`absolute bottom-0 left-0 w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#D4AF37]/10"} blur-3xl`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="animate-fade-in-up">
                  <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-foreground"}`}>
                    About Us
                  </h2>
                  <div className="h-1 w-20 bg-gradient-to-r from-[#D4AF37] to-[#FDE68A] rounded-full" />
                </div>
                <p className={`text-lg leading-relaxed animate-fade-in-up ${isDark ? "text-white/90" : "text-muted-foreground"}`}>
                  AccawithVidhi is a premier online learning platform dedicated to helping students achieve success in their ACCA examinations. Founded in 2021, we have grown to become a trusted resource for over 15,000 students worldwide, offering comprehensive study materials, expert guidance, and proven strategies for exam success.
                </p>
                {/* Buttons */}
                <div className="flex items-center gap-6 mt-8">
                  <button className="text-white-700 flex items-center gap-2 hover:underline">
                    KNOW MORE →
                  </button>

                  <button className="bg-red-500 text-white px-6 py-3 rounded-full shadow-md hover:bg-red-600 transition">
                    DOWNLOAD BROCHURE ⬇
                  </button>
                </div>
                
              
                {/*<div className="space-y-6">
                  {[
                    { icon: Award, color: "gold", title: "Expert Faculty", desc: "Learn from ACCA-qualified instructors with years of teaching experience" },
                    { icon: Library, color: "purple", title: "Comprehensive Resources", desc: "Access to study materials, practice questions, and revision guides" },
                    { icon: Heart, color: "yellow", title: "Student Community", desc: "Join a supportive network of fellow ACCA students on the same journey" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4 group animate-fade-in-up">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-500 group-hover:scale-110 ${
                        isDark 
                          ? item.color === "gold" ? "bg-[#D4AF37]/20 group-hover:bg-[#D4AF37]/30" 
                          : item.color === "purple" ? "bg-[#7C3AED]/20 group-hover:bg-[#7C3AED]/30" 
                          : "bg-[#FDE68A]/20 group-hover:bg-[#FDE68A]/30"
                          : item.color === "gold" ? "bg-[#D4AF37]/10 group-hover:bg-[#D4AF37]/20" 
                          : item.color === "purple" ? "bg-[#7C3AED]/10 group-hover:bg-[#7C3AED]/20" 
                          : "bg-[#FDE68A]/10 group-hover:bg-[#FDE68A]/20"
                      }`}>
                        <item.icon className={`h-6 w-6 ${
                          item.color === "gold" ? "text-[#D4AF37]" 
                          : item.color === "purple" ? "text-[#7C3AED]" 
                          : "text-[#FDE68A]"
                        }`} />
                      </div>
                      <div>
                        <h3 className={`font-heading text-lg font-semibold mb-1 transition-all duration-300 group-hover:translate-x-2 ${isDark ? "text-white" : "text-foreground"}`}>{item.title}</h3>
                        <p className={`text-sm ${isDark ? "text-white/80" : "text-muted-foreground"}`}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>*/}
              </div>
              <div className="relative animate-fade-in-up">
                <div className={`aspect-square max-w-md mx-auto rounded-2xl overflow-hidden relative ${isDark ? "bg-white/10" : "bg-white/50"} backdrop-blur-sm border border-white/20`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="inline-flex items-center justify-center h-16 w-16 bg-gradient-to-br from-[#D4AF37]/30 to-[#FDE68A]/30 rounded-full mb-4 animate-pulse">
                        <Building2 className={`h-8 w-8 ${isDark ? "text-white" : "text-foreground"}`} />
                      </div>
                      <p className={`text-sm ${isDark ? "text-white/80" : "text-muted-foreground"}`}>Image placeholder</p>
                      <p className={`text-xs mt-1 ${isDark ? "text-white/70" : "text-muted-foreground"}`}>Add your about us image here</p>
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-[#7C3AED]/10" />
                </div>
                <div className={`absolute -bottom-8 -right-8 w-40 h-40 rounded-full blur-3xl animate-pulse ${isDark ? "bg-[#D4AF37]/20" : "bg-[#D4AF37]/10"}`} />
                <div className={`absolute -top-8 -left-8 w-40 h-40 rounded-full blur-3xl animate-pulse ${isDark ? "bg-[#7C3AED]/20" : "bg-[#7C3AED]/10"}`} />
              </div>
            </div>
          </div>
        </section>
        
  
      

        {/* Section Divider */}
        <div className={`relative h-16 ${isDark ? "bg-[#1c2f5e]" : "bg-white"}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-full h-full opacity-50 ${isDark ? "bg-gradient-to-b from-[#1c2f5e] to-[#1c2f5e]/50" : "bg-gradient-to-b from-white to-[#6D8196]/5"}`} />
          </div>
        </div>

        {/* Mission & Journey Section */}
       {/*} <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-[#1c2f5e]/80" 
            : "bg-gradient-to-br from-[#6D8196]/5 via-[#7C3AED]/5 to-[#D4AF37]/5"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-1/2 left-1/4 w-72 h-72 rounded-full transition-all duration-1000 ${isDark ? "bg-[#2a4b88]/20" : "bg-[#7C3AED]/5"} blur-3xl`} />
            <div className={`absolute bottom-1/2 right-1/4 w-56 h-56 rounded-full transition-all duration-1000 ${isDark ? "bg-[#6D8196]/20" : "bg-[#D4AF37]/5"} blur-3xl`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12">
              {[
                { icon: Target, title: "Our Mission", text: "At AccawithVidhi, we help students at every stage. Whether starting out, studying, or preparing for exams, our goal is to provide the support, resources, and community for success.", color: "gold" },
                { icon: TrendingUp, title: "Our Journey", text: "Established in 2022, AccawithVidhi began to help students build successful careers. Founded by longtime friends Punya and Tushita, we've grown into a vibrant community offering guidance and resources across multiple platforms.", color: "purple" },
              ].map((item, index) => (
                <div key={item.title} className={`space-y-6 p-8 rounded-2xl backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] animate-fade-in-up ${isDark ? "bg-white/5" : "bg-white/50"}`} style={{ animationDelay: `${index * 0.15}s` }}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-500 hover:scale-110 hover:rotate-6 ${
                      isDark 
                        ? item.color === "gold" ? "bg-[#D4AF37]/20" : "bg-[#7C3AED]/20"
                        : "bg-primary/10"
                    }`}>
                      <item.icon className={`h-6 w-6 ${isDark ? (item.color === "gold" ? "text-[#D4AF37]" : "text-[#7C3AED]") : "text-primary"}`} />
                    </div>
                    <h2 className={`font-heading text-2xl md:text-3xl font-bold ${isDark ? "text-white" : "text-foreground"}`}>{item.title}</h2>
                  </div>
                  <p className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-muted-foreground"}`}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>*/}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${isDark
          ? "bg-[#1c2f5e]/80"
          : "bg-gradient-to-br from-[#FFFFE3] via-[#FFFFE3] to-[#6D8196]/30"
          }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-1/2 left-1/4 w-72 h-72 rounded-full transition-all duration-1000 ${isDark ? "bg-[#2a4b88]/20" : "bg-[#7C3AED]/5"} blur-3xl`} />
            <div className={`absolute bottom-1/2 right-1/4 w-56 h-56 rounded-full transition-all duration-1000 ${isDark ? "bg-[#6D8196]/20" : "bg-[#D4AF37]/5"} blur-3xl`} />
          </div>

          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12">
              {[
                {
                  icon: Target,
                  title: "Our Mission",
                  text: "At AccawithVidhi, we help students at every stage. Whether starting out, studying, or preparing for exams, our goal is to provide the support, resources, and community for success.",
                  color: "gold",
                },
                {
                  icon: TrendingUp,
                  title: "Our Journey",
                  text: "Established in 2022, AccawithVidhi began to help students build successful careers. Founded by longtime friends Punya and Tushita, we've grown into a vibrant community offering guidance and resources across multiple platforms.",
                  color: "purple",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className={`space-y-6 p-8 rounded-2xl backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] animate-fade-in-up ${isDark ? "bg-white/5" : "bg-white/50"
                    }`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >

                  {/* ✅ UPDATED PART (icon above heading) */}
                  <div className="flex flex-col items-start gap-3">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-500 hover:scale-110 hover:rotate-6 ${isDark
                          ? item.color === "gold"
                            ? "bg-[#D4AF37]/20"
                            : "bg-[#7C3AED]/20"
                          : "bg-primary/10"
                        }`}
                    >
                      <item.icon
                        className={`h-6 w-6 ${isDark
                            ? item.color === "gold"
                              ? "text-[#D4AF37]"
                              : "text-[#7C3AED]"
                            : "text-primary"
                          }`}
                      />
                    </div>

                    <h2
                      className={`font-heading text-2xl md:text-3xl font-bold ${isDark ? "text-white" : "text-foreground"
                        }`}
                    >
                      {item.title}
                    </h2>
                  </div>

                  {/* Text */}
                  <p
                    className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-muted-foreground"
                      }`}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className={`relative h-16 ${isDark ? "bg-[#1c2f5e]/80" : "bg-white"}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-full h-full ${isDark ? "bg-gradient-to-b from-[#1c2f5e]/80 to-[#1c2f5e]/50" : "bg-gradient-to-b from-[#6D8196]/5 to-[#FFFFFF]"}`} />
          </div>
        </div>

        {/* Founders Section - Merged and Enhanced */}
        {/*<section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-gradient-to-br from-[#1c2f5e]/30 via-[#2a4b88]/30 to-[#6D8196]/30" 
            : "bg-gradient-to-br from-[#6D8196]/8 via-[#7C3AED]/8 to-[#D4AF37]/8"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-0 right-1/3 w-80 h-80 rounded-full transition-all duration-1000 ${isDark ? "bg-[#FDE68A]/10" : "bg-[#D4AF37]/10"} blur-3xl animate-pulse`} />
            <div className={`absolute bottom-0 left-1/3 w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#7C3AED]/10"} blur-3xl animate-pulse`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-foreground"}`}>
                Meet Our Founders
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D4AF37] to-[#FDE68A] rounded-full mx-auto" />
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Vidhi's Card */}
             {/* <div className={`relative p-8 rounded-2xl backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] animate-fade-in-up ${isDark ? "bg-white/5 hover:bg-white/10" : "bg-white/60 hover:bg-white/80"}`} style={{ animationDelay: "0.1s" }}>
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#FDE68A]/20 blur-2xl" />
                <div className="flex items-start gap-6">
                  <div className={`relative w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 ${isDark ? "bg-white/10" : "bg-white/50"} border border-white/20`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Users className={`h-10 w-10 mx-auto mb-2 ${isDark ? "text-white/60" : "text-muted-foreground/60"}`} />
                        <p className={`text-[10px] ${isDark ? "text-white/60" : "text-muted-foreground/60"}`}>Vidhi Kapoor</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#7C3AED]/20 text-[#7C3AED]" : "bg-[#7C3AED]/10 text-[#7C3AED]"}`}>ACCA Affiliate</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#FDE68A]/20 text-[#FDE68A]" : "bg-[#FDE68A]/10 text-[#FDE68A]"}`}>Big Four</span>
                    </div>
                    <p className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-foreground"}`}>
                      An ACCA affiliate currently working in one of the Big Four firms, Vidhi brings a wealth of professional knowledge and firsthand experience to our community.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tushita's Card */}
             {/* <div className={`relative p-8 rounded-2xl backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] animate-fade-in-up ${isDark ? "bg-white/5 hover:bg-white/10" : "bg-white/60 hover:bg-white/80"}`} style={{ animationDelay: "0.2s" }}>
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full bg-gradient-to-br from-[#7C3AED]/20 to-[#D4AF37]/20 blur-2xl" />
                <div className="flex items-start gap-6">
                  <div className={`relative w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 ${isDark ? "bg-white/10" : "bg-white/50"} border border-white/20`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Users className={`h-10 w-10 mx-auto mb-2 ${isDark ? "text-white/60" : "text-muted-foreground/60"}`} />
                        <p className={`text-[10px] ${isDark ? "text-white/60" : "text-muted-foreground/60"}`}>Tushita Gupta</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#7C3AED]/20 text-[#7C3AED]" : "bg-[#7C3AED]/10 text-[#7C3AED]"}`}>ACCA Affiliate</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#D4AF37]/20 text-[#D4AF37]" : "bg-[#D4AF37]/10 text-[#D4AF37]"}`}>Ex-Big Four</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#67E8F9]/20 text-[#67E8F9]" : "bg-[#0ea5a0]/10 text-[#0ea5a0]"}`}>Trader</span>
                    </div>
                    <p className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-foreground"}`}>
                      An ex-Big Four professional now active stock market trader and ACCA educator, providing unique insights into practical applications of the ACCA qualification.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>*/}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${isDark
            ? "bg-gradient-to-br from-[#1c2f5e]/30 via-[#2a4b88]/30 to-[#6D8196]/30"
            : "bg-gradient-to-br from-[#6D8196]/8 via-[#7C3AED]/8 to-[#D4AF37]/8"
          }`}>
          <div className="mx-auto max-w-7xl px-4 relative z-10">

            {/* Heading */}
            <div className="text-center mb-16">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-foreground"}`}>
                Meet Our Founders
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D4AF37] to-[#FDE68A] rounded-full mx-auto" />
            </div>

            {/* Founder 1 (Vidhi) */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">

              {/* Image */}
              <div className="flex justify-center">
                <div className={`w-64 h-64 rounded-xl overflow-hidden ${isDark ? "bg-white/10" : "bg-white/50"} border border-white/20`}>
                  {/* KEEP YOUR EXISTING CONTENT */}
                  <div className="w-full h-full flex items-center justify-center">
                    <Users className="h-10 w-10" />
                  </div>
                </div>
              </div>

              {/* Text */}
              <div>
                <p className="text-red-500 text-4xl mb-2">“</p>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#7C3AED]/20 text-[#7C3AED]" : "bg-[#7C3AED]/10 text-[#7C3AED]"}`}>
                    ACCA Affiliate
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#FDE68A]/20 text-[#FDE68A]" : "bg-[#FDE68A]/10 text-[#FDE68A]"}`}>
                    Big Four
                  </span>
                </div>

                <p className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-foreground"}`}>
                  An ACCA affiliate currently working in one of the Big Four firms, Vidhi brings a wealth of professional knowledge and firsthand experience to our community.
                </p>
                
              </div>
            </div>

            {/* Founder 2 (Tushita) */}
            <div className="grid md:grid-cols-2 gap-12 items-center">

              {/* Text */}
              <div>
                <p className="text-red-500 text-4xl mb-2">“</p>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#7C3AED]/20 text-[#7C3AED]" : "bg-[#7C3AED]/10 text-[#7C3AED]"}`}>
                    ACCA Affiliate
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#D4AF37]/20 text-[#D4AF37]" : "bg-[#D4AF37]/10 text-[#D4AF37]"}`}>
                    Ex-Big Four
                  </span>
                </div>

                <p className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-foreground"}`}>
                  An ex-Big Four professional now active stock market trader and ACCA educator, providing unique insights into practical applications of the ACCA qualification.
                </p>
                
                
              </div>

              {/* Image */}
              <div className="flex justify-center">
                <div className={`w-64 h-64 rounded-xl overflow-hidden ${isDark ? "bg-white/10" : "bg-white/50"} border border-white/20`}>
                  <div className="w-full h-full flex items-center justify-center">
                    <Users className="h-10 w-10" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
        

        {/* Section Divider */}
        <div className={`relative h-16 ${isDark ? "bg-[#1c2f5e]/30" : "bg-[#7C3AED]/8"}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-full h-full ${isDark ? "bg-gradient-to-b from-[#1c2f5e]/30 to-[#1c2f5e]/40" : "bg-gradient-to-b from-[#7C3AED]/8 to-[#6D8196]/15"}`} />
          </div>
        </div>

        {/* Why Choose Us Section */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
          ? "bg-gradient-to-br from-[#1c2f5e]/40 via-[#2a4b88]/40 to-[#6D8196]/40"
          : "bg-gradient-to-br from-[#FFFFE3] via-[#FFFFE3] to-[#6D8196]/30"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-1/4 left-0 w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#D4AF37]/10" : "bg-[#D4AF37]/10"} blur-3xl`} />
            <div className={`absolute bottom-1/4 right-0 w-80 h-80 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#7C3AED]/10"} blur-3xl`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-foreground"}`}>
                Why Choose Us
              </h2>
              <p className={`text-lg ${isDark ? "text-white/80" : "text-muted-foreground"}`}>Unlock the AccawithVidhi Benefits</p>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D4AF37] to-[#FDE68A] rounded-full mx-auto mt-4" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: BookOpen, title: "Test Series", description: "Comprehensive Practice to make you Exam Ready", color: "gold" },
                { icon: ClipboardList, title: "Planners", description: "Daily accountability planner to prepare efficiently", color: "purple" },
                { icon: GraduationCap, title: "Courses", description: "Expert-led classes to help you excel in exams", color: "teal" },
                { icon: FileCheck, title: "Mock Evaluation", description: "Detailed feedback to identify strengths and areas for improvement", color: "gold" },
                { icon: Phone, title: "Consultation Call", description: "Feeling stuck? Consult us", color: "purple" },
              ].map((service, index) => (
                <div
                  key={service.title}
                  className={`p-6 rounded-xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 backdrop-blur-sm animate-fade-in-up ${
                    isDark ? "bg-white/5 hover:bg-white/10" : "bg-white/70 hover:bg-white/90"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-4 transition-all duration-500 hover:scale-110 hover:rotate-6 ${
                    isDark 
                      ? service.color === "gold" ? "bg-[#D4AF37]/20" 
                      : service.color === "purple" ? "bg-[#7C3AED]/20" 
                      : "bg-[#67E8F9]/20"
                      : "bg-[#6D8196]/20"
                  }`}>
                    <service.icon className={`h-7 w-7 ${
                      isDark 
                        ? service.color === "gold" ? "text-[#D4AF37]" 
                        : service.color === "purple" ? "text-[#7C3AED]" 
                        : "text-[#67E8F9]"
                        : "text-[#6D8196]"
                    }`} />
                  </div>
                  <h3 className={`font-heading text-xl font-semibold mb-2 transition-all duration-300 ${isDark ? "text-white" : "text-foreground"}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm ${isDark ? "text-white/80" : "text-muted-foreground"}`}>
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className={`relative h-16 ${isDark ? "bg-[#1c2f5e]/40" : "bg-[#FFFFFF]/"}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-full h-full ${isDark ? "bg-gradient-to-b from-[#1c2f5e]/40 to-[#1c2f5e]/60" : "bg-gradient-to-b from-[#D4AF37]/15 to-[#FFFFF]"}`} />
          </div>
        </div>

        {/* Testimonials Section */}
        {/*<section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-gradient-to-br from-[#1c2f5e]/60 via-[#2a4b88]/60 to-[#6D8196]/60" 
            : "bg-gradient-to-br from-[#6D8196]/20 via-[#7C3AED]/20 to-[#D4AF37]/20"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-0 left-1/4 w-72 h-72 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#7C3AED]/10"} blur-3xl animate-pulse`} />
            <div className={`absolute bottom-0 right-1/4 w-56 h-56 rounded-full transition-all duration-1000 ${isDark ? "bg-[#D4AF37]/10" : "bg-[#D4AF37]/10"} blur-3xl animate-pulse`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-foreground"}`}>
                Testimonials
              </h2>
              <p className={`text-lg ${isDark ? "text-white/80" : "text-muted-foreground"}`}>What students think of AccawithVidhi</p>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D4AF37] to-[#FDE68A] rounded-full mx-auto mt-4" />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "RIYA", text: "I received the planner, the planner is very systematic and amazing. Thank you for providing planner at an affordable cost It's incredibly helpful, and i am grateful for your efforts in supporting ACCA students. Your work is truly appreciated." },
                { name: "DEEPTHI (AA)", text: "Hearing your explanations step-by-step allowed me to grasp the concepts much more clearly. Your dedication to your students is truly remarkable, and I am incredibly grateful for the time and effort you put into helping me succeed." },
                { name: "SHIBADITYA (AA)", text: "The lady who has been behind this achievement of mine, is no one but Punya Aggarwal, herself. If it was not for her mock exam and her critical evaluation of my mistakes, I would be sitting again, this quarter, writing AA." },
                { name: "SONALI (FM)", text: "Just want to appreciate you as a mentor. Thankyou for always being a minute away my doubts. Thanks for being an amazing teacher and teaching and clearing those doubts without making me feel dumb." },
                { name: "HANAN TABASSUM (PM)", text: "This feels like a dream, I passed PM and SBR. Thank you once again for your encouragement and constructive feedback on all the tests, it made get confident and helped me over come my fear of repeated failing PM." },
                { name: "SUBRAT (PM)", text: "Thank you tushita for your constant support, finally I got over those nervous 45-49 mark ranges. Though I was expecting a little more but I think I have been awarded based on performance so I'm happy." },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-xl relative backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] animate-fade-in-up ${
                    isDark ? "bg-white/5 hover:bg-white/10" : "bg-white/70 hover:bg-white/90"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`text-5xl font-serif absolute top-4 left-4 ${isDark ? "text-[#D4AF37]/20" : "text-[#6D8196]/15"}`}>"</div>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-white/90" : "text-foreground"} relative z-10`}>
                    {testimonial.text}
                  </p>
                  <div className={`mt-4 pt-4 border-t ${isDark ? "border-white/10" : "border-gray-200"}`}>
                    <p className={`font-semibold ${isDark ? "text-[#D4AF37]" : "text-[#6D8196]"}`}>{testimonial.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${isDark
          ? "bg-gradient-to-br from-[#1c2f5e]/60 via-[#2a4b88]/60 to-[#6D8196]/60"
          : "bg-gradient-to-br from-[#FFFFE3] via-[#FFFFE3] to-[#6D8196]/30"
          }`}>

          {/* Background Blur */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-0 left-1/4 w-72 h-72 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#7C3AED]/10"} blur-3xl animate-pulse`} />
            <div className={`absolute bottom-0 right-1/4 w-56 h-56 rounded-full transition-all duration-1000 ${isDark ? "bg-[#D4AF37]/10" : "bg-[#D4AF37]/10"} blur-3xl animate-pulse`} />
          </div>

          <div className="mx-auto max-w-7xl px-4 relative z-10">

            {/* Heading */}
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-foreground"}`}>
                Testimonials
              </h2>
              <p className={`text-lg ${isDark ? "text-white/80" : "text-muted-foreground"}`}>
                What students think of AccawithVidhi
              </p>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D4AF37] to-[#FDE68A] rounded-full mx-auto mt-4" />
            </div>

            {/* Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "RIYA", text: "I received the planner, the planner is very systematic and amazing. Thank you for providing planner at an affordable cost It's incredibly helpful, and i am grateful for your efforts in supporting ACCA students. Your work is truly appreciated." },
                { name: "DEEPTHI (AA)", text: "Hearing your explanations step-by-step allowed me to grasp the concepts much more clearly. Your dedication to your students is truly remarkable, and I am incredibly grateful for the time and effort you put into helping me succeed." },
                { name: "SHIBADITYA (AA)", text: "The lady who has been behind this achievement of mine, is no one but Punya Aggarwal, herself. If it was not for her mock exam and her critical evaluation of my mistakes, I would be sitting again, this quarter, writing AA." },
                { name: "SONALI (FM)", text: "Just want to appreciate you as a mentor. Thankyou for always being a minute away my doubts. Thanks for being an amazing teacher and teaching and clearing those doubts without making me feel dumb." },
                { name: "HANAN TABASSUM (PM)", text: "This feels like a dream, I passed PM and SBR. Thank you once again for your encouragement and constructive feedback on all the tests, it made get confident and helped me over come my fear of repeated failing PM." },
                { name: "SUBRAT (PM)", text: "Thank you tushita for your constant support, finally I got over those nervous 45-49 mark ranges. Though I was expecting a little more but I think I have been awarded based on performance so I'm happy." },
              ].map((testimonial, index) => (

                <div
                  key={index}
                  className={`p-8 rounded-2xl relative backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] animate-fade-in-up shadow-md ${isDark ? "bg-white/5 hover:bg-white/10" : "bg-white/80"
                    }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >

                  {/* Quote */}
                  <div className={`text-5xl font-serif absolute top-4 left-4 ${isDark ? "text-[#D4AF37]/20" : "text-[#6D8196]/20"
                    }`}>
                    ❝
                  </div>

                  {/* Text */}
                  <p className={`text-sm leading-relaxed italic ${isDark ? "text-white/90" : "text-gray-700"
                    } relative z-10 mt-6`}>
                    {testimonial.text}
                  </p>

                  {/* Bottom */}
                  <div className="mt-6 flex items-center gap-3">

                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-sm">
                      👤
                    </div>

                    {/* Name + Stars */}
                    <div>
                      <p className={`text-sm font-semibold ${isDark ? "text-[#D4AF37]" : "text-[#6D8196]"
                        }`}>
                        {testimonial.name}
                      </p>

                      <div className="text-yellow-400 text-sm">
                        ★★★★★
                      </div>
                    </div>

                  </div>
                </div>

              ))}
            </div>

          </div>
        </section>

        {/* Section Divider */}
        <div className={`relative h-16 ${isDark ? "bg-[#1c2f5e]/60" : "bg-[#FFFFF]"}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-full h-full ${isDark ? "bg-gradient-to-b from-[#1c2f5e]/60 to-[#1c2f5e]/70" : "bg-gradient-to-b from-[#7C3AED]/20 to-[#FFFFF]"}`} />
          </div>
        </div>

        {/* FAQ Section */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-gradient-to-br from-[#1c2f5e]/70 via-[#2a4b88]/70 to-[#6D8196]/70" 
            : "bg-gradient-to-br from-[#FFFFE3] via-[#FFFFE3] to-[#6D8196]/30"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-1/2 left-0 w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#D4AF37]/10" : "bg-[#D4AF37]/10"} blur-3xl`} />
            <div className={`absolute top-1/2 right-0 w-72 h-72 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#7C3AED]/10"} blur-3xl`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-foreground"}`}>
                Know Your Doubts
              </h2>
              <p className={`text-lg ${isDark ? "text-white/80" : "text-muted-foreground"}`}>Frequently Asked Questions</p>
              <div className="h-1 w-20 bg-gradient-to-r from-[#D4AF37] to-[#FDE68A] rounded-full mx-auto mt-4" />
            </div>
            <div className={`max-w-3xl mx-auto rounded-2xl backdrop-blur-sm ${isDark ? "bg-white/5" : "bg-white/50"}`}>
              <Accordion type="single" collapsible className="w-full p-4">
                {[
                  { q: "How to get started with ACCA?", a: "Getting started with ACCA is simple! First, register with ACCA as a student. Then, explore our comprehensive study materials, planners, and courses designed to help you succeed at every stage of your ACCA journey." },
                  { q: "Is ACCA study Hub enough to pass ACCA exam?", a: "While ACCA Study Hub provides valuable resources, combining it with our expert-led courses, test series, and mock evaluations gives you the comprehensive preparation needed to pass your exams with confidence." },
                  { q: "How to pay ACCA Annual Subscription?", a: "You can pay your ACCA annual subscription through the ACCA portal using various payment methods including credit/debit cards and bank transfers. Ensure you pay before the due date to maintain your student status." },
                  { q: "How to clear ACCA Exams with self study?", a: "Self-study success requires discipline and the right resources. Use our structured planners, comprehensive test series, and mock evaluations to stay on track. Our community and expert guidance can supplement your self-study efforts effectively." },
                  { q: "Is it beneficial to take exemptions?", a: "Exemptions can be beneficial if you have relevant qualifications, as they allow you to focus on advanced papers. However, consider your career goals and ensure you have strong foundational knowledge before opting for exemptions." },
                ].map((item, index) => (
                  <AccordionItem key={index} value={String(index)} className="border-white/10">
                    <AccordionTrigger className={`text-left transition-all duration-300 hover:translate-x-2  ${isDark ? "text-white" : "text-foreground"}`}>
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className={`text-sm ${isDark ? "text-white/80" : "text-muted-foreground"}`}>
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}