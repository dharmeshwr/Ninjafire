"use client";

import { useEffect, useState } from "react";
import { getLetters, Letter, sendLetter } from "@/actions/letters-action";

// Printed until real letters have been approved
const HOUSE_LETTERS: Letter[] = [
  {
    name: "A Semicolon, line 42",
    text: "Sir, I was left out on Tuesday and nobody noticed until production.",
  },
  {
    name: "The Office Teapot",
    text: "Sir, I am a teapot. Kindly stop asking me for coffee.",
  },
];

export const Letters = () => {
  const [letters, setLetters] = useState(HOUSE_LETTERS);
  const [status, setStatus] = useState<"" | "sending" | "sent" | "failed">("");

  useEffect(() => {
    getLetters().then((printed) => printed.length && setLetters(printed));
  }, []);

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    const { success } = await sendLetter(
      data.get("name") as string,
      data.get("text") as string,
    ).catch(() => ({ success: false }));
    setStatus(success ? "sent" : "failed");
    if (success) form.reset();
  };

  // 16px text, smaller makes iPhones zoom in on focus
  const field =
    "min-w-0 flex-1 rounded-none border-0 bg-transparent px-3 py-2 text-base text-inherit outline-none placeholder:text-black/50";

  // Grows to the end of the column: the space goes to the letter being written
  return (
    <div data-press="letters" className="flex flex-1 flex-col">
      <h2 className="sec-heading font-gloucester uppercase">
        Letters to the Editor
      </h2>
      {letters.map(({ name, text }, index) => (
        <div key={index} className="mt-3 break-words text-base leading-6">
          <p>{text}</p>
          <p className="text-right text-sm uppercase leading-5">— {name}</p>
        </div>
      ))}

      <form onSubmit={send} className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-1 flex-col border border-black focus-within:ring-1 focus-within:ring-black">
          <textarea
            name="text"
            required
            maxLength={300}
            rows={2}
            aria-label="Your letter"
            placeholder="Sir, ..."
            className={`${field} resize-none`}
          />
          <div className="flex">
            <input
              name="name"
              required
              maxLength={40}
              aria-label="Your name"
              placeholder="— Your name"
              className={field}
            />
            <button
              disabled={status === "sending"}
              className="px-3 py-2 text-base uppercase underline underline-offset-4"
            >
              Post letter
            </button>
          </div>
        </div>
        <p role="status" className="text-sm">
          {status === "sent" &&
            "Received. The editor reads every letter before it is printed."}
          {status === "failed" && "Lost in the post. Please try again."}
        </p>
      </form>
    </div>
  );
};
