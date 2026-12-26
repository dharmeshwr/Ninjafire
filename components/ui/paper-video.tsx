"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export function VideoPaper({ href, src }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  let isTouchDevice: number | boolean = 0;

  useEffect(() => {
    isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints;
  }, []);

  return (
    <div className="halftone-live rough-edges relative mix-blend-multiply grayscale sepia">
      <Link href={href}>
        <video
          ref={videoRef}
          // iPhones show nothing before play, unless asked for a point in time
          src={`${src}#t=0.001`}
          muted={true}
          loop
          playsInline
          onMouseEnter={() => !isTouchDevice && videoRef.current?.play()}
          onMouseLeave={() => !isTouchDevice && videoRef.current?.pause()}
        />
      </Link>
      <div data-press="halftone" className="halftone-screen" />
    </div>
  );
}
