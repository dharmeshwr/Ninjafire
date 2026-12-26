import { getQuote } from "@/actions/quote-action";
import { format } from "date-fns";

import EditionStamp from "../newspaper/edition-stamp";
import { getIssue } from "../newspaper/typeset";
import Logo from "../ui/logo";
import WeatherBox from "../ui/weather";
import { Address } from "./address";

// One forecast a month, January first
const ALMANAC = [
  "Dense fog until noon. Trains late, tea early",
  "Mild and clear. Kites reported at great height",
  "Warming steadily. Coats retired until further notice",
  "Hot and dry. Shade in short supply",
  "Fierce heat with dust storms. Remain indoors and write code",
  "Very hot. Clouds seen in the distance, unconfirmed",
  "Heavy rain likely. Umbrellas advised, socks doomed",
  "Showers and close air. Frogs in good voice",
  "Rain departing. Sky recently washed",
  "Clear and pleasant. Excellent drying weather",
  "Cool and hazy. First blankets sighted",
  "Cold, with fog at dawn. A second cup is recommended",
];

export default async function Header() {
  const quote = await getQuote();
  const issue = getIssue();
  const date = format(new Date(), "EEEE, MMM dd, yyyy");

  return (
    <div className="ink relative select-none pt-8">
      <div className="flex w-full items-center justify-between px-6">
        <div className="flex flex-col items-center justify-center text-center font-slab max-[1200px]:hidden">
          <span className="block whitespace-nowrap">
            The People&apos;s Paper
          </span>
          <hr className="my-1 w-full" />
          <span>HOME EDITION</span>
          <hr className="my-1 w-full" />
          <span>All the news, All the time</span>
        </div>

        <div className="w-full">
          <div className="flex items-center justify-center gap-4 font-oldEnglish text-7xl max-[700px]:flex-col">
            <span>Undefined</span>
            <Logo />
            <span>Chronicle</span>
          </div>
          <div className="mx-auto mt-2 flex w-full items-center justify-center text-center font-slab max-[700px]:pt-2 max-[700px]:leading-5 [@media_(min-width:1201px)_and_(max-width:1550px)]:max-w-[calc(100%-85px)]">
            {quote?.q}
          </div>
        </div>

        <div data-press="weather">
          <WeatherBox weather={ALMANAC[new Date().getMonth()]} />
        </div>
        <div data-press-off="weather">
          <WeatherBox
            weather={
              "Cloudy and cool with light winds and scattered showers likely"
            }
          />
        </div>
        <EditionStamp />
      </div>

      <div className="mt-4">
        <hr className="my-0.5 w-full" />
        <hr className="my-0.5 w-full" />

        <div className="flex flex-wrap items-center justify-between gap-2 text-center font-slab leading-5 max-[600px]:justify-center max-[600px]:gap-x-10">
          <div data-press="issue">
            Vol. {issue.volume}, No. {issue.number}
          </div>
          <div data-press-off="issue">
            <span className="mr-2"> Vol. LXXIV, </span>
            <span> No. 31 </span>
          </div>
          <div className="max-[1200px]:hidden">CCC</div>
          <div className="order-3 max-[600px]:order-5">
            <Address />, {date}
          </div>
          <div className="order-4 max-[1200px]:hidden">****</div>
          <div className="order-5 max-[600px]:order-3">DAILY, 5 CENTS</div>
        </div>

        <hr className="my-0.5 w-full" />
        <hr className="my-0.5 w-full" />
      </div>
    </div>
  );
}
