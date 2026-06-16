"use client";

import { useEffect, useRef } from "react";
import { Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { testimonials } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding relative mx-auto max-w-7xl"
      aria-label="Testimonials"
    >
      <div className="mb-12 text-center">
        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-blue-400 uppercase">
          Social Proof
        </p>
        <h2 className="text-4xl font-black tracking-tight md:text-5xl">
          What People <span className="gradient-text">Say</span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <blockquote
            key={t.author}
            className="testimonial-card glass relative rounded-2xl p-6 md:p-8"
            data-cursor
            data-cursor-label="Review"
          >
            <Quote
              size={24}
              className="mb-4 text-blue-400/40"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-zinc-300 italic">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="mt-6 border-t border-white/5 pt-4">
              <cite className="not-italic">
                <p className="text-sm font-bold text-white">{t.author}</p>
                <p className="text-xs text-zinc-500">{t.role}</p>
              </cite>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
