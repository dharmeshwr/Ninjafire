import Image from "next/image";

// "Mutt and Jeff" by Bud Fisher, 30 September 1926, from Wikimedia Commons, public
// domain. Cut into its panels, with the paper taken out so only the ink is left
const PANELS = [
  {
    width: 509,
    alt: "A doorman stops Mutt: “I'm telling you that unless you've got an admission card you can't come in to the Lenglen banquet!” “Don't argue with me! Stand aside!”",
  },
  {
    width: 486,
    alt: "Mutt lies on the pavement, kicked out: “Beat it! Scat!”",
  },
  {
    width: 499,
    alt: "Mutt is back at the door: “What? Again?” “Yes! I want to get in that banquet hall! Stand aside, man!”",
  },
  {
    width: 478,
    alt: "Mutt lies on the pavement once more: “You bum!!”",
  },
  {
    width: 437,
    alt: "Mutt picks up his hat while the doormen laugh: “I know what's wrong! You guys don't want me in there.”",
  },
];

// In one row the columns are as wide as the panels, which makes them equally tall
export const Comic = () => (
  <div
    data-press="comic"
    className="ink grid items-start gap-2 border-t border-black pt-4 font-slab min-[600px]:grid-cols-3 min-[1200px]:grid-cols-[509fr_486fr_499fr_478fr_437fr]"
  >
    <div className="min-[1200px]:col-span-full min-[1200px]:flex min-[1200px]:items-baseline min-[1200px]:justify-between">
      <h2 className="sec-heading font-gloucester uppercase">Mutt and Jeff</h2>
      <p>By Bud Fisher, 1926</p>
    </div>
    {PANELS.map(({ width, alt }, index) => (
      <Image
        key={index}
        unoptimized
        src={`/comic/${index + 1}.webp`}
        alt={alt}
        width={width}
        height={714}
        className="h-auto w-full border-2 border-black"
      />
    ))}
  </div>
);
