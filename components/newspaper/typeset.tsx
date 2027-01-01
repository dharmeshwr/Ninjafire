import Image from "next/image";
import { differenceInCalendarDays, format } from "date-fns";

import { cn } from "@/lib/utils";

const FIRST_ISSUE = new Date(2025, 0, 12);
const VOLUMES = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export const getIssue = () => {
  const today = new Date();
  const year = today.getFullYear() - FIRST_ISSUE.getFullYear();
  return {
    volume: VOLUMES[year] ?? String(year + 1),
    number: differenceInCalendarDays(today, FIRST_ISSUE) + 1,
  };
};

export const Byline = ({ children }: React.PropsWithChildren) => (
  <p
    data-press="bylines"
    className="mb-2 text-center text-sm uppercase tracking-wide"
  >
    {children}
  </p>
);

export const Deck = ({ lines }: { lines: string[] }) => (
  <div data-press="decks" className="py-2 text-center font-slab">
    {lines.map((line, index) => (
      <p
        key={line}
        className={cn("deck-line leading-snug", index === 0 && "text-[1.2em]")}
      >
        {line}
      </p>
    ))}
  </div>
);

export const Ornament = () => (
  <div data-press="ornaments" className="ornament" aria-hidden="true">
    <span />
  </div>
);

type FigureProps = {
  src: string;
  halftone: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  className?: string;
  imageClassName?: string;
};

export const Figure = ({
  src,
  halftone,
  alt,
  width,
  height,
  caption,
  className,
  imageClassName,
}: FigureProps) => (
  <figure className={className} style={{ maxWidth: width }}>
    <Image
      data-press-off="halftone"
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={cn("mix-blend-multiply grayscale", imageClassName)}
    />
    {/* Dots are baked in at print size, resizing them again would smear them */}
    <Image
      data-press="halftone"
      unoptimized
      src={halftone}
      alt={alt}
      width={width}
      height={height}
      className={cn("mix-blend-multiply", imageClassName)}
    />
    <figcaption
      data-press="captions"
      className="pt-1 text-center text-sm leading-snug"
    >
      {caption}
    </figcaption>
  </figure>
);

export const RunningHead = ({ title }: { title: string }) => (
  <div className="ink pt-8 text-sm">
    <div className="flex w-full items-center justify-between px-6 text-center font-slab uppercase max-[800px]:flex-col">
      <div>***</div>
      <div>{title}</div>
      <div>
        UNDEFINED CHRONICLE, {format(new Date(), "EEEE, MMM dd, yyyy")}.
      </div>
      <div>***</div>
    </div>
    <hr className="my-0.5 w-full" />
    <hr className="my-0.5 w-full" />
  </div>
);
