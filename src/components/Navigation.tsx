"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Side dot navigation — desktop experimental nav */}
      <nav
        aria-label="Section navigation"
        className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            data-cursor
            data-cursor-label={link.label}
            aria-label={`Go to ${link.label}`}
            className="group relative flex items-center justify-end gap-3"
          >
            <span className="pointer-events-none text-xs font-medium text-zinc-500 opacity-0 transition-opacity group-hover:opacity-100">
              {link.label}
            </span>
            <span
              className={`block h-2 w-2 rounded-full transition-all duration-300 ${
                activeSection === link.href.slice(1)
                  ? "scale-150 bg-blue-500 shadow-[0_0_10px_#3b82f6]"
                  : "bg-zinc-600 group-hover:bg-lime-400"
              }`}
            />
          </a>
        ))}
      </nav>

      {/* Top bar */}
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled ? "glass py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <a
            href="#"
            data-cursor
            data-cursor-label="Home"
            className="text-lg font-bold tracking-tight"
            aria-label="Back to top"
          >
            <span className="gradient-text">AS</span>
            <span className="ml-1 text-zinc-500">.</span>
          </a>

          {/* Desktop horizontal links */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor
                data-cursor-label={link.label}
                className={`text-sm font-medium transition-colors ${
                  activeSection === link.href.slice(1)
                    ? "text-blue-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              data-cursor
              data-cursor-label="Hire Me"
              className="btn-gradient rounded-full px-5 py-2 text-sm font-semibold text-white"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile fullscreen overlay menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass fixed inset-0 z-40 flex flex-col items-center justify-center md:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-3xl font-bold text-white"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="btn-gradient mt-4 rounded-full px-8 py-3 text-lg font-semibold"
              >
                Get In Touch
              </motion.a>
            </nav>
            <p className="absolute bottom-8 text-sm text-zinc-500">
              {profile.email}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
