"use client";

import { useEffect, useState } from "react";

import { PRESS_FEATURES, PRESS_IDS, PRESS_KEY } from "@/config/press";

// TEMPORARY: only rendered in development, see app/layout.tsx
export default function PressSwitcher() {
  const [open, setOpen] = useState(false);
  const [off, setOff] = useState<string[]>([]);

  useEffect(() => {
    setOff(
      document.documentElement.dataset.off?.split(" ").filter(Boolean) ?? [],
    );
  }, []);

  const update = (next: string[]) => {
    setOff(next);
    document.documentElement.dataset.off = next.join(" ");
    localStorage.setItem(PRESS_KEY, next.join(" "));
  };

  return (
    <div className="fixed bottom-3 right-3 z-[60] flex cursor-auto flex-col items-end gap-2 font-mono text-sm text-[#f3e6c4]">
      {open && (
        <div className="max-h-[65vh] w-64 overflow-y-auto overscroll-contain rounded bg-[#1b130d] p-3 shadow-lg">
          <div className="mb-2 flex gap-2">
            <button
              className="flex-1 rounded border border-current py-1"
              onClick={() => update([])}
            >
              All on
            </button>
            <button
              className="flex-1 rounded border border-current py-1"
              onClick={() => update(PRESS_IDS)}
            >
              All off
            </button>
          </div>
          {Object.entries(PRESS_FEATURES).map(([group, features]) => (
            <fieldset key={group} className="mt-3">
              <legend className="opacity-60">{group}</legend>
              {Object.entries(features).map(([id, label]) => (
                <label
                  key={id}
                  className="flex cursor-pointer items-center gap-2 py-1"
                >
                  <input
                    type="checkbox"
                    className="size-4 accent-[#c9a35b]"
                    checked={!off.includes(id)}
                    onChange={() =>
                      update(
                        off.includes(id)
                          ? off.filter((item) => item !== id)
                          : [...off, id],
                      )
                    }
                  />
                  {label}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      )}
      <button
        aria-expanded={open}
        className="rounded bg-[#1b130d] px-3 py-2 shadow-lg"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Press room"}
      </button>
    </div>
  );
}
