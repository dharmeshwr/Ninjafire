"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { loadPaperSound, playPaperSound } from "@/lib/page-turn";

// Stays open when the visitor comes back from another page
let wasOpened = false;

// The half of the paper below the crease. On larger screens it is folded away
// until the button on the table opens it: see the fold in newspaper.css
export default function Fold({ children }: React.PropsWithChildren) {
  const halfRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<"folded" | "opening" | "open">(
    wasOpened ? "open" : "folded",
  );

  // Lazy pictures do not load while folded, so they would be missing at first
  useEffect(() => {
    if (wasOpened) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadPaperSound("unfold");
      halfRef.current!.querySelectorAll("img").forEach((img) => {
        img.loading = "eager";
      });
    });
    observer.observe(buttonRef.current!);
    return () => observer.disconnect();
  }, []);

  const open = () => {
    const half = halfRef.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    wasOpened = true;
    if (!still) playPaperSound("unfold");
    flushSync(() => setState(still ? "open" : "opening"));
    half.focus({ preventScroll: true }); // the button is gone
    if (still) return;

    // The sheet ends at the fold until the lower half, with its own paper, is flat
    const { top } = half.getBoundingClientRect();
    const sheet = document.querySelector<HTMLElement>(".sheet")!;
    const height = top - sheet.getBoundingClientRect().top;
    half.style.setProperty("--above", `${height}px`);
    sheet.style.height = `${height}px`;

    const distance = top - window.innerHeight / 4;
    if (distance > 0) window.scrollBy({ top: distance, behavior: "smooth" });
  };

  const finish = (event: React.AnimationEvent) => {
    if (event.animationName !== "unfold") return;
    document.querySelector<HTMLElement>(".sheet")!.style.height = "";
    setState("open");
  };

  return (
    <>
      <div
        ref={halfRef}
        data-state={state}
        tabIndex={-1}
        onAnimationEnd={finish}
        className="fold outline-none"
      >
        {children}
      </div>
      {state === "folded" && (
        <div className="fold-table">
          <button
            ref={buttonRef}
            onClick={open}
            className="fold-scrap outline-offset-4 outline-[#e6d5aa]"
          >
            <span className="ink block px-12 py-6 font-slab text-2xl italic leading-none">
              Unfold the paper to read on
            </span>
          </button>
        </div>
      )}
    </>
  );
}
