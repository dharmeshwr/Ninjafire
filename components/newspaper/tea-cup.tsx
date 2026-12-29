"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";

import { loadPaperSound, playPaperSound } from "@/lib/page-turn";

// From the corner of the grid: x as a part of its width, y in pixels
type Place = { x: number; y: number };

const KEYS: Record<string, [number, number]> = {
  ArrowLeft: [-40, 0],
  ArrowRight: [40, 0],
  ArrowUp: [0, -40],
  ArrowDown: [0, 40],
};

function Picture({ name, className }: { name: string; className?: string }) {
  return (
    <Image
      src={`/tea/${name}.webp`}
      alt=""
      width={640}
      height={640}
      unoptimized
      className={className}
    />
  );
}

// Can be dragged anywhere on the paper, and turned by its handle. Lifting it
// leaves a stain where it stood, and a click on the stain wipes it off.
// The handle, the gilding and the foam turn, over a round cup that keeps the
// light in place.
// Photos: "Coffee cup seen from above" on Wikimedia Commons, and the foam from
// "3 cups of coffee on a table" in the WordPress photo directory, both CC0.
// The gilding is from a Meissen saucer of about 1723 in the Cleveland Museum of
// Art, 1919.186, also CC0
export default function TeaCup() {
  const ref = useRef<HTMLDivElement>(null);
  const cupRef = useRef<HTMLButtonElement>(null);
  const handleRef = useRef<HTMLSpanElement>(null);
  const drag = useRef({ x: 0, y: 0, dx: 0, dy: 0, moved: false, frame: 0 });
  const grip = useRef(0); // from the pointer to the handle, in degrees
  const [startTop, setStartTop] = useState(-16);
  // Nowhere yet means still at the start, beside a heading
  const [place, setPlace] = useState<Place | null>(null);
  // Only the last one is on, the others are fading away
  const [stains, setStains] = useState<
    { id: number; place: Place | null; on: boolean }[]
  >([]);
  const [turn, setTurn] = useState(0);
  const [held, setHeld] = useState<"cup" | "handle" | null>(null);

  const wipe = () =>
    setStains((stains) => stains.map((stain) => ({ ...stain, on: false })));

  const leaveStain = () => {
    wipe();
    setStains((stains) => [
      ...stains,
      { id: (stains.at(-1)?.id ?? 0) + 1, place, on: true },
    ]);
  };

  // The nearest place on the paper, for a corner of the cup on the screen
  const onPaper = (left: number, top: number): Place => {
    const grid = ref.current!.parentElement!.getBoundingClientRect();
    const paper = document.querySelector(".sheet")!.getBoundingClientRect();
    const size = cupRef.current!.offsetWidth;
    const x = Math.max(paper.left, Math.min(left, paper.right - size));
    const y = Math.max(paper.top, Math.min(top, paper.bottom - size));
    return { x: (x - grid.left) / grid.width, y: y - grid.top };
  };

  useLayoutEffect(() => {
    const grid = ref.current!.parentElement!;
    const heading = grid.querySelector("[data-tea-spot]")!;
    const phone = matchMedia("(max-width: 599px)");

    const observer = new ResizeObserver(() => {
      const { left, top, width } = grid.getBoundingClientRect();
      // On phones only the second heading has room beside it
      setStartTop(
        phone.matches ? heading.getBoundingClientRect().top - top - 17 : -16,
      );
      setPlace(
        (place) => place && onPaper(left + place.x * width, top + place.y),
      );
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    loadPaperSound("move");
    const current = drag.current;
    return () => cancelAnimationFrame(current.frame);
  }, []);

  // On every frame, as the page can also scroll under a pointer that is still
  const follow = () => {
    const { x, y, dx, dy, moved } = drag.current;
    if (moved) {
      const edge = 60;
      const speed = Math.min(0, y - edge) + Math.max(0, y - innerHeight + edge);
      if (speed) window.scrollBy({ top: speed / 4, behavior: "instant" });

      const next = onPaper(x - dx, y - dy);
      setPlace((old) =>
        old && old.x === next.x && Math.abs(old.y - next.y) < 0.1 ? old : next,
      );
    }
    drag.current.frame = requestAnimationFrame(follow);
  };

  // Around the middle of the cup
  const angleOf = ({ clientX, clientY }: React.PointerEvent) => {
    const { left, top, width } = cupRef.current!.getBoundingClientRect();
    const x = clientX - left - width / 2;
    const y = clientY - top - width / 2;
    return (Math.atan2(y, x) * 180) / Math.PI;
  };

  const hold = (event: React.PointerEvent) => {
    if (event.button !== 0 || held) return;

    cupRef.current!.setPointerCapture(event.pointerId);
    if (event.target === handleRef.current) {
      grip.current = turn - angleOf(event);
      setHeld("handle");
      return;
    }

    const { left, top } = cupRef.current!.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    drag.current = { x, y, dx: x - left, dy: y - top, moved: false, frame: 0 };
    setHeld("cup");
    follow();
  };

  const move = (event: React.PointerEvent) => {
    if (held === "handle") setTurn(angleOf(event) + grip.current);
    if (held !== "cup") return;

    const { clientX, clientY } = event;
    const current = drag.current;

    // A shaky click is not a move
    if (
      !current.moved &&
      Math.hypot(clientX - current.x, clientY - current.y) > 4
    ) {
      current.moved = true;
      leaveStain();
    }
    if (current.moved) Object.assign(current, { x: clientX, y: clientY });
  };

  const putDown = () => {
    cancelAnimationFrame(drag.current.frame);
    setHeld(null);
    // When the cup touches the paper, near the end of its way down
    if (held === "cup" && drag.current.moved)
      playPaperSound("move", new Promise((land) => setTimeout(land, 150)));
  };

  const nudge = (event: React.KeyboardEvent) => {
    const step = KEYS[event.key];
    if (!step || held) return;

    event.preventDefault();
    if (event.shiftKey) {
      setTurn((turn) => turn + (step[0] + step[1] > 0 ? 15 : -15));
      return;
    }

    const { left, top } = cupRef.current!.getBoundingClientRect();
    // One stain and one sound for as long as the key is held
    if (!event.repeat) {
      leaveStain();
      playPaperSound("move");
    }
    setPlace(onPaper(left + step[0], top + step[1]));
  };

  const at = (place: Place | null): React.CSSProperties =>
    place
      ? {
          left: `${place.x * 100}%`,
          top: place.y,
          right: "auto",
          gridColumn: "auto",
        }
      : { top: startTop };

  return (
    <div ref={ref} data-press="tea" className="contents">
      {/* The same grainy ink as the portrait: grey, then speckled and with more
          contrast, then from ink to paper. The paper is not see-through, as the
          cup can cover text */}
      <svg aria-hidden className="absolute size-0">
        <filter id="tea-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix
            in="SourceGraphic"
            type="saturate"
            values="0"
            result="grey"
          />
          <feTurbulence type="fractalNoise" baseFrequency="0.8" seed="4" />
          <feColorMatrix values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1" />
          <feComposite
            in2="grey"
            operator="arithmetic"
            k2="0.7"
            k3="1.7"
            k4="-0.75"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.125 0.888" />
            <feFuncG type="table" tableValues="0.063 0.82" />
            <feFuncB type="table" tableValues="0.031 0.672" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </svg>
      {stains.map(({ id, place, on }) => (
        <button
          key={id}
          aria-label="Wipe off the tea stain"
          data-stain={on}
          onClick={wipe}
          onTransitionEnd={(event) => {
            // Hidden once it has fully faded
            if (event.propertyName === "visibility")
              setStains((stains) => stains.filter((stain) => stain.id !== id));
          }}
          className="tea-ring"
          style={at(place)}
        >
          <span className="tea-fade" />
        </button>
      ))}
      <button
        ref={cupRef}
        aria-label="Tea cup, drag it or move it with the arrow keys. Hold shift to turn it"
        data-held={held}
        onPointerDown={hold}
        onPointerMove={move}
        onLostPointerCapture={putDown}
        onKeyDown={nudge}
        className="tea-cup"
        style={
          {
            ...at(place),
            "--turn": `${turn}deg`,
            // The handle is in the shade when it points away from the light
            "--light": 0.86 + 0.14 * Math.cos((turn * Math.PI) / 180),
          } as React.CSSProperties
        }
      >
        <span className="tea-shadow">
          <Picture name="shadow" />
          <Picture name="handle-shadow" className="tea-turns" />
          <Picture name="handle-shadow" className="tea-turns" />
        </span>
        <span className="tea-china">
          <Picture name="handle" className="tea-turns" />
          <Picture name="cup" />
          <Picture name="pattern" className="tea-pattern tea-turns" />
          <Picture name="foam" className="tea-turns" />
        </span>
        <span ref={handleRef} className="tea-handle tea-turns" />
      </button>
    </div>
  );
}
