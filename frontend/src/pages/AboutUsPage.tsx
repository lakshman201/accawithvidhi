import { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Star,
  Users,
  Target,
  Rocket,
  HeartHandshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";

export function AboutUsPage() {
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
        title: "About Us",
        subtitle: "Your trusted partner in ACCA success",
        cta: "Learn More",
      },
      {
        title: "Our Story",
        subtitle: "Founded by ACCA professionals with Big Four experience",
        cta: "Get Started",
      },
      {
        title: "Join Our Community",
        subtitle: "15,000+ students worldwide trust BeingACCA",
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

  const testimonials = [
    { name: "RIYA", text: "I received the planner, the planner is very systematic and amazing. Thank you for providing planner at an affordable cost. It's incredibly helpful, and I am grateful for your efforts in supporting ACCA students. Your work is truly appreciated." },
    { name: "DEEPTHI (AA)", text: "Hearing your explanations step-by-step allowed me to grasp the concepts much more clearly. Your dedication to your students is truly remarkable, and I am incredibly grateful for the time and effort you put into helping me succeed. Without your help, I don't think I would have been able to pass this time around. Thank you once again for everything." },
    { name: "SHIBADITYA (AA)", text: "The lady who has been behind this achievement of mine, is no one but Punya Aggarwal, herself. If it was not for her mock exam and her critical evaluation of my mistakes, I would be sitting again, this quarter, writing AA. I have known Punya for a long time now, ever since I have started ACCA and she has always been immensely supportive of me." },
    { name: "SONALI (FM)", text: "Tushita ma'am, Just want to appreciate you as a mentor. Thankyou for always being a minute away from my doubts. Thanks for being an amazing teacher and teaching and clearing those doubts without making me feel dumb. Really looking forward to come across a teacher like you, every time I want to learn something." },
    { name: "HANAN TABASSUM (PM)", text: "This feels like a dream, I passed PM and SBR. Thank you once again for your encouragement and constructive feedback on all the tests, it made me get confident and helped me overcome my fear of repeated failing PM. From 48,49 to 53 FINALLY. The planners and all the resources were soo helpful, you guys are angels." },
    { name: "SUBRAT (PM)", text: "Thank you tushita for your constant support, finally I got over those nervous 45-49 mark ranges. Though I was expecting a little more but I think I have been awarded based on performance so I'm happy, but a big thanks to you." },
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
                className={`h-11 rounded-full px-7 text-base font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg ${isDark ? "bg-[#7E97AF] hover:bg-[#6F889F]" : "bg-[#6D8196] hover:bg-[#5f7387]"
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
                  className={`h-2.5 rounded-full transition-all duration-300 ${index === activeHeroSlide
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
              <HeartHandshake className={`h-20 w-20 ${isDark ? "text-[#B8CCDE]" : "text-white"}`} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Content - Sage Green */}
      <section className={`w-full py-16 px-4 transition-all duration-700 ${isDark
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
            <h1 className={`font-heading text-4xl md:text-5xl font-bold mb-4 ${isDark ? "text-white" : "text-[#282c31]"}`}>
              BeingACCA's History
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className={`p-8 rounded-2xl mb-8 ${isDark ? "bg-white/5" : "bg-white/80"}`}
          >
            <p className={`text-lg leading-relaxed ${isDark ? "text-white/90" : "text-[#4A5570]"}`}>
              BEING ACCA Founded by Punya Aggarwal and Tushita Gupta, BEING ACCA is a dedicated platform created to support ACCA students in achieving their certification goals. We understand the challenges that students face, and our mission is to simplify their journey through affordable and tailored resources.
            </p>
            <p className={`text-lg leading-relaxed mt-4 ${isDark ? "text-white/90" : "text-[#4A5570]"}`}>
              With extensive experience in Big Four firms and expertise in the ACCA field, our founders have first-hand knowledge of what it takes to succeed in this qualification.
            </p>
            <p className={`text-lg leading-relaxed mt-4 ${isDark ? "text-white/90" : "text-[#4A5570]"}`}>
              At BEING ACCA, we offer a range of services, including personalized test series, script evaluations, and one-to-one consultation sessions.
            </p>
          </motion.div>

          {/* Mission & Journey */}
          {/* Mission & Journey */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className={`group p-6 rounded-xl transition-all duration-500 
    hover:-translate-y-3 hover:shadow-xl hover:scale-[1.02]
    ${isDark
                  ? "bg-white/5 hover:bg-white/10"
                  : "bg-white/80 hover:bg-[#FFFFE3] border border-transparent hover:border-[#6D8196]/30"
                }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <Target
                  className={`h-8 w-8 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 
        ${isDark ? "text-[#D4AF37]" : "text-[#6D8196]"}`}
                />
                <h2 className={`font-heading text-xl font-semibold ${isDark ? "text-white" : "text-[#282c31]"}`}>
                  Our Mission
                </h2>
              </div>
              <p className={`${isDark ? "text-white/80" : "text-[#4A5570]"}`}>
                At BEING ACCA, we help students at every stage. Whether starting out, studying, or preparing for exams, our goal is to provide the support, resources, and community for success.
              </p>
            </motion.div>


            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className={`group p-6 rounded-xl transition-all duration-500 
    hover:-translate-y-3 hover:shadow-xl hover:scale-[1.02]
    ${isDark
                  ? "bg-white/5 hover:bg-white/10"
                  : "bg-white/80 hover:bg-[#FFFFE3] border border-transparent hover:border-[#6D8196]/30"
                }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <Rocket
                  className={`h-8 w-8 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 
        ${isDark ? "text-[#D4AF37]" : "text-[#6D8196]"}`}
                />
                <h2 className={`font-heading text-xl font-semibold ${isDark ? "text-white" : "text-[#282c31]"}`}>
                  BeingACCA's Journey
                </h2>
              </div>
              <p className={`${isDark ? "text-white/80" : "text-[#4A5570]"}`}>
                Established 1.5 years ago, BeingACCA began to help students build successful careers. Founded by longtime friends Punya and Tushita, we've grown into a vibrant community offering guidance and resources across multiple platforms.
              </p>
            </motion.div>

          </div>
          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className={`font-heading text-3xl font-bold mb-4 ${isDark ? "text-white" : "text-[#282c31]"}`}>
              Testimonials
            </h2>
            <p className={`text-lg ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>
              What students think of BeingACCA
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="relative p-6 rounded-xl transition-all duration-500 
hover:-translate-y-2 hover:shadow-xl 

bg-white/80 text-gray-800 
hover:bg-[#FFFFE3] 

dark:bg-white/5 dark:text-white/80 
dark:hover:bg-white/10 

border border-transparent hover:border-[#6D8196]/30 dark:border-white/10"
              >

                {/* Quote Icon */}
                <div className="absolute top-4 left-5 text-4xl text-[#6D8196]/40 z-10 pointer-events-none">
                  ❝
                </div>

                {/* Text */}
                <p className={`italic mt-6 leading-relaxed ${isDark ? "text-white/80" : "text-[#4A5570]"}`}>
                  {testimonial.text}
                </p>

                {/* Bottom Section */}
                <div className="flex items-center gap-4 mt-6">

                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-sm">
                    👤
                  </div>

                  {/* Name + Stars */}
                  <div>
                    <p className={`text-sm font-semibold tracking-widest uppercase ${isDark ? "text-white" : "text-[#282c31]"}`}>
                      {testimonial.name}
                    </p>

                    <div className="text-yellow-400 text-sm mt-1">
                      ★★★★★
                    </div>
                  </div>

                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}