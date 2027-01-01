"use client";

import { useEffect, useRef } from "react";

import { clearQuote, fitQuote } from "./pull-quote";

type StoryProps = React.PropsWithChildren<{
  figure: React.ReactNode;
  // First words of the story
  lead: React.ReactNode;
}>;

// Three columns of text, with the picture at the bottom of the first one. A short
// story leaves no text above it, so the picture fills the first column alone.
// CSS cannot pin a float to the bottom of a column, so this finds the lowest
// height that fits all the text and pushes the picture down with a margin. Its
// shape leaves that margin out, which lets the text run above it.
export const Story = ({ figure, lead, children }: StoryProps) => {
  const textRef = useRef<HTMLDivElement>(null);
  const pictureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const text = textRef.current!;
    const picture = pictureRef.current!;

    const layout = () => {
      clearQuote(text);
      text.style.height = "";
      text.style.columnFill = "";
      picture.style.marginTop = "";
      // Hidden on small screens, or with the columns switched off
      if (!picture.offsetHeight) return;

      const line = parseFloat(getComputedStyle(text).lineHeight);
      text.style.columnFill = "auto";
      text.style.height = "9999px";
      // The spare pixels are for rounding, without them the picture can miss its
      // column by a fraction and jump to the next one
      const lowest = picture.offsetTop + picture.offsetHeight + 2;

      for (let lines = Math.ceil(lowest / line); lines < 100; lines++) {
        text.style.height = `${lines * line}px`;
        picture.style.marginTop = `${lines * line - lowest}px`;
        if (text.scrollWidth <= text.clientWidth) break;
      }
      fitQuote(text);
    };

    // In the next frame: resizing things inside the observer is an error
    let frame = 0;
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(layout);
    });
    resize.observe(text.parentElement!);
    resize.observe(picture);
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
    <div className="story story-flow mt-4 pr-2 min-[1200px]:text-justify min-[1200px]:leading-8">
      <div className="story-outside">{figure}</div>
      <div ref={textRef} className="lede">
        <div ref={pictureRef} className="story-inside">
          {figure}
        </div>
        {lead}
        {children}
      </div>
    </div>
  );
};
