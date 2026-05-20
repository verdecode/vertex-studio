"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";

const contactDetails = [
  { label: "Phone", value: "(602) 555-0180", href: "tel:6025550180" },
  { label: "Email", value: "hello@vertexstudio.com", href: "mailto:hello@vertexstudio.com" },
  { label: "Location", value: "Phoenix, Arizona", href: null },
  { label: "Hours", value: "Mon–Fri, 8AM–6PM MST", href: null },
];

const faqItems = [
  {
    q: "How long does a typical project take?",
    a: "Floor plan design takes 2–4 weeks. Full custom home design typically runs 8–14 weeks from kickoff to permit-ready drawings.",
  },
  {
    q: "Do you work outside Arizona?",
    a: "Yes. We serve clients in 11 states and can coordinate with local engineers to ensure code compliance wherever you build.",
  },
  {
    q: "What's included in a free consultation?",
    a: "A 30-minute call where we discuss your project goals, timeline, budget, and whether we're the right fit for each other.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-44 pb-20 bg-charcoal overflow-hidden">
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
          style={{ fontSize: "clamp(8rem, 18vw, 20rem)" }}
          aria-hidden
        >
          HI.
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-6">
              Let&apos;s Talk
            </p>
            <h1
              className="font-playfair font-black text-cream leading-tight"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Start Your{" "}
              <span className="italic text-terracotta">Project</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── Contact split ── */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Left: info */}
            <motion.div
              className="lg:col-span-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="font-playfair font-black text-charcoal leading-tight mb-8"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
              >
                We&apos;d Love to Hear About{" "}
                <span className="italic text-terracotta">Your Vision</span>
              </h2>
              <p className="font-dm text-stone text-sm leading-relaxed mb-12">
                Whether you have a detailed brief or just a rough idea — reach out. The best projects start with an honest conversation.
              </p>

              {/* Contact details */}
              <div className="flex flex-col gap-8 mb-12">
                {contactDetails.map((detail) => (
                  <div key={detail.label}>
                    <p className="font-mono text-[10px] tracking-widest text-stone uppercase mb-1">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="font-dm text-sm text-charcoal hover:text-terracotta transition-colors duration-200"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="font-dm text-sm text-charcoal">{detail.value}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-cream mb-12" />

              {/* Social */}
              <div>
                <p className="font-mono text-[10px] tracking-widest text-stone uppercase mb-4">
                  Follow Our Work
                </p>
                <div className="flex gap-4">
                  {[
                    { label: "Instagram", handle: "@vertexstudio" },
                    { label: "Houzz", handle: "Vertex Studio" },
                  ].map((s) => (
                    <div key={s.label}>
                      <p className="font-mono text-[9px] text-stone/50 uppercase">{s.label}</p>
                      <p className="font-dm text-xs text-charcoal">{s.handle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: form */}
            <motion.div
              className="lg:col-span-8"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase mb-4 flex items-center gap-3">
                <span className="w-8 h-px bg-terracotta" />
                Common Questions
              </p>
              <h2
                className="font-playfair font-black text-charcoal leading-tight"
                style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)" }}
              >
                Quick{" "}
                <span className="italic text-terracotta">Answers</span>
              </h2>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-0 divide-y divide-cream/80">
              {faqItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="py-8"
                >
                  <h3 className="font-playfair text-lg font-bold text-charcoal mb-3">
                    {item.q}
                  </h3>
                  <p className="font-dm text-sm text-stone leading-relaxed">{item.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Map placeholder ── */}
      <div className="h-64 bg-stone/10 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(140,130,121,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(140,130,121,0.4) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-3 h-3 rounded-full bg-terracotta mx-auto mb-3" />
            <p className="font-mono text-[10px] tracking-widest text-stone uppercase">
              Phoenix, Arizona
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
