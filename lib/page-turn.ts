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

// The paper is cut from "Newspaper" by IENBA, freesound.org/s/658422, and the cup
// from "cup_01" and "cup_02" by Nightflame, freesound.org/s/368614 and 368613.
// All CC0
const SOUNDS = {
  turn: "paper-turn",
  unfold: "paper-unfold",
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
