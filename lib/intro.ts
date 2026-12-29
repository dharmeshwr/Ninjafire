import { playIntroSound } from "./page-turn";

// Sent to the window when the roll is thrown in. Its detail is a function that
// tells how far down the screen the page is uncovered
export const INTRO_START = "intro-start";

// Sent to the window once the paper has fully unrolled
export const INTRO_END = "intro-end";

const ROLL_SIZE = 110;
const TURN = ROLL_SIZE * 6;

const STORIES = [
  [
    "A NEW FORCE EMERGES",
    "Whispers are circulating about an unusual individual, known across the internet as Ninjafire. He is currently in his early twenties and has been completely obsessed with computers from an early age.",
  ],
  [
    "THE MAN IS UNSTOPPABLE",
    "He builds beautiful, unique and fast websites, and can even make desktop apps that work on Windows, Mac and Linux. Pretty much anything he builds ends up looking and working super clean.",
  ],
  [
    "HIS GENERATIVE ARTS",
    "The man takes great joy in making procedural generation. Witnesses report that the shapes move by themselves, and that nobody in the town has been able to look away since Tuesday.",
  ],
  ["WEATHER", "Cloudy and cool with light winds and scattered showers likely."],
  [
    "TEA RUNS SHORT",
    "Residents are asked to hang about a moment while a fresh pot is made.",
  ],
];

export function playIntro(page: HTMLElement) {
  const sheet = page.querySelector<HTMLElement>(".sheet");
  if (!sheet || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return () => {};

  const root = document.documentElement;
  // Always unrolls from the top. A refresh would go back to where the page was,
  // in some browsers only after this has started
  history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  const view = window.innerHeight;
  const { left, width } = sheet.getBoundingClientRect();

  const stage = document.createElement("div");
  const roll = document.createElement("div");
  const paper = document.createElement("div");
  const print = document.createElement("div");
  const shade = document.createElement("div");
  Object.assign(stage.style, {
    position: "absolute",
    zIndex: "40",
    pointerEvents: "none",
    overflow: "hidden",
    top: "0",
    left: "0",
    width: "100%",
    height: `${view + ROLL_SIZE * 3}px`,
  });
  Object.assign(roll.style, {
    position: "absolute",
    left: `${left}px`,
    top: `${-ROLL_SIZE / 2}px`,
    width: `${width}px`,
    height: `${ROLL_SIZE}px`,
  });
  Object.assign(paper.style, {
    position: "relative",
    overflow: "hidden",
    height: "100%",
    borderRadius: "6px / 50%",
    boxShadow: "0 14px 24px rgb(0 0 0 / 0.45)",
  });
  Object.assign(print.style, {
    position: "absolute",
    inset: "auto 0 0",
    height: `${TURN + ROLL_SIZE}px`,
    padding: "0 20px",
    overflow: "hidden",
    columns: "170px",
    columnGap: "18px",
    columnFill: "auto",
    columnRule: "1px solid rgb(38 22 10 / 0.35)",
    font: "11px/13px var(--font-serif)",
    textAlign: "justify",
    color: "rgb(38 22 10 / 0.8)",
    background: `url("/background/page-body.webp") center / 108% auto`,
  });
  Object.assign(shade.style, {
    position: "absolute",
    inset: "0",
    background:
      "linear-gradient(transparent 71%, rgb(30 16 6 / 0.5) 72%, rgb(255 250 235 / 0.3) 73.5%, transparent 77%, transparent 83%, rgb(30 16 6 / 0.45) 84%, rgb(255 250 235 / 0.15) 85.5%, transparent 89%), linear-gradient(rgb(30 16 6 / 0.45), rgb(30 16 6 / 0.12) 22%, transparent 45%, rgb(30 16 6 / 0.1) 62%, rgb(30 16 6 / 0.65))",
  });

  for (let i = 0; i < 70; i++) {
    const [title, story] = STORIES[i % STORIES.length];
    const headline = document.createElement("div");
    headline.style.font = `${20 + (i % 4) * 5}px/1.1 var(--font-gloucester)`;
    headline.style.margin = "8px 0 4px";
    headline.style.textAlign = "center";
    headline.textContent = title;
    print.append(headline, story);
  }

  stage.ariaHidden = "true";
  paper.append(print, shade);
  roll.append(paper);
  stage.append(roll);
  document.body.append(stage);
  root.style.overflow = "hidden";

  const side = Math.max(width * 0.05, (width - 540) / 2);
  const short = `inset(0 ${side}px round 6px / 50%)`;
  const full = "inset(-40px round 6px / 50%)"; // leaves room for the shadow

  const at = (x: number, y: number, turn: number, scaleX = 0.8, scaleY = 0.8) =>
    `translate(${x * width}px, ${y * view}px) rotate(${turn}deg) scale(${scaleX}, ${scaleY})`;

  const cut = (y: number) => `polygon(0 0, 100% 0, 100% ${y}px, 0 ${y}px)`;

  const unroll = {
    duration: 1000,
    delay: 1550,
    easing: "cubic-bezier(0.45, 0, 0.3, 1)",
  };
  const end = view + ROLL_SIZE * 2; // past the strip behind Safari's bottom bar

  const animations = [
    paper.animate(
      [
        {
          transform: at(0.9, -0.4, 400),
          clipPath: short,
          easing: "ease-in",
        },
        { transform: at(0.05, 0.65, 8), offset: 0.36, easing: "ease-out" },
        // Paper gives a little when it lands
        { transform: at(0.04, 0.66, 5, 0.84, 0.62), offset: 0.41 },
        { transform: at(0, 0.5, -9), offset: 0.54, easing: "ease-in" },
        { transform: at(0, 0.65, 0), offset: 0.66 },
        { transform: at(0, 0.655, 0, 0.82, 0.72), offset: 0.69 },
        {
          transform: at(0, 0.65, 0),
          clipPath: short,
          offset: 0.73,
          easing: "ease-in-out",
        },
        { transform: at(0, 0, 0, 1, 1), clipPath: full },
      ],
      { duration: 1300, delay: 250, fill: "both" },
    ),
    roll.animate(
      [
        { transform: "translateY(0) scaleY(1)" },
        { transform: `translateY(${end}px) scaleY(0.4)` },
      ],
      { ...unroll, fill: "forwards" },
    ),
    print.animate(
      [{ transform: "translateY(0)" }, { transform: `translateY(${TURN}px)` }],
      { ...unroll, fill: "both" },
    ),
    page.animate([{ clipPath: cut(0) }, { clipPath: cut(end) }], {
      ...unroll,
      fill: "both",
    }),
    // Without a layer of its own, Chromium leaves out the paper on tall phone pages
    page.animate(
      [{ transform: "translateZ(0)" }, { transform: "translateZ(0)" }],
      { fill: "both" },
    ),
  ];

  animations.forEach((animation) => animation.pause());
  let stopSound: (() => void) | undefined;
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => {
      animations.forEach((animation) => animation.play());
      stopSound = playIntroSound(
        "paper-roll",
        () => Number(animations[0].currentTime) / 1000,
      );
    });
  });

  const uncovered = () => {
    const { top, height } = roll.getBoundingClientRect();
    return top + height / 2;
  };
  window.dispatchEvent(new CustomEvent(INTRO_START, { detail: uncovered }));

  const stop = () => {
    cancelAnimationFrame(frame);
    stopSound?.();
    animations.forEach((animation) => animation.cancel());
    stage.remove();
    root.style.overflow = "";
    history.scrollRestoration = "auto";
  };

  Promise.all(animations.map((animation) => animation.finished)).then(
    () => {
      stop();
      window.dispatchEvent(new Event(INTRO_END));
    },
    () => {},
  );

  return stop;
}
