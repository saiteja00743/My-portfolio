import { MacWindowFrame } from "./MacWindowFrame";

const stats = [
  { value: "15+", label: "Projects Shipped" },
  { value: "2", label: "Internships Completed" },
  { value: "B.Sc. CS", label: "Final Year (Hons)" },
  { value: "Immediate", label: "Availability" },
];

export function About() {
  return (
    <section id="about" className="py-2">
      <MacWindowFrame title="Read Me — About Gajavelli Sai Teja">
        <div className="space-y-6">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="border-2 border-black bg-[#F5F5F5] p-3 text-center shadow-[2px_2px_0_#000]"
              >
                <div className="font-retro text-2xl font-bold text-black sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 font-retro text-[9px] font-bold uppercase tracking-wider text-black/70">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Main Grid: Bio + Details */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Bio Card */}
            <div className="space-y-4 border-2 border-black bg-white p-5 shadow-[2px_2px_0_#000]">
              <div className="flex items-center justify-between border-b border-black pb-2">
                <span className="font-retro text-xs font-bold uppercase text-black">
                  Developer Profile
                </span>
                <span className="retro-badge retro-badge-cyan">Active 2026</span>
              </div>

              <div className="space-y-3 font-sans text-sm font-medium leading-relaxed text-black/90">
                <p>
                  I'm a <strong className="font-semibold text-black">Final-year B.Sc. (Hons) Computer Science</strong> student specializing in <strong className="font-semibold text-black">Full Stack Web Development</strong> and <strong className="font-semibold text-black">Artificial Intelligence</strong>.
                </p>
                <p>
                  I build production-quality web applications and AI systems end-to-end — from database schemas and REST APIs to responsive frontends and cloud deployments.
                </p>
                <p>
                  With <strong className="font-semibold text-black">15+ shipped open-source projects</strong> and <strong className="font-semibold text-black">2 internships</strong> (UptoSkills &amp; IBM SkillsBuild × Edunet × AICTE), I am ready to contribute to high-impact software engineering teams from day one.
                </p>
              </div>

              <div className="border-t border-black pt-3">
                <span className="font-retro text-[10px] font-bold uppercase text-black/60">
                  Core Mission
                </span>
                <p className="mt-1 font-retro text-sm font-bold text-[#000080]">
                  Build intelligent tools that solve real problems.
                </p>
              </div>
            </div>

            {/* Quick Facts & Contact Info */}
            <div className="space-y-3 border-2 border-black bg-[#FAFAFA] p-5 shadow-[2px_2px_0_#000]">
              <div className="border-b border-black pb-2">
                <span className="font-retro text-xs font-bold uppercase text-black">
                  System Specifications
                </span>
              </div>

              <div className="space-y-2.5 font-sans text-xs">
                <div className="flex items-start gap-2.5 border-b border-black/10 pb-2">
                  <span className="font-retro font-bold text-black">🎓 Degree:</span>
                  <span className="text-black/80">
                    B.Sc. (Hons) Computer Science — Kakatiya Government College
                  </span>
                </div>

                <div className="flex items-start gap-2.5 border-b border-black/10 pb-2">
                  <span className="font-retro font-bold text-black">📍 Location:</span>
                  <span className="text-black/80">Telangana, India (Open to Relocation &amp; Remote)</span>
                </div>

                <div className="flex items-start gap-2.5 border-b border-black/10 pb-2">
                  <span className="font-retro font-bold text-black">✉️ Email:</span>
                  <a
                    href="mailto:gajavellisaiteja123@gmail.com"
                    className="font-medium text-[#000080] underline hover:text-black"
                  >
                    gajavellisaiteja123@gmail.com
                  </a>
                </div>

                <div className="flex items-start gap-2.5 border-b border-black/10 pb-2">
                  <span className="font-retro font-bold text-black">💼 Status:</span>
                  <span className="font-semibold text-[#008800]">
                    Open for Full-Time &amp; Internship Roles
                  </span>
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <span className="font-retro font-bold text-black">⚡ Agency:</span>
                  <a
                    href="https://teja-agency-startup.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-[#000080] underline hover:text-black"
                  >
                    teja-agency-startup.vercel.app ↗
                  </a>
                </div>
              </div>

              <div className="pt-3">
                <a href="#contact" className="retro-btn retro-btn-primary w-full text-center">
                  Get In Touch Directly 💬
                </a>
              </div>
            </div>
          </div>
        </div>
      </MacWindowFrame>
    </section>
  );
}
