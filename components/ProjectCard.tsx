"use client";

import { motion } from "framer-motion";
interface ProjectCardProps {
  name: string;
  location: string;
  year: string;
  sqft: string;
  category: string;
  color: string;
  index: number;
  compact?: boolean;
}

export default function ProjectCard({
  name,
  location,
  year,
  sqft,
  category,
  color,
  index,
  compact = false,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden cursor-pointer ${
        compact ? "aspect-[4/5]" : "aspect-[3/4] md:aspect-[4/5]"
      }`}
    >
      {/* Image placeholder */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        style={{ backgroundColor: color }}
      >
        {/* Architectural line pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,240,232,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-playfair text-6xl font-bold text-white/10">
            {name.split(" ")[1]?.[0] || name[0]}
          </span>
        </div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Category tag */}
      <div className="absolute top-4 left-4 z-10">
        <span className="font-mono text-[10px] tracking-widest text-cream/90 bg-charcoal/60 backdrop-blur-sm px-2 py-1 uppercase">
          {category}
        </span>
      </div>

      {/* Details reveal */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-10 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]">
        <p className="font-mono text-[10px] tracking-widest text-terracotta mb-2">
          {year} · {sqft} SQ FT
        </p>
        <h3 className="font-playfair text-xl font-bold text-cream mb-1">{name}</h3>
        <p className="font-dm text-sm text-stone/80">{location}</p>
      </div>

      {/* Static bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10 bg-gradient-to-t from-charcoal/60 to-transparent group-hover:opacity-0 transition-opacity duration-300">
        <h3 className="font-playfair text-lg font-semibold text-cream">{name}</h3>
        <p className="font-dm text-xs text-stone/70">{location}</p>
      </div>
    </motion.div>
  );
}
