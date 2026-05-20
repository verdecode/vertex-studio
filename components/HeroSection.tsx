"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-end pb-20 overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0"
      >
        <div className="w-full h-full bg-charcoal" />
        {/* Texture overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 80%, #C4622D 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8C8279 0%, transparent 50%)",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#F5F0E8 1px, transparent 1px), linear-gradient(90deg, #F5F0E8 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </motion.div>

      {/* Decorative number */}
      <div className="absolute top-32 right-8 lg:right-16 font-mono text-[12rem] lg:text-[18rem] font-bold text-white/[0.03] leading-none select-none pointer-events-none">
        01
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full"
      >
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-xs tracking-[0.3em] text-terracotta uppercase mb-10"
        >
          Phoenix, Arizona · Est. 2006
        </motion.p>

        {/* Headline */}
        <h1 className="font-playfair font-black leading-[0.9] mb-10 overflow-hidden">
          <div className="overflow-hidden">
            <div className="flex flex-wrap gap-x-6">
              {["Designing"].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ y: "120%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    delay: 0.4 + i * 0.1,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block text-cream"
                  style={{ fontSize: "clamp(3.5rem, 9vw, 7.5rem)" }}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="flex flex-wrap items-baseline gap-x-5">
              <motion.span
                initial={{ y: "120%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-playfair italic text-terracotta"
                style={{ fontSize: "clamp(3.5rem, 9vw, 7.5rem)" }}
              >
                Spaces
              </motion.span>
              <motion.span
                initial={{ y: "120%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ delay: 0.62, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-cream"
                style={{ fontSize: "clamp(3.5rem, 9vw, 7.5rem)" }}
              >
                That
              </motion.span>
            </div>
          </div>

          <div className="overflow-hidden">
            <motion.span
              initial={{ y: "120%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ delay: 0.74, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="block text-cream"
              style={{ fontSize: "clamp(3.5rem, 9vw, 7.5rem)" }}
            >
              Last.
            </motion.span>
          </div>
        </h1>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mt-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="font-dm text-stone text-base md:text-lg max-w-sm leading-relaxed"
          >
            Award-winning residential design and drafting. From concept to permit-ready drawings — with artistry at every step.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <Link
              href="/portfolio"
              className="group flex items-center gap-3 bg-terracotta text-cream px-8 py-4 font-dm font-medium text-sm tracking-wide hover:bg-terracotta-dark transition-all duration-300"
            >
              View Our Work
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="font-dm text-sm text-stone hover:text-cream transition-colors duration-200 border-b border-stone/40 pb-px"
            >
              Start a project
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-stone/60 uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-stone/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
