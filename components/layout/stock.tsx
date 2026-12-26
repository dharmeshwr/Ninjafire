import { getStocks } from "@/actions/stock-action";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import Balancer from "react-wrap-balancer";

// Prices moved in eighths of a dollar until 1997
const toEighths = (change: number) => {
  const eighths = Math.round(Math.abs(change) * 8);
  const whole = Math.floor(eighths / 8);
  const part = ["", "⅛", "¼", "⅜", "½", "⅝", "¾", "⅞"][eighths % 8];
  return `${whole || (part ? "" : 0)}${part}`;
};

export default async function Stocks() {
  const stocks = await getStocks();

  return (
    <div className="border border-black p-1 min-[800px]:min-w-0 min-[800px]:flex-1">
      {/* Balancer is always an inline-block, so it is centered from outside */}
      <div className="text-center">
        <Balancer className="mb-3 font-yorktown text-3xl uppercase mix-blend-multiply">
          Stocks Update
        </Balancer>
      </div>

      <div>
        {Object.entries(stocks).map(([ticker, data]) => {
          if (!data) return;

          const change = data.close - data.open;
          const changePercent = Math.abs((change / data.open) * 100).toFixed(2);
          const isPositive = change >= 0;

          return (
            <div
              key={ticker}
              className="mb-2 grid grid-cols-2 items-center text-center text-[1.1rem] [@media_(min-width:800px)_and_(max-width:1199px)]:grid-cols-[2fr_3fr]"
            >
              <div className="font-bold">{ticker}</div>

              {/* Focusable, so that a tap shows the change on touch screens */}
              <div
                tabIndex={0}
                className="group relative whitespace-nowrap outline-none"
              >
                <div className="font-medium transition-opacity group-hover:opacity-0 group-focus:opacity-0">
                  ${data.close.toFixed(2)}
                </div>

                <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100">
                  <div data-press="arrows">
                    <span className="align-middle text-[0.6em] opacity-60">
                      {isPositive ? "▲" : "▼"}
                    </span>{" "}
                    {isPositive ? "up" : "down"} {toEighths(change)}
                  </div>

                  <div
                    data-press-off="arrows"
                    className="flex h-full items-center justify-center gap-1 text-sm"
                  >
                    {isPositive ? (
                      <ArrowUpIcon size={14} className="shrink-0" />
                    ) : (
                      <ArrowDownIcon size={14} className="shrink-0" />
                    )}
                    ${Math.abs(change).toFixed(2)} ({changePercent}%)
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
