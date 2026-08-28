const LETTERS = [
  { char: "G", color: "#4285F4" },
  { char: "o", color: "#EA4335" },
  { char: "o", color: "#FBBC05" },
  { char: "g", color: "#4285F4" },
  { char: "l", color: "#34A853" },
  { char: "e", color: "#EA4335" },
];

const NAV_LINKS = ["Web", "Images", "Groups", "News", "Froogle", "Maps"];

export default function InternetWindow() {
  return (
    <div className="bg-white px-6 py-4 text-[13px] text-[#333]">
      <div className="flex justify-end gap-2 text-xs text-[#00c]">
        <a href="#" className="hover:underline">
          Personalized Home
        </a>
        <span className="text-[#999]">|</span>
        <a href="#" className="hover:underline">
          Sign in
        </a>
      </div>

      <div className="mt-6 flex flex-col items-center">
        <p className="font-pixel text-5xl">
          {LETTERS.map((l, i) => (
            <span key={i} style={{ color: l.color }}>
              {l.char}
            </span>
          ))}
        </p>

        <div className="mt-6 flex w-full max-w-md items-start justify-between gap-6">
          <div className="flex flex-1 flex-col gap-1.5">
            <div className="flex items-baseline gap-3 text-sm">
              <span className="text-black">{NAV_LINKS[0]}</span>
              {NAV_LINKS.slice(1).map((l) => (
                <a key={l} href="#" className="text-[#00c] hover:underline">
                  {l}
                </a>
              ))}
              <a href="#" className="font-bold text-[#00c] hover:underline">
                more »
              </a>
            </div>

            <div className="h-8 rounded-full border border-[#c2c2c2] shadow-[inset_0_1px_2px_rgba(0,0,0,0.15)]" />

            <div className="mt-1 flex gap-3">
              <button
                type="button"
                className="win95-raised px-4 py-1.5 text-xs text-black"
              >
                Google Search
              </button>
              <button
                type="button"
                className="win95-raised px-4 py-1.5 text-xs text-black"
              >
                I&apos;m Feeling Lucky
              </button>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1 pt-6 text-xs text-[#00c]">
            <a href="#" className="hover:underline">
              Advanced Search
            </a>
            <a href="#" className="hover:underline">
              Preferences
            </a>
            <a href="#" className="hover:underline">
              Language Tools
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-2">
        <div className="flex gap-2 text-xs text-[#00c]">
          <a href="#" className="hover:underline">
            Advertising Programs
          </a>
          <span className="text-[#333]">-</span>
          <a href="#" className="hover:underline">
            Business Solutions
          </a>
          <span className="text-[#333]">-</span>
          <a href="#" className="hover:underline">
            About Google
          </a>
        </div>
        <span className="text-xs text-[#999]">©2006 Google</span>
      </div>
    </div>
  );
}
