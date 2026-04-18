import { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  BookOpen,
  Users,
  Award,
  School,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";

export function CoursesPageNew() {
  const { theme } = useTheme();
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

  const heroSlides = useMemo(
    () => [
      {
        title: "Our Courses",
        subtitle: "Expert-led ACCA courses for all levels",
        cta: "Browse Courses",
      },
      {
        title: "Learn from Best",
        subtitle: "Instructors with real-world experience",
        cta: "Get Started",
      },
      {
        title: "Online & Live",
        subtitle: "Learn at your own pace, anywhere",
        cta: "Explore Now",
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

  const courses = [
    { name: "AA (Audit and Assurance) Success Batch", level: "ACCA Skill Level", instructor: "Punya Aggarwal (ACCA Affiliate)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/aa-audit-and-assurance-success-batch/" },
    { name: "PM (Performance Management) Success Batch", level: "ACCA Skill Level", instructor: "Tushita Gupta (ACCA Affiliate)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/pm-performance-management-success-batch-2/" },
    { name: "FM (Financial Management) Success Batch", level: "ACCA Skill Level", instructor: "Tushita Gupta (ACCA Affiliate)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/fm-financial-management-success-batch/" },
    { name: "PM (Performance Management) Revision Course", level: "ACCA Skill Level", instructor: "Tushita Gupta (ACCA Affiliate)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/pm-performance-management-revision-course/" },
    { name: "TX UK (Taxation) Revision Course", level: "ACCA Skill Level", instructor: "Suhas Mohan (World Rank 1 in TX exam)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/new-course/" },
    { name: "AA (Audit and Assurance) Revision Course", level: "ACCA Skill Level", instructor: "Punya Aggarwal (ACCA Affiliate)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/aa-audit-and-assurance-revision-course/" },
    { name: "FM (Financial Management) Revision Course", level: "ACCA Skill Level", instructor: "Tushita Gupta (ACCA Affiliate)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/fm-financial-management-revision-course/" },
    { name: "Business and Technology", level: "ACCA Knowledge Level", instructor: "Punya Aggarwal (ACCA Affiliate)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/business-and-technology/" },
    { name: "Financial Accounting", level: "ACCA Knowledge Level", instructor: "Tushita Gupta (ACCA Affiliate)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/financial-accounting/" },
    { name: "Management Accounting", level: "ACCA Knowledge Level", instructor: "Tushita Gupta (ACCA Affiliate)", method: "Online (Live + Recorded)", link: "https://beingacca.in/course/management-accounting/" },
  ];

  return (
    <div className=" w-full">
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
              {heroSlides[activeHeroSlide].title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={isHeroVisible ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 60, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className={`mx-auto mt-4 max-w-xl font-heading text-3xl font-bold leading-tight transition-all duration-500 md:text-4xl ${isDark ? "text-[#F2F6FA]" : "text-[#4A5570]"}`}>
              {heroSlides[activeHeroSlide].subtitle}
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
                <Link to="/courses">{heroSlides[activeHeroSlide].cta}</Link>
              </Button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={isHeroVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
              className="mt-5 flex items-center justify-center gap-2">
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
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 80, rotate: 5 }}
            animate={isHeroVisible ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 0, x: 80, rotate: 5 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative mx-auto h-[270px] w-full max-w-[430px] flex items-center justify-center">
            <div className={`relative w-48 h-48 rounded-full flex items-center justify-center ${isDark ? "bg-[#3E5062]" : "bg-[#6D8196]"}`}>
              <BookOpen className={`h-20 w-20 ${isDark ? "text-[#B8CCDE]" : "text-white"}`} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Courses Content - Sage Green */}
     <section className={`w-full py-16 px-4 transition-all duration-700 ${
  isDark 
    ? "bg-[#232F3E]" 
    : "bg-[#E8EED4]"
}`}>
  <div className="mx-auto max-w-5xl">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-12"
    >
      <h1 className={`font-heading text-4xl md:text-5xl font-bold mb-4 ${isDark ? "text-white" : "text-[#282c31]"}`}>
        Our Courses
      </h1>
    </motion.div>

    {/* Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {courses.map((course, index) => (
        <motion.a
          key={course.name}
          href={course.link}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}

          className={`group relative overflow-hidden p-6 rounded-xl cursor-pointer 
          transition-all duration-500 border
          
          hover:-translate-y-2 hover:shadow-2xl
          
          ${
            isDark
              ? "bg-white/5 border-white/10 hover:bg-white/10"
              : "bg-white/80 border-gray-200 hover:bg-white"
          }`}
        >

          {/* Glow Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 
          bg-gradient-to-r from-transparent via-white/10 to-transparent blur-xl" />

          {/* Content */}
          <div className="relative z-10">

            {/* Title */}
            <h3 className={`font-heading text-xl font-semibold mb-2 ${
              isDark ? "text-white" : "text-[#6D8196]"
            }`}>
              {course.name}
            </h3>

            {/* Level */}
            <p className={`text-sm mb-3 ${
              isDark ? "text-[#67E8F9]" : "text-[#0ea5a4]"
            }`}>
              {course.level}
            </p>

            {/* Details */}
            <div className={`text-sm ${
              isDark ? "text-white/80" : "text-[#4A5570]"
            }`}>
              <p className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                {course.instructor}
              </p>
              <p className="flex items-center gap-2 mt-1">
                <Award className="h-4 w-4" />
                {course.method}
              </p>
            </div>

            {/* CTA */}
            <div className="flex justify-between items-center mt-5">
              <span className={`text-sm font-medium transition-all duration-300 group-hover:translate-x-1 ${
                isDark ? "text-[#D4AF37]" : "text-[#6D8196]"
              }`}>
                More Detail
              </span>

              <span className={`text-lg transition-all duration-300 group-hover:translate-x-2 ${
                isDark ? "text-[#D4AF37]" : "text-[#6D8196]"
              }`}>
                →
              </span>
            </div>

          </div>
        </motion.a>
      ))}
    </div>

    {/* Contact Box */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      viewport={{ once: true }}
      className={`mt-12 p-6 rounded-xl text-center transition-all duration-300 ${
        isDark ? "bg-white/5 hover:bg-white/10" : "bg-white/80 hover:bg-white"
      }`}
    >
      <p className={`text-lg ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>
        <strong>In case you are facing any payment issues, please contact us on:</strong>
      </p>

      <p className={`mt-2 text-lg font-semibold ${
        isDark ? "text-white" : "text-[#6D8196]"
      }`}>
        +91 9266746466, +91 9266867466
      </p>

      <p className={`mt-1 text-sm ${
        isDark ? "text-white/60" : "text-[#4A5570]"
      }`}>
        Monday to Friday (9 AM to 5 PM)
      </p>
    </motion.div>

  </div>
</section>
    </div>
  );
}