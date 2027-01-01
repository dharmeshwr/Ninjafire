import Header from "@/components/layout/header";
import Paper from "@/components/layout/paper";
import Sextion1 from "@/components/layout/section-1";
import Sextion2 from "@/components/layout/section-2";

import SecondPage from "./2/page";

export default async function Page() {
  return (
    <>
      <div className="front-page">
        <Paper />

        {/* Clipped, so the tea cup at the edge does not make the page bigger */}
        <div className="noscrollbar mx-auto max-w-[1900px] overflow-clip px-4 text-black/80">
          <Header />
          <Sextion1 />
          <Sextion2 />
        </div>
      </div>
      {/* TEMPORARY: for "No link, just scroll" in the press switcher */}
      {process.env.NODE_ENV === "development" && (
        <div className="second-sheet">
          <SecondPage />
        </div>
      )}
    </>
  );
}
