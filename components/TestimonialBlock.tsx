"use client";

import { motion } from "framer-motion";

interface TestimonialBlockProps {
  quote: string;
  author: string;
  project: string;
  location: string;
  index: number;
}

export default function TestimonialBlock({
  quote,
  author,
  project,
  location,
  index,
}: TestimonialBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative border-t border-cream/60 pt-10 pb-8"
    >
      {/* Large quotation mark */}
      <span
        className="absolute -top-6 left-0 font-playfair text-[8rem] leading-none text-terracotta/15 select-none pointer-events-none"
        aria-hidden
      >
        &ldquo;
      </span>

      <blockquote className="relative z-10">
        <p className="font-playfair text-2xl lg:text-3xl font-medium italic text-charcoal leading-snug mb-8">
          &ldquo;{quote}&rdquo;
        </p>
        <footer className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="font-dm font-semibold text-charcoal text-sm">{author}</p>
            <p className="font-mono text-[10px] tracking-widest text-stone uppercase mt-0.5">
              {project}
            </p>
          </div>
          <p className="font-mono text-[10px] tracking-widest text-stone/60 uppercase">
            {location}
          </p>
        </footer>
      </blockquote>
    </motion.div>
  );
}
