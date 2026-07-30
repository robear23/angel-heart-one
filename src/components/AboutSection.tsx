"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Award } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-brand-dark relative overflow-hidden border-t border-brand-border">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f24_1px,transparent_1px),linear-gradient(to_bottom,#1f1f24_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Showcase (Images Grid) - Left Column */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-8 relative aspect-[4/5] overflow-hidden border border-brand-border"
            >
              {/* Premium stock placeholder representing a high-end tattoo sleeve */}
              <Image
                src="https://images.unsplash.com/photo-1597852075234-fd721ac361d3?q=80&w=800&auto=format&fit=crop"
                alt="Intricate custom black and grey tattoo sleeve"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            <div className="col-span-4 flex">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative w-full overflow-hidden border border-brand-border bg-brand-card flex flex-col justify-end p-4"
              >
                <Award className="w-8 h-8 text-brand-accent mb-3" />
                <h4 className="font-display text-xl uppercase tracking-widest text-brand-white">35+ Years Legacy</h4>
                <p className="font-sans text-[10px] text-brand-muted tracking-wide mt-1 uppercase">98% Recommend · 224 Reviews</p>
              </motion.div>
            </div>
          </div>

          {/* Narrative & Story - Right Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="font-sans text-xs tracking-[0.2em] uppercase text-brand-accent font-semibold">
                Rotherham&apos;s Longest Serving Studio · 35+ Years
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-brand-white leading-tight">
                PROFESSIONAL INK IN
                <span className="block font-script text-4xl sm:text-5xl text-brand-accent -rotate-1 mt-1">
                  Rotherham
                </span>
              </h2>

              <div className="space-y-4 font-sans text-brand-muted font-light leading-relaxed">
                <p>
                  <strong className="text-brand-white">Angel Heart Tattoo &amp; Piercing Studio</strong> is proudly Rotherham&apos;s longest-serving tattooist and piercer, boasting over 35 years of experience in high-quality custom body art.
                </p>
                <p>
                  Founded and operated by lead artist <strong className="text-brand-accent">Dave</strong>, we specialize in custom tattoos, cover-ups, flash art, and restoration work backed by decades of craftsmanship.
                </p>
                <p>
                  Alongside tattooing, we offer professional, hygienic body piercing executed to strict studio standards. Walk-ins are always welcome alongside online bookings, with <strong className="text-brand-white">FREE PARKING</strong> directly at our Clifton studio.
                </p>
              </div>

              {/* Studio Info Quick Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-brand-border/50">
                <div className="flex gap-3 items-start">
                  <MapPin className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm tracking-wider uppercase text-brand-white">Studio Address</h4>
                    <p className="font-sans text-xs text-brand-muted mt-1 leading-relaxed">
                      First floor above Coral,<br />
                      91 Middle Lane, Clifton,<br />
                      Rotherham, United Kingdom<br />
                      <span className="text-brand-accent font-medium">(FREE PARKING)</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <Mail className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm tracking-wider uppercase text-brand-white">Email &amp; Domain</h4>
                    <p className="font-sans text-xs text-brand-muted mt-1 leading-relaxed break-all">
                      dave@angelhearttattoostudio.com<br />
                      <span className="text-brand-accent font-medium">angelheartstudio.co.uk</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start sm:col-span-2">
                  <Phone className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm tracking-wider uppercase text-brand-white">Phone Enquiries</h4>
                    <p className="font-sans text-sm text-brand-muted mt-1 font-medium">
                      +44 1709 836009
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
