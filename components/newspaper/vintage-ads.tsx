import { cn } from "@/lib/utils";
import {
  adCircus,
  adFatface,
  adFell,
  adGothic,
  adShadow,
  adVictorian,
  adWood,
} from "@/app/fonts";

/* Public domain engravings, only their ink is kept (the paper is transparent):
     ring     Finger-Ring Lore, W. Jones, 1877
     bed      Max und Moritz, W. Busch, 1865
     candle   Pearson Scott Foresman, on Wikimedia Commons
     cat      Rolled lying, sleeping cat, J. Bernard, on Rawpixel
     fan      The Crocker-Wheeler electric fan, 1892
     phone    Scan of an old Spanish book plate, on Flickr
     flight   Le Vingtième Siècle: La Vie Électrique, A. Robida, 1890s */
// The view can be larger than the art, which then leaves room for what moves
const ART = {
  ring: {
    view: [0, 0, 788, 631],
    at: "center",
    label: "Three diamond rings tied by a ribbon",
  },
  bed: {
    view: [0, -70, 869, 491],
    at: "bottom",
    label: "A man in a nightcap, fast asleep",
  },
  fan: {
    view: [0, 0, 960, 632],
    at: "left",
    label: "A large electric fan",
  },
  candle: {
    view: [0, 0, 258, 334],
    at: "center",
    label: "A burning candle",
  },
  cat: {
    view: [0, 0, 720, 408],
    at: "center",
    label: "A cat curled up asleep",
  },
  phone: {
    view: [0, -30, 546, 810],
    at: "bottom",
    label: "A wall telephone with a bell on top",
  },
  flight: {
    view: [0, 0, 899, 655],
    at: "center",
    label: "Passengers riding on flying rockets",
  },
};

// A mask, so that the picture takes the ink of its ad, also on black
const Engraving = ({
  name,
  className,
  children,
}: {
  name: keyof typeof ART;
  className?: string;
  children?: React.ReactNode;
}) => {
  const { view, at, label } = ART[name];
  const mask = `url(/ads/${name}.webp) ${at} / contain no-repeat`;

  return (
    <div
      role="img"
      aria-label={label}
      className={cn("relative", className)}
      style={{ aspectRatio: `${view[2]} / ${view[3]}` }}
    >
      <div
        className="absolute inset-0 bg-current"
        style={{ mask, WebkitMask: mask }}
      />
      {children && (
        <div className="ad-motion">
          <svg viewBox={view.join(" ")} className="size-full">
            {children}
          </svg>
        </div>
      )}
    </div>
  );
};

// On the stone of each ring
const Glints = () =>
  [
    [415, 98],
    [228, 478],
    [575, 490],
  ].map(([x, y], i) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <path
        d="M0-72Q8-8 72 0 8 8 0 72-8 8-72 0-8-8 0-72Z"
        className="ad-glint"
        fill="currentColor"
        stroke="#3f2b1b"
        strokeWidth="10"
        paintOrder="stroke"
        style={{ animationDelay: `${i * 1.6}s` }}
      />
    </g>
  ));

const Snores = () =>
  [
    [548, 36, 44],
    [498, 12, 58],
    [434, -12, 74],
  ].map(([x, y, size], i) => (
    <text
      key={x}
      x={x}
      y={y}
      fontSize={size}
      fontStyle="italic"
      fill="currentColor"
      className="ad-snore"
      style={{ animationDelay: `${i * 0.6}s` }}
    >
      Z
    </text>
  ));

const Breeze = () => (
  <g fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
    {[90, 190, 290, 390, 490].map((y, i) => (
      <path
        key={y}
        d={`M${i % 2 ? 725 : 700} ${y}q35-28 70 0t70 0 70 0`}
        pathLength="100"
        className="ad-breeze"
        style={{ animationDelay: `${(i * 0.7) % 1.9}s` }}
      />
    ))}
  </g>
);

// Around the bell
const Ringing = () => (
  <path
    d="M190 45 125 25M205 5 165-20M385 45 450 25M370 5 410-20"
    className="ad-ringing"
    fill="none"
    stroke="currentColor"
    strokeWidth="10"
    strokeLinecap="round"
  />
);

// Only three ads in a row leave room for more than the main picture
const EXTRA = "hidden shrink-0 min-[1200px]:block min-[1750px]:hidden";

const GoldAd = () => (
  <div className="ad-reversed flex p-1.5">
    <div className="flex w-full flex-col items-center justify-between gap-2 border border-current px-2 py-3 text-center">
      <div>
        <p className={cn(adGothic.className, "text-3xl leading-8")}>
          Honest Jewellers
        </p>
        <p className={cn(adShadow.className, "text-2xl min-[1400px]:text-3xl")}>
          PURE GOLD
        </p>
      </div>
      <Engraving name="ring" className="w-full max-w-40">
        <Glints />
      </Engraving>
      <p className="hyphens-manual text-base leading-5">
        She will say yes before you finish asking.
      </p>
    </div>
  </div>
);

const WINTER_AD = {
  art: "bed",
  quote: "“I have not been up since Tuesday.”",
  top: "Beat the Cold",
  name: "WARM BLANKETS",
  text: "So warm you will not want to get up.",
} as const;

const SUMMER_AD = {
  art: "fan",
  quote: "“I have not left its side since May.”",
  top: "Beat the Heat",
  name: "COLD FANS",
  text: "So cool you will ask for your coat.",
} as const;

// Fans from March to October, blankets from November to February
const seasonalAd = () => {
  const month = new Date().getMonth();
  return month >= 2 && month <= 9 ? SUMMER_AD : WINTER_AD;
};

const SeasonalAd = () => {
  const { art, quote, top, name, text } = seasonalAd();

  return (
    <div className="flex border-[3px] border-current p-1">
      <div className="flex w-full flex-col items-center justify-between border-2 border-dotted border-current px-2 py-2 text-center">
        <p className="text-base leading-5">
          <span className="italic">{quote}</span> — A Customer
        </p>
        <svg
          viewBox="0 0 400 84"
          role="img"
          aria-label={name}
          fill="currentColor"
          className={cn(adWood.className, "w-full max-w-sm")}
        >
          <path id="ad-arch" d="M8 80Q200 24 392 80" fill="none" />
          <text fontSize={art === "bed" ? 38 : 52} textAnchor="middle">
            <textPath href="#ad-arch" startOffset="50%">
              {name}
            </textPath>
          </text>
        </svg>
        <div className="flex w-full items-end justify-evenly">
          {art === "bed" && (
            <Engraving name="candle" className={cn(EXTRA, "w-[12%]")} />
          )}
          <Engraving
            name={art}
            className={art === "bed" ? "w-full max-w-72" : "h-36"}
          >
            {art === "bed" ? <Snores /> : <Breeze />}
          </Engraving>
          <Engraving name="cat" className={cn(EXTRA, "w-[23%]")} />
        </div>
        <p className="mt-1 text-2xl leading-7">{top}</p>
        <p className="text-base leading-5">{text}</p>
      </div>
    </div>
  );
};

const TelephoneAd = () => (
  <div className="ad-diamonds hidden flex-col items-center justify-between gap-1 p-1 text-center min-[900px]:flex">
    <p className={cn(adVictorian.className, "text-2xl leading-8")}>
      Never Miss the Gossip
    </p>
    <Engraving name="phone" className="ad-phone h-44">
      <Ringing />
    </Engraving>
    <p className={cn(adFatface.className, "text-[2.6rem] leading-tight")}>
      TELEPHONES
    </p>
    <p className="text-base leading-5">Hear it all before the neighbours do.</p>
  </div>
);

const FlightsAd = () => (
  <div className="ad-ticket hidden flex-col justify-between min-[900px]:flex min-[1200px]:hidden min-[1750px]:flex">
    <p className={cn(adFell.className, "text-center text-2xl leading-7")}>
      Budget Airways
    </p>
    <p
      className={cn(
        adCircus.className,
        "text-center text-[2.75rem] leading-[3rem]",
      )}
    >
      CHEAP FLIGHTS
    </p>
    <div className="flex flex-1 items-center justify-center gap-3">
      <Engraving name="flight" className="w-3/5 max-w-72 shrink-0" />
      <div className="text-base leading-6">
        <p className="leading-5">
          There by lunch, home by supper. Every ticket includes:
        </p>
        <ul className="mt-2">
          {["A fine breeze", "A grand view", "A hat strap"].map((extra) => (
            <li key={extra} className="flex gap-2 whitespace-nowrap">
              <span>+</span>
              {extra}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

// The first two up to 900px, then two rows of two, three from 1200px, four from 1750px
export const VintageAds = () => (
  <div
    data-press="ads"
    className="ink mt-6 grid grid-cols-1 gap-4 hyphens-manual text-balance font-slab min-[500px]:grid-cols-[2fr_3fr] min-[1200px]:grid-cols-[5.5fr_8fr_5.5fr] min-[1750px]:grid-cols-[5.5fr_8fr_5.5fr_8fr]"
  >
    <GoldAd />
    <SeasonalAd />
    <TelephoneAd />
    <FlightsAd />
  </div>
);
