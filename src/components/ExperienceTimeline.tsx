"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".timeline-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        x: -40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      });

      if (lineRef.current) {
        gsap.from(lineRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1,
          },
          scaleY: 0,
          transformOrigin: "top",
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-padding relative mx-auto max-w-7xl"
    >
      <div className="mb-12 md:mb-16">
        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-blue-400 uppercase">
          Journey
        </p>
        <h2 className="text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
          Work <span className="gradient-text">Experience</span>
        </h2>
      </div>

      <div className="relative">
        {/* Vertical timeline line */}
        <div
          ref={lineRef}
          className="absolute top-0 left-4 h-full w-px bg-gradient-to-b from-blue-500 via-lime-500 to-pink-500 md:left-1/2 md:-translate-x-px"
          aria-hidden="true"
        />

        <div className="space-y-12">
          {experience.map((exp, orgIndex) =>
            exp.roles.map((role, roleIndex) => {
              const isEven = (orgIndex + roleIndex) % 2 === 0;

              return (
                <div
                  key={`${exp.org}-${role.title}`}
                  className={`timeline-item relative flex flex-col md:flex-row ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Dot */}
                  <div
                    className="absolute left-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-blue-500 bg-[#0a0b0c] md:left-1/2"
                    aria-hidden="true"
                  />

                  {/* Content */}
                  <div
                    className={`ml-10 w-full md:ml-0 md:w-[calc(50%-2rem)] ${
                      isEven ? "md:pl-8" : "md:pr-8"
                    }`}
                  >
                    <div className="group rounded-2xl border border-white/5 bg-[#16181d] p-6 transition-all duration-300 hover:border-blue-500/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)]">
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-blue-500/10 px-3 py-0.5 text-xs font-medium text-blue-400">
                          {role.period}
                        </span>
                        <span className="text-xs text-zinc-500">
                          {role.duration}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-lime-400">
                        {exp.org}
                      </p>
                      <p className="text-xs text-zinc-500">{exp.subtitle}</p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {role.description}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
