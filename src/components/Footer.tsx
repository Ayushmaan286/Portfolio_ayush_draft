"use client";

import { profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="text-sm text-zinc-500">
          <span className="gradient-text font-bold">{profile.firstName}</span>
          {" · "}Built with Next.js & Three.js
        </p>
        <p className="font-mono text-xs text-zinc-600">
          © {year} {profile.name}. All rights reserved.
        </p>
        <a
          href="#hero"
          data-cursor
          data-cursor-label="Top"
          className="text-sm text-zinc-500 transition-colors hover:text-blue-400"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
