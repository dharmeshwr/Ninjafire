"use client";

import { useRef, useState } from "react";

const SIZE = 20;
const EXIT = SIZE * SIZE - 1;

const beside = (at: number) => [
  ...(at >= SIZE ? [at - SIZE] : []),
  ...(at % SIZE < SIZE - 1 ? [at + 1] : []),
  ...(at < SIZE * (SIZE - 1) ? [at + SIZE] : []),
  ...(at % SIZE ? [at - 1] : []),
];

// Which squares each square opens to. Digs to a random new square until it is
// stuck, then goes back. The seed prints the same maze on the server and here, and
// was picked for its wrong turns: five of them are long before they end
const LINKS: number[][] = Array.from({ length: SIZE * SIZE }, () => []);
let seed = 71;
const trail = [0];
while (trail.length) {
  const at = trail[trail.length - 1];
  const fresh = beside(at).filter((next) => next && !LINKS[next].length);
  if (!fresh.length) {
    trail.pop();
    continue;
  }
  seed = (seed * 16807) % 2147483647;
  const next = fresh[seed % fresh.length];
  LINKS[at].push(next);
  LINKS[next].push(at);
  trail.push(next);
}

// The outside, open above the first square and below the last
const WALLS =
  `M1 0H${SIZE}V${SIZE}M${SIZE - 1} ${SIZE}H0V0` +
  LINKS.map((links, at) => {
    const col = at % SIZE;
    const row = Math.floor(at / SIZE);
    const right = col < SIZE - 1 && !links.includes(at + 1);
    const below = row < SIZE - 1 && !links.includes(at + SIZE);
    return (
      (right ? `M${col + 1} ${row}v1` : "") +
      (below ? `M${col} ${row + 1}h1` : "")
    );
  }).join("");

// The way between two squares, if it is short
const route = (
  from: number,
  to: number,
  steps: number,
  came?: number,
): number[] | undefined => {
  if (from === to) return [];
  if (!steps) return;
  for (const next of LINKS[from]) {
    const rest = next !== came && route(next, to, steps - 1, from);
    if (rest) return [next, ...rest];
  }
};

// Draws on to the square. A few steps at once, so that cutting a corner is fine,
// but not through walls. Going back rubs the line out
const draw = (path: number[], to: number) =>
  (route(path[path.length - 1], to, 3) ?? []).reduce(
    (line, at) =>
      line.includes(at) ? line.slice(0, line.indexOf(at) + 1) : [...line, at],
    path,
  );

// A drawing cut into the head, the hat and the eye, so that each can move. The cuts
// are in 640ths of the drawing, and leave out scraps of the panel around it
const Face = ({
  name,
  alt,
  head,
  hat,
  eye,
}: Record<"name" | "alt" | "head" | "hat" | "eye", string>) => (
  <svg
    viewBox="0 0 640 640"
    role="img"
    aria-label={alt}
    className={`face-${name} size-20 shrink-0 overflow-visible`}
  >
    {Object.entries({ head: head + eye, hat, eye }).map(([part, cut]) => (
      <g key={part} className={`face-${part}`}>
        <clipPath id={`${name}-${part}`}>
          <path d={cut} clipRule="evenodd" />
        </clipPath>
        <image
          href={`/comic/${name}.webp`}
          width="640"
          height="640"
          clipPath={`url(#${name}-${part})`}
        />
      </g>
    ))}
  </svg>
);

export const Maze = () => {
  const [path, setPath] = useState([0]);
  const board = useRef<HTMLDivElement>(null);
  const last = useRef({ x: 0, y: 0 });

  const head = path[path.length - 1];
  const solved = head === EXIT;

  // Where the pointer is, in squares
  const locate = (e: React.PointerEvent) => {
    const { left, top, width } = board.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - left) / width) * SIZE,
      y: ((e.clientY - top) / width) * SIZE,
    };
  };

  const drag = (e: React.PointerEvent) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const from = last.current;
    const to = locate(e);
    last.current = to;

    // A quick pointer skips squares, so follow the line it made
    const steps = Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) * 3);
    const squares: number[] = [];
    for (let i = 1; i <= steps; i++) {
      const col = Math.floor(from.x + ((to.x - from.x) * i) / steps);
      const row = Math.floor(from.y + ((to.y - from.y) * i) / steps);
      if (Math.min(col, row) >= 0 && Math.max(col, row) < SIZE)
        squares.push(row * SIZE + col);
    }
    setPath((path) => squares.reduce(draw, path));
  };

  const arrow = (e: React.KeyboardEvent) => {
    const step = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: SIZE,
      ArrowUp: -SIZE,
    }[e.key];
    if (!step) return;
    e.preventDefault();
    setPath((path) => {
      const to = path[path.length - 1] + step;
      return LINKS[path[path.length - 1]].includes(to) ? draw(path, to) : path;
    });
  };

  return (
    <div
      data-press="maze"
      data-solved={solved}
      className="border-b border-black pb-4"
    >
      <h2 className="font-yorktown text-3xl uppercase">Sneak Mutt in</h2>
      <p className="text-base leading-6">
        He has no admission card. Drag the dot through the maze to the banquet.
      </p>

      <div className="mt-3 flex items-end gap-2 text-base">
        <Face
          name="mutt"
          alt="Mutt"
          head="M385 122L340 120L275 165L222 215L200 262L165 310L172 345L205 370L200 430L0 600V640H640V122Z"
          hat="M40 80L180 50L320 25L385 50V122L340 120L275 165L222 215L200 262L165 310L172 345L205 370L200 420H105V270L40 240Z"
          eye="M378 232h30v70h-30Z"
        />
        Start
      </div>
      <div ref={board} className="relative my-2 aspect-square">
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden="true"
        >
          <path d={WALLS} strokeWidth="0.14" />
          <polyline
            points={path
              .map(
                (at) => `${(at % SIZE) + 0.5},${Math.floor(at / SIZE) + 0.5}`,
              )
              .join(" ")}
            strokeWidth="0.3"
            opacity="0.5"
          />
        </svg>
        {/* Larger than the dot, to be easy to grab. Only this stops the page from
            scrolling under a finger, not the whole maze */}
        <button
          aria-label="Your place in the maze. Move with the arrow keys"
          className="absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none items-center justify-center rounded-full active:cursor-grabbing"
          style={{
            left: `${(((head % SIZE) + 0.5) / SIZE) * 100}%`,
            top: `${((Math.floor(head / SIZE) + 0.5) / SIZE) * 100}%`,
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            last.current = locate(e);
          }}
          onPointerMove={drag}
          onKeyDown={arrow}
        >
          <span className="size-3.5 rounded-full bg-current" />
        </button>
      </div>
      <div className="flex items-start justify-between gap-2 text-base">
        <span role="status" className="flex-1 text-sm leading-5">
          {solved && "He is in! Nobody tell the doorman."}
        </span>
        The banquet
        <Face
          name="doorman"
          alt="The doorman"
          head="M90 248H130L180 260L262 281L385 408L465 420L470 470L570 590L610 640H110V600L90 500Z"
          hat="M125 220H225L290 100L340 20H430L490 160L520 230L620 370L600 430H530L465 420L385 408L262 281L180 260L125 248Z"
          eye="M148 345h36v68h-36Z"
        />
      </div>
    </div>
  );
};
