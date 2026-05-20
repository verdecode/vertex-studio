"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const projectTypes = [
  "Custom Home Design",
  "Floor Plan Design",
  "Architectural Drafting",
  "3D Rendering",
  "Permit Drawings",
  "Interior Space Planning",
  "Addition / Remodel",
  "Other",
];

const budgetRanges = [
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "Not sure yet",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const fieldClass = (name: string) =>
    `w-full bg-transparent border-b-2 py-3 font-dm text-sm text-charcoal placeholder:text-stone/50 outline-none transition-all duration-300 ${
      focused === name
        ? "border-terracotta"
        : "border-stone/30 hover:border-stone/60"
    }`;

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <span className="font-playfair text-7xl text-terracotta mb-6">✦</span>
        <h3 className="font-playfair text-3xl font-bold text-charcoal mb-4">
          Thank you.
        </h3>
        <p className="font-dm text-stone max-w-sm">
          We&apos;ve received your message and will be in touch within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label className="font-mono text-[10px] tracking-widest text-stone uppercase block mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            placeholder="Jane Smith"
            className={fieldClass("name")}
            onFocus={() => setFocused("name")}
            onBlur={() => setFocused(null)}
          />
        </div>
        <div>
          <label className="font-mono text-[10px] tracking-widest text-stone uppercase block mb-2">
            Email Address *
          </label>
          <input
            type="email"
            required
            placeholder="jane@email.com"
            className={fieldClass("email")}
            onFocus={() => setFocused("email")}
            onBlur={() => setFocused(null)}
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label className="font-mono text-[10px] tracking-widest text-stone uppercase block mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          placeholder="(602) 555-0000"
          className={fieldClass("phone")}
          onFocus={() => setFocused("phone")}
          onBlur={() => setFocused(null)}
        />
      </div>

      {/* Project Type + Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label className="font-mono text-[10px] tracking-widest text-stone uppercase block mb-2">
            Project Type *
          </label>
          <select
            required
            defaultValue=""
            className={`${fieldClass("project")} cursor-pointer bg-background`}
            onFocus={() => setFocused("project")}
            onBlur={() => setFocused(null)}
          >
            <option value="" disabled>
              Select a service
            </option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-mono text-[10px] tracking-widest text-stone uppercase block mb-2">
            Budget Range
          </label>
          <select
            defaultValue=""
            className={`${fieldClass("budget")} cursor-pointer bg-background`}
            onFocus={() => setFocused("budget")}
            onBlur={() => setFocused(null)}
          >
            <option value="" disabled>
              Select a range
            </option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="font-mono text-[10px] tracking-widest text-stone uppercase block mb-2">
          Tell Us About Your Project *
        </label>
        <textarea
          required
          rows={5}
          placeholder="Describe your vision, timeline, and any specific requirements..."
          className={`${fieldClass("message")} resize-none`}
          onFocus={() => setFocused("message")}
          onBlur={() => setFocused(null)}
        />
      </div>

      {/* Submit */}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="self-start bg-terracotta text-cream px-10 py-4 font-dm font-medium text-sm tracking-wide hover:bg-terracotta-dark transition-colors duration-200 flex items-center gap-3"
      >
        Send Message
        <span>→</span>
      </motion.button>
    </form>
  );
}
