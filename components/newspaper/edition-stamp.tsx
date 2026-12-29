"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { INTRO_END, INTRO_START } from "@/lib/intro";
import { playIntroSound } from "@/lib/page-turn";

// Rendered from the outline and wood of a real stamp, and printed in the same
// grainy ink as the gramophone. Photo: "2026 Warszawa
// Stacja Muzeum, 25" on Wikimedia Commons, CC0
export default function EditionStamp() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"done" | "waiting" | "stamping">("done");

  useEffect(() => {
    const start = () => {
      // Not when the page opens further down, or when the stamp is switched off
      if (ref.current!.getBoundingClientRect().bottom > 0) setState("waiting");
    };
    const end = () =>
      setState((state) => (state === "waiting" ? "stamping" : state));

    window.addEventListener(INTRO_START, start);
    window.addEventListener(INTRO_END, end);
    return () => {
      window.removeEventListener(INTRO_START, start);
      window.removeEventListener(INTRO_END, end);
    };
  }, []);

  useEffect(() => {
    if (state !== "stamping") return;
    const start = performance.now();
    return playIntroSound("stamp", () => (performance.now() - start) / 1000);
  }, [state]);

  return (
    <div
      ref={ref}
      data-press="stamp"
      data-state={state}
      className="stamp"
      onAnimationEnd={(event) => {
        // The ink dries last
        if (event.animationName === "stamp-dry") setState("done");
      }}
    >
      <svg aria-hidden className="absolute size-0">
        <filter id="stamp-rough" x="-5%" y="-15%" width="110%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.35" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="1.6" />
        </filter>
      </svg>
      <div className="stamp-ink font-gloucester">NEW EDITION</div>
      {state !== "done" &&
        ["stamp-shadow", "stamp"].map((name) => (
          <Image
            key={name}
            src={`/stamp/${name}.webp`}
            alt=""
            width={660}
            height={550}
            loading="eager"
            unoptimized
            className={`stamp-tool ${name === "stamp-shadow" ? name : ""}`}
          />
        ))}
    </div>
  );
}
