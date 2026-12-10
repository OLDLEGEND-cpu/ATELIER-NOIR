"use client";

import React, { useEffect, useState } from "react";

export function EditorialCurtain() {
  const [phase, setPhase] = useState<"visible" | "lifting" | "done">("done");

  useEffect(() => {
    try {
      const seen = window.sessionStorage.getItem("atelier-noir-curtain-seen");
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (seen || reducedMotion) {
        setPhase("done");
        return;
      }
      setPhase("visible");
      const liftTimer = setTimeout(() => setPhase("lifting"), 750);
      const doneTimer = setTimeout(() => {
        setPhase("done");
        window.sessionStorage.setItem("atelier-noir-curtain-seen", "1");
      }, 1450);

      return () => {
        clearTimeout(liftTimer);
        clearTimeout(doneTimer);
      };
    } catch {
      setPhase("done");
    }
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal text-ivory transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        phase === "lifting" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center border border-bronze/60 font-serif text-base tracking-[0.22em] text-ivory">
          AN
        </span>
        <p className="font-serif text-2xl tracking-[0.28em] text-ivory uppercase sm:text-3xl">
          Atelier Noir
        </p>
        <div className="h-px w-24 bg-bronze/60" />
        <p className="text-[10px] tracking-[0.3em] text-stone/75 uppercase">
          Objects for Considered Living
        </p>
      </div>
    </div>
  );
}
