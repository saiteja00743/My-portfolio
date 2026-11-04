const socialLinks = [
  { label: "Agency", href: "https://teja-agency-startup.vercel.app/" },
  { label: "GitHub", href: "https://github.com/saiteja00743" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gajavelli-sai-teja-509266246" },
  { label: "LeetCode", href: "https://leetcode.com/u/Sai_Teja_gajavelli__/" },
  { label: "Instagram", href: "https://www.instagram.com/sai_teja_gajavelli_007/" },
  { label: "Email", href: "mailto:gajavellisaiteja123@gmail.com" },
];

export function SocialFooter() {
  return (
    <footer className="mt-8 border-t-2 border-black bg-white px-4 py-6 text-black">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        {/* Brand / Copyright */}
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 border border-black bg-[#00D2C4]" />
          <span className="font-retro text-xs font-bold text-black">
            GAJAVELLI SAI TEJA · OS 7.5
          </span>
          <span className="hidden font-sans text-xs text-black/60 sm:inline-block">
            © {new Date().getFullYear()}
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel={s.href.startsWith("mailto") ? undefined : "noreferrer"}
              className="retro-btn text-[10px]"
            >
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
