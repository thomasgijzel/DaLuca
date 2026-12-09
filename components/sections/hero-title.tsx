"use client";

import { motion, useReducedMotion } from "motion/react";

const lines = [
  { words: ["De", "dansvloer", "vol."], gold: false },
  { words: ["Van", "eerste", "dans", "tot", "laatste", "plaat."], gold: true },
];

/** Word-by-word reveal. Server-rendered text stays readable without JS. */
export function HeroTitle() {
  const reduce = useReducedMotion();
  let i = 0;
  return (
    <h1 className="mt-8 max-w-[14ch] text-display-2xl font-light text-ink-50 md:max-w-none md:text-[clamp(3rem,5vw,5.25rem)]">
      {lines.map((line, li) => (
        <span key={li} className={line.gold ? "text-gold-gradient block" : "block"}>
          {line.words.map((w) => {
            const d = i++ * 0.06;
            return (
              <motion.span
                key={w + d}
                className="inline-block pr-[0.22em]"
                initial={{ opacity: 0, y: reduce ? 0 : "0.4em", filter: reduce ? "none" : "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, delay: 0.15 + d, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}
              </motion.span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
