// Tells the page turn in newspaper.css where the paper is in the window, so the
// table around it stays still. Measured from each side, negative when it is outside
export const measurePaper = () => {
  const rect = document.querySelector(".sheet")?.getBoundingClientRect();
  if (!rect) return;

  const { style } = document.documentElement;
  style.setProperty("--paper-left", `${rect.left}px`);
  style.setProperty("--paper-right", `${window.innerWidth - rect.right}px`);
  style.setProperty("--paper-bottom", `${window.innerHeight - rect.bottom}px`);
};

// Whether the page just changes, with no paper moving
export const skipsTurn = () =>
  ["instant", "silent"].includes(document.documentElement.dataset.flip!) ||
  !("startViewTransition" in document) ||
  matchMedia("(prefers-reduced-motion: reduce)").matches;

// Shows the next page under this one, or the earlier page over it when going back.
// Resolves when the paper starts to move
export const turnPage = async (
  show: () => void | Promise<void>,
  back: boolean,
) => {
  const root = document.documentElement;
  if (back) root.dataset.turn = "back";
  else measurePaper();

  let curl: HTMLElement | undefined;
  const transition = document.startViewTransition(async () => {
    await show();
    // Turning back moves the page that just came in, not the one that was open
    if (back) measurePaper();
    if (root.dataset.flip === "curl") curl = addCurl();
  });
  transition.updateCallbackDone.catch(() => {});
  transition.finished
    .catch(() => {})
    .finally(() => {
      delete root.dataset.turn;
      curl?.remove();
    });
  await transition.ready;
  if (curl) playCurl(curl, back);
};

// The back of the folded paper. See "Page curl" in newspaper.css
const addCurl = () => {
  const curl = document.createElement("div");
  curl.className = "page-curl";
  curl.ariaHidden = "true";
  curl.innerHTML =
    '<i class="curl-cast"></i><div class="curl-flap"><i class="curl-shade"></i></div>';
  document.body.append(curl);
  return curl;
};

// Folds the page along a slanted line that moves from its bottom right corner to
// the top left one of the window. The paper past the line is cut off, and its
// mirror image is drawn on the other side of the line, as the back of the paper
const playCurl = (curl: HTMLElement, back: boolean) => {
  const angle = 0.35;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const { innerWidth: width, innerHeight: height } = window;
  const paper = document.documentElement.style;
  const left = parseFloat(paper.getPropertyValue("--paper-left"));
  const right = width - parseFloat(paper.getPropertyValue("--paper-right"));
  const far = 4 * (width + height);

  // The half of the window before (-1) or past (1) the line
  const half = (line: number, side: 1 | -1, offset = 0) => {
    const corners = [
      [0, 1],
      [0, -1],
      [side, -1],
      [side, 1],
    ].map(([across, along]) => {
      const x = (line + across * far) * cos - along * far * sin - offset;
      const y = (line + across * far) * sin + along * far * cos;
      return `${x}px ${y}px`;
    });
    return `polygon(${corners.join(",")})`;
  };
  const mirror = `matrix(${1 - 2 * cos * cos}, ${-2 * sin * cos}, ${-2 * sin * cos}, ${1 - 2 * sin * sin}, 0, 0)`;

  const lines = [right * cos + height * sin, 0];
  const timing: KeyframeAnimationOptions = {
    duration: 800,
    easing: "cubic-bezier(0.45, 0, 0.4, 1)",
    direction: back ? "reverse" : "normal",
    fill: "both",
  };

  document.documentElement.animate(
    lines.map((line) => ({ clipPath: half(line, -1) })),
    {
      ...timing,
      pseudoElement: `::view-transition-${back ? "new" : "old"}(root)`,
    },
  );
  curl.querySelector(".curl-flap")!.animate(
    lines.map((line) => ({
      transform: `translate(${2 * line * cos}px, ${2 * line * sin}px) ${mirror}`,
      clipPath: half(line, 1, left),
    })),
    timing,
  );
  curl.querySelectorAll("i").forEach((shadow) =>
    shadow.animate(
      lines.map((line) => ({
        transform: `rotate(${angle}rad) translateX(${line}px)`,
      })),
      timing,
    ),
  );
};

// The paper is cut from "Newspaper" by IENBA, freesound.org/s/658422, and the cup
// from "cup_01" and "cup_02" by Nightflame, freesound.org/s/368614 and 368613.
// All CC0
const SOUNDS = {
  turn: "paper-turn",
  serve: "cup-serve",
  move: "cup-move",
};
type PaperSound = keyof typeof SOUNDS;

const files: Partial<Record<PaperSound, Promise<ArrayBuffer>>> = {};
let context: AudioContext | undefined;

// Call it ahead, so that the sound can start together with the paper
export const loadPaperSound = (name: PaperSound) => {
  files[name] ??= fetch(`/sounds/${SOUNDS[name]}.wav`).then((file) =>
    file.arrayBuffer(),
  );
  files[name].catch(() => delete files[name]); // the next call tries again
  return files[name];
};

// Call it during the click, or browsers refuse the sound. It gets ready at once
// and then waits for the start. An <audio> element would lag behind the paper
export const playPaperSound = async (
  name: PaperSound,
  start?: Promise<void>,
) => {
  try {
    context ??= new AudioContext();
    context.resume();
    const file = await loadPaperSound(name);
    // A copy, as decoding empties the one it gets
    const buffer = await context.decodeAudioData(file.slice(0));
    await start;
    startSound(context, buffer);
  } catch {} // the paper also turns without a sound
};

const startSound = (
  context: AudioContext,
  buffer: AudioBuffer,
  offset?: number,
) => {
  const source = new AudioBufferSourceNode(context, { buffer });
  source
    .connect(new GainNode(context, { gain: 0.5 }))
    .connect(context.destination);
  source.start(0, offset);
  return source;
};

// For the intro. Each file is mixed to the times of its animation: the roll in
// intro.ts and the stamp in newspaper.css. Browsers mostly refuse them, as nobody
// has clicked yet: then they stay silent, or join in where the animation is.
// Roll: "journal drop on floor" by cidchili, freesound.org/s/51739, and "Unrolling
// a paper map" by Lewooz, freesound.org/s/580586. Stamp: "Office stamp" by whammy,
// freesound.org/s/514486. All CC0
export const playIntroSound = (
  name: "paper-roll" | "stamp",
  elapsed: () => number, // in seconds
) => {
  let source: AudioBufferSourceNode | undefined;
  let stopped = false;

  const play = async () => {
    context ??= new AudioContext();
    await context.resume(); // waits until the browser allows it
    if (stopped) return;
    const file = await fetch(`/sounds/${name}.m4a`);
    const buffer = await context.decodeAudioData(await file.arrayBuffer());
    if (!stopped) source = startSound(context, buffer, elapsed());
  };
  play().catch(() => {});

  return () => {
    stopped = true;
    source?.stop();
  };
};
