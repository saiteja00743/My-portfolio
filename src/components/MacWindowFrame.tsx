import React from "react";

interface MacWindowFrameProps {
  title: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
  headerRight?: React.ReactNode;
}

export function MacWindowFrame({
  title,
  children,
  id,
  className = "",
  headerRight,
}: MacWindowFrameProps) {
  return (
    <div
      id={id}
      className={`relative mx-auto my-6 max-w-5xl rounded-sm border-2 border-black bg-white shadow-[3px_3px_0_rgba(0,0,0,0.4)] ${className}`}
    >
      {/* ── Title Bar with Classic Mac Pinstripes ──────────────────── */}
      <div className="relative flex h-6 select-none items-center justify-between border-b-2 border-black bg-white px-2">
        {/* Horizontal pinstripes background */}
        <div
          className="pointer-events-none absolute inset-x-0 inset-y-0 opacity-100"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, #000000 0px, #000000 1px, #FFFFFF 1px, #FFFFFF 3px)",
          }}
          aria-hidden="true"
        />

        {/* Left: Square Close Box with inner square */}
        <div className="relative z-10 flex items-center">
          <div
            className="flex h-3.5 w-3.5 items-center justify-center border border-black bg-[#EAEAEA] shadow-[inset_1px_1px_0_#FFF] active:bg-black"
            title="Close Window"
          >
            <div className="h-1.5 w-1.5 border border-black bg-white" />
          </div>
        </div>

        {/* Center: Title on White Background interrupting the pinstripes */}
        <div className="relative z-10 mx-2 flex items-center justify-center bg-white px-3 font-retro text-[12px] font-bold text-black tracking-wide">
          {title}
        </div>

        {/* Right: Optional Header Right or Zoom Box */}
        <div className="relative z-10 flex items-center gap-1.5">
          {headerRight}
          <div
            className="flex h-3.5 w-3.5 items-center justify-center border border-black bg-[#EAEAEA] shadow-[inset_1px_1px_0_#FFF] active:bg-black"
            title="Zoom Window"
          >
            <div className="h-2 w-2 border border-black bg-transparent" />
          </div>
        </div>
      </div>

      {/* ── Window Body ────────────────────────────────────────────── */}
      <div className="relative flex flex-col md:flex-row">
        {/* Main Content Area */}
        <div className="min-w-0 flex-1 overflow-x-hidden bg-white p-4 md:p-6 text-black">
          {children}
        </div>

        {/* Vertical Classic Mac Scrollbar (Right edge) */}
        <div
          className="hidden w-4 shrink-0 flex-col border-l border-black bg-[#D8D8D8] md:flex select-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2' height='2'%3E%3Crect width='1' height='1' x='0' y='0' fill='%23FFFFFF'/%3E%3Crect width='1' height='1' x='1' y='1' fill='%23FFFFFF'/%3E%3Crect width='1' height='1' x='1' y='0' fill='%23999999'/%3E%3Crect width='1' height='1' x='0' y='1' fill='%23999999'/%3E%3C/svg%3E\")",
            backgroundSize: "2px 2px",
          }}
        >
          {/* Top Up Arrow Button */}
          <div className="flex h-4 w-full items-center justify-center border-b border-black bg-[#EAEAEA] shadow-[inset_1px_1px_0_#FFF]">
            <svg width="6" height="6" viewBox="0 0 6 6" fill="black">
              <polygon points="3,1 0,5 6,5" />
            </svg>
          </div>
          {/* Scroll Thumb Elevator */}
          <div className="my-8 h-10 w-full border-y border-black bg-[#EAEAEA] shadow-[inset_1px_1px_0_#FFF,inset_-1px_-1px_0_#999]" />
          {/* Spacer */}
          <div className="flex-1" />
          {/* Bottom Down Arrow Button */}
          <div className="flex h-4 w-full items-center justify-center border-t border-black bg-[#EAEAEA] shadow-[inset_1px_1px_0_#FFF]">
            <svg width="6" height="6" viewBox="0 0 6 6" fill="black">
              <polygon points="3,5 0,1 6,1" />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Horizontal Classic Mac Scrollbar (Bottom edge) ──────────── */}
      <div
        className="hidden h-4 w-full border-t border-black bg-[#D8D8D8] md:flex select-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2' height='2'%3E%3Crect width='1' height='1' x='0' y='0' fill='%23FFFFFF'/%3E%3Crect width='1' height='1' x='1' y='1' fill='%23FFFFFF'/%3E%3Crect width='1' height='1' x='1' y='0' fill='%23999999'/%3E%3Crect width='1' height='1' x='0' y='1' fill='%23999999'/%3E%3C/svg%3E\")",
          backgroundSize: "2px 2px",
        }}
      >
        {/* Left Arrow Button */}
        <div className="flex h-full w-4 items-center justify-center border-r border-black bg-[#EAEAEA] shadow-[inset_1px_1px_0_#FFF]">
          <svg width="6" height="6" viewBox="0 0 6 6" fill="black">
            <polygon points="1,3 5,0 5,6" />
          </svg>
        </div>
        {/* Scroll Thumb Elevator */}
        <div className="mx-12 h-full w-12 border-x border-black bg-[#EAEAEA] shadow-[inset_1px_1px_0_#FFF,inset_-1px_-1px_0_#999]" />
        {/* Spacer */}
        <div className="flex-1" />
        {/* Right Arrow Button */}
        <div className="flex h-full w-4 items-center justify-center border-l border-r border-black bg-[#EAEAEA] shadow-[inset_1px_1px_0_#FFF]">
          <svg width="6" height="6" viewBox="0 0 6 6" fill="black">
            <polygon points="5,3 1,0 1,6" />
          </svg>
        </div>
        {/* Bottom-right Corner Size Box */}
        <div
          className="h-full w-4 border-l border-black bg-[#EAEAEA]"
          style={{
            backgroundImage:
              "linear-gradient(135deg, transparent 40%, #000 40%, #000 50%, transparent 50%, transparent 80%, #000 80%, #000 90%, transparent 90%)",
          }}
        />
      </div>
    </div>
  );
}

