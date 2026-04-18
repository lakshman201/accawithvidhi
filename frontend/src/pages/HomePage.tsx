import { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
  Share2,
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

export function HomePage() {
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
    { label: "PLANNERS", to: "/planners", icon: CalendarCheck2 },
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
    <div className="pb-8 w-full">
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
            className="relative mx-auto h-[270px] w-full max-w-[430px]">
            {activeHeroSlide === 0 && (
              <>
                <div className={`absolute right-[128px] top-11 h-[200px] w-[106px] rounded-[58px] transition-all duration-700 ${isDark ? "bg-[#5F7488]" : "bg-[#8c9daf]"} animate-slide-in-right`} />
                <div className={`absolute right-[64px] top-9 h-[205px] w-[106px] rounded-[58px] transition-all duration-700 ${isDark ? "bg-[#4F6377]" : "bg-[#778ba0]"} animate-slide-in-right`} />
                <div className={`absolute right-0 top-3 h-[232px] w-[132px] rounded-[68px] transition-all duration-700 ${isDark ? "bg-[#3E5062]" : "bg-[#6D8196]"} animate-slide-in-right`} />
                <div className="absolute bottom-1 left-8 right-4 h-10 rounded-full bg-black/20 blur-xl" />
              </>
            )}
          </motion.div>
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
              <div className={`mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full transition-all duration-500 hover:scale-110 hover:rotate-6 ${isDark ? "bg-[#1C2430]" : "bg-[#FFE8B8]/30"}`}>
                <item.icon className="h-9 w-9 text-[#6D8196]" />
              </div>
              <h2 className={`mt-8 font-heading text-[34px] font-medium leading-tight ${isDark ? "text-[#EFF4F9]" : "text-[#6D8196]"}`}>{item.title}</h2>
              <div className={`mx-auto mt-5 h-[3px] w-12 ${isDark ? "bg-[#778DA3]" : "bg-[#5A6B8A]"}`} />
              <p className={`mt-5 text-lg ${isDark ? "text-[#C6D3E0]" : "text-[#4A5570]"}`}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Main Content Sections Container */}
      <div className="space-y-0">
        {/* About Us Section - Sage Cream */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-[#232F3E]" 
            : "bg-[#E8EED4]"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-0 right-0 w-96 h-96 rounded-full transition-all duration-1000 ${isDark ? "bg-[#D4AF37]/10" : "bg-[#6D8196]/15"} blur-3xl`} />
            <div className={`absolute bottom-0 left-0 w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#5A6B8A]/15"} blur-3xl`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="animate-fade-in-up">
                  <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-[#6D8196]"}`}>
                    About Us
                  </h2>
                  <div className="h-1 w-20 bg-gradient-to-r from-[#6D8196] to-[#5A6B8A] rounded-full" />
                </div>
                <p className={`text-lg leading-relaxed animate-fade-in-up ${isDark ? "text-white/90" : "text-[#4A5570]"}`}>
                  AccawithVidhi is a premier online learning platform dedicated to helping students achieve success in their ACCA examinations. Founded in 2021, we have grown to become a trusted resource for over 15,000 students worldwide, offering comprehensive study materials, expert guidance, and proven strategies for exam success.
                </p>
                <div className="space-y-6">
                  {[
                    { icon: Award, color: "purple", title: "Expert Faculty", desc: "Learn from ACCA-qualified instructors with years of teaching experience", direction: "left" },
                    { icon: Library, color: "gold", title: "Comprehensive Resources", desc: "Access to study materials, practice questions, and revision guides", direction: "right" },
                    { icon: Heart, color: "cream", title: "Student Community", desc: "Join a supportive network of fellow ACCA students on the same journey", direction: "left" },
                  ].map((item, index) => (
                    <div 
                      key={item.title} 
                      className={`flex items-start gap-4 group animate-fade-in-up ${
                        item.direction === "left" ? "animate-slide-in-left" : "animate-slide-in-right"
                      }`}
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${
                        isDark 
                          ? item.color === "gold" ? "bg-[#D4AF37]/20 group-hover:bg-[#D4AF37]/30" 
                          : item.color === "purple" ? "bg-[#7C3AED]/20 group-hover:bg-[#7C3AED]/30" 
                          : "bg-[#FDE68A]/20 group-hover:bg-[#FDE68A]/30"
                          : item.color === "gold" ? "bg-[#6D8196]/15 group-hover:bg-[#6D8196]/25" 
                          : item.color === "purple" ? "bg-[#5A6B8A]/15 group-hover:bg-[#5A6B8A]/25" 
                          : "bg-[#FFE8B8]/30 group-hover:bg-[#FFE8B8]/50"
                      }`}>
                        <item.icon className={`h-6 w-6 ${
                          item.color === "gold" ? "text-[#6D8196]" 
                          : item.color === "purple" ? "text-[#5A6B8A]" 
                          : "text-[#4A5570]"
                        }`} />
                      </div>
                      <div className={`transition-all duration-500 group-hover:translate-x-2 ${item.direction === "left" ? "opacity-0 translate-x-[-20px]" : "opacity-0 translate-x-[20px]"}`} style={{ animation: `fadeInSlide${item.direction === "left" ? "Left" : "Right"} 0.6s ease-out ${index * 0.2 + 0.3}s forwards` }}>
                        <h3 className={`font-heading text-lg font-semibold mb-1 transition-all duration-300 group-hover:translate-x-2 ${isDark ? "text-white" : "text-[#6D8196]"}`}>{item.title}</h3>
                        <p className={`text-sm ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative animate-fade-in-up">
                <div className={`aspect-square max-w-md mx-auto rounded-2xl overflow-hidden relative ${isDark ? "bg-white/10" : "bg-white/60"} backdrop-blur-sm border border-white/20`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="inline-flex items-center justify-center h-16 w-16 bg-gradient-to-br from-[#6D8196]/30 to-[#5A6B8A]/30 rounded-full mb-4 animate-pulse">
                        <Building2 className={`h-8 w-8 ${isDark ? "text-white" : "text-[#6D8196]"}`} />
                      </div>
                      <p className={`text-sm ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>Image placeholder</p>
                      <p className={`text-xs mt-1 ${isDark ? "text-white/70" : "text-[#4A5570]/70"}`}>Add your about us image here</p>
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#6D8196]/10 via-transparent to-[#5A6B8A]/10" />
                </div>
                <div className={`absolute -bottom-8 -right-8 w-40 h-40 rounded-full blur-3xl animate-pulse ${isDark ? "bg-[#6D8196]/20" : "bg-[#6D8196]/15"}`} />
                 <div className={`absolute -top-8 -left-8 w-40 h-40 rounded-full blur-3xl animate-pulse ${isDark ? "bg-[#5A6B8A]/20" : "bg-[#5A6B8A]/15"}`} />
               </div>
             </div>
           </div>
         </section>

        {/* Mission & Journey Section - Primary Cream with Teal Tint */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-[#1E2836]" 
            : "bg-[#D6DFE0]"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-1/2 left-1/4 w-72 h-72 rounded-full transition-all duration-1000 ${isDark ? "bg-[#2a4b88]/20" : "bg-[#6D8196]/10"} blur-3xl`} />
            <div className={`absolute bottom-1/2 right-1/4 w-56 h-56 rounded-full transition-all duration-1000 ${isDark ? "bg-[#6D8196]/20" : "bg-[#5A6B8A]/10"} blur-3xl`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12">
              {[
                { icon: Target, title: "Our Mission", text: "At AccawithVidhi, we help students at every stage. Whether starting out, studying, or preparing for exams, our goal is to provide the support, resources, and community for success.", color: "purple" },
                { icon: TrendingUp, title: "Our Journey", text: "Established in 2022, AccawithVidhi began to help students build successful careers. Founded by longtime friends Punya and Tushita, we've grown into a vibrant community offering guidance and resources across multiple platforms.", color: "gold" },
              ].map((item, index) => (
                <div key={item.title} className={`space-y-6 p-8 rounded-2xl backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] animate-fade-in-up ${isDark ? "bg-white/5" : "bg-white/70"}`} style={{ animationDelay: `${index * 0.15}s` }}>
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-500 hover:scale-110 hover:rotate-6 ${
                      isDark 
                        ? item.color === "gold" ? "bg-[#D4AF37]/20" : "bg-[#7C3AED]/20"
                        : item.color === "gold" ? "bg-[#6D8196]/15" : "bg-[#5A6B8A]/15"
                    }`}>
                      <item.icon className={`h-6 w-6 ${isDark ? (item.color === "gold" ? "text-[#D4AF37]" : "text-[#7C3AED]") : item.color === "gold" ? "text-[#6D8196]" : "text-[#5A6B8A]"}`} />
                    </div>
                    <h2 className={`font-heading text-2xl md:text-3xl font-bold ${isDark ? "text-white" : "text-[#6D8196]"}`}>{item.title}</h2>
                  </div>
                  <p className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-[#4A5570]"}`}>
                    {item.text}
                   </p>
                 </div>
               ))}
             </div>
           </div>
         </section>

        {/* Founders Section - Deep Teal */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-[#1F2936]" 
            : "bg-[#B8C7D1]"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-0 right-1/3 w-80 h-80 rounded-full transition-all duration-1000 ${isDark ? "bg-[#FDE68A]/10" : "bg-[#6D8196]/10"} blur-3xl animate-pulse`} />
            <div className={`absolute bottom-0 left-1/3 w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#5A6B8A]/10"} blur-3xl animate-pulse`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-[#6D8196]"}`}>
                Meet Our Founders
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-[#6D8196] to-[#5A6B8A] rounded-full mx-auto" />
            </div>
            
            <div className="flex justify-center">
              {/* Vidhi's Card */}
              <div className={`relative p-8 rounded-2xl backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] animate-fade-in-up max-w-2xl ${isDark ? "bg-white/5 hover:bg-white/10" : "bg-white/80 hover:bg-white/95"}`} style={{ animationDelay: "0.1s" }}>
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full bg-gradient-to-br from-[#6D8196]/20 to-[#5A6B8A]/20 blur-2xl" />
                <div className="flex items-start gap-6">
                  <div className={`relative w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 ${isDark ? "bg-white/10" : "bg-white/60"} border border-white/20`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Users className={`h-10 w-10 mx-auto mb-2 ${isDark ? "text-white/60" : "text-[#6D8196]/60"}`} />
                        <p className={`text-[10px] ${isDark ? "text-white/60" : "text-[#6D8196]/60"}`}>Vidhi Kapoor</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#7C3AED]/20 text-[#7C3AED]" : "bg-[#6D8196]/15 text-[#6D8196]"}`}>ACCA Affiliate</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDark ? "bg-[#FDE68A]/20 text-[#FDE68A]" : "bg-[#5A6B8A]/15 text-[#5A6B8A]"}`}>Big Four</span>
                    </div>
                    <p className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-[#4A5570]"}`}>
                      An ACCA affiliate currently working in one of the Big Four firms, Vidhi brings a wealth of professional knowledge and firsthand experience to our community.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section - Soft Lavender */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-[#1A2535]" 
            : "bg-[#C5CAD3]"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-1/4 left-0 w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#D4AF37]/10" : "bg-[#6D8196]/15"} blur-3xl`} />
            <div className={`absolute bottom-1/4 right-0 w-80 h-80 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#5A6B8A]/15"} blur-3xl`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-[#6D8196]"}`}>
                Why Choose Us
              </h2>
              <p className={`text-lg ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>Unlock the AccawithVidhi Benefits</p>
              <div className="h-1 w-20 bg-gradient-to-r from-[#6D8196] to-[#5A6B8A] rounded-full mx-auto mt-4" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: BookOpen, title: "Test Series", description: "Comprehensive Practice to make you Exam Ready", color: "purple" },
                { icon: ClipboardList, title: "Planners", description: "Daily accountability planner to prepare efficiently", color: "gold" },
                { icon: GraduationCap, title: "Courses", description: "Expert-led classes to help you excel in exams", color: "cream" },
                { icon: FileCheck, title: "Mock Evaluation", description: "Detailed feedback to identify strengths and areas for improvement", color: "purple" },
                { icon: Phone, title: "Consultation Call", description: "Feeling stuck? Consult us", color: "gold" },
              ].map((service, index) => (
                <div
                  key={service.title}
                  className={`p-6 rounded-xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 backdrop-blur-sm animate-fade-in-up ${
                    isDark ? "bg-white/5 hover:bg-white/10" : "bg-white/80 hover:bg-white/95"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-4 transition-all duration-500 hover:scale-110 hover:rotate-6 ${
                    isDark 
                      ? service.color === "gold" ? "bg-[#D4AF37]/20" 
                      : service.color === "purple" ? "bg-[#7C3AED]/20" 
                      : "bg-[#FDE68A]/20"
                      : service.color === "gold" ? "bg-[#6D8196]/15" 
                      : service.color === "purple" ? "bg-[#5A6B8A]/15" 
                      : "bg-[#FFE8B8]/30"
                  }`}>
                    <service.icon className={`h-7 w-7 ${
                      isDark 
                        ? service.color === "gold" ? "text-[#D4AF37]" 
                        : service.color === "purple" ? "text-[#7C3AED]" 
                        : "text-[#67E8F9]"
                        : service.color === "gold" ? "text-[#6D8196]" 
                        : service.color === "purple" ? "text-[#5A6B8A]" 
                        : "text-[#4A5570]"
                    }`} />
                  </div>
                  <h3 className={`font-heading text-xl font-semibold mb-2 transition-all duration-300 ${isDark ? "text-white" : "text-[#6D8196]"}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section - Warm Rose */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-[#232B36]" 
            : "bg-[#D5DDE5]"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-0 left-1/4 w-72 h-72 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#6D8196]/10"} blur-3xl animate-pulse`} />
            <div className={`absolute bottom-0 right-1/4 w-56 h-56 rounded-full transition-all duration-1000 ${isDark ? "bg-[#D4AF37]/10" : "bg-[#5A6B8A]/10"} blur-3xl animate-pulse`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-[#6D8196]"}`}>
                Testimonials
              </h2>
              <p className={`text-lg ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>What students think of AccawithVidhi</p>
              <div className="h-1 w-20 bg-gradient-to-r from-[#6D8196] to-[#5A6B8A] rounded-full mx-auto mt-4" />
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
                    isDark ? "bg-white/5 hover:bg-white/10" : "bg-white/80 hover:bg-white/95"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`text-5xl font-serif absolute top-4 left-4 ${isDark ? "text-[#D4AF37]/20" : "text-[#6D8196]/15"}`}>"</div>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-white/90" : "text-[#4A5570]"} relative z-10`}>
                    {testimonial.text}
                  </p>
                  <div className={`mt-4 pt-4 border-t ${isDark ? "border-white/10" : "border-[#6D8196]/20"}`}>
                    <p className={`font-semibold ${isDark ? "text-[#D4AF37]" : "text-[#6D8196]"}`}>{testimonial.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section - Soft Blue Gray */}
        <section className={`w-full py-20 relative overflow-hidden transition-all duration-700 ${
          isDark 
            ? "bg-[#1C2633]" 
            : "bg-[#E0E6EC]"
        }`}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-1/2 left-0 w-64 h-64 rounded-full transition-all duration-1000 ${isDark ? "bg-[#D4AF37]/10" : "bg-[#6D8196]/15"} blur-3xl`} />
            <div className={`absolute top-1/2 right-0 w-72 h-72 rounded-full transition-all duration-1000 ${isDark ? "bg-[#7C3AED]/10" : "bg-[#5A6B8A]/15"} blur-3xl`} />
          </div>
          <div className="mx-auto max-w-7xl px-4 relative z-10">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className={`font-heading text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-[#6D8196]"}`}>
                Know Your Doubts
              </h2>
              <p className={`text-lg ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>Frequently Asked Questions</p>
              <div className="h-1 w-20 bg-gradient-to-r from-[#6D8196] to-[#5A6B8A] rounded-full mx-auto mt-4" />
            </div>
            <div className={`max-w-3xl mx-auto rounded-2xl backdrop-blur-sm ${isDark ? "bg-white/5" : "bg-white/80"}`}>
              <Accordion type="single" collapsible className="w-full p-4">
                {[
                  { q: "How to get started with ACCA?", a: "Getting started with ACCA is simple! First, register with ACCA as a student. Then, explore our comprehensive study materials, planners, and courses designed to help you succeed at every stage of your ACCA journey." },
                  { q: "Is ACCA study Hub enough to pass ACCA exam?", a: "While ACCA Study Hub provides valuable resources, combining it with our expert-led courses, test series, and mock evaluations gives you the comprehensive preparation needed to pass your exams with confidence." },
                  { q: "How to pay ACCA Annual Subscription?", a: "You can pay your ACCA annual subscription through the ACCA portal using various payment methods including credit/debit cards and bank transfers. Ensure you pay before the due date to maintain your student status." },
                  { q: "How to clear ACCA Exams with self study?", a: "Self-study success requires discipline and the right resources. Use our structured planners, comprehensive test series, and mock evaluations to stay on track. Our community and expert guidance can supplement your self-study efforts effectively." },
                  { q: "Is it beneficial to take exemptions?", a: "Exemptions can be beneficial if you have relevant qualifications, as they allow you to focus on advanced papers. However, consider your career goals and ensure you have strong foundational knowledge before opting for exemptions." },
                ].map((item, index) => (
                  <AccordionItem key={index} value={String(index)} className="border-white/10">
                    <AccordionTrigger className={`text-left transition-all duration-300 hover:translate-x-2 ${isDark ? "text-white" : "text-[#6D8196]"}`}>
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className={`text-sm ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>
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