import React from "react";
import { motion } from "framer-motion";

// Small hand-drawn pieces shared across the site.

export const Squiggle = ({ className = "", draw = true }) => (
  <svg viewBox="0 0 300 20" preserveAspectRatio="none" className={className} fill="none" aria-hidden="true">
    <motion.path
      d="M3 12 C 40 3, 72 19, 112 10 S 182 3, 222 12 S 280 17, 297 7"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      initial={draw ? { pathLength: 0 } : false}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
    />
  </svg>
);

export const Spark = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3.5 3.5M14.5 14.5 18 18M18 6l-3.5 3.5M9.5 14.5 6 18" />
  </svg>
);

export const Arrow = ({ className = "" }) => (
  <svg viewBox="0 0 120 60" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 10 C 30 50, 70 52, 108 34" />
    <path d="M96 26 L 109 33 L 98 45" />
  </svg>
);

export const Tape = ({ className = "" }) => (
  <span
    aria-hidden="true"
    className={`absolute block h-6 w-24 bg-[#e7d8b8]/80 shadow-sm ${className}`}
    style={{ clipPath: "polygon(4% 0, 96% 6%, 100% 100%, 0 94%)" }}
  />
);

// Deterministic torn-paper edge for clip-path.
export const torn = (seed = 1) => {
  let a = seed;
  const rand = () => {
    a = (a * 9301 + 49297) % 233280;
    return a / 233280;
  };
  const top = [];
  const bottom = [];
  for (let x = 0; x <= 100; x += 2) {
    top.push(`${x}% ${(rand() * 9).toFixed(1)}px`);
    bottom.push(`${100 - x}% calc(100% - ${(rand() * 9).toFixed(1)}px)`);
  }
  return `polygon(${[...top, ...bottom].join(", ")})`;
};

export const SectionTitle = ({ note, children }) => (
  <div>
    <p className="font-hand text-2xl md:text-3xl text-terra">{note}</p>
    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink">{children}</h2>
    <Squiggle className="mt-2 h-3 w-40 text-thread" />
  </div>
);

export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: "easeOut" },
};
