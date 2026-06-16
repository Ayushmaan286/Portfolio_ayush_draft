"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState(projects[0].id);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const active = projects.find((p) => p.id === activeProject)!;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-padding relative mx-auto max-w-7xl"
    >
      <div className="mb-12 md:mb-16">
        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-pink-400 uppercase">
          Portfolio
        </p>
        <h2 className="text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
          Selected <span className="gradient-text">Projects</span>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <motion.article
            key={project.id}
            className={`project-card group relative cursor-hover overflow-hidden rounded-2xl border border-white/5 bg-[#16181d] transition-all duration-500 ${
              activeProject === project.id
                ? "ring-1 ring-blue-500/30"
                : "hover:border-white/10"
            }`}
            onMouseEnter={() => setActiveProject(project.id)}
            data-cursor
            data-cursor-label="View"
          >
            {/* Gradient header */}
            <div
              className={`relative h-48 bg-gradient-to-br ${project.gradient} p-6`}
            >
              <div className="flex items-start justify-between">
                <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium text-zinc-300 backdrop-blur-sm">
                  {project.category}
                </span>
                <div className="flex gap-2">
                  <a
                    href={project.github}
                    aria-label={`GitHub repo for ${project.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-zinc-300 backdrop-blur-sm transition-colors hover:text-white"
                    data-cursor
                    data-cursor-label="GitHub"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={project.link}
                    aria-label={`View case study for ${project.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-zinc-300 backdrop-blur-sm transition-colors hover:text-white"
                    data-cursor
                    data-cursor-label="Case Study"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              <h3 className="absolute bottom-6 left-6 text-xl font-bold text-white md:text-2xl">
                {project.title}
              </h3>

              {/* Decorative accent line */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full"
                style={{ background: project.accent }}
              />
            </div>

            <div className="p-6">
              <p className="text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              {/* Metrics */}
              <div className="mt-4 flex flex-wrap gap-4">
                {Object.entries(project.metrics).map(([key, val]) => (
                  <div key={key}>
                    <p
                      className="text-lg font-bold"
                      style={{ color: project.accent }}
                    >
                      {val}
                    </p>
                    <p className="text-[10px] tracking-wider text-zinc-500 uppercase">
                      {key}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tools */}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md bg-white/5 px-2 py-1 text-xs text-zinc-400"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* Expandable details on hover */}
              <div className="mt-4 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                  Outcome
                </p>
                <p className="mt-1 text-sm text-zinc-300">{project.outcome}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Active project detail panel */}
      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass mt-8 rounded-2xl p-6 md:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-wider text-zinc-500 uppercase">
              Featured Process
            </p>
            <h3 className="mt-1 text-xl font-bold">{active.title}</h3>
          </div>
          <a
            href={active.link}
            className="flex items-center gap-1 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
            data-cursor
            data-cursor-label="Explore"
          >
            Case Study <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {active.process.map((step, i) => (
            <div
              key={step}
              className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2"
            >
              <span className="text-xs font-bold text-blue-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm text-zinc-400">{step}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
