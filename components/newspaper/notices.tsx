import { metaData } from "@/config/site";

const CLASSIFIEDS = [
  {
    title: "Situation wanted",
    text: "Developer, early twenties, never sleeps. Websites, backends and desktop apps. References in the",
    link: "Resume",
    href: "/resume",
  },
  {
    title: "Post",
    text: "Offers of work, praise and tea answered promptly. Write to",
    link: "dharmeshwr@gmail.com",
    href: metaData.links.email,
  },
  {
    title: "For free",
    text: "Large quantity of source code, lightly used, some of it working. Collect from",
    link: "GitHub",
    href: metaData.links.github,
  },
  {
    title: "Personal",
    text: "Gentleman of short sentences seeks readers for the same. Apply at",
    link: "Twitter",
    href: metaData.links.twitter,
  },
  {
    title: "Society",
    text: "Respectable persons in respectable coats may make his acquaintance on",
    link: "LinkedIn",
    href: metaData.links.linkedin,
  },
  {
    title: "Lost",
    text: "One semicolon, near line 42. Sentimental value. Whole build stopped since.",
  },
];

export const Classifieds = () => (
  <div
    data-press="classifieds"
    className="mr-2 border-y-4 border-double border-black py-2"
  >
    <h2 className="sec-heading pb-2 text-center font-gloucester uppercase">
      Classified Advertisements
    </h2>
    <div className="grid gap-x-6 text-base leading-6 min-[600px]:grid-cols-2 min-[1000px]:grid-cols-3">
      {CLASSIFIEDS.map(({ title, text, link, href }) => (
        <p key={title} className="border-b border-black/30 py-2">
          <strong className="uppercase">{title}.</strong> {text}
          {href && (
            <>
              {" "}
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words font-bold underline underline-offset-2"
              >
                {link}
              </a>
              .
            </>
          )}
        </p>
      ))}
    </div>
  </div>
);

export const Corrections = () => (
  <div data-press="corrections" className="border border-black p-2">
    <h2 className="mb-2 font-yorktown text-3xl uppercase">Corrections</h2>
    <div className="space-y-2 text-base leading-6">
      <p>
        Yesterday&apos;s edition blamed an outage on the cache. It was DNS. The
        Chronicle apologises to the cache.
      </p>
      <p>
        A fix described on page 3 as &ldquo;final&rdquo; has since been renamed
        final_v2.
      </p>
      <p>
        We reported that the work would take five minutes. We regret the
        optimism.
      </p>
    </div>
  </div>
);

const OBITUARIES = [
  {
    name: "Internet Explorer",
    years: "1995 – 2022",
    text: "Passed away after a long time not responding. Survived by Edge, who does not like to talk about it.",
  },
  {
    name: "Adobe Flash",
    years: "1996 – 2020",
    text: "Taught a generation to skip the intro. No flowers; the plugin to display them is missing.",
  },
  {
    name: "Create React App",
    years: "2016 – 2025",
    text: "Started many projects and finished few. Leaves behind 1,400 dependencies.",
  },
];

export const Obituaries = () => (
  <div data-press="obituaries">
    <h2 className="sec-heading border-y border-black py-1 text-center font-gloucester uppercase">
      Obituaries
    </h2>
    {OBITUARIES.map(({ name, years, text }) => (
      <p key={name} className="mt-3 text-base leading-6">
        <strong className="uppercase">{name}</strong>, {years}. {text}
      </p>
    ))}
  </div>
);
