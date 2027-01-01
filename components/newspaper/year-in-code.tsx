import { getRecentWork, getYear } from "@/actions/github-action";

// Like the dots of a printed picture: the busier the day, the larger the dot
const RADIUS = [0.07, 0.2, 0.3, 0.39, 0.47];
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

const count = (amount: number, one: string, many: string) =>
  amount > 0 && `${amount} ${amount === 1 ? one : many}`;

const formatDay = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    timeZone: "Asia/Kolkata",
    month: "long",
    day: "numeric",
  });

export const YearInCode = async () => {
  const [year, works] = await Promise.all([getYear(), getRecentWork()]);
  if (!year) return null;

  const weeks = Math.max(...year.days.map(({ week }) => week)) + 1;

  return (
    <div
      data-press="github"
      className="ink mt-8 grid gap-x-6 gap-y-8 font-slab text-lg min-[1200px]:grid-cols-3"
    >
      <div
        className={works.length ? "min-[1200px]:col-span-2" : "col-span-full"}
      >
        <h2 className="sec-heading font-gloucester uppercase">
          His year in code
        </h2>
        <p>
          {year.total} contributions on GitHub in twelve months. The larger the
          dot, the busier the day.
        </p>
        <svg
          viewBox={`0 0 ${weeks} 8.5`}
          fill="currentColor"
          role="img"
          aria-label={`Calendar of the last year with ${year.total} contributions`}
          className="mt-4 w-full"
        >
          {year.days.map(({ date, week, weekday, level }) => (
            <circle
              key={date}
              cx={week + 0.5}
              cy={weekday + 0.5}
              r={RADIUS[level]}
            />
          ))}
          {/* Under the first full week of each month, too small to read on phones */}
          <g fontSize="0.8" className="max-[799px]:hidden">
            {year.days
              .filter(({ date, weekday }) => !weekday && +date.slice(8) <= 7)
              .map(({ date, week }) => (
                <text key={date} x={week} y="8.2">
                  {MONTHS[+date.slice(5, 7) - 1]}
                </text>
              ))}
          </g>
        </svg>
      </div>

      {works.length > 0 && (
        <div className="border-black min-[1200px]:border-l min-[1200px]:pl-6">
          <h3 className="font-yorktown text-3xl uppercase">
            Lately on his desk
          </h3>
          {works.map(({ repo, pushes, pulls, last }) => (
            <div
              key={repo}
              className="border-b border-black/30 py-2 leading-6 last:border-b-0"
            >
              <a
                href={`https://github.com/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words font-bold hover:underline"
              >
                {repo.replace(/^dharmeshwr\//, "")}
              </a>
              <p className="text-base leading-6">
                {[
                  count(pushes, "push", "pushes"),
                  count(pulls, "pull request", "pull requests"),
                  `last on ${formatDay(last)}`,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
