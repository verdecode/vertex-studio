"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import StatCounter from "@/components/StatCounter";
import { stats, teamMembers } from "@/lib/data";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-6 flex items-center gap-3">
      <span className="w-8 h-px bg-terracotta inline-block" />
      {children}
    </p>
  );
}

const values = [
  {
    title: "Precision",
    description:
      "Every line on every drawing is intentional. We hold ourselves to a standard of technical accuracy that gives builders confidence and clients peace of mind.",
  },
  {
    title: "Collaboration",
    description:
      "Design is a conversation. We listen before we draw, and we continue listening throughout every phase of the project.",
  },
  {
    title: "Longevity",
    description:
      "We design for the decades ahead, not the trend of the moment. Great residential design should grow more beautiful with time.",
  },
  {
    title: "Artistry",
    description:
      "The technical and the beautiful are not opposites. Our work proves that rigorously precise drawings can still carry the soul of great art.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-44 pb-28 bg-charcoal overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#F5F0E8 1px, transparent 1px), linear-gradient(90deg, #F5F0E8 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          className="absolute top-16 right-0 font-playfair font-black text-white/[0.03] leading-none select-none"
          style={{ fontSize: "clamp(8rem, 20vw, 22rem)" }}
          aria-hidden
        >
          US
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-6">
                Our Studio
              </p>
              <h1
                className="font-playfair font-black text-cream leading-tight"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
              >
                Where{" "}
                <span className="italic text-terracotta">Architecture</span>{" "}
                Meets Artistry
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-dm text-stone text-sm leading-relaxed mb-6">
                Vertex Studio was founded in Phoenix in 2006 with a single conviction: residential design should be as rigorously crafted as it is beautifully envisioned. Nearly two decades later, that conviction remains unchanged.
              </p>
              <p className="font-dm text-stone text-sm leading-relaxed">
                We are a boutique studio — small by choice, expert by necessity. Every project is touched by senior talent. Nothing is templated. Everything is drawn for you.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-20 bg-terracotta">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="[&_.font-playfair]:text-cream [&_.font-mono]:text-cream/60">
                <StatCounter {...stat} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Studio Story ── */}
      <section className="py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left label column */}
            <div className="lg:col-span-3">
              <SectionLabel>Our Story</SectionLabel>
            </div>

            {/* Right content column */}
            <motion.div
              className="lg:col-span-9"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="font-playfair font-black text-charcoal leading-tight mb-10"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Founded in a Spare Room.{" "}
                <span className="italic text-terracotta">Built Into a Legacy.</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 font-dm text-sm text-stone leading-relaxed">
                <div className="flex flex-col gap-6">
                  <p>
                    Elena Vasquez started Vertex Studio with one drafting table, one client, and a philosophy: that Phoenix deserved residential design as ambitious as its landscape. The desert Southwest — with its dramatic light, extreme temperatures, and indoor-outdoor living culture — demanded a different kind of thinking.
                  </p>
                  <p>
                    The first years were small. A handful of custom home clients, a reputation built on obsessive detail and honest communication. Word spread the old-fashioned way — through builders who trusted our drawings, and homeowners who got exactly what they envisioned.
                  </p>
                </div>
                <div className="flex flex-col gap-6">
                  <p>
                    By 2014, Vertex had grown into a team of five. By 2019, we had completed over 250 projects across Arizona and expanded to serve clients in Nevada, New Mexico, and Colorado. Through it all, the studio remained deliberate about its size — never scaling beyond what allows us to give every client our full attention.
                  </p>
                  <p>
                    Today, Vertex Studio is one of Arizona&apos;s most trusted residential design firms. Our drawings have helped build homes that have won awards, been featured in publications, and — most importantly — become the places families love to live.
                  </p>
                </div>
              </div>

              {/* Image placeholder */}
              <div className="mt-12 aspect-[16/7] relative overflow-hidden">
                <div className="w-full h-full bg-charcoal" />
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(245,240,232,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.5) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="font-playfair text-4xl lg:text-6xl font-bold text-white/10 italic">
                    Vertex Studio · Phoenix, AZ
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-28 lg:py-36 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <SectionLabel>What We Stand For</SectionLabel>
            <h2
              className="font-playfair font-black text-charcoal leading-tight max-w-xl"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              Our Design{" "}
              <span className="italic text-terracotta">Philosophy</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-cream/60">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-background p-10 group hover:bg-charcoal transition-colors duration-500"
              >
                <span className="font-mono text-[10px] tracking-widest text-terracotta uppercase block mb-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-playfair text-2xl font-bold text-charcoal group-hover:text-cream transition-colors mb-4">
                  {v.title}
                </h3>
                <p className="font-dm text-sm text-stone group-hover:text-stone/70 transition-colors leading-relaxed">
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <SectionLabel>The Team</SectionLabel>
            <h2
              className="font-playfair font-black text-charcoal leading-tight"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              The People Behind{" "}
              <span className="italic text-terracotta">the Drawings</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                {/* Photo placeholder */}
                <div
                  className="relative aspect-[3/4] mb-6 overflow-hidden"
                  style={{ backgroundColor: member.color }}
                >
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(245,240,232,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.5) 1px, transparent 1px)",
                      backgroundSize: "30px 30px",
                    }}
                  />
                  <div className="absolute inset-0 flex items-end p-6">
                    <span className="font-playfair text-5xl font-black text-white/20">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                </div>

                <h3 className="font-playfair text-xl font-bold text-charcoal mb-1">
                  {member.name}
                </h3>
                <p className="font-mono text-[10px] tracking-wider text-terracotta uppercase mb-4">
                  {member.role}
                </p>
                <p className="font-dm text-sm text-stone leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-charcoal py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2
            className="font-playfair font-black text-cream leading-tight mb-8"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Come Work with{" "}
            <span className="italic text-terracotta">Us</span>
          </h2>
          <p className="font-dm text-stone text-sm max-w-sm mx-auto mb-10">
            We&apos;re selective about the projects we take on — which means every client gets our undivided expertise.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-terracotta text-cream px-10 py-4 font-dm text-sm font-medium hover:bg-terracotta-dark transition-colors duration-200"
          >
            Start a Conversation <span>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
