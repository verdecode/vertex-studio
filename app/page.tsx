"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import MarqueeBanner from "@/components/MarqueeBanner";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import TestimonialBlock from "@/components/TestimonialBlock";
import ProcessStep from "@/components/ProcessStep";
import StatCounter from "@/components/StatCounter";
import { services, projects, testimonials, processSteps, stats } from "@/lib/data";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-6 flex items-center gap-3">
      <span className="w-8 h-px bg-terracotta inline-block" />
      {children}
    </p>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <HeroSection />

      {/* ── Marquee ── */}
      <MarqueeBanner />

      {/* ── Services Grid ── */}
      <section className="py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Section header — asymmetric */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="max-w-lg">
              <SectionLabel>What We Do</SectionLabel>
              <h2 className="font-playfair font-black text-charcoal leading-tight" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
                Full-Spectrum{" "}
                <span className="italic text-terracotta">Design</span>{" "}
                Services
              </h2>
            </div>
            <p className="font-dm text-stone text-sm max-w-sm leading-relaxed lg:text-right">
              From first sketch to permit approval, we offer every service your dream home requires — under one roof, with one vision.
            </p>
          </div>

          {/* 3-column asymmetric grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-cream/80">
            {services.map((service, i) => (
              <ServiceCard key={service.id} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Projects Horizontal Scroll ── */}
      <section className="py-28 lg:py-36 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
          <div className="flex items-end justify-between gap-6">
            <div>
              <SectionLabel>Our Work</SectionLabel>
              <h2 className="font-playfair font-black text-charcoal leading-tight" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
                Featured{" "}
                <span className="italic">Projects</span>
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="hidden md:flex items-center gap-2 font-mono text-xs tracking-widest text-terracotta uppercase hover:gap-4 transition-all duration-200"
            >
              View All <span>→</span>
            </Link>
          </div>
        </div>

        {/* Horizontal scroll on desktop, stack on mobile */}
        <div className="hidden md:flex gap-6 pl-6 lg:pl-12 overflow-x-auto horizontal-scroll pb-4 pr-6">
          {projects.slice(0, 6).map((project, i) => (
            <div key={project.id} className="flex-none w-72 lg:w-96">
              <ProjectCard {...project} index={i} />
            </div>
          ))}
        </div>

        {/* Mobile: vertical grid */}
        <div className="md:hidden px-6 grid grid-cols-1 gap-4">
          {projects.slice(0, 4).map((project, i) => (
            <ProjectCard key={project.id} {...project} index={i} compact />
          ))}
          <Link
            href="/portfolio"
            className="flex items-center justify-center gap-2 font-mono text-xs tracking-widest text-terracotta uppercase border border-terracotta py-4 hover:bg-terracotta hover:text-cream transition-all duration-200"
          >
            View All Projects <span>→</span>
          </Link>
        </div>
      </section>

      {/* ── About Teaser / Stats ── */}
      <section className="py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left: stats */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionLabel>By the Numbers</SectionLabel>
              <div className="grid grid-cols-2 gap-10">
                {stats.map((stat) => (
                  <StatCounter key={stat.label} {...stat} />
                ))}
              </div>
            </motion.div>

            {/* Right: text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="font-playfair font-black text-charcoal leading-tight mb-8"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                A Studio Built on{" "}
                <span className="italic text-terracotta">Obsession</span>{" "}
                with Craft
              </h2>
              <p className="font-dm text-stone text-sm leading-relaxed mb-6">
                Founded in 2006, Vertex Studio has spent nearly two decades perfecting the art and science of residential design. Every project is treated as a singular opportunity to create something that endures.
              </p>
              <p className="font-dm text-stone text-sm leading-relaxed mb-10">
                We work closely with homeowners, builders, and contractors across Arizona to deliver designs that are as functional as they are beautiful — from a 1,200 sq ft casita to a 7,000 sq ft estate.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 font-mono text-xs tracking-widest text-terracotta uppercase border-b border-terracotta pb-0.5 hover:gap-5 transition-all duration-200"
              >
                Our Story <span>→</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="py-28 lg:py-36 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <SectionLabel>How It Works</SectionLabel>
            <h2
              className="font-playfair font-black text-charcoal leading-tight max-w-xl"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              A Process Built for{" "}
              <span className="italic text-terracotta">Clarity</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {processSteps.map((step, i) => (
              <ProcessStep key={step.number} {...step} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Sticky label */}
            <div className="lg:w-56 flex-none">
              <SectionLabel>Client Stories</SectionLabel>
              <h2
                className="font-playfair font-black text-charcoal leading-tight"
                style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)" }}
              >
                What Our Clients Say
              </h2>
            </div>

            {/* Testimonials */}
            <div className="flex-1 divide-y divide-cream/80">
              {testimonials.map((t, i) => (
                <TestimonialBlock key={t.id} {...t} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-charcoal py-28 lg:py-40 overflow-hidden relative">
        {/* Giant background text */}
        <div
          className="absolute inset-0 flex items-center justify-center font-playfair font-black text-white/[0.03] leading-none select-none pointer-events-none overflow-hidden"
          style={{ fontSize: "clamp(8rem, 20vw, 20rem)" }}
          aria-hidden
        >
          BUILD
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-8"
          >
            Ready to Begin?
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair font-black text-cream leading-tight mb-12"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Let&apos;s Design Something{" "}
            <span className="italic text-terracotta">Extraordinary</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-4 bg-terracotta text-cream px-12 py-5 font-dm font-medium text-sm tracking-wide hover:bg-terracotta-dark transition-all duration-300 hover:gap-6"
            >
              Start Your Project
              <span>→</span>
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 font-mono text-[10px] tracking-widest text-stone/50 uppercase"
          >
            Free consultation · Phoenix, Arizona · (602) 555-0180
          </motion.p>
        </div>
      </section>
    </>
  );
}
