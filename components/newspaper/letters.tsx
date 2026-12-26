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
    "w-full rounded-none border-0 border-b border-black bg-transparent py-1 text-base text-inherit outline-none placeholder:text-black/50 focus:border-b-2";

  return (
    <div data-press="letters">
      <h2 className="sec-heading border-y border-black py-1 text-center font-gloucester uppercase">
        Letters to the Editor
      </h2>
      {letters.map(({ name, text }, index) => (
        <div key={index} className="mt-3 break-words text-base leading-6">
          <p>{text}</p>
          <p className="text-right uppercase">— {name}</p>
        </div>
      ))}

      <form onSubmit={send} className="mt-4 space-y-2">
        <input
          name="name"
          required
          maxLength={40}
          aria-label="Your name"
          placeholder="Your name"
          className={field}
        />
        <textarea
          name="text"
          required
          maxLength={300}
          rows={3}
          aria-label="Your letter"
          placeholder="Sir, ..."
          className={`${field} block resize-none`}
        />
        <button
          disabled={status === "sending"}
          className="border border-black px-3 py-1 text-base uppercase"
        >
          Post letter
        </button>
        <p role="status" className="text-sm">
          {status === "sent" &&
            "Received. The editor reads every letter before it is printed."}
          {status === "failed" && "Lost in the post. Please try again."}
        </p>
      </form>
    </div>
  );
};
