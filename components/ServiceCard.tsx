"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  features?: string[];
  slug?: string;
  index: number;
  variant?: "default" | "featured";
}

export default function ServiceCard({
  icon,
  title,
  description,
  features,
  slug,
  index,
  variant = "default",
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative border border-cream/80 bg-background hover:border-terracotta transition-all duration-500 overflow-hidden ${
        variant === "featured" ? "md:col-span-2" : ""
      }`}
    >
      {/* Hover fill */}
      <div className="absolute inset-0 bg-charcoal translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />

      <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full min-h-[280px]">
        {/* Icon + Number */}
        <div className="flex items-start justify-between mb-8">
          <span className="text-terracotta text-2xl group-hover:text-terracotta transition-colors">
            {icon}
          </span>
          <span className="font-mono text-xs text-stone/40 group-hover:text-stone/60 transition-colors">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-playfair text-2xl font-bold text-charcoal group-hover:text-cream transition-colors duration-300 mb-4">
          {title}
        </h3>

        {/* Description */}
        <p className="font-dm text-sm text-stone group-hover:text-stone/80 transition-colors leading-relaxed mb-6 flex-1">
          {description}
        </p>

        {/* Features */}
        {features && (
          <ul className="flex flex-wrap gap-2 mb-6">
            {features.map((f) => (
              <li
                key={f}
                className="font-mono text-[10px] tracking-wider text-stone/60 group-hover:text-terracotta/80 border border-stone/20 group-hover:border-terracotta/30 px-2 py-0.5 transition-colors duration-300"
              >
                {f}
              </li>
            ))}
          </ul>
        )}

        {/* Link */}
        {slug && (
          <Link
            href={`/services#${slug}`}
            className="font-mono text-xs tracking-widest text-terracotta group-hover:text-cream transition-colors flex items-center gap-2 uppercase"
          >
            Learn More <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        )}
      </div>
    </motion.div>
  );
}
