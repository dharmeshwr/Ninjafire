"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { useAudioManager } from "@/lib/audio";
import { INTRO_END, INTRO_START } from "@/lib/intro";

export default function Logo() {
  const { playAudio } = useAudioManager();
  const hovered = useRef(false);
  const unrolling = useRef(false);
  const [flapping, setFlapping] = useState(false);

  useEffect(() => {
    const start = () => {
      unrolling.current = true;
      setFlapping(true);
    };
    const end = () => {
      unrolling.current = false;
    };

    window.addEventListener(INTRO_START, start);
    window.addEventListener(INTRO_END, end);
    return () => {
      window.removeEventListener(INTRO_START, start);
      window.removeEventListener(INTRO_END, end);
    };
  }, []);

  return (
    <div
      className="crest relative w-[150px] shrink-0 scale-110 max-[700px]:absolute max-[700px]:top-10 max-[700px]:scale-150 max-[700px]:opacity-40"
      data-flapping={flapping}
      onClick={() => playAudio("/sounds/trumpet.wav")}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        hovered.current = true;
        setFlapping(true);
      }}
      onPointerLeave={() => {
        hovered.current = false;
      }}
      // Finishes the wingbeat, so the wings never snap back
      onAnimationIteration={() => {
        if (!hovered.current && !unrolling.current) setFlapping(false);
      }}
    >
      <Image
        src="/logo.svg"
        alt="Logo"
        width={150}
        height={100}
        className="crest-still"
      />
      <span className="crest-frames" />
    </div>
  );
}
