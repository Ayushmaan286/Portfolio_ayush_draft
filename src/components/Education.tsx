"use client";

import { useEffect, useRef } from "react";
import { GraduationCap, Award } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { education, certifications } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".edu-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="section-padding relative mx-auto max-w-7xl"
    >
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Education */}
        <div>
          <div className="mb-8">
            <p className="mb-3 text-sm font-medium tracking-[0.2em] text-lime-400 uppercase">
              Academics
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              Education & <span className="gradient-text">Research</span>
            </h2>
          </div>

          <div className="space-y-4">
            {education.map((edu, i) => (
              <div
                key={edu.institution + edu.degree}
                className={`edu-item flex gap-4 rounded-2xl border border-white/5 bg-[#16181d] p-5 transition-all hover:border-lime-500/20 ${
                  i === 0 ? "ring-1 ring-lime-500/10" : ""
                }`}
                data-cursor
                data-cursor-label="Education"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-500/10 text-lime-400">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-white">{edu.degree}</h3>
                  <p className="text-sm text-zinc-400">{edu.institution}</p>
                  <p className="mt-1 text-xs text-zinc-500">{edu.period}</p>
                  <ul className="mt-2 space-y-1">
                    {edu.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs text-zinc-500"
                      >
                        <span className="h-1 w-1 rounded-full bg-lime-400" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="mb-8">
            <p className="mb-3 text-sm font-medium tracking-[0.2em] text-pink-400 uppercase">
              Credentials
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              Certifications
            </h2>
          </div>

          <div className="space-y-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="edu-item group flex items-center gap-4 rounded-xl border border-white/5 bg-[#16181d] p-4 transition-all hover:border-pink-500/20 hover:bg-[#1c1f26]"
                data-cursor
                data-cursor-label="Cert"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-pink-500/10 text-pink-400 transition-colors group-hover:bg-pink-500/20">
                  <Award size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">
                    {cert.name}
                  </p>
                  <p className="text-xs text-zinc-500">{cert.issuer}</p>
                </div>
                <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-zinc-400 uppercase">
                  {cert.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
