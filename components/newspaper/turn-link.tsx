"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Turns the page like paper where the browser can, otherwise it is a normal link
export default function TurnLink({
  href,
  children,
}: React.PropsWithChildren<{ href: string }>) {
  const router = useRouter();
  const pageGone = useRef<(() => void) | null>(null);

  // This link unmounts in the same commit that shows the next page
  useLayoutEffect(() => () => pageGone.current?.(), []);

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
    const transition = document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          pageGone.current = resolve;
          router.push(href);
        }),
    );
    // A slow page load skips the animation, the navigation still happens
    transition.ready.catch(() => {});
    transition.updateCallbackDone.catch(() => {});
    transition.finished.catch(() => {});
  };

  return (
    <Link href={href} onClick={turn}>
      {children}
    </Link>
  );
}
