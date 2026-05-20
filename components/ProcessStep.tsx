"use client";

import { motion } from "framer-motion";

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  index: number;
}

export default function ProcessStep({ number, title, description, index }: ProcessStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative group"
    >
      {/* Giant background number */}
      <div
        className="absolute -top-8 -left-4 font-playfair font-black text-[7rem] lg:text-[9rem] leading-none text-cream/80 select-none pointer-events-none transition-colors duration-500 group-hover:text-terracotta/10"
        aria-hidden
      >
        {number}
      </div>

      {/* Content */}
      <div className="relative z-10 pt-16 pl-2">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs tracking-widest text-terracotta uppercase">
            Step {number}
          </span>
          <div className="flex-1 h-px bg-terracotta/20" />
        </div>
        <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-charcoal mb-4">
          {title}
        </h3>
        <p className="font-dm text-sm text-stone leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
