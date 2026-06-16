"use client";

import { topSkills } from "@/data/portfolio";

const items = [
  ...topSkills,
  "Java",
  "SQL",
  "Kotlin",
  "Android",
  "Spring Boot",
  "AWS",
  "GCP",
  "Backend Dev",
  "OOP",
  "DBMS",
];

export default function MarqueeStrip() {
  const doubled = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y border-white/5 bg-[#0d0e10]/80 py-4"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 text-sm font-medium tracking-wider text-zinc-500 uppercase"
          >
            {item}
            <span className="text-blue-500">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
