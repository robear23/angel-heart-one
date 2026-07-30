"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Calendar } from "lucide-react";

// Curated high-end tattoo artwork placeholders
const portfolioItems = [
  {
    id: 1,
    category: "blackwork",
    title: "Ornate Geometric Mandala",
    artist: "Dave",
    image: "https://images.unsplash.com/photo-1580619065828-765503971ff4?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[3/4]",
  },
  {
    id: 2,
    category: "realism",
    title: "Intricate Realism Portrait",
    artist: "Dave",
    image: "https://images.unsplash.com/photo-1575492899586-009d962fc732?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-square",
  },
  {
    id: 3,
    category: "coverup",
    title: "Custom Cover-Up & Restoration",
    artist: "Dave",
    image: "https://images.unsplash.com/photo-1567071208639-716c1009517d?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[3/4]",
  },
  {
    id: 4,
    category: "traditional",
    title: "Traditional Flash Artwork",
    artist: "Dave",
    image: "https://images.unsplash.com/photo-1721160223584-b3a19f2e0e6a?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[4/3]",
  },
  {
    id: 5,
    category: "blackwork",
    title: "Dark Ornamental Sleeve",
    artist: "Dave",
    image: "https://images.unsplash.com/photo-1479767574301-a01c78234a0c?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-square",
  },
  {
    id: 6,
    category: "realism",
    title: "Grayscale Skull Realism",
    artist: "Dave",
    image: "https://images.unsplash.com/photo-1589740986324-21787c70129f?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[3/4]",
  },
  {
    id: 7,
    category: "coverup",
    title: "Reworked Sleeve Restoration",
    artist: "Dave",
    image: "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[4/3]",
  },
  {
    id: 8,
    category: "traditional",
    title: "Bold Neo-Traditional Rose",
    artist: "Dave",
    image: "https://images.unsplash.com/photo-1585303390830-874c989ce8f1?q=80&w=600&auto=format&fit=crop",
    aspect: "aspect-[3/4]",
  },
];

const categories = [
  { id: "all", label: "All Works" },
  { id: "blackwork", label: "Black & Grey" },
  { id: "realism", label: "Realism / Colour" },
  { id: "coverup", label: "Cover-Ups" },
  { id: "traditional", label: "Traditional" },
];

export default function PortfolioGrid() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredItems = activeTab === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeTab);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-brand-dark border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs tracking-[0.25em] uppercase text-brand-accent font-semibold">
            Bespoke Portfolio
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-brand-white leading-tight uppercase">
            CURATED GALLERY OF
            <span className="block font-script text-4xl sm:text-5xl text-brand-accent -rotate-1 mt-1">
              custom work
            </span>
          </h2>
          <p className="font-sans text-sm text-brand-muted max-w-xl mx-auto leading-relaxed font-light">
            Browse custom tattoo and restoration work by Dave at Angel Heart Tattoo Studio, filtered by style.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 font-display text-xs tracking-widest uppercase transition-all duration-300 rounded-none border ${
                activeTab === cat.id
                  ? "bg-brand-accent text-brand-dark border-brand-accent"
                  : "bg-transparent text-brand-muted border-brand-border hover:text-brand-accent hover:border-brand-accent/50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`break-inside-avoid relative overflow-hidden border border-brand-border bg-brand-card group cursor-pointer ${item.aspect}`}
              >
                {/* Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[600ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-105 filter brightness-95 group-hover:brightness-50"
                />

                {/* Hover Details Overlay */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  {/* Top Right Action indicator */}
                  <div className="self-end bg-brand-dark/80 p-2 rounded-full border border-brand-border">
                    <Eye className="w-4 h-4 text-brand-accent" />
                  </div>

                  {/* Artwork & Artist Details */}
                  <div className="space-y-3">
                    <span className="font-sans text-[10px] tracking-widest uppercase text-brand-accent font-semibold">
                      {item.category}
                    </span>
                    <h3 className="font-display text-2xl uppercase tracking-wider text-brand-white">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between pt-2 border-t border-brand-border/40">
                      <p className="font-serif italic text-sm text-brand-muted">
                        by {item.artist}
                      </p>
                      <a
                        href="#booking"
                        className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-wider uppercase text-brand-accent hover:text-brand-white transition-colors"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Book Artist
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
