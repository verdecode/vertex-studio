"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatCounterProps {
  value: number;
  suffix: string;
  label: string;
}

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, active]);

  return count;
}

export default function StatCounter({ value, suffix, label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const count = useCountUp(value, 1600, isInView);

  return (
    <div ref={ref} className="text-center md:text-left">
      <div className="font-playfair font-black text-[4rem] lg:text-[5.5rem] leading-none text-charcoal">
        {count}
        <span className="text-terracotta">{suffix}</span>
      </div>
      <p className="font-mono text-xs tracking-[0.2em] text-stone uppercase mt-3">{label}</p>
    </div>
  );
}
