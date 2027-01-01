// TEMPORARY: every newspaper detail that the press switcher can turn on and off.
// <html data-off="crease stamp"> lists what is off, everything else is on.
//   data-press="id"      shows only while the feature is on
//   data-press-off="id"  shows only while it is off (what it replaced)
export const PRESS_KEY = "newspaper-off";

export const PRESS_FEATURES = {
  Typesetting: {
    columns: "Narrow columns",
    rules: "Column rules",
    dropcaps: "Drop caps",
    hyphens: "Hyphenation",
    bylines: "Bylines",
    decks: "Stacked headlines",
    ornaments: "Ornamental dividers",
    quotes: "Pull quotes",
  },
  Pictures: {
    halftone: "Halftone dots",
    captions: "Captions",
    edges: "Rough edges (arts)",
  },
  Content: {
    classifieds: "Classifieds",
    ads: "Vintage ads",
    corrections: "Corrections",
    obituaries: "Obituaries",
    letters: "Letters to the editor",
    maze: "Maze",
    comic: "Comic strip",
    github: "Year in code",
  },
  Paper: {
    crease: "Fold crease",
    tea: "Tea ring",
    stamp: "New edition stamp",
  },
  Fixes: {
    arrows: "Old stock figures",
    mono: "One ink only (anime)",
    issue: "Real issue number",
    weather: "Almanac weather",
    notfound: "Newspaper 404",
    blogs: "Newspaper blogs",
  },
};

export const PRESS_IDS = Object.values(PRESS_FEATURES).flatMap((group) =>
  Object.keys(group),
);

export const PRESS_CSS = PRESS_IDS.map(
  (id) =>
    `html[data-off~="${id}"] [data-press="${id}"],html:not([data-off~="${id}"]) [data-press-off="${id}"]{display:none!important}`,
).join("");

// What visitors do not get, and where the press switcher starts
export const PRESS_OFF =
  "rules decks ornaments quotes captions classifieds corrections obituaries";

// Only one of each is on: <html data-jump="line" data-flip="swing">
export const PRESS_CHOICES = {
  jump: {
    label: "Way to page 2",
    options: {
      line: "Printed line",
      corner: "Lifted corner",
      sheet: "No link, just scroll",
      scrap: "Torn scrap (old)",
    },
  },
  flip: {
    label: "Page turn",
    options: {
      slide: "Slide away",
      curl: "Page curl",
      instant: "None, with sound",
      silent: "None, silent",
      swing: "Swing (old)",
    },
  },
};
export type PressChoice = keyof typeof PRESS_CHOICES;

// What visitors get
export const PRESS_CHOSEN = { "data-jump": "line", "data-flip": "swing" };

export const choiceKey = (choice: string) => `newspaper-${choice}`;

// Runs before paint, so switched off features never flash
export const PRESS_SCRIPT = `try{const d=document.documentElement.dataset;d.off=localStorage.getItem("${PRESS_KEY}")??"${PRESS_OFF}";${Object.keys(
  PRESS_CHOICES,
)
  .map((id) => `d.${id}=localStorage.getItem("${choiceKey(id)}")??d.${id};`)
  .join("")}}catch{}`;
