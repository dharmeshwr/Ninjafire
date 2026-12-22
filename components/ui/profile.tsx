"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import useGazeTracking from "@/hooks/use-gaze-tracking";

const FACES_PATH = "/profile/gaze/";
const CENTER_FACE = `${FACES_PATH}gaze_px0p0_py0p0`;

const buildFaces = (steps: string[]) =>
  steps.flatMap((px) => steps.map((py) => `${FACES_PATH}gaze_px${px}_py${py}`));

// AVIF is small enough for a 5x5 grid, the WebP fallback only gets 3x3
const FACES = {
  avif: buildFaces(["m15p0", "m7p5", "0p0", "7p5", "15p0"]),
  webp: buildFaces(["m7p5", "0p0", "7p5"]),
};

export const Profile = () => {
  // Unknown until the center face loads and shows which format was picked
  const [format, setFormat] = useState<keyof typeof FACES | null>(null);
  const [loadedFaces, setLoadedFaces] = useState<string[]>([]);
  const [visibleFace, setVisibleFace] = useState(CENTER_FACE);

  const { currentImage } = useGazeTracking(FACES_PATH);

  // Keep showing the previous face until the next one has loaded
  useEffect(() => {
    const face =
      format === "webp"
        ? currentImage?.replaceAll("15p0", "7p5")
        : currentImage;

    if (face && loadedFaces.includes(face)) {
      setVisibleFace(face);
    }
  }, [currentImage, format, loadedFaces]);

  const opacity = (face: string) =>
    face === visibleFace ? "opacity-100" : "opacity-0";

  const markLoaded = (face: string) =>
    setLoadedFaces((prev) => [...prev, face]);

  // All faces stay mounted: swapping a single src refetches and flickers.
  // They are already compressed, so skip Next's re-encoding.
  return (
    <div className="flex h-fit justify-center">
      <div className="relative mix-blend-multiply">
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
                decoding="sync"
                className={`absolute inset-0 ${opacity(face)}`}
                onLoad={() => markLoaded(face)}
              />
            ))}
      </div>
    </div>
  );
};
