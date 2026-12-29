"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { flushSync } from "react-dom";

import { measurePaper, playPaperSound } from "@/lib/page-turn";
import Paper from "@/components/layout/paper";
import { RunningHead } from "@/components/newspaper/typeset";

export default function Error({ error }: { error: Error }) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => console.error(error), [error]);

  // Turns the page like turn-link.tsx, but to the report instead of a new route
  const flip = () => {
    const turn = () => {
      flushSync(() => setFlipped(!flipped));
      window.scrollTo(0, 0);
      // Turning back moves the page that just came in, not the one that was open
      if (flipped) measurePaper();
    };
    const off = document.documentElement.dataset.off?.split(" ") ?? [];
    if (
      off.includes("pageturn") ||
      !("startViewTransition" in document) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return turn();

    const root = document.documentElement;
    if (flipped) root.dataset.turn = "back";
    else measurePaper();
    const transition = document.startViewTransition(turn);
    playPaperSound("turn", transition.ready);
    // A skipped animation still shows the report
    transition.ready.catch(() => {});
    transition.finished.finally(() => delete root.dataset.turn);
  };

  if (flipped)
    return (
      <div>
        <Paper />
        <div className="mx-auto max-w-[1900px] px-4 font-slab text-lg text-black/80">
          <RunningHead title="Full report" />
          <div className="ink mx-auto my-12 max-w-4xl">
            <h1 className="sec-heading pb-4 text-center font-gloucester uppercase">
              What the machine said
            </h1>
            <div className="hyphens-none whitespace-pre-wrap break-words border-y border-black py-4 font-mono text-sm leading-6">
              {error.stack || error.message}
            </div>
            <div className="mt-6 text-center">
              <button
                onClick={flip}
                className="border border-black px-4 py-2 uppercase"
              >
                Turn back
              </button>
            </div>
          </div>
        </div>
      </div>
    );

  return (
    <div>
      <Paper />
      <div className="mx-auto max-w-[1900px] px-4 font-slab text-lg text-black/80">
        <RunningHead title="Printing errors" />
        <div className="ink mx-auto my-12 max-w-2xl border-4 border-double border-black p-6 text-center">
          <p className="uppercase">Urgent notice</p>
          <h1 className="main-heading py-3 font-gloucester">PAPER JAM</h1>
          <p className="font-yorktown text-4xl">The press has stopped</p>
          <hr className="mx-auto my-5 w-24 border-black" />
          <p>
            Something broke while printing this page. A man with a hammer has
            been sent for. Printing it again often helps.
          </p>
          {error.message && (
            <p className="mt-4 break-words text-base italic">
              The machine said: &ldquo;{error.message}&rdquo;
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => window.location.reload()}
              className="border border-black px-4 py-2 uppercase"
            >
              Print it again
            </button>
            <button
              onClick={flip}
              className="border border-black px-4 py-2 uppercase"
            >
              Full report
            </button>
            <Link href="/" className="border border-black px-4 py-2 uppercase">
              Return to the front page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
