"use client";

const items = [
  "RESIDENTIAL DESIGN",
  "CUSTOM DRAFTING",
  "FLOOR PLANS",
  "3D VISUALIZATION",
  "PERMIT DRAWINGS",
  "INTERIOR PLANNING",
  "CUSTOM HOMES",
  "ARCHITECTURAL DETAIL",
];

export default function MarqueeBanner() {
  const repeated = [...items, ...items];

  return (
    <div className="bg-terracotta py-4 overflow-hidden border-y border-terracotta-dark">
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-mono text-xs tracking-[0.25em] text-cream uppercase mr-0"
          >
            {item}
            <span className="inline-block mx-8 text-cream/50">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
