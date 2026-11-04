export function DesktopIcons() {
  const icons = [
    {
      id: "hd",
      label: "Sai HD",
      href: "#home",
      icon: (
        <svg width="48" height="42" viewBox="0 0 48 42" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Hard Drive Case */}
          <rect x="2" y="10" width="44" height="24" rx="3" fill="#EAEAEA" stroke="#000000" strokeWidth="2" />
          {/* Power LED */}
          <circle cx="8" cy="18" r="2.5" fill="#000000" />
          <circle cx="8" cy="18" r="1.5" fill="#00FF66" />
          {/* Drive Slot Line */}
          <line x1="16" y1="22" x2="40" y2="22" stroke="#000000" strokeWidth="2" strokeLinecap="square" />
          {/* Bottom Shadow feet */}
          <rect x="6" y="34" width="6" height="2" fill="#000000" />
          <rect x="36" y="34" width="6" height="2" fill="#000000" />
        </svg>
      ),
    },
    {
      id: "readme",
      label: "Read Me",
      href: "#about",
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Document Body with Dog-ear */}
          <path
            d="M8 4 H32 L40 12 V44 H8 Z"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Dog-ear fold */}
          <path d="M32 4 V12 H40" fill="#EAEAEA" stroke="#000000" strokeWidth="2" />
          {/* Text lines */}
          <line x1="14" y1="18" x2="34" y2="18" stroke="#000000" strokeWidth="2" />
          <line x1="14" y1="24" x2="34" y2="24" stroke="#000000" strokeWidth="2" />
          <line x1="14" y1="30" x2="28" y2="30" stroke="#000000" strokeWidth="2" />
          <line x1="14" y1="36" x2="32" y2="36" stroke="#000000" strokeWidth="2" />
          {/* Shortcut arrow badge */}
          <g transform="translate(4, 26)">
            <rect x="0" y="0" width="14" height="14" fill="#FFFFFF" stroke="#000000" strokeWidth="1.5" />
            <path d="M3 10 L10 3 M5 3 H10 V8" stroke="#000000" strokeWidth="1.75" strokeLinecap="square" />
          </g>
        </svg>
      ),
    },
    {
      id: "projects",
      label: "Projects",
      href: "#projects",
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 3.5 Floppy Disk */}
          <path
            d="M6 4 H38 L42 8 V44 H6 Z"
            fill="#333333"
            stroke="#000000"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Shutter Metal Slider */}
          <rect x="14" y="4" width="20" height="16" fill="#D8D8D8" stroke="#000000" strokeWidth="1.5" />
          <rect x="18" y="7" width="5" height="10" fill="#333333" stroke="#000000" strokeWidth="1" />
          {/* Label sticker */}
          <rect x="11" y="24" width="26" height="18" fill="#FFFFFF" stroke="#000000" strokeWidth="1.5" />
          <line x1="14" y1="28" x2="34" y2="28" stroke="#0099FF" strokeWidth="1.5" />
          <line x1="14" y1="32" x2="34" y2="32" stroke="#555555" strokeWidth="1" />
          <line x1="14" y1="36" x2="28" y2="36" stroke="#555555" strokeWidth="1" />
        </svg>
      ),
    },
    {
      id: "resume",
      label: "Resume",
      href: "#resume",
      icon: (
        <svg width="48" height="44" viewBox="0 0 48 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Manila Folder */}
          <path
            d="M4 10 H18 L24 16 H44 V38 H4 Z"
            fill="#E2B774"
            stroke="#000000"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Front flap */}
          <path
            d="M4 18 H44 V38 H4 Z"
            fill="#F3CB8B"
            stroke="#000000"
            strokeWidth="2"
          />
          {/* Shortcut arrow badge */}
          <g transform="translate(2, 22)">
            <rect x="0" y="0" width="14" height="14" fill="#FFFFFF" stroke="#000000" strokeWidth="1.5" />
            <path d="M3 10 L10 3 M5 3 H10 V8" stroke="#000000" strokeWidth="1.75" strokeLinecap="square" />
          </g>
        </svg>
      ),
    },
    {
      id: "agency",
      label: "Agency ↗",
      href: "https://teja-agency-startup.vercel.app/",
      target: "_blank",
      icon: (
        <svg width="48" height="44" viewBox="0 0 48 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Network Globe Disk */}
          <circle cx="24" cy="22" r="16" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
          <ellipse cx="24" cy="22" rx="7" ry="16" stroke="#000000" strokeWidth="1.5" />
          <line x1="8" y1="22" x2="40" y2="22" stroke="#000000" strokeWidth="1.5" />
          <line x1="11" y1="14" x2="37" y2="14" stroke="#000000" strokeWidth="1" />
          <line x1="11" y1="30" x2="37" y2="30" stroke="#000000" strokeWidth="1" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="fixed right-3 top-16 z-40 hidden flex-col items-center gap-5 md:flex select-none" aria-label="Desktop icons">
      {icons.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target={item.target}
          rel={item.target ? "noreferrer" : undefined}
          className="group flex flex-col items-center text-center no-underline cursor-pointer transition-transform hover:-translate-y-0.5"
        >
          <div className="flex h-12 w-12 items-center justify-center transition-all group-hover:scale-105">
            {item.icon}
          </div>
          <span className="mt-1 inline-block border border-black bg-white px-1.5 py-0.5 font-retro text-[10px] font-bold text-black shadow-[1px_1px_0px_#000] group-hover:bg-[#000080] group-hover:text-white">
            {item.label}
          </span>
        </a>
      ))}
    </aside>
  );
}

