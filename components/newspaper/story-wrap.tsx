"use client";

import { useEffect, useRef } from "react";

import { clearQuote, fitQuote } from "./pull-quote";

type StoryWrapProps = React.PropsWithChildren<{
  figure: React.ReactNode;
}>;

// Below this the round picture gets too small to read
const SMALLEST = 190;

// Two columns of text, the first wraps around a round picture on its left. CSS
// cannot size a picture by the text beside it, so this finds the fewest lines
// that hold the text and makes the picture as tall as those lines.
export const StoryWrap = ({ figure, children }: StoryWrapProps) => {
  const storyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = storyRef.current!;
    const text = textRef.current!;

    const layout = () => {
      clearQuote(text);
      // Small screens, or the columns switched off: one plain paragraph
      if (getComputedStyle(text).position !== "absolute") return;

      const line = parseFloat(getComputedStyle(text).lineHeight);
      for (let lines = 3; lines < 40; lines++) {
        const height = lines * line;
        story.style.setProperty("--text", `${height}px`);
        story.style.setProperty("--dial", `${Math.max(height, SMALLEST)}px`);
        // Text that does not fit makes a third column
        if (text.scrollWidth <= text.clientWidth) break;
      }
      fitQuote(text);
    };

    let width = 0;
    let frame = 0;
    const resize = new ResizeObserver(() => {
      // The layout changes the height itself, only the width matters
      if (story.offsetWidth === width) return;
      width = story.offsetWidth;
      // In the next frame: resizing things inside the observer is an error
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(layout);
    });
    resize.observe(story);
    // The press switcher changes how long the text is
    const toggles = new MutationObserver(layout);
    toggles.observe(document.documentElement, {
      attributeFilter: ["data-off"],
    });
    document.fonts.ready.then(layout);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      toggles.disconnect();
    };
  }, []);

  return (
    <div
      ref={storyRef}
      className="story story-wrap mr-2 mt-4 min-[1200px]:text-justify min-[1200px]:leading-8"
    >
      {figure}
      <div ref={textRef} className="lede">
        {children}
      </div>
    </div>
  );
};
