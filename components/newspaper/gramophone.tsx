"use client";

import { useState } from "react";

import { useAudioManager } from "@/lib/audio";

const PAPER = "#e2cfa3";
const INK = "#26170b";

const VIEW = "0 80 1200 1520";
const LAYER = { y: 80, width: 1200, height: 1520 };
const GROUND = { x: -400, y: 1100, width: 2050, height: 520 };

// Head, stem and flag, or two heads under a beam
const SINGLE =
  "M0 0A22 16 -20 1 1-4-12V-105H6C10-72 46-66 34-24 30-50 18-56 6-58V0Z";
const DOUBLE =
  "M0 0A22 16 -20 1 1-4-12V-100L76-118V-18A22 16 -20 1 1 66-30V-84L6-70V0Z";

// Where each note leaves the horn, and how far it drifts
const NOTES = [
  { d: SINGLE, x: 210, y: 560, dx: -330, dy: -400 },
  { d: DOUBLE, x: 150, y: 720, dx: -420, dy: -260 },
  { d: SINGLE, x: 240, y: 420, dx: -170, dy: -460 },
  { d: DOUBLE, x: 180, y: 640, dx: -480, dy: -430 },
  { d: SINGLE, x: 130, y: 840, dx: -330, dy: -170 },
];

// When the music stops, a note in the air still drifts to its end
function Note({
  d,
  dx,
  dy,
  delay,
  isPlaying,
}: {
  d: string;
  dx: number;
  dy: number;
  delay: number;
  isPlaying: boolean;
}) {
  const [inAir, setInAir] = useState(false);

  return (
    <path
      d={d}
      className={isPlaying || inAir ? "drifting" : undefined}
      onAnimationStart={() => setInAir(true)}
      onAnimationIteration={() => setInAir(isPlaying)}
      style={
        {
          "--dx": `${dx}px`,
          "--dy": `${dy}px`,
          animationDelay: `${delay}s`,
        } as React.CSSProperties
      }
    />
  );
}

// Photo: "Antique HMV gramophone" on Wikimedia Commons, CC0
export default function Gramophone() {
  const { isPlaying, loadBg, toggleBackgroundMusic } = useAudioManager();

  return (
    <button
      onClick={toggleBackgroundMusic}
      onPointerEnter={loadBg}
      onFocus={loadBg}
      aria-pressed={isPlaying}
      className="gramophone relative z-10 flex min-w-0 flex-col border border-black p-1 text-center min-[800px]:flex-1"
    >
      <span className="relative block h-56 w-full min-[800px]:h-auto min-[800px]:min-h-44 min-[800px]:flex-1">
        <svg
          viewBox={VIEW}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          {/* As much ground as fits in the box, which is widest on phones and in two columns */}
          <image
            href="/gramophone/ground-small.webp"
            {...GROUND}
            className="hidden min-[800px]:block min-[1000px]:hidden"
          />
          <image
            href="/gramophone/ground-medium.webp"
            {...GROUND}
            className="hidden min-[1000px]:block min-[1200px]:hidden min-[1550px]:block"
          />
          <image
            href="/gramophone/ground-wide.webp"
            {...GROUND}
            className="min-[800px]:hidden min-[1200px]:block min-[1550px]:hidden"
          />
          <image href="/gramophone/body.webp" {...LAYER} />
          {/* Broken grooves, whole ones would not show that the disc turns */}
          <g transform="translate(661 1068) scale(1 .16)">
            <g
              className="gramophone-disc"
              fill="none"
              stroke={PAPER}
              strokeOpacity="0.4"
              strokeWidth="8"
            >
              <circle r="180" strokeDasharray="190 90 330 60" />
              <circle r="148" strokeDasharray="120 150 260 90" />
              <circle r="114" strokeDasharray="200 60 90 110" />
              <path d="M-50 0H50" stroke={INK} strokeWidth="14" />
            </g>
          </g>
          <image
            href="/gramophone/arm.webp"
            {...LAYER}
            className="gramophone-arm"
          />
          <image
            href="/gramophone/horn.webp"
            {...LAYER}
            className="gramophone-horn"
          />
          <g
            className="gramophone-notes"
            fill={INK}
            stroke={PAPER}
            strokeWidth="10"
            paintOrder="stroke"
          >
            {NOTES.map(({ d, x, y, dx, dy }, i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <Note
                  d={d}
                  dx={dx}
                  dy={dy}
                  delay={i * 0.7}
                  isPlaying={isPlaying}
                />
              </g>
            ))}
          </g>
        </svg>
      </span>
      <span className="block hyphens-none text-balance pt-1 text-sm leading-tight">
        {isPlaying ? "Nope !" : "Want to hear some string quintet ?"}
      </span>
    </button>
  );
}
