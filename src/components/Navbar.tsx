import { useEffect, useState } from "react";

const links = [
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certificates", label: "Certificates" },
  { href: "#resume", label: "Resume" },
  { href: "#feedback", label: "Feedback" },
  { href: "#contact", label: "Contact" },
];

function MacClock() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    }, 10000);
    return () => clearInterval(id);
  }, []);

  return <span className="font-retro text-[11px] font-bold tracking-wider text-black">{time}</span>;
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-2 pt-2 md:px-6">
      {/* Top Rounded System Bar as shown in reference image */}
      <div className="relative mx-auto flex h-11 max-w-6xl items-center justify-between rounded-t-xl border-2 border-b border-black bg-white px-3 shadow-[0_2px_0_rgba(0,0,0,0.2)] md:px-5">
        {/* Left: Avatar + Navigation Links */}
        <div className="flex items-center gap-3 md:gap-7">
          {/* Avatar Icon (Exact style from screenshot: bearded/glasses retro avatar) */}
          <a
            href="#home"
            className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-black bg-[#EAEAEA] p-0.5 transition-transform hover:scale-105"
            title="Sai Teja — Home"
          >
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full"
            >
              <circle cx="18" cy="18" r="16" fill="#FCE4C8" />
              {/* Hair & Beard */}
              <path d="M7 14 C7 8 11 4 18 4 C25 4 29 8 29 14 C29 17 28 19 28 19 L8 19 Z" fill="#222222" />
              {/* Ears */}
              <circle cx="7" cy="19" r="2.5" fill="#FCE4C8" stroke="#222222" strokeWidth="1" />
              <circle cx="29" cy="19" r="2.5" fill="#FCE4C8" stroke="#222222" strokeWidth="1" />
              {/* Face */}
              <rect x="8" y="14" width="20" height="11" rx="4" fill="#FCE4C8" />
              {/* Eyeglasses */}
              <rect x="10" y="16" width="6" height="5" rx="1.5" stroke="#222222" strokeWidth="1.5" fill="#FFFFFF" />
              <rect x="20" y="16" width="6" height="5" rx="1.5" stroke="#222222" strokeWidth="1.5" fill="#FFFFFF" />
              <line x1="16" y1="18.5" x2="20" y2="18.5" stroke="#222222" strokeWidth="1.5" />
              <circle cx="13" cy="18.5" r="1" fill="#222222" />
              <circle cx="23" cy="18.5" r="1" fill="#222222" />
              {/* Beard */}
              <path d="M10 23 C10 29 13 32 18 32 C23 32 26 29 26 23 Z" fill="#222222" />
              <path d="M15 25 H21" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </a>

          {/* Desktop Nav Items */}
          <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex xl:gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-retro text-[13px] font-bold text-black no-underline transition-colors hover:bg-black hover:text-white px-2 py-0.5 rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile brand display */}
          <span className="font-retro text-[11px] font-bold uppercase tracking-wider text-black lg:hidden">
            Sai Teja OS
          </span>
        </div>

        {/* Right side: Traffic light circles (orange, blue, black) + clock */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Three Traffic Lights as seen in reference image */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span
              className="inline-block h-3.5 w-3.5 rounded-full border border-black bg-[#FF8000] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]"
              title="Status: Available"
            />
            <span
              className="inline-block h-3.5 w-3.5 rounded-full border border-black bg-[#00A2FF] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]"
              title="System: Online"
            />
            <span
              className="inline-block h-3.5 w-3.5 rounded-full border border-black bg-[#222222] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]"
              title="Mode: Retro OS"
            />
          </div>

          <span className="hidden h-4 w-px bg-black/30 md:inline-block" />

          {/* Retro Clock */}
          <div className="hidden items-center md:flex">
            <MacClock />
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="flex h-7 items-center justify-center border-2 border-black bg-[#EAEAEA] px-2 font-retro text-[11px] font-bold text-black shadow-[1px_1px_0_#000] active:translate-x-0.5 active:translate-y-0.5 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="mx-auto max-w-6xl border-2 border-t-0 border-black bg-[#EAEAEA] p-3 shadow-[2px_2px_0_#000] lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border border-black bg-white p-2 text-center font-retro text-xs font-bold text-black no-underline active:bg-[#000080] active:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
