import { lazy, Suspense, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import gsap from "gsap";
import { profile, stats } from "@/data/portfolio";

const Hero3D = lazy(() => import("./Hero3D"));

const hero3DFallback = (
  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-600/10 via-transparent to-lime-500/5" />
);

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;
    const chars = titleRef.current.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { y: 80, opacity: 0, rotateX: -40 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: "power3.out",
        delay: 0.3,
      }
    );
  }, []);

  const nameChars = profile.name.split("");

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20"
    >
      <div className="grid-bg absolute inset-0 opacity-40" />
      <Suspense fallback={hero3DFallback}>
        <Hero3D />
      </Suspense>

      {/* Gradient orbs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-32 h-96 w-96 rounded-full blur-[120px]"
        style={{ background: "rgba(59,130,246,0.15)" }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full blur-[100px]"
        style={{ background: "rgba(132,204,22,0.1)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-medium tracking-[0.3em] text-lime-400 uppercase"
        >
          {profile.headline}
        </motion.p>

        <h1
          ref={titleRef}
          className="mb-6 text-5xl leading-[0.95] font-black tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl"
          style={{ perspective: "600px" }}
        >
          {nameChars.map((char, i) => (
            <span
              key={i}
              className="char inline-block"
              style={{ transformStyle: "preserve-3d" }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mx-auto mb-10 max-w-2xl text-lg text-zinc-400 md:text-xl"
        >
          {profile.tagline}
          <span className="mt-2 block text-zinc-500">
            {profile.location}
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            data-cursor
            data-cursor-label="Projects"
            className="btn-gradient cursor-hover rounded-full px-8 py-3.5 text-base font-semibold text-white"
          >
            View My Work
          </a>
          <a
            href={profile.resumeUrl}
            download
            data-cursor
            data-cursor-label="Resume"
            className="btn-outline cursor-hover flex items-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-white"
          >
            <Download size={18} />
            Download CV
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-black text-white md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs tracking-wider text-zinc-500 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-zinc-500 transition-colors hover:text-blue-400"
        aria-label="Scroll to about section"
        data-cursor
        data-cursor-label="Scroll"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={20} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
