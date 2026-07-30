"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Star, Calendar } from "lucide-react";

const artists = [
  {
    id: 1,
    name: "Dave",
    role: "Founder & Lead Artist",
    specialism: "Custom Tattoos & Cover-Ups",
    experience: "35+ Years Exp",
    bio: "Rotherham's longest-serving tattooist & piercer with over 35 years of artistic mastery across custom tattoos, cover-ups, flash art, and restoration work.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    instagram: "https://instagram.com",
  },
  {
    id: 2,
    name: "Angel Heart Piercing Team",
    role: "Body Piercing & Walk-Ins",
    specialism: "Hygienic Body Piercing & Walk-Ins",
    experience: "Professional & Sterile",
    bio: "Hygienic body piercings executed by Rotherham's most experienced piercers. Accommodating walk-in clients alongside scheduled consultations.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    instagram: "https://instagram.com",
  },
];

export default function ArtistsSection() {
  return (
    <section id="artists" className="py-24 sm:py-32 bg-brand-dark border-t border-brand-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="font-sans text-xs tracking-[0.25em] uppercase text-brand-accent font-semibold">
            Decades of Excellence
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-brand-white leading-tight uppercase">
            OUR STUDIO
            <span className="block font-script text-4xl sm:text-5xl text-brand-accent -rotate-1 mt-1">
              artists &amp; team
            </span>
          </h2>
          <p className="font-sans text-sm text-brand-muted max-w-xl mx-auto leading-relaxed font-light">
            Angel Heart Tattoo &amp; Piercing Studio is led by Dave, Rotherham&apos;s longest serving tattooist &amp; piercer. Book a consultation or visit us for walk-ins.
          </p>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {artists.map((artist, idx) => (
            <motion.div
              key={artist.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="border border-brand-border bg-brand-card hover:border-brand-accent/60 transition-colors group flex flex-col h-full"
            >
              {/* Artist Portrait */}
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={artist.image}
                  alt={artist.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-brand-card/10 to-transparent opacity-90" />
                
                {/* Float experience label */}
                <div className="absolute top-4 left-4 bg-brand-dark/85 border border-brand-border px-3 py-1 flex items-center gap-1.5">
                  <Star className="w-3 h-3 text-brand-accent fill-brand-accent" />
                  <span className="font-sans text-[9px] uppercase tracking-widest text-brand-white font-medium">
                    {artist.experience}
                  </span>
                </div>
              </div>

              {/* Artist Details */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="font-sans text-[9px] uppercase tracking-widest text-brand-accent font-bold block">
                    {artist.specialism}
                  </span>
                  <h3 className="font-display text-2xl uppercase tracking-wider text-brand-white">
                    {artist.name}
                  </h3>
                  <p className="font-sans text-xs text-brand-muted leading-relaxed font-light">
                    {artist.bio}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-brand-border/40">
                  <a
                    href={artist.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 border border-brand-border hover:border-brand-accent hover:text-brand-accent text-brand-muted transition-all duration-300"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-brand-accent hover:bg-brand-accent text-brand-accent hover:text-brand-dark font-display text-[9px] tracking-widest uppercase transition-all duration-300"
                  >
                    <Calendar className="w-3 h-3" />
                    Book Consult
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
