import {
  Abril_Fatface,
  Ewert,
  JetBrains_Mono as FontMono,
  IM_Fell_Double_Pica_SC,
  Rye,
  Sancreek,
  UnifrakturCook,
  Vast_Shadow,
} from "next/font/google";
import localFont from "next/font/local";

export const fontSerif = localFont({
  src: [
    {
      path: "../public/fonts/baskerville.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-serif",
});

export const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: "500",
});

export const fontSlab = localFont({
  src: [
    {
      path: "../public/fonts/OldNewspaperTypes-ink.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-slab",
});

export const fontGloucester = localFont({
  src: [
    {
      path: "../public/fonts/Gloucester-Font-ink.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-gloucester",
});

export const fontOldEnglish = localFont({
  src: [
    {
      path: "../public/fonts/piston-ink.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-old-english",
});

export const fontSchwachsinn = localFont({
  src: [
    {
      path: "../public/fonts/Schwachsinn3D.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-schwachsinn",
});

export const fontYorktown = localFont({
  src: [
    {
      path: "../public/fonts/Yorktown-ink.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-yorktown",
});

export const fontGothicExtras = localFont({
  src: [
    {
      path: "../public/fonts/GothicExtras_A.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GothicExtras_B.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/GothicExtras_C.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/GothicExtras_D.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/GothicExtras_E.otf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-gothic-extras",
});

// Vintage ads only. Not preloaded, the other pages never use them
export const adShadow = Vast_Shadow({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

export const adWood = Rye({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

export const adFatface = Abril_Fatface({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

export const adGothic = UnifrakturCook({
  subsets: ["latin"],
  weight: "700",
  preload: false,
});

export const adVictorian = Sancreek({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

export const adFell = IM_Fell_Double_Pica_SC({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

export const adCircus = Ewert({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});
