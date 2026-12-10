"use client";

import React, { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = "",
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-stone-light text-charcoal/60 ${className}`}
      >
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <span className="font-serif text-xl tracking-[0.2em] text-walnut">
            AN
          </span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-charcoal/50">
            Atelier Noir
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
