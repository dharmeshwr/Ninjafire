"use client";

import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

const SIZE = 11;

// In numbering order: left to right, top to bottom
const WORDS = [
  {
    no: 1,
    answer: "CANVAS",
    row: 0,
    col: 0,
    clue: "HTML element he paints on",
  },
  {
    no: 2,
    answer: "SHIFT",
    row: 0,
    col: 5,
    down: true,
    clue: "His file manager, or a key",
  },
  {
    no: 3,
    answer: "NEOVIM",
    row: 2,
    col: 1,
    clue: "Typewriter that never jams",
  },
  {
    no: 4,
    answer: "ELECTRON",
    row: 4,
    col: 1,
    clue: "Tiny particle, huge desktop apps",
  },
  {
    no: 5,
    answer: "LINUX",
    row: 4,
    col: 2,
    down: true,
    clue: "Penguin's operating system",
  },
  {
    no: 6,
    answer: "REACT",
    row: 4,
    col: 6,
    down: true,
    clue: "Library full of hooks",
  },
  {
    no: 7,
    answer: "DRAPES",
    row: 5,
    col: 0,
    down: true,
    clue: "His backgrounds, or curtains",
  },
  {
    no: 8,
    answer: "REVORD",
    row: 5,
    col: 10,
    down: true,
    clue: "His tutorial video maker",
  },
  {
    no: 9,
    answer: "NINJAFIRE",
    row: 6,
    col: 2,
    clue: "The man himself, online",
  },
  {
    no: 10,
    answer: "NOISE",
    row: 6,
    col: 4,
    down: true,
    clue: "Perlin made a famous one",
  },
  {
    no: 11,
    answer: "TEA",
    row: 8,
    col: 6,
    clue: "Served while this page loads",
  },
  {
    no: 12,
    answer: "AWS",
    row: 8,
    col: 8,
    down: true,
    clue: "Somebody else's computers",
  },
  {
    no: 13,
    answer: "SHADER",
    row: 10,
    col: 0,
    clue: "Small program that colours pixels",
  },
];

type Cell = { letter: string; no?: number };
const CELLS: Record<number, Cell> = {};
WORDS.forEach(({ no, answer, row, col, down }) =>
  Array.from(answer).forEach((letter, i) => {
    const at = (row + (down ? i : 0)) * SIZE + col + (down ? 0 : i);
    CELLS[at] = { ...CELLS[at], letter, ...(i === 0 && { no }) };
  }),
);

export const Crossword = () => {
  const [typed, setTyped] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const inputs = useRef<Record<number, HTMLInputElement | null>>({});
  const down = useRef(false);

  const solved = Object.entries(CELLS).every(
    ([at, cell]) => typed[at] === cell.letter,
  );

  // Keep going the way the word goes, turn only where it has to
  const move = (at: number, by: 1 | -1) => {
    const beside = (step: number) => {
      if (down.current) return at + step * SIZE;
      const col = (at % SIZE) + step;
      return col >= 0 && col < SIZE ? at + step : -1;
    };
    if (!(beside(1) in CELLS) && !(beside(-1) in CELLS))
      down.current = !down.current;
    inputs.current[beside(by)]?.focus();
  };

  const type = (at: number, value: string) => {
    const letter = value.slice(-1).toUpperCase();
    if (letter && !/[A-Z]/.test(letter)) return;
    setChecked(false);
    setTyped({ ...typed, [at]: letter });
    if (letter) move(at, 1);
  };

  const arrow = (at: number, e: React.KeyboardEvent) => {
    const step = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: SIZE,
      ArrowUp: -SIZE,
    }[e.key];
    if (step) {
      e.preventDefault();
      down.current = Math.abs(step) === SIZE;
      inputs.current[at + step]?.focus();
    } else if (e.key === "Backspace" && !typed[at]) {
      e.preventDefault();
      move(at, -1);
    }
  };

  // Tapping a clue starts its word, which also sets the direction
  const start = (word: (typeof WORDS)[number]) => {
    down.current = !!word.down;
    inputs.current[word.row * SIZE + word.col]?.focus();
  };

  return (
    <div data-press="crossword" className="border-2 border-black p-2">
      <h2 className="mb-2 font-yorktown text-3xl uppercase">
        Chronicle Crossword
      </h2>
      <div className="grid gap-4 min-[700px]:max-[1199px]:grid-cols-[minmax(0,26rem)_1fr]">
        <div>
          <div
            className="grid border border-black bg-black/85"
            style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: SIZE * SIZE }, (_, at) => {
              const cell = CELLS[at];
              if (!cell) return <div key={at} className="aspect-square" />;
              const wrong = checked && typed[at] && typed[at] !== cell.letter;
              return (
                <div
                  key={at}
                  className="relative aspect-square border border-black bg-[#e6d5aa]"
                >
                  <span className="pointer-events-none absolute left-px top-0 text-[9px] leading-[10px]">
                    {cell.no}
                  </span>
                  <input
                    ref={(el) => {
                      inputs.current[at] = el;
                    }}
                    value={typed[at] ?? ""}
                    onChange={(e) => type(at, e.target.value)}
                    onKeyDown={(e) => arrow(at, e)}
                    onFocus={(e) => e.target.select()}
                    aria-label={`Row ${Math.floor(at / SIZE) + 1}, column ${(at % SIZE) + 1}`}
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    className={cn(
                      "size-full rounded-none bg-transparent pt-1 text-center text-base uppercase text-inherit outline-none focus:bg-black/15",
                      wrong && "line-through opacity-50",
                    )}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center gap-3 text-base">
            <button
              className="border border-black px-3 py-1 uppercase"
              onClick={() => setChecked(true)}
            >
              Check
            </button>
            <span role="status" className="text-sm leading-5">
              {checked &&
                (solved
                  ? "Solved. Treat yourself to a tea."
                  : "Not yet. Wrong letters are struck out.")}
            </span>
          </div>
        </div>

        <div className="grid content-start gap-3 text-base leading-6 min-[450px]:grid-cols-2">
          {["Across", "Down"].map((way) => (
            <div key={way}>
              <h3 className="font-bold uppercase">{way}</h3>
              {WORDS.filter((word) => !!word.down === (way === "Down")).map(
                (word) => (
                  <button
                    key={word.no}
                    className="block py-0.5 text-left"
                    onClick={() => start(word)}
                  >
                    {word.no}. {word.clue} ({word.answer.length})
                  </button>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
