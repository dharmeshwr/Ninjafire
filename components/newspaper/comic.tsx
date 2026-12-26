const Man = ({ tired = false }) => (
  <>
    {/* Head, hair and the moustache */}
    <path d="M70 62c-1-13 8-20 18-20s19 8 18 20-9 19-18 19-17-7-18-19Z" />
    <path
      d="M69 58c0-16 12-22 24-20 9 1 14 8 13 18-6-2-9-8-12-9-6 6-16 7-25 11Z"
      fill="currentColor"
    />
    <path
      d="M88 70c-4-3-9-2-12 2 5 1 9 1 12-1 3 2 7 2 12 1-3-4-8-5-12-2Z"
      fill="currentColor"
    />
    {tired ? (
      <path d="M78 63h7M92 63h7M78 66l6 1M93 67l6-1" />
    ) : (
      <path d="M81 61v4M96 61v4" strokeWidth="3" />
    )}
    {/* Body and the arm on the keys */}
    <path d="M80 80c-14 4-20 18-21 40M97 80c10 4 14 10 16 20" />
    <path d="M74 98c8 10 22 14 42 13" />
  </>
);

const Desk = () => (
  <>
    <path d="M12 121h178M24 121v31M176 121v31" strokeWidth="2.5" />
    <path d="M124 80l42-3 2 34-42 2ZM140 113l-3 7h22l-4-8" />
  </>
);

const PANELS = [
  {
    text: "“I shall fix one small thing before my tea.”",
    label: "A man with a moustache sits at a computer, next to a steaming cup",
    art: (
      <>
        <Man />
        <Desk />
        <path d="M131 88l18-1M131 94l26-2M131 100l12-1" />
        <path d="M24 105h20c0 10-3 15-10 15s-10-5-10-15ZM44 108c7-1 7 8-2 8" />
        <path d="M30 99c-4-6 4-8 0-15M38 99c-4-6 4-8 0-15" />
        <path d="M22 22h34v32H22ZM39 22v32M22 38h34" />
        <circle cx="48" cy="30" r="4" />
      </>
    ),
  },
  {
    text: "One hundred and forty-seven files later...",
    label: "It is night, the screen is full and the tea has stopped steaming",
    art: (
      <>
        <path d="M22 22h34v32H22Z" fill="currentColor" />
        <path
          d="M46 28c-6 0-9 5-7 10 2 4 7 5 10 3-6 0-8-9-3-13Z"
          fill="#e6d5aa"
        />
        <Man tired />
        <Desk />
        <path d="M129 84l34-2M129 88l30-2M129 92l35-2M129 96l28-2M129 100l35-2M129 104l31-2M129 108l35-2" />
        <path d="M24 105h20c0 10-3 15-10 15s-10-5-10-15ZM44 108c7-1 7 8-2 8" />
        <path d="M112 26l5 8M124 20l1 9M137 26l-5 8" />
      </>
    ),
  },
  {
    text: "“The tea has been deprecated.”",
    label: "Morning, the cup is covered in cobwebs and the man stares ahead",
    art: (
      <>
        <path d="M22 22h34v32H22ZM39 22v32M22 38h34" />
        <circle cx="31" cy="31" r="5" />
        <path d="M31 23v-6M23 26l-5-4M40 26l5-4" />
        <Man tired />
        <Desk />
        <path d="M137 88l14 14M151 87l-13 16" strokeWidth="3" />
        <path d="M24 105h20c0 10-3 15-10 15s-10-5-10-15ZM44 108c7-1 7 8-2 8" />
        <path
          d="M24 105l-10 15M24 112l-8 8M44 105l12 15M28 105c-4 6-8 8-12 8M44 110c4 4 7 5 10 5"
          strokeWidth="1"
        />
        <path d="M34 105V92" strokeWidth="1" />
        <circle cx="34" cy="90" r="2.5" fill="currentColor" />
        <path d="M31 89l-5-3M31 91l-5 2M37 89l5-3M37 91l5 2" strokeWidth="1" />
      </>
    ),
  },
];

export const Comic = () => (
  <div data-press="comic">
    <h2 className="sec-heading pb-2 font-gloucester uppercase">
      One Small Thing
    </h2>
    <div className="grid grid-cols-1 gap-2 pr-2 min-[600px]:grid-cols-3">
      {PANELS.map(({ text, label, art }) => (
        <div key={label} className="flex flex-col border-2 border-black">
          <p className="min-h-14 place-content-center border-b border-black p-2 text-center text-base leading-5">
            {text}
          </p>
          <svg
            viewBox="0 0 200 156"
            role="img"
            aria-label={label}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mx-auto w-full max-w-sm"
          >
            {art}
          </svg>
        </div>
      ))}
    </div>
  </div>
);
