"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Star, ChevronDown } from "lucide-react";

const HERO_SLIDES = [
  {
    src: "/hero image.jpg",
    alt: "Custom tattoo sleeve completed at Angel Heart Tattoo & Piercing Studio in Rotherham",
  },
  {
    src: "https://images.unsplash.com/photo-1643984920001-dc7b2d197165?q=80&w=1920&auto=format&fit=crop",
    alt: "Dave tattooing a client at Angel Heart Tattoo Studio in Rotherham",
  },
  {
    src: "https://images.unsplash.com/photo-1543244128-30d70d41e2a9?q=80&w=1920&auto=format&fit=crop",
    alt: "Close-up of traditional tattoo artwork at Angel Heart Tattoo Studio",
  },
  {
    src: "https://images.unsplash.com/photo-1546432635-c2476e6a2a25?q=80&w=1920&auto=format&fit=crop",
    alt: "Professional tattoo equipment at Angel Heart Studio",
  },
];

const SLIDE_DURATION_MS = 5000;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image Carousel with overlay */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence>
          <motion.div
            key={activeIndex}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1 }}
              animate={{ scale: 1.15 }}
              transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
            >
              <Image
                src={HERO_SLIDES[activeIndex].src}
                alt={HERO_SLIDES[activeIndex].alt}
                fill
                priority={activeIndex === 0}
                className="object-cover object-center opacity-65 select-none"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        {/* Sleek, deep dark gradients to make content pop */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/50 via-transparent to-brand-dark/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl px-4 sm:px-6 lg:px-8 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Subheading/Tagline */}
          <span className="font-sans text-xs sm:text-sm tracking-[0.3em] uppercase text-brand-accent font-semibold block">
            Rotherham&apos;s Longest Serving Tattooist &amp; Piercer
          </span>

          {/* Main Title */}
          <h1 className="leading-none tracking-tight">
            <span className="block font-script text-5xl sm:text-7xl md:text-8xl text-brand-accent -rotate-2">
              Angel Heart
            </span>
            <span className="block font-display text-4xl sm:text-6xl md:text-7xl text-brand-white tracking-widest mt-2">
              TATTOO &amp; PIERCING STUDIO
            </span>
          </h1>

          {/* Value statement / Philosophy snippet */}
          <p className="max-w-2xl mx-auto font-serif text-lg sm:text-xl md:text-2xl text-brand-muted font-light leading-relaxed">
            Over 35 years of experience delivering professional custom tattoos, cover-ups, flash art &amp; hygienic body piercing in Rotherham.
          </p>

          {/* Social Proof */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-brand-muted font-sans text-xs sm:text-sm tracking-wide pt-2">
            <span className="inline-flex items-center gap-1 text-brand-accent font-semibold">
              <Star className="w-4 h-4 fill-brand-accent" />
              98% Recommend
            </span>
            <span className="text-brand-border">•</span>
            <span>224 Reviews</span>
            <span className="text-brand-border">•</span>
            <span>2.2K Followers</span>
            <span className="text-brand-border">•</span>
            <span>35+ Years Experience</span>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#booking"
              className="inline-flex items-center gap-3 px-8 py-4 bg-brand-accent text-brand-white font-display text-sm tracking-widest uppercase hover:bg-brand-white hover:text-brand-dark transition-colors duration-300 w-full sm:w-auto justify-center"
            >
              Book an Appointment Online
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#about"
              className="inline-flex items-center justify-center px-8 py-4 border border-brand-border hover:border-brand-accent text-brand-white hover:text-brand-accent font-display text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto"
            >
              Walk-Ins Welcome &amp; Info
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scrolling Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-brand-muted select-none">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-brand-accent" />
        </motion.div>
      </motion.div>
    </div>
  );
}
