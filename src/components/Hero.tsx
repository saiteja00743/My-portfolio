import { MacWindowFrame } from "./MacWindowFrame";

export function Hero() {
  return (
    <section id="home" className="pt-2 pb-4">
      <MacWindowFrame
        title="Webflow Weekly — Sai Teja Edition"
        headerRight={
          <span className="hidden font-retro text-[10px] text-black/70 sm:inline-block">
            v7.5.3
          </span>
        }
      >
        {/* Hero Visual Card inspired directly by the reference image */}
        <div className="relative overflow-hidden border-2 border-black bg-gradient-to-br from-[#00d2c4] via-[#00a8ff] to-[#1a56db] p-5 text-black md:p-8">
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
            {/* Left: Introduction & Badges */}
            <div className="max-w-xl space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="retro-badge retro-badge-mint">
                  • OPEN TO WORK •
                </span>
                <span className="retro-badge bg-white text-black">
                  • 15+ PROJECTS SHIPPED •
                </span>
                <span className="retro-badge bg-black text-white">
                  • AI ENGINEER •
                </span>
              </div>

              <div>
                <h1 className="font-retro text-3xl font-bold tracking-tight text-white drop-shadow-[2px_2px_0_#000] sm:text-5xl md:text-6xl">
                  SAI TEJA
                </h1>
                <p className="mt-2 font-retro text-xs font-semibold uppercase tracking-wider text-black bg-white/90 px-2 py-1 inline-block border border-black shadow-[2px_2px_0_#000]">
                  Full Stack Developer · AI Engineer · Final Year CS
                </p>
              </div>

              <p className="font-sans text-sm font-medium leading-relaxed text-white drop-shadow-[1px_1px_0_rgba(0,0,0,0.8)] sm:text-base">
                Building production web applications and intelligent AI systems end-to-end. Experienced with React, Node.js, Python, FastAPI, and machine learning models.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a href="#projects" className="retro-btn retro-btn-primary">
                  View Projects ↓
                </a>
                <a href="#about" className="retro-btn">
                  Read Me / Bio 👤
                </a>
                <a href="#resume" className="retro-btn">
                  Get Resume 📄
                </a>
                <a
                  href="https://teja-agency-startup.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="retro-btn retro-btn-dark"
                >
                  Agency Startup ↗
                </a>
              </div>
            </div>

            {/* Right: Retro Window Card with Sai Teja Portrait */}
            <div className="relative mx-auto shrink-0 md:mx-0">
              <div className="w-56 rounded-sm border-2 border-black bg-white shadow-[4px_4px_0_#000]">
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
                  <div className="absolute bottom-2 left-2 right-2 border border-black bg-white/95 px-2 py-1 text-center font-retro text-[9px] font-bold text-black shadow-[1px_1px_0_#000]">
                    Gajavelli Sai Teja
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Summary Grid underneath */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "DEGREE", value: "B.Sc. (Hons) CS", sub: "Final Year (2026)" },
            { label: "INTERNSHIPS", value: "2 Completed", sub: "Android & AI Full Stack" },
            { label: "CORE STACK", value: "React · Python", sub: "Node.js · FastAPI · ML" },
            { label: "LOCATION", value: "Telangana, IN", sub: "Open to Relocate / Remote" },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-black bg-[#FAFAFA] p-3 text-center shadow-[1px_1px_0_#000]"
            >
              <div className="font-retro text-[9px] font-bold text-black/60">
                {item.label}
              </div>
              <div className="mt-1 font-retro text-sm font-bold text-black">
                {item.value}
              </div>
              <div className="mt-0.5 font-sans text-[11px] text-black/70">
                {item.sub}
              </div>
            </div>
          ))}
        </div>
      </MacWindowFrame>
    </section>
  );
}
