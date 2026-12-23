const ROLL_SIZE = 110;

// Home page intro: a rolled-up newspaper is thrown in, bounces, then unrolls down the
// screen. It uncovers the real page, so nothing jumps when it ends.
// Returns a function that ends it early.
export function playIntro(page: HTMLElement) {
  const sheet = page.querySelector<HTMLElement>(".sheet");
  if (!sheet || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return () => {};

  const root = document.documentElement;
  const top = window.scrollY; // a refresh can start in the middle of the page
  const view = window.innerHeight;
  const { left, width } = sheet.getBoundingClientRect();

  // Two elements, one animation each: the roll moves down the page, the paper in it is
  // thrown. iPhones can drop one of two transform animations on the same element
  const roll = document.createElement("div");
  const paper = document.createElement("div");
  Object.assign(roll.style, {
    position: "fixed",
    zIndex: "40",
    pointerEvents: "none",
    left: `${left}px`,
    top: `${-ROLL_SIZE / 2}px`,
    width: `${width}px`,
    height: `${ROLL_SIZE}px`,
  });
  Object.assign(paper.style, {
    height: "100%",
    borderRadius: "10px / 50%",
    background: `linear-gradient(rgb(30 16 6 / 0.55), transparent 30%, rgb(255 250 235 / 0.25) 42%, transparent 58%, rgb(30 16 6 / 0.75)), url("/background/page-body.webp") center / 108% auto`,
    boxShadow: "0 14px 24px rgb(0 0 0 / 0.45)",
  });
  roll.append(paper);
  document.body.append(roll);
  root.style.overflow = "hidden";

  const at = (x: number, y: number, turn: number, scale = 0.5) =>
    `translate(${x * width}px, ${y * view}px) rotate(${turn}deg) scale(${scale})`;

  // Hides the page below a height on screen. Measured from the top only, because the
  // page can still grow while late content comes in
  const cut = (y: number) =>
    `polygon(0 ${top}px, 100% ${top}px, 100% ${top + y}px, 0 ${top + y}px)`;

  const unroll = {
    duration: 1000,
    delay: 1550,
    easing: "cubic-bezier(0.45, 0, 0.3, 1)",
  };
  const end = view + ROLL_SIZE;

  const animations = [
    paper.animate(
      [
        { transform: at(0.9, -0.4, 400), easing: "ease-in" },
        { transform: at(0.05, 0.65, 8), offset: 0.38, easing: "ease-out" },
        { transform: at(0, 0.48, -9), offset: 0.52, easing: "ease-in" },
        { transform: at(0, 0.65, 0), offset: 0.66 },
        { transform: at(0, 0.65, 0), offset: 0.72, easing: "ease-in-out" },
        { transform: at(0, 0, 0, 1) },
      ],
      { duration: 1300, delay: 250, fill: "both" },
    ),
    // The roll gets thinner as it lets go of paper, and the page is cut at its middle
    roll.animate(
      [
        { transform: "translateY(0) scaleY(1)" },
        { transform: `translateY(${end}px) scaleY(0.4)` },
      ],
      { ...unroll, fill: "forwards" },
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

  // Wait for the first paint, or a slow phone misses the throw while it draws the page
  animations.forEach((animation) => animation.pause());
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() =>
      animations.forEach((animation) => animation.play()),
    );
  });

  const stop = () => {
    cancelAnimationFrame(frame);
    animations.forEach((animation) => animation.cancel());
    roll.remove();
    root.style.overflow = "";
  };

  // Rejects when stopped early, which has already cleaned up
  Promise.all(animations.map((animation) => animation.finished)).then(
    stop,
    () => {},
  );

  return stop;
}
