"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Volume2 } from "lucide-react";

import { useAudioManager } from "@/lib/audio";

import TeaCup from "./tea-cup";

const DELAY = 5000;
const ANSWER_KEY = "tea"; // kept until the tab is closed

// The cup only comes to those who say yes
export default function TeaOffer() {
  const ref = useRef<HTMLDialogElement>(null);
  const [served, setServed] = useState(false);
  const { playAudio } = useAudioManager();

  useEffect(() => {
    let answer: string | null = null;
    try {
      answer = sessionStorage.getItem(ANSWER_KEY);
    } catch {} // throws when the visitor blocks cookies

    if (answer) {
      setServed(answer === "yes");
      return;
    }

    // Where the cup would stand: see tea-cup.tsx
    const grid = ref.current!.parentElement!;
    const spot = matchMedia("(max-width: 599px)").matches
      ? grid.querySelector("[data-tea-spot]")!
      : grid;

    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        // Once is enough, it also asks those who have scrolled on by then
        observer.disconnect();
        timer = setTimeout(() => ref.current?.showModal(), DELAY);
      },
      // Well into the screen, or anywhere above it after a fast scroll
      { rootMargin: "100000px 0px -25% 0px" },
    );
    const start = () => observer.observe(spot);

    // Not behind the loader. The intro is over before the delay is
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("load", start);
    };
  }, []);

  const close = () => {
    // Empty when closed with the escape key, which is a no
    const yes = ref.current!.returnValue === "yes";
    if (yes) {
      setServed(true);
      // The page may have been scrolled past the cup, and on phones it only gets
      // its place shortly after it is there
      setTimeout(
        () =>
          document.querySelector(".tea-cup")?.scrollIntoView({
            block: "center",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          }),
        100,
      );
    }
    sessionStorage.setItem(ANSWER_KEY, yes ? "yes" : "no");
  };

  const button =
    "flex-1 border border-current py-2 text-lg uppercase leading-none outline-offset-2 outline-current";

  return (
    <>
      {served && <TeaCup />}
      <dialog
        ref={ref}
        onClose={close}
        aria-labelledby="tea-question"
        className="w-[min(24rem,calc(100vw-2rem))] bg-[url('/background/page-body.webp')] bg-cover p-2 text-[#2b1d12] shadow-2xl duration-300 backdrop:bg-black/50 motion-safe:open:animate-in motion-safe:open:fade-in-0 motion-safe:open:slide-in-from-bottom-4"
      >
        <form
          method="dialog"
          className="relative flex flex-col items-center border-4 border-double border-current px-6 pb-6 pt-8 text-center font-slab"
        >
          <Image
            src="/ads/teapot.webp"
            alt=""
            width={361}
            height={260}
            unoptimized
            className="w-40"
          />
          <h2
            id="tea-question"
            className="mt-4 text-balance font-gloucester text-4xl leading-none"
          >
            Would you like a cup of tea?
          </h2>
          <p className="mt-2 text-base">Freshly brewed, and on the house.</p>
          <div className="mt-6 flex w-full gap-3">
            <button
              value="yes"
              className={`${button} bg-[#2b1d12] hover:bg-[#2b1d12]/85`}
            >
              <span className="text-[#f3e6c4]">Yes</span>
            </button>
            <button value="no" className={`${button} hover:bg-[#2b1d12]/10`}>
              No
            </button>
          </div>
          {/* Last, so that the dialog opens with the focus on yes */}
          <button
            type="button"
            aria-label="Play the sound"
            onClick={() => playAudio("/sounds/tea.mp3", 1)}
            className="absolute right-2 top-2 rounded-full p-2 outline-current hover:bg-[#2b1d12]/10"
          >
            <Volume2 className="size-5" />
          </button>
        </form>
      </dialog>
    </>
  );
}
