"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

const filters = ["All", "Modern", "Traditional", "Contemporary", "Luxury"] as const;
type Filter = (typeof filters)[number];

export default function PortfolioPage() {
  const [active, setActive] = useState<Filter>("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.style === active);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-40 pb-20 bg-charcoal overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#F5F0E8 1px, transparent 1px), linear-gradient(90deg, #F5F0E8 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          className="absolute -bottom-10 right-0 font-playfair font-black text-white/[0.03] leading-none select-none"
          style={{ fontSize: "clamp(8rem, 18vw, 18rem)" }}
          aria-hidden
        >
          WORK
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-6">
              Our Portfolio
            </p>
            <h1
              className="font-playfair font-black text-cream leading-tight max-w-2xl"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Homes Designed to{" "}
              <span className="italic text-terracotta">Define</span> a Life
            </h1>
            <p className="font-dm text-stone text-sm max-w-md mt-6 leading-relaxed">
              {projects.length} residential projects across Arizona. Each one a collaboration between vision and craft.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Filter tabs ── */}
      <div className="bg-cream sticky top-20 z-30 border-b border-cream/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-0 overflow-x-auto">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative font-mono text-[10px] tracking-[0.2em] uppercase px-6 py-5 whitespace-nowrap transition-colors duration-200 ${
                  active === f ? "text-terracotta" : "text-stone hover:text-charcoal"
                }`}
              >
                {f}
                {active === f && (
                  <motion.div
                    layoutId="filter-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-terracotta"
                  />
                )}
              </button>
            ))}
            <span className="ml-auto font-mono text-[10px] text-stone/50 whitespace-nowrap">
              {filtered.length} project{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>

      {/* ── Magazine-style grid ── */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
            >
              {filtered.map((project, i) => {
                /* Magazine layout: every 7th item spans 2 cols */
                const isWide = i % 7 === 0 && filtered.length > 3;
                return (
                  <div
                    key={project.id}
                    className={isWide ? "sm:col-span-2" : ""}
                  >
                    <ProjectCard {...project} index={i} />
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="font-playfair text-2xl text-stone italic">
                No projects in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-terracotta py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-cream/60 uppercase mb-3">
              Your Home Next
            </p>
            <h2
              className="font-playfair font-black text-cream leading-tight"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
            >
              Ready to Join Our Portfolio?
            </h2>
          </div>
          <a
            href="/contact"
            className="flex-none bg-cream text-charcoal px-10 py-4 font-dm text-sm font-medium hover:bg-background transition-colors duration-200 flex items-center gap-3"
          >
            Start Your Project <span>→</span>
          </a>
        </div>
      </section>
    </>
  );
}
