import { MacWindowFrame } from "./MacWindowFrame";

export function Hero() {
  return (
    <section id="home" className="pt-2 pb-4">
      <MacWindowFrame title="Gajavelli Sai Teja">
        {/* Hero Visual Card inspired directly by the reference image */}
        <div className="relative overflow-hidden border-2 border-black bg-gradient-to-br from-[#00d2c4] via-[#0073bb] to-[#1a56db] p-5 text-black md:p-8">
          {/* Subtle pixel grid background */}
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            {/* Introduction */}
            <div className="max-w-xl space-y-4">
              <span className="retro-badge retro-badge-mint">Open to work</span>

              <div>
                <h1 className="font-retro text-3xl font-bold tracking-tight text-white drop-shadow-[2px_2px_0_#000] sm:text-5xl md:text-6xl">
                  SAI TEJA
                </h1>
                <p className="mt-2 font-retro text-xs font-semibold uppercase tracking-wider text-black bg-white/90 px-2 py-1 inline-block border border-black shadow-[2px_2px_0_#000]">
                  Full Stack Developer · AI Engineer
                </p>
              </div>

              <p className="font-sans text-sm font-medium leading-relaxed text-white drop-shadow-[1px_1px_0_rgba(0,0,0,0.8)] sm:text-base">
                I build web apps and AI tools with React and Python.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a href="#projects" className="retro-btn retro-btn-primary">
                  View Projects ↓
                </a>
                <a href="#resume" className="retro-btn">
                  Resume
                </a>
              </div>
            </div>

            {/* Right: Retro Window Card with Sai Teja Portrait */}
            <div className="relative mx-auto shrink-0 md:mx-0">
              <div className="w-32 md:w-44 rounded-sm border-2 border-black bg-white shadow-[4px_4px_0_#000]">
                {/* Mini Titlebar */}
                <div className="flex h-5 items-center justify-between border-b border-black bg-[#EAEAEA] px-2 select-none">
                  <div className="h-2.5 w-2.5 border border-black bg-white" />
                  <span className="font-retro text-[9px] font-bold text-black">
                    Portrait.bmp
                  </span>
                  <div className="h-2 w-2 border border-black bg-white" />
                </div>

                {/* Photo container */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#CCCCCC] p-1.5">
                  <img
                    src="/profile-hero.png"
                    alt="Gajavelli Sai Teja"
                    className="h-full w-full object-cover border border-black contrast-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

      </MacWindowFrame>
    </section>
  );
}
