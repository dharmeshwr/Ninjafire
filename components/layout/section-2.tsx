import Balancer from "react-wrap-balancer";

import { metaData } from "@/config/site";

import { Comic } from "../newspaper/comic";
import { Crossword } from "../newspaper/crossword";
import { Letters } from "../newspaper/letters";
import { Classifieds, Corrections, Obituaries } from "../newspaper/notices";
import { PullQuote } from "../newspaper/pull-quote";
import { Story } from "../newspaper/story";
import { StoryWrap } from "../newspaper/story-wrap";
import TeaOffer from "../newspaper/tea-offer";
import TurnLink from "../newspaper/turn-link";
import { Deck, Figure, Ornament } from "../newspaper/typeset";
import { VintageAds } from "../newspaper/vintage-ads";
import { VideoPaper } from "../ui/paper-video";
import { AnimeBroadcast } from "./anime-list";
import Footer from "./paper-footer";
import { Riddle } from "./riddle";

export default function Section() {
  return (
    <>
      <VintageAds />
      <div data-press="crease" className="crease" />
      <div className="relative grid grid-cols-1 py-4 font-slab text-lg min-[1200px]:grid-cols-3 min-[1550px]:text-xl">
        <div className="ink-each col-span-2 space-y-5">
          <span className="sec-heading block font-gloucester">
            {" "}
            HIS EXTRAORDINARY CREATIONS{" "}
          </span>
          <div>
            <a
              href={"https://revord.app"}
              target="_blank"
              rel="noopener noreferrer"
              className="sec-heading cursor-pointer font-gloucester hover:underline"
            >
              <Balancer>
                REVORD - Make Mind-Blowing and Viral Tutorials Videos
              </Balancer>
            </a>
            <Deck
              lines={[
                "Camera Zooms and Pans of Its Own Accord",
                "Pens and Arrows Drawn Upon the Screen as the Audience Watches",
              ]}
            />
            <StoryWrap
              figure={
                <a
                  href={"https://revord.app"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Figure
                    src="/projects/revord.svg"
                    halftone="/projects/revord-halftone.webp"
                    alt="The round Revord recording menu"
                    width={250}
                    caption="Fig. 1. The Revord dial, by which the whole apparatus is worked."
                    className="figure-circle mr-2 min-[800px]:float-left"
                    imageClassName="shape-circle"
                  />
                </a>
              }
            >
              Revord is a cross-platform app (Windows, Linux, macOS) for
              creators and educators. It simplifies tutorial and demo creation
              with auto-generated zoom/pan effects from mouse movements,
              real-time annotations (pen, arrow), and easy screenshot editing
              (crop, pixelate). He made this project in collobration with one of
              his basement dweller friend
              <a
                href={"https://tarnished.fyi"}
                target="_blank"
                className="mx-1 inline-flex cursor-pointer break-words font-bold hover:underline"
              >
                @Aryan
              </a>
              <PullQuote>Easy screenshot editing</PullQuote>
            </StoryWrap>
          </div>

          <div>
            <a
              data-tea-spot
              href={"https://drapes.cc"}
              target="_blank"
              rel="noopener noreferrer"
              className="sec-heading cursor-pointer font-gloucester hover:underline"
            >
              <Balancer>DRAPES UI- Easy To Use Shaders Backgrounds</Balancer>
            </a>
            <Deck
              lines={[
                "Not a Single Dependency Found",
                "A Fresh Background Promised Every Week",
              ]}
            />
            <Story
              figure={
                <a
                  href={"https://drapes.cc"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Figure
                    src="/projects/drapes.png"
                    halftone="/projects/drapes-halftone.webp"
                    alt="The Drapes UI website with a wobbling ball"
                    width={500}
                    caption="Fig. 2. A lively background, caught holding still for our artist."
                    className="mb-5 mr-2 min-[800px]:float-left"
                  />
                </a>
              }
              lead="Drapes "
            >
              UI offers ready-to-use live backgrounds for your websites, built
              entirely on HTML Canvas with zero dependencies and powered by
              React and Tailwind. It includes a control panel to personalize the
              background according to your theme, and you can easily integrate
              it by simply copying and pasting the code into your codebase.
              Available in both TSX and JSX formats, it delivers a fresh new
              background every week.
              <PullQuote>Zero dependencies</PullQuote>
            </Story>
          </div>

          <Ornament />

          <div>
            <a
              href={"https://github-designer.vercel.app"}
              target="_blank"
              rel="noopener noreferrer"
              className="sec-heading cursor-pointer font-gloucester hover:underline"
            >
              <Balancer>
                GITHUB HEATMAP DESIGNER - Turn Your Heatmap into Pixel Art
              </Balancer>
            </a>
            <Deck
              lines={[
                "Contribution Graph Made to Spell Words",
                "Commits Arrive Exactly When They Are Told To",
              ]}
            />
            <Story
              figure={
                <a
                  href={"https://github.com/dharmeshwr/github-designer"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Figure
                    src="/projects/designer.png"
                    halftone="/projects/designer-halftone.webp"
                    alt="A contribution graph that spells the word splendid"
                    width={500}
                    caption="Fig. 3. A year of honest work, arranged for effect."
                    className="mr-2 min-[800px]:float-left"
                  />
                </a>
              }
              lead="GitHub "
            >
              Heatmap Designer helps you to personalize their GitHub
              contribution graphs with creative patterns, messages, or pixel
              art. Built for fun and profile enhancement, it lets users
              visualize and edit their contributions heatmap, applying changes
              by automatically generating repositories and timed commits.
              <PullQuote>Built for fun</PullQuote>
            </Story>
          </div>

          <div className="relative mr-2 pt-5 min-[600px]:text-lg min-[1000px]:text-xl">
            <AnimeBroadcast />
          </div>

          <Comic />

          <Classifieds />

          <div data-press-off="classifieds" className="min-[1200px]:leading-8">
            If you want to contact him, You can find him on
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={metaData.links.twitter}
              className="mx-1 inline-block cursor-pointer font-bold"
            >
              [Twitter]
            </a>
            ,
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={metaData.links.github}
              className="mx-1 inline-block cursor-pointer font-bold"
            >
              [GitHub]
            </a>
            ,
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={metaData.links.linkedin}
              className="mx-1 inline-block cursor-pointer font-bold"
            >
              [LinkedIn]
            </a>
            or
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={metaData.links.email}
              className="mx-1 inline-block cursor-pointer font-bold"
            >
              [dharmeshwr@gmail.com]
            </a>
            and for a complete summary, here is the
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={"/resume"}
              className="mx-1 inline-block cursor-pointer font-bold"
            >
              [Resume]
            </a>
          </div>
          <div className="mr-2 hidden gap-3 min-[1550px]:flex">
            <Riddle />
          </div>

          <TurnLink href={"/projects"}>
            <Balancer>
              <span
                className="mt-5 inline-block w-full font-gloucester min-[1200px]:hidden"
                style={{
                  fontSize: "clamp(2rem, 4.9vw, 4rem)",
                  lineHeight: "clamp(2rem, 4.9vw, 4rem)",
                }}
              >
                READ MORE ABOUT NINJAFIRE&apos;S CREATIONS IN THE NEXT PAGE
              </span>
              <span
                className="mt-5 inline-block w-full font-gloucester max-[1200px]:hidden"
                style={{
                  fontSize: "clamp(1rem, 3vw, 4rem)",
                  lineHeight: "clamp(1rem, 3vw, 4rem)",
                }}
              >
                READ MORE ABOUT NINJAFIRE&apos;S CREATIONS IN THE NEXT PAGE
              </span>
            </Balancer>
          </TurnLink>

          <div className="max-[1200px]:hidden">
            <Footer />
          </div>
        </div>

        <div className="col-span-1 border-black pl-2 max-[1200px]:mt-6 min-[1200px]:border-l">
          <div>
            <span className="ink sec-heading block font-gloucester">
              {" "}
              HIS GENERATIVE ARTS{" "}
            </span>
            <div className="relative">
              <div className="ink mb-2">
                The man takes great joy in making procedural generation, here
                are some of his best fabrications.
              </div>
              <div className="grid gap-1 max-[1200px]:grid-cols-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 min-[1200px]:space-y-1">
                <VideoPaper src={"/arts/perlin6.mp4"} href={"/arts/6"} />
                <VideoPaper src={"/arts/perlin5.mp4"} href={"/arts/5"} />
                <VideoPaper src={"/arts/perlin4.mp4"} href={"/arts/4"} />
                <VideoPaper src={"/arts/perlin3.mp4"} href={"/arts/3"} />
              </div>

              <div className="hidden max-[1200px]:block">
                <Footer />
              </div>
              <div className="flex justify-center pt-4 font-gothic text-7xl font-extrabold leading-6 text-black/90 mix-blend-multiply">
                w{" "}
              </div>

              <div className="mr-2 flex gap-3 min-[1550px]:hidden">
                <Riddle />
              </div>

              <div className="ink mt-8 space-y-8 min-[1200px]:pr-2">
                <Corrections />
                <Obituaries />
                <Letters />
                <Crossword />
              </div>
            </div>
          </div>
        </div>

        {/* Last, so that the text is under it and can get wet */}
        <TeaOffer />
      </div>
    </>
  );
}
