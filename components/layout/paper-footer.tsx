import Image from "next/image";

import GetRating from "../ui/get-rating";

export default function Footer() {
  return (
    <div className="flex items-start justify-between border-t border-black py-1 pb-2 pr-2 text-sm leading-5 max-[400px]:my-3">
      <div className="space-y-1">
        <div>Rate Undefined Chronicle</div>
        <GetRating />
      </div>
      {/* The file has empty space on its right, the margin takes most of it back */}
      <Image
        src={"/sign.svg"}
        alt="Signature"
        width={120}
        height={160}
        className="-mr-6 shrink-0"
      />
    </div>
  );
}
