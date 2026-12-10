"use client";

import React, { useEffect, useRef, useState } from "react";

interface AnimatedStatProps {
  target: number;
  suffix?: string;
  label: string;
}

export function AnimatedStat({
  target,
  suffix = "",
  label,
}: AnimatedStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started, target]);

  useEffect(() => {
    if (!started) return;
    const duration = 1100;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, target]);

  return (
    <div ref={ref}>
      <p className="font-serif text-2xl text-ivory sm:text-3xl">
        {value}
        {suffix}
      </p>
      <p className="mt-1 text-[11px] tracking-[0.14em] text-stone/70 uppercase">
        {label}
      </p>
    </div>
  );
}
