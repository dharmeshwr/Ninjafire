"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { loadPaperSound, measurePaper, playPaperSound } from "@/lib/page-turn";

// Scrolls up until the paper fills the window to its bottom, as the new page would
// show at once where the table is
const hideTable = async () => {
  const paper = document.querySelector(".sheet")!.getBoundingClientRect();
  const gap = Math.ceil(window.innerHeight - paper.bottom);
  if (gap <= 0) return;

  await new Promise((resolve) => {
    window.addEventListener("scrollend", resolve, { once: true });
    setTimeout(resolve, 800); // not every browser has scrollend
    window.scrollBy({ top: -gap, behavior: "smooth" });
  });
};

// Turns the page like paper where the browser can, otherwise it is a normal link
export default function TurnLink({
  href,
  className,
  children,
}: React.PropsWithChildren<{ href: string; className?: string }>) {
  const router = useRouter();
  const pageGone = useRef<(() => void) | null>(null);

  // This link unmounts in the same commit that shows the next page
  useLayoutEffect(() => () => pageGone.current?.(), []);

  useEffect(() => {
    loadPaperSound("turn");
  }, []);

  const turn = (e: React.MouseEvent) => {
    const off = document.documentElement.dataset.off?.split(" ") ?? [];
    if (
      off.includes("pageturn") ||
      !("startViewTransition" in document) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey
    )
      return;

    e.preventDefault();
    const start = async () => {
      await hideTable();
      measurePaper();
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            pageGone.current = resolve;
            router.push(href);
          }),
      );
      transition.updateCallbackDone.catch(() => {});
      transition.finished.catch(() => {});
      await transition.ready;
    };
    const started = start();
    playPaperSound("turn", started);
    // A slow page load skips the animation, the navigation still happens
    started.catch(() => {});
  };

  return (
    <Link href={href} onClick={turn} className={className}>
      {children}
    </Link>
  );
}
