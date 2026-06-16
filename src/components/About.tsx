"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { summary, nowSection, values, topSkills } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative mx-auto max-w-7xl"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="about-reveal mb-3 text-sm font-medium tracking-[0.2em] text-blue-400 uppercase">
            About Me
          </p>
          <h2 className="about-reveal mb-6 text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
            Crafting backends,{" "}
            <span className="gradient-text">leading communities</span>
          </h2>
          <p className="about-reveal text-base leading-relaxed text-zinc-400 md:text-lg">
            {summary.split("\n\n")[0]}
          </p>
          <p className="about-reveal mt-4 text-base leading-relaxed text-zinc-400 md:text-lg">
            {summary.split("\n\n")[1]}
          </p>

          <div className="about-reveal mt-6 flex flex-wrap gap-2">
            {topSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1 text-xs font-medium text-blue-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Now section */}
          <div className="about-reveal glass rounded-2xl p-6 md:p-8">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-lime-400" />
              </span>
              Now
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                  Learning
                </p>
                <ul className="space-y-2">
                  {nowSection.learning.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-zinc-300"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                  Working On
                </p>
                <ul className="space-y-2">
                  {nowSection.working.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-zinc-300"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-lime-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="about-reveal grid grid-cols-2 gap-3">
            {values.map((v) => (
              <motion.div
                key={v.label}
                whileHover={{ y: -4 }}
                className="rounded-xl border border-white/5 bg-[#16181d] p-4 transition-shadow hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                data-cursor
                data-cursor-label={v.label}
              >
                <p className="text-sm font-bold text-white">{v.label}</p>
                <p className="mt-1 text-xs text-zinc-500">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
