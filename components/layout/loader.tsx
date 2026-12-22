"use client";

import "@/styles/loader.css";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Balancer from "react-wrap-balancer";

import { playIntro } from "@/lib/intro";

export default function LoaderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);
  const [teaVisible, setTeaVisible] = useState(true);
  const pageRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleLoad = () => setLoading(false);

    if (document.readyState === "complete") handleLoad();
    else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  // Before paint, so the finished page never shows ahead of its intro
  useLayoutEffect(() => {
    if (loading) return;

    const stopIntro = pageRef.current && playIntro(pageRef.current);

    // Leave time for the tea to fade out, if it was showing
    const timer = setTimeout(() => setTeaVisible(false), 500);
    return () => {
      clearTimeout(timer);
      stopIntro?.();
    };
  }, [loading]);

  if (process.env.NODE_ENV === "development" || pathname !== "/") {
    return <>{children}</>;
  }

  return (
    <>
      {teaVisible && (
        <div
          className={`fixed inset-0 z-50 ${
            loading ? "" : "tea-done pointer-events-none"
          }`}
        >
          <div
            className="tea-if-slow flex h-full flex-col items-center justify-center bg-[#d6c299] text-black"
            // Tea that has not shown by now never should
            style={{ animationPlayState: loading ? "running" : "paused" }}
          >
            <div className="loader">
              <div className="cup">
                <div className="cup-handle"></div>
                <div className="smoke one"></div>
                <div className="smoke two"></div>
                <div className="smoke three"></div>
              </div>
              <div className="load">..........................</div>
            </div>

            <div className="text-center font-serif text-xl sm:text-3xl">
              <Balancer> Hang about a moment, would you? </Balancer>
            </div>
          </div>
        </div>
      )}

      <div ref={pageRef} className={loading ? "opacity-0" : ""}>
        {children}
      </div>
    </>
  );
}
