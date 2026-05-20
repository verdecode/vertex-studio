"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { services } from "@/lib/data";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-6 flex items-center gap-3">
      <span className="w-8 h-px bg-terracotta inline-block" />
      {children}
    </p>
  );
}

const processHighlights = [
  { icon: "◈", label: "CAD & BIM Software" },
  { icon: "✦", label: "Code Compliant" },
  { icon: "◉", label: "Fast Turnaround" },
  { icon: "▣", label: "Permit Ready" },
];

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-40 pb-24 bg-charcoal overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#F5F0E8 1px, transparent 1px), linear-gradient(90deg, #F5F0E8 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          className="absolute top-20 right-0 font-playfair font-black text-white/[0.03] leading-none select-none"
          style={{ fontSize: "clamp(8rem, 18vw, 18rem)" }}
          aria-hidden
        >
          SVC
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-6">
              What We Offer
            </p>
            <h1
              className="font-playfair font-black text-cream leading-tight max-w-3xl"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Every Service Your{" "}
              <span className="italic text-terracotta">Dream Home</span>{" "}
              Needs
            </h1>
          </motion.div>

          {/* Highlights row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-16 flex flex-wrap gap-6"
          >
            {processHighlights.map((h) => (
              <div
                key={h.label}
                className="flex items-center gap-3 border border-cream/10 px-5 py-3"
              >
                <span className="text-terracotta">{h.icon}</span>
                <span className="font-mono text-[10px] tracking-wider text-cream/60 uppercase">
                  {h.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Services Detail ── */}
      <section className="py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col gap-0">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                id={service.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 py-20 border-b border-cream/80 ${
                  i % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                {/* Image placeholder */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div
                    className="w-full h-full"
                    style={{
                      background: `linear-gradient(135deg, ${
                        i % 3 === 0
                          ? "#2D3A4A, #1A1A1A"
                          : i % 3 === 1
                          ? "#C4622D, #744210"
                          : "#4A5568, #2D3A4A"
                      })`,
                    }}
                  />
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(245,240,232,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.5) 1px, transparent 1px)",
                      backgroundSize: "30px 30px",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-playfair text-[5rem] font-black text-white/10">
                      {service.icon}
                    </span>
                  </div>
                  {/* Number overlay */}
                  <div className="absolute top-6 left-6">
                    <span className="font-mono text-[10px] tracking-widest text-cream/60 bg-charcoal/60 px-2 py-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`flex flex-col justify-center ${
                    i % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <span className="text-terracotta text-2xl mb-6">{service.icon}</span>
                  <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-charcoal mb-6">
                    {service.title}
                  </h2>
                  <p className="font-dm text-stone text-sm leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="grid grid-cols-2 gap-3 mb-10">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-terracotta flex-none" />
                        <span className="font-dm text-xs text-stone">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="self-start inline-flex items-center gap-3 bg-terracotta text-cream px-8 py-3 font-dm text-sm font-medium hover:bg-terracotta-dark transition-colors duration-200"
                  >
                    Get a Quote <span>→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <SectionLabel>Get Started</SectionLabel>
          <h2
            className="font-playfair font-black text-charcoal leading-tight mb-6"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Not Sure Which Service You Need?
          </h2>
          <p className="font-dm text-stone text-sm max-w-md mx-auto mb-10">
            We offer free 30-minute consultations to assess your project and recommend the right path forward.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-charcoal text-cream px-10 py-4 font-dm text-sm font-medium hover:bg-charcoal/80 transition-colors duration-200"
          >
            Book a Free Consultation <span>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
