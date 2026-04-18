import { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Mail,
  Moon,
  Share2,
  Sparkles,
  Star,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";

export function PlannersPage() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const [isHeroVisible, setIsHeroVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeroVisible(true);
        } else {
          setIsHeroVisible(false);
        }
      },
      { threshold: 0.3 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const plannerHeroSlides = useMemo(
    () => [
      {
        title: "ACCA March 2026 Planners",
        subtitle: "Structured study plans for every exam attempt",
        cta: "View Planners",
      },
      {
        title: "Expert-Crafted Study Paths",
        subtitle: "Follow proven strategies to pass your ACCA exams",
        cta: "Get Started",
      },
      {
        title: "All Levels Covered",
        subtitle: "From Knowledge to Professional level - we've got you covered",
        cta: "Explore Now",
      },
    ],
    [],
  );

  const goToPreviousHeroSlide = () => {
    setActiveHeroSlide((prev) => (prev - 1 + plannerHeroSlides.length) % plannerHeroSlides.length);
  };

  const goToNextHeroSlide = () => {
    setActiveHeroSlide((prev) => (prev + 1) % plannerHeroSlides.length);
  };

  const knowledgeLevelPlanners = [
    { name: "Business & Technology (BT)", available: false },
    { name: "Management Accounting (MA)", available: false },
    { name: "Financial Accounting (FA)", available: false },
    { name: "Corporate & Business Law (LW)", available: false },
  ];

  const skillLevelPlanners = [
    { name: "Financial Reporting (FR)", link: "https://learn.beingacca.in/learn/FR-March-26-General-Planner--Non-Downloadable-" },
    { name: "Audit & Assurance (AA)", link: "https://learn.beingacca.in/learn/AA-March-26-General-Planner--Non-Downloadable-" },
    { name: "Taxation (TX – UK)", link: "https://learn.beingacca.in/learn/TAX-UK-March-26-General-Planner--Non-Downloadable-" },
    { name: "Performance Management (PM)", link: "https://learn.beingacca.in/learn/PM-March-26-General-Planner--Non-Downloadable-" },
    { name: "Financial Management (FM)", link: "https://learn.beingacca.in/learn/FM-March-26-General-Planner--Non-Downloadable-" },
  ];

  const professionalLevelPlanners = [
    { name: "Strategic Business Reporting (SBR)", link: "https://learn.beingacca.in/learn/SBR-March-26-General-Planner--Non-Downloadable-" },
    { name: "Advance Audit & Assurance (AAA)", link: "https://learn.beingacca.in/learn/AAA-March-26-General-Planner--Non-Downloadable-" },
    { name: "Advance Financial Management (AFM)", link: "https://learn.beingacca.in/learn/AFM-March-26-General-Planner--Non-Downloadable-" },
    { name: "Strategic Business Leader (SBL)", link: "https://learn.beingacca.in/learn/SBL-March-26-General-Planner--Non-Downloadable-" },
  ];

  return (
    <div >
      {/* Hero Section - Primary Cream */}
      <section 
        ref={heroRef}
        className={`relative overflow-hidden px-4 pb-[72px] pt-7 md:pt-8 transition-all duration-700 ${isDark ? "bg-[#1a2634]" : "bg-[#FFFFE3]"}`}>
        <button
          type="button"
          onClick={goToPreviousHeroSlide}
          aria-label="Previous hero slide"
          className="absolute left-0 top-1/2 z-20 h-16 w-16 -translate-y-1/2 flex items-center justify-center bg-transparent text-white/70 transition-all duration-300 hover:bg-black/80 hover:text-white"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
        <button
          type="button"
          onClick={goToNextHeroSlide}
          aria-label="Next hero slide"
          className="absolute right-0 top-1/2 z-20 h-16 w-16 -translate-y-1/2 flex items-center justify-center bg-transparent text-white/70 transition-all duration-300 hover:bg-black/80 hover:text-white"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute right-[15%] top-[20%] w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#2a4b88]/20" : "bg-[#6D8196]/15"} blur-3xl animate-pulse`} />
          <div className={`absolute left-[10%] bottom-[20%] w-48 h-48 rounded-full transition-all duration-1000 ${isDark ? "bg-[#6D8196]/20" : "bg-[#5A6B8A]/15"} blur-3xl animate-pulse`} />
        </div>
        
        <div className="mx-auto grid min-h-[350px] max-w-7xl items-center gap-6 lg:min-h-[390px] lg:grid-cols-[1fr_1fr] relative z-10">
          <div className="text-center px-8" key={activeHeroSlide}>
            <motion.h1 
              initial={{ opacity: 0, x: -60, scale: 0.95 }}
              animate={isHeroVisible ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -60, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`font-heading text-4xl font-extrabold leading-[1.15] transition-all duration-500 md:text-6xl ${isDark ? "text-[#B8CCDE]" : "text-[#6D8196]"}`}>
              {plannerHeroSlides[activeHeroSlide].title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={isHeroVisible ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 60, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className={`mx-auto mt-4 max-w-xl font-heading text-3xl font-bold leading-tight transition-all duration-500 md:text-4xl ${isDark ? "text-[#F2F6FA]" : "text-[#4A5570]"}`}>
              {plannerHeroSlides[activeHeroSlide].subtitle}
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={isHeroVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="mt-6">
              <Button
                className={`h-11 rounded-full px-7 text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  isDark ? "bg-[#7E97AF] hover:bg-[#6F889F]" : "bg-[#6D8196] hover:bg-[#5f7387]"
                }`}
                asChild
              >
                <Link to="/courses">{plannerHeroSlides[activeHeroSlide].cta}</Link>
              </Button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={isHeroVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
              className="mt-5 flex items-center justify-center gap-2">
              {plannerHeroSlides.map((slide, index) => (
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
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 80, rotate: 5 }}
            animate={isHeroVisible ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 0, x: 80, rotate: 5 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative mx-auto h-[270px] w-full max-w-[430px] flex items-center justify-center">
            <div className={`relative w-48 h-48 rounded-full flex items-center justify-center ${isDark ? "bg-[#3E5062]" : "bg-[#6D8196]"}`}>
              <CalendarCheck2 className={`h-20 w-20 ${isDark ? "text-[#B8CCDE]" : "text-white"}`} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Planners Content Section - Sage Green */}
      <section className={`w-full py-16 px-4 transition-all duration-700 ${
  isDark 
    ? "bg-[#232F3E]" 
    : "bg-[#E8EED4]"
}`}>
  <div className="mx-auto max-w-5xl">

    {/* Page Title */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-12"
    >
      <h1 className={`font-heading text-4xl md:text-5xl font-bold mb-4 ${isDark ? "text-[#B8CCDE]" : "text-[#6D8196]"}`}>
        BeingACCA March 2026 Attempt Planners
      </h1>
      <p className={`text-lg max-w-2xl mx-auto ${isDark ? "text-[#C6D3E0]" : "text-[#4A5570]"}`}>
        What are they and how can they be helpful?
      </p>
    </motion.div>

    {/* Majors */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      viewport={{ once: true }}
      className="mb-12"
    >
      <h2 className={`font-heading text-2xl md:text-3xl font-semibold mb-8 text-center ${isDark ? "text-[#EFF4F9]" : "text-[#6D8196]"}`}>
        Majors
      </h2>

      {/* Knowledge Level */}
      <div className="mb-8">
        <h3 className={`font-heading text-xl font-semibold mb-4 ${isDark ? "text-[#D4AF37]" : "text-[#5A6B8A]"}`}>
          Knowledge Level Planners
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {knowledgeLevelPlanners.map((planner, index) => (
            <motion.div
              key={planner.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}

              className={`group relative overflow-hidden p-5 rounded-xl border transition-all duration-500
              ${
                isDark
                  ? "bg-white/5 border-white/10"
                  : "bg-white/80 border-gray-200"
              }`}
            >
              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 
              bg-gradient-to-r from-transparent via-white/10 to-transparent blur-xl" />

              <div className="flex items-center justify-between relative z-10">
                <span className={`font-medium ${
                  isDark ? "text-[#E8F0F7]" : "text-[#4A5570]"
                }`}>
                  {planner.name}
                </span>

                {!planner.available && (
                  <span className={`text-xs ${
                    isDark ? "text-[#778DA3]" : "text-[#6D8196]"
                  }`}>
                    Coming Soon
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skill Level */}
      <div className="mb-8">
        <h3 className={`font-heading text-xl font-semibold mb-4 ${isDark ? "text-[#D4AF37]" : "text-[#5A6B8A]"}`}>
          Skill Level Planners
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillLevelPlanners.map((planner, index) => (
            <motion.a
              key={planner.name}
              href={planner.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}

              className={`group relative overflow-hidden p-5 rounded-xl cursor-pointer 
              transition-all duration-500 border
              
              hover:-translate-y-2 hover:shadow-2xl
              
              ${
                isDark
                  ? "bg-white/5 border-white/10 hover:bg-white/10"
                  : "bg-white/80 border-gray-200 hover:bg-white"
              }`}
            >
              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 
              bg-gradient-to-r from-transparent via-white/10 to-transparent blur-xl" />

              <div className="flex items-center justify-between relative z-10">
                <span className={`font-medium transition group-hover:translate-x-1 ${
                  isDark ? "text-[#E8F0F7]" : "text-[#4A5570]"
                }`}>
                  {planner.name}
                </span>

                <span className={`text-lg transition group-hover:translate-x-2 ${
                  isDark ? "text-[#67E8F9]" : "text-[#0ea5a4]"
                }`}>
                  →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Professional Level */}
      <div className="mb-8">
        <h3 className={`font-heading text-xl font-semibold mb-4 ${isDark ? "text-[#D4AF37]" : "text-[#5A6B8A]"}`}>
          Professional Level Planners
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {professionalLevelPlanners.map((planner, index) => (
            <motion.a
              key={planner.name}
              href={planner.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}

              className={`group relative overflow-hidden p-5 rounded-xl cursor-pointer 
              transition-all duration-500 border
              
              hover:-translate-y-2 hover:shadow-2xl
              
              ${
                isDark
                  ? "bg-white/5 border-white/10 hover:bg-white/10"
                  : "bg-white/80 border-gray-200 hover:bg-white"
              }`}
            >
              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 
              bg-gradient-to-r from-transparent via-white/10 to-transparent blur-xl" />

              <div className="flex items-center justify-between relative z-10">
                <span className={`font-medium transition group-hover:translate-x-1 ${
                  isDark ? "text-[#E8F0F7]" : "text-[#4A5570]"
                }`}>
                  {planner.name}
                </span>

                <span className={`text-lg transition group-hover:translate-x-2 ${
                  isDark ? "text-[#FDE68A]" : "text-[#D4AF37]"
                }`}>
                  →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>

    {/* About Section (unchanged) */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
      className={`text-center py-12 rounded-2xl ${
        isDark 
          ? "bg-[#243140]/50" 
          : "bg-white/50"
      }`}
    >
      <div className="max-w-3xl mx-auto">
        <Star className={`h-12 w-12 mx-auto mb-4 ${isDark ? "text-[#D4AF37]" : "text-[#6D8196]"}`} />
        <p className={`text-lg ${isDark ? "text-[#C6D3E0]" : "text-[#4A5570]"}`}>
          At BeingACCA, we help students at every stage. Whether starting out, studying, or preparing for exams, our goal is to provide the support, resources, and community for success.
        </p>
      </div>
    </motion.div>

  </div>
</section>
    </div>
  );
}