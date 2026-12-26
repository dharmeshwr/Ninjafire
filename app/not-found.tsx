import type { Metadata } from "next";
import Link from "next/link";

import Paper from "@/components/layout/paper";
import { RunningHead } from "@/components/newspaper/typeset";

export const metadata: Metadata = {
  title: "404",
  description: "Error 404",
};

export default function NotFound() {
  return (
    <>
      <div data-press="notfound">
        <Paper />
        <div className="mx-auto max-w-[1900px] px-4 font-slab text-lg text-black/80">
          <RunningHead title="Missing pages" />
          <div className="ink mx-auto my-12 max-w-2xl border-4 border-double border-black p-6 text-center">
            <p className="uppercase">Public notice</p>
            <h1 className="main-heading py-3 font-gloucester">MISSING</h1>
            <p className="font-yorktown text-4xl">PAGE No. 404</p>
            <hr className="mx-auto my-5 w-24 border-black" />
            <p>
              Our reporters searched the whole office, under the desks and
              behind the tea kettle. This page was not there.
            </p>
            <p className="mt-4">
              The editor blames the printer. The printer blames the web address.
              Please check it for spelling mistakes.
            </p>
            <Link
              href="/"
              className="mt-6 inline-block border border-black px-4 py-2 uppercase"
            >
              Return to the front page
            </Link>
          </div>
        </div>
      </div>

      <section data-press-off="notfound">
        <h1 className="mb-8 text-2xl font-medium tracking-tight">
          404 - Page not found
        </h1>
        <p className="mb-4">
          Oops! The page you&apos;re looking for doesn&apos;t seem to exist.
        </p>
        <Link href="/" className="underline">
          {" "}
          Return To Home
        </Link>
      </section>
    </>
  );
}
