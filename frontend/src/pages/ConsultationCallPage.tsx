import { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Phone,
  Video,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";

export function ConsultationCallPage() {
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
        title: "Consultation Call",
        subtitle: "Personalized guidance for your ACCA journey",
        cta: "Book Now",
      },
      {
        title: "One-on-One Sessions",
        subtitle: "Tailored support to overcome your challenges",
        cta: "Get Started",
      },
      {
        title: "Expert Guidance",
        subtitle: "Get answers to all your ACCA questions",
        cta: "Contact Us",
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
            className="relative mx-auto h-[270px] w-full max-w-[430px] flex items-center justify-center">
            <div className={`relative w-48 h-48 rounded-full flex items-center justify-center ${isDark ? "bg-[#3E5062]" : "bg-[#6D8196]"}`}>
              <Video className={`h-20 w-20 ${isDark ? "text-[#B8CCDE]" : "text-white"}`} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Consultation Content - Sage Green */}
      <section className={`w-full py-16 px-4 transition-all duration-700 ${
        isDark 
          ? "bg-[#232F3E]" 
          : "bg-[#E8EED4]"
      }`}>
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h1 className={`font-heading text-4xl md:text-5xl font-bold mb-4 ${isDark ? "text-white" : "text-[#6D8196]"}`}>
              Consultation Call
            </h1>
            <p className={`text-lg max-w-2xl mx-auto ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>
              What is BeingACCA consultation call ?
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className={`p-8 rounded-2xl mb-8 ${isDark ? "bg-white/5" : "bg-white/80"}`}
          >
            <h2 className={`font-heading text-2xl font-semibold mb-4 ${isDark ? "text-white" : "text-[#6D8196]"}`}>
              Book a Call
            </h2>
            <p className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-[#4A5570]"}`}>
              Are you struggling to navigate your ACCA journey? At BeingACCA, we understand the unique challenges ACCA students face. That's why we offer personalized consultation calls designed to provide you with tailored guidance and support. During our one-to-one sessions, you'll have the opportunity to discuss any problems or concerns you might have, and we'll work together to develop effective strategies to overcome them. Whether you're dealing with exam stress, study planning, or career advice, our expert consultants are here to help you succeed.
            </p>
            <p className={`text-lg leading-relaxed mt-4 ${isDark ? "text-white/90" : "text-[#4A5570]"}`}>
              Book your consultation call today and take the next step towards achieving your ACCA goals with confidence and clarity.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button
              className={`h-12 rounded-full px-8 text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                isDark ? "bg-[#7E97AF] hover:bg-[#6F889F]" : "bg-[#6D8196] hover:bg-[#5f7387]"
              }`}
            >
              <Phone className="h-5 w-5 mr-2" />
              Pay Now
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}