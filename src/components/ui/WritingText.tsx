"use client";

import React, { useEffect, useRef, useState } from "react";

interface WritingTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delayMs?: number;
  staggerMs?: number;
}

export function WritingText({
  text,
  className = "",
  as: Tag = "h2",
  delayMs = 0,
  staggerMs = 55,
}: WritingTextProps) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            style={{
              transitionDelay: `${delayMs + idx * staggerMs}ms`,
            }}
            className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-[110%] opacity-0"
            }`}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
