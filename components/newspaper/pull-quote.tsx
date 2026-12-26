// Fills the space under the last line of a story. Hidden until fitQuote finds
// that there is room for it.
export const PullQuote = ({ children }: React.PropsWithChildren) => (
  <span
    data-press="quotes"
    className="pull-quote pt-2 text-center font-yorktown text-2xl leading-6"
  >
    <span className="block border-y-2 border-black/70 py-1">
      &ldquo;{children}&rdquo;
    </span>
  </span>
);

const getQuote = (text: HTMLElement) =>
  text.querySelector<HTMLElement>(".pull-quote")!;

export const clearQuote = (text: HTMLElement) => {
  const quote = getQuote(text);
  delete quote.dataset.fits;
  quote.style.marginTop = "";
};

// Needs columns with a fixed height that already hold the whole story
export const fitQuote = (text: HTMLElement) => {
  const quote = getQuote(text);
  quote.dataset.fits = "";
  // Text that does not fit makes another column
  if (text.scrollWidth > text.clientWidth) {
    delete quote.dataset.fits;
    return;
  }
  // No size means that it is switched off
  if (!quote.offsetHeight) return;

  // In the middle of the space that is left
  const left =
    text.getBoundingClientRect().bottom - quote.getBoundingClientRect().bottom;
  quote.style.marginTop = `${Math.floor(left / 2)}px`;
};
