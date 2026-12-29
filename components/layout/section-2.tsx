import Balancer from "react-wrap-balancer";

import { metaData } from "@/config/site";

import Fold from "../newspaper/fold";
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
      <Fold>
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
                (crop, pixelate). He made this project in collobration with one
                of his basement dweller friend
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
                React and Tailwind. It includes a control panel to personalize
                the background according to your theme, and you can easily
                integrate it by simply copying and pasting the code into your
                codebase. Available in both TSX and JSX formats, it delivers a
                fresh new background every week.
                <PullQuote>Zero dependencies</PullQuote>
              </Story>
            </div>

            <Ornament />

            <div>
              <span className="sec-heading font-gloucester">
                <Balancer>
                  BINANCE P2P DESK - Prices Kept Sharp While the Trader Sleeps
                </Balancer>
              </span>
              <Deck
                lines={[
                  "Rival Prices Watched and Answered Without Delay",
                  "Every Advertisement Governed From a Single Desk",
                ]}
              />
              <Story
                figure={
                  <Figure
                    src="/projects/binance.webp"
                    halftone="/projects/binance-halftone.webp"
                    alt="The dashboard with a grid of ads and their prices"
                    width={500}
                    caption="Fig. 3. The trading desk, with every price in its place."
                    className="mr-2 min-[800px]:float-left"
                  />
                }
                lead="Binance "
              >
                P2P Desk is a repricing bot and the dashboard that runs it, made
                for a trader who buys and sells crypto on Binance P2P. The bot
                watches competing ads and moves the trader&apos;s own prices to
                match a strategy set for each ad. From the dashboard the trader
                can run, pause or stop the bot, rehearse a strategy without
                touching real prices, set a price by hand, and chat with
                customers, with automatic replies for the usual questions. It is
                written in TypeScript, with React in front and Hono behind. The
                code is private.
                <PullQuote>Run, pause or stop</PullQuote>
              </Story>
            </div>

            <div className="relative mr-2 pt-5 min-[600px]:text-lg min-[1000px]:text-xl">
              <AnimeBroadcast />
            </div>

            <Classifieds />

            <div
              data-press-off="classifieds"
              className="min-[1200px]:leading-8"
            >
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
                </div>
              </div>
            </div>
          </div>

          {/* Last, so that the text is under it and can get wet */}
          <TeaOffer />
        </div>
      </Fold>
      <div className="turn-table">
        <TurnLink
          href="/2"
          className="fold-scrap outline-offset-4 outline-[#e6d5aa]"
        >
          <span className="ink block px-12 py-6 text-center font-slab text-2xl italic leading-none">
            Turn the page to read on
          </span>
        </TurnLink>
      </div>
    </>
  );
}
