"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, demoCode } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Contact from ${formState.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding relative mx-auto max-w-7xl"
    >
      <div className="mb-12 text-center md:mb-16">
        <p className="contact-reveal mb-3 text-sm font-medium tracking-[0.2em] text-pink-400 uppercase">
          Get In Touch
        </p>
        <h2 className="contact-reveal text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
          Let&apos;s <span className="gradient-text">Connect</span>
        </h2>
        <p className="contact-reveal mx-auto mt-4 max-w-xl text-zinc-400">
          Open to internships, entry-level software engineering roles, backend
          development opportunities, and collaborations.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Contact info + code snippet */}
        <div className="flex flex-col gap-6">
          <div className="contact-reveal glass rounded-2xl p-6 md:p-8">
            <h3 className="mb-6 text-xl font-bold">Direct Links</h3>
            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                data-cursor
                data-cursor-label="Email"
                className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-blue-500/30 hover:bg-blue-500/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs tracking-wider text-zinc-500 uppercase">
                    Email
                  </p>
                  <p className="font-medium text-white">{profile.email}</p>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                data-cursor-label="LinkedIn"
                className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-lime-500/30 hover:bg-lime-500/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-500/10 text-lime-400 transition-colors group-hover:bg-lime-500/20">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-xs tracking-wider text-zinc-500 uppercase">
                    LinkedIn
                  </p>
                  <p className="font-medium text-white">ayushmaan286</p>
                </div>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                data-cursor-label="GitHub"
                className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-pink-500/30 hover:bg-pink-500/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-500/10 text-pink-400 transition-colors group-hover:bg-pink-500/20">
                  <Github size={20} />
                </div>
                <div>
                  <p className="text-xs tracking-wider text-zinc-500 uppercase">
                    GitHub
                  </p>
                  <p className="font-medium text-white">ayushmaan286</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs tracking-wider text-zinc-500 uppercase">
                    Location
                  </p>
                  <p className="font-medium text-white">{profile.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Live code terminal */}
          <div className="contact-reveal overflow-hidden rounded-2xl border border-white/5 bg-[#0d0e10]">
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-2 font-mono text-xs text-zinc-500">
                JobScheduler.java
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-400 md:text-sm">
              <code>{demoCode}</code>
            </pre>
          </div>
        </div>

        {/* Contact form */}
        <motion.form
          onSubmit={handleSubmit}
          className="contact-reveal glass rounded-2xl p-6 md:p-8"
        >
          <h3 className="mb-6 text-xl font-bold">Send a Message</h3>

          <div className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-xs font-semibold tracking-wider text-zinc-500 uppercase"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white transition-colors outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30"
                placeholder="Your name"
                data-cursor
                data-cursor-label="Type"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-semibold tracking-wider text-zinc-500 uppercase"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white transition-colors outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30"
                placeholder="you@email.com"
                data-cursor
                data-cursor-label="Type"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-semibold tracking-wider text-zinc-500 uppercase"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white transition-colors outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30"
                placeholder="Tell me about your project or opportunity..."
                data-cursor
                data-cursor-label="Type"
              />
            </div>

            <button
              type="submit"
              data-cursor
              data-cursor-label="Send"
              className="btn-gradient flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white"
            >
              {submitted ? "Opening mail client..." : "Send Message"}
              <Send size={18} />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
