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
    crossword: "Crossword",
    comic: "Comic strip",
  },
  Paper: {
    crease: "Fold crease",
    tea: "Tea ring",
    stamp: "New edition stamp",
    pageturn: "Page turn",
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
  "rules decks ornaments quotes captions classifieds corrections obituaries letters crossword comic";

// Runs before paint, so switched off features never flash
export const PRESS_SCRIPT = `try{document.documentElement.dataset.off=localStorage.getItem("${PRESS_KEY}")??"${PRESS_OFF}"}catch{}`;
