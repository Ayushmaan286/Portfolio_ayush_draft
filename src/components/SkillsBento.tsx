"use client";

import { useEffect, useRef } from "react";
import {
  Server,
  Database,
  Smartphone,
  Cloud,
  Cpu,
  Wrench,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  server: Server,
  database: Database,
  smartphone: Smartphone,
  cloud: Cloud,
  cpu: Cpu,
  wrench: Wrench,
};

const colorMap = {
  blue: { border: "border-blue-500/20", text: "text-blue-400", bar: "bg-blue-500", glow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]" },
  lime: { border: "border-lime-500/20", text: "text-lime-400", bar: "bg-lime-500", glow: "hover:shadow-[0_0_30px_rgba(132,204,22,0.15)]" },
  pink: { border: "border-pink-500/20", text: "text-pink-400", bar: "bg-pink-500", glow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]" },
};

/* Bento grid spans for visual variety */
const bentoSpans = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2 md:row-span-2",
  "md:col-span-2",
  "md:col-span-2",
];

export default function SkillsBento() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".bento-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-padding relative mx-auto max-w-7xl"
    >
      <div className="mb-12 text-center md:mb-16">
        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-lime-400 uppercase">
          Expertise
        </p>
        <h2 className="text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
          Skills & <span className="gradient-text">Technologies</span>
        </h2>
      </div>

      <div className="bento-grid">
        {skills.map((skill, i) => {
          const Icon = iconMap[skill.icon as keyof typeof iconMap];
          const colors = colorMap[skill.color as keyof typeof colorMap];
          const isLarge = i === 0 || i === 3;

          return (
            <div
              key={skill.id}
              className={`bento-item group relative overflow-hidden rounded-2xl border ${colors.border} bg-[#16181d] p-5 transition-all duration-500 ${colors.glow} ${bentoSpans[i]} cursor-hover`}
              data-cursor
              data-cursor-label={skill.title}
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ${colors.text}`}
                >
                  <Icon size={20} />
                </div>
                <span className={`text-2xl font-black ${colors.text} opacity-30`}>
                  {skill.level}%
                </span>
              </div>

              <h3 className={`mt-4 text-lg font-bold ${isLarge ? "md:text-2xl" : ""}`}>
                {skill.title}
              </h3>

              <p
                className={`mt-2 text-sm text-zinc-500 transition-all duration-300 ${
                  isLarge ? "md:text-base" : ""
                } group-hover:text-zinc-400`}
              >
                {skill.description}
              </p>

              {/* Progress bar */}
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/5">
                <div
                  className={`h-full rounded-full ${colors.bar} transition-all duration-1000 group-hover:opacity-100`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              {/* Tags — revealed on hover */}
              <div className="mt-4 flex flex-wrap gap-2 opacity-60 transition-opacity group-hover:opacity-100">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
