import Balancer from "react-wrap-balancer";

import Paper from "@/components/layout/paper";
import { Comic } from "@/components/newspaper/comic";
import { Letters } from "@/components/newspaper/letters";
import { Maze } from "@/components/newspaper/maze";
import { PullQuote } from "@/components/newspaper/pull-quote";
import { Story } from "@/components/newspaper/story";
import TurnLink from "@/components/newspaper/turn-link";
import { Figure, RunningHead } from "@/components/newspaper/typeset";
import { YearInCode } from "@/components/newspaper/year-in-code";

export default function Page() {
  return (
    <>
      <Paper />
      {/* Clipped, so the shade above the crease stays on this page */}
      <div className="mx-auto max-w-[1900px] overflow-clip px-4 pb-10 text-black/80">
        <RunningHead title="Page 2" />
        <div className="grid grid-cols-1 gap-y-8 py-4 font-slab text-lg min-[1200px]:grid-cols-3 min-[1550px]:text-xl">
          <div className="ink-each flex flex-col gap-8 min-[1200px]:col-span-2 min-[1200px]:pr-2">
            <div>
              <h2 className="sec-heading mb-5 font-gloucester">
                MORE OF HIS CREATIONS
              </h2>
              <a
                href="https://www.rajtravels.net.in"
                target="_blank"
                rel="noopener noreferrer"
                className="sec-heading cursor-pointer font-gloucester hover:underline"
              >
                <Balancer>
                  RAJ TRAVELS - Tours Across India, Sold From a Desk in Jaipur
                </Balancer>
              </a>
              <Story
                figure={
                  <a
                    href="https://www.rajtravels.net.in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Figure
                      src="/projects/raj-travels.webp"
                      halftone="/projects/raj-travels-halftone.webp"
                      alt="The Raj Travels website with a fort in Rajasthan"
                      width={500}
                      height={258}
                      caption="Fig. 4. Rajasthan, as seen without leaving home."
                      className="mr-2 min-[800px]:float-left"
                    />
                  </a>
                }
                lead="Raj "
              >
                Travels is a tour agency in Jaipur, and he designed and built
                its website alone. Visitors can search the tours by place,
                budget and type, read what each day of a trip holds, or plan one
                of their own from scratch. The agency&apos;s cars, tempo
                travellers and buses have a page to themselves, next to the
                gallery and the reviews. Those who would rather talk can call,
                write on WhatsApp, or ask to be rung back.
                <PullQuote>Planned from scratch</PullQuote>
              </Story>
            </div>

            <div>
              <a
                href="https://www.rachanaedge.com"
                target="_blank"
                rel="noopener noreferrer"
                className="sec-heading cursor-pointer font-gloucester hover:underline"
              >
                <Balancer>
                  CODEEDGE RACHANA - A Software House Gets Its Front Door
                </Balancer>
              </a>
              <Story
                figure={
                  <a
                    href="https://www.rachanaedge.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Figure
                      src="/projects/codeedge-rachana.webp"
                      halftone="/projects/codeedge-rachana-halftone.webp"
                      alt="The CodeEdge Rachana website with a branching plant"
                      width={500}
                      height={258}
                      caption="Fig. 5. The front door, with a plant beside it."
                      className="mr-2 min-[800px]:float-left"
                    />
                  </a>
                }
                lead="CodeEdge "
              >
                Rachana Ventures is a software company in Haryana, and he
                designed and built its website alone. The site presents the firm
                like a technical manual, with numbered sections and an index of
                its services, from web and mobile apps to cloud and security.
                Other pages tell who runs the company, what it stands for, and
                how to start a project with it.
                <PullQuote>Like a technical manual</PullQuote>
              </Story>
            </div>

            <div>
              <a
                href="https://www.novablacketechprivatelimited.com"
                target="_blank"
                rel="noopener noreferrer"
                className="sec-heading cursor-pointer font-gloucester hover:underline"
              >
                <Balancer>
                  NOVABLACK E-TECH - Services Set Out Plainly, Prices and All
                </Balancer>
              </a>
              <Story
                figure={
                  <a
                    href="https://www.novablacketechprivatelimited.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Figure
                      src="/projects/novablack.webp"
                      halftone="/projects/novablack-halftone.webp"
                      alt="The NovaBlack website with a band of light"
                      width={500}
                      height={258}
                      caption="Fig. 6. A rainbow, printed in the only ink we had."
                      className="mr-2 min-[800px]:float-left"
                    />
                  </a>
                }
                lead="NovaBlack "
              >
                E-Tech is an IT company in Uttar Pradesh, and he designed and
                built its website alone. Its services are listed one by one,
                from software and online stores to consulting and cloud work,
                some with a starting price beside them. Each has a page of
                details and a checkout, so a client can go from reading to
                ordering without leaving the site.
                <PullQuote>From reading to ordering</PullQuote>
              </Story>
            </div>
          </div>

          <div className="ink mx-auto flex w-full max-w-xl flex-col gap-4 border-black min-[1200px]:max-w-none min-[1200px]:border-l min-[1200px]:pl-6">
            <Maze />
            <Letters />
          </div>
        </div>
        <div data-press="crease" className="crease" />
        <Comic />
        <YearInCode />
        <div className="turn-line turn-line-back ink">
          <TurnLink href="/" back className="hover:underline">
            <span aria-hidden="true">☜</span> Back to Page 1
          </TurnLink>
        </div>
      </div>
    </>
  );
}
