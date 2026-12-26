"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { INTRO_START } from "@/lib/intro";
import useGazeTracking from "@/hooks/use-gaze-tracking";

// Printed in the same grainy ink as the gramophone, from the photos in /gaze
const FACES_PATH = "/profile/ink/";
const CENTER_FACE = `${FACES_PATH}gaze_px0p0_py0p0`;

const buildFaces = (steps: string[]) =>
  steps.flatMap((px) => steps.map((py) => `${FACES_PATH}gaze_px${px}_py${py}`));

// AVIF is small enough for a 5x5 grid, the WebP fallback only gets 3x3
const FACES = {
  avif: buildFaces(["m15p0", "m7p5", "0p0", "7p5", "15p0"]),
  webp: buildFaces(["m7p5", "0p0", "7p5"]),
};

// Up, down after the paper roll, and then back to the mouse or the center
const SWEEP = [
  "15p0",
  "15p0",
  "7p5",
  "0p0",
  "m7p5",
  "m15p0",
  "m15p0",
  "m7p5",
].map((py) => `${FACES_PATH}gaze_px0p0_py${py}`);
const SWEEP_STEP = 120;

export const Profile = () => {
  // Unknown until the center face loads and shows which format was picked
  const [format, setFormat] = useState<keyof typeof FACES | null>(null);
  const [loadedFaces, setLoadedFaces] = useState<string[]>([]);
  const [visibleFace, setVisibleFace] = useState(CENTER_FACE);

  const [sweepFace, setSweepFace] = useState<string | null>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const { currentImage } = useGazeTracking(FACES_PATH, portraitRef);
  const target = sweepFace ?? currentImage;

  // Watch the paper unroll, from the moment the roll uncovers the portrait
  useEffect(() => {
    let frame = 0;
    let timer: ReturnType<typeof setTimeout>;

    const sweep = (step: number) => {
      setSweepFace(SWEEP[step] ?? null);
      if (step < SWEEP.length)
        timer = setTimeout(() => sweep(step + 1), SWEEP_STEP);
    };

    const start = (event: Event) => {
      const uncovered: () => number = (event as CustomEvent).detail;
      const { top, bottom } = portraitRef.current!.getBoundingClientRect();
      if (bottom <= 0 || top >= window.innerHeight) return;

      setSweepFace(SWEEP[0]);
      const wait = () => {
        if (uncovered() < top) frame = requestAnimationFrame(wait);
        else sweep(0);
      };
      wait();
    };

    window.addEventListener(INTRO_START, start);
    return () => {
      window.removeEventListener(INTRO_START, start);
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);

  // Keep showing the previous face until the next one has loaded
  useEffect(() => {
    const face = format === "webp" ? target?.replaceAll("15p0", "7p5") : target;

    if (face && loadedFaces.includes(face)) {
      setVisibleFace(face);
    }
  }, [target, format, loadedFaces]);

  const opacity = (face: string) =>
    face === visibleFace ? "opacity-100" : "opacity-0";

  const markLoaded = (face: string) =>
    setLoadedFaces((prev) => [...prev, face]);

  // All faces stay mounted: swapping a single src refetches and flickers.
  // They are already compressed, so skip Next's re-encoding.
  return (
    <div className="flex h-fit justify-center">
      <div ref={portraitRef} className="relative">
        <picture>
          <source srcSet={`${CENTER_FACE}.avif`} type="image/avif" />
          <Image
            unoptimized
            src={`${CENTER_FACE}.webp`}
            alt="profile picture"
            width={500}
            height={500}
            decoding="sync"
            className={opacity(CENTER_FACE)}
            onLoad={(e) => {
              const { currentSrc } = e.currentTarget;
              setFormat(currentSrc.endsWith(".avif") ? "avif" : "webp");
              markLoaded(CENTER_FACE);
            }}
          />
        </picture>
        {format &&
          FACES[format]
            .filter((face) => face !== CENTER_FACE)
            .map((face) => (
              <Image
                key={face}
                unoptimized
                src={`${face}.${format}`}
                alt=""
                width={500}
                height={500}
                // Lazy images can wait until the roll has already passed
                loading={sweepFace && SWEEP.includes(face) ? "eager" : "lazy"}
                decoding="sync"
                className={`absolute inset-0 ${opacity(face)}`}
                onLoad={() => markLoaded(face)}
              />
            ))}
      </div>
    </div>
  );
};
