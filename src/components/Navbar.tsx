"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Calendar } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-dark/80 backdrop-blur-md border-b border-brand-border/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand Name */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 group leading-none">
              <span className="font-script text-3xl text-brand-accent group-hover:text-brand-white transition-colors -rotate-2 inline-block">
                Angel Heart
              </span>
              <span className="font-display text-lg tracking-widest text-brand-white group-hover:text-brand-accent transition-colors hidden sm:inline-block">
                TATTOO &amp; PIERCING
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#about"
              className="text-sm tracking-wider uppercase text-brand-muted hover:text-brand-accent transition-colors font-medium"
            >
              Story
            </Link>
            <Link
              href="#gallery"
              className="text-sm tracking-wider uppercase text-brand-muted hover:text-brand-accent transition-colors font-medium"
            >
              Gallery
            </Link>
            <Link
              href="#artists"
              className="text-sm tracking-wider uppercase text-brand-muted hover:text-brand-accent transition-colors font-medium"
            >
              Artists
            </Link>
            <Link
              href="#booking"
              className="text-sm tracking-wider uppercase text-brand-muted hover:text-brand-accent transition-colors font-medium"
            >
              Booking
            </Link>
            <Link
              href="#booking"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-brand-accent text-brand-dark font-display text-sm tracking-widest uppercase hover:bg-brand-white transition-all duration-300 shadow-lg shadow-brand-accent/10 hover:shadow-brand-white/10 hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              Book Consult
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-muted hover:text-brand-accent hover:bg-brand-card focus:outline-none transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute w-full left-0 bg-brand-dark/95 border-b border-brand-border transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3 sm:px-3">
          <Link
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-base font-medium text-brand-muted hover:text-brand-accent uppercase tracking-widest"
          >
            Story
          </Link>
          <Link
            href="#gallery"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-base font-medium text-brand-muted hover:text-brand-accent uppercase tracking-widest"
          >
            Gallery
          </Link>
          <Link
            href="#artists"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-base font-medium text-brand-muted hover:text-brand-accent uppercase tracking-widest"
          >
            Artists
          </Link>
          <Link
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-base font-medium text-brand-muted hover:text-brand-accent uppercase tracking-widest"
          >
            Booking
          </Link>
          <Link
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-none bg-brand-accent text-brand-dark font-display tracking-widest uppercase hover:bg-brand-white transition-colors"
          >
            <Calendar className="w-4 h-4" />
            Book Consult
          </Link>
        </div>
      </div>
    </nav>
  );
}
