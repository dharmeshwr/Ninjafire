import { useCallback, useEffect, useState, type RefObject } from "react";

const P_MIN = -15;
const P_MAX = 15;
const STEP = 7.5;

function quantizeToGrid(val: number): number {
  const raw = P_MIN + ((val + 1) * (P_MAX - P_MIN)) / 2;
  const snapped = Math.round(raw / STEP) * STEP;
  return Math.max(P_MIN, Math.min(P_MAX, snapped));
}

function gridToFilename(px: number, py: number): string {
  const sanitize = (val: number): string => {
    const fixed = Math.abs(val) < 1e-9 ? "0.0" : val.toFixed(1);
    return fixed.replace("-", "m").replace(".", "p");
  };
  return `gaze_px${sanitize(px)}_py${sanitize(py)}`;
}

// Looks from the portrait to the pointer, also when scrolling moves the portrait
export function useGazeTracking(
  basePath: string,
  portraitRef: RefObject<HTMLElement | null>,
) {
  const [currentImage, setCurrentImage] = useState(
    `${basePath}${gridToFilename(0, 0)}`,
  );
  const [isLoading] = useState(false);
  const [error] = useState<string | null>(null);

  const updateGaze = useCallback(
    (clientX: number, clientY: number) => {
      if (!portraitRef.current) return;
      const { left, top, width, height } =
        portraitRef.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const nx = (clientX - centerX) / (window.innerWidth / 2);
      const ny = (centerY - clientY) / (window.innerHeight / 2);

      const clampedX = Math.max(-1, Math.min(1, nx));
      const clampedY = Math.max(-1, Math.min(1, ny));

      const px = quantizeToGrid(clampedX);
      const py = quantizeToGrid(clampedY);

      const filename = gridToFilename(px, py);
      const imagePath = `${basePath}${filename}`;

      setCurrentImage(imagePath);
    },
    [basePath, portraitRef],
  );

  useEffect(() => {
    // Scrolling sends no pointer position, so remember the last one
    let pointer: { clientX: number; clientY: number } | null = null;

    const update = () => {
      if (pointer) updateGaze(pointer.clientX, pointer.clientY);
    };
    const handleMouseMove = (e: MouseEvent) => {
      pointer = e;
      update();
    };
    const handleTouchMove = (e: TouchEvent) => {
      pointer = e.touches[0] ?? pointer;
      update();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", update, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", update);
    };
  }, [updateGaze]);

  return { currentImage, isLoading, error };
}

export default useGazeTracking;
