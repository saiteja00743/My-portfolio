import { MacWindowFrame } from "./MacWindowFrame";

/* ── UptoSkills internship ─────────────────────────────────────────────── */
const experience = {
  role: "Android Development Intern — Captain of Domain",
  org: "UptoSkills",
  period: "January 2026 – April 2026",
  duration: "3 months",
  status: "Completed",
  highlights: [
    "Led Android development delivery and owned the domain end-to-end",
    "Accountable for team outcomes, code quality, and on-time delivery",
    "Mentored peers and collaborated in a structured product environment",
  ],
};

const documentActions = [
  {
    id: "experience-letter",
    label: "Experience Letter",
    href: "/android dev2.jpg",
    downloadName:
      "UptoSkills_Android_Internship_Experience_Letter_Sai_Teja_Gajavelli.jpg",
  },
  {
    id: "certificate",
    label: "Completion Certificate",
    href: "/android dev1.jpg",
    downloadName:
      "UptoSkills_Android_Internship_Certificate_Sai_Teja_Gajavelli.jpg",
  },
] as const;

/* ── Zidio Development internship ─────────────────────────────────────── */
const zidioExperience = {
  role: "Web Development Intern",
  org: "Zidio Development",
  period: "2026",
  duration: "2 months",
  status: "Completed",
  highlights: [
    "Built and deployed responsive web applications using modern front-end technologies",
    "Collaborated with cross-functional teams on real-world client projects",
    "Delivered production-ready features under industry-standard timelines",
  ],
};

const zidioDocuments = [
  {
    id: "zidio-certificate",
    label: "Completion Certificate",
    href: "/zidio-completion-certificate.png",
    downloadName:
      "Zidio_Development_Web_Internship_Completion_Certificate_Sai_Teja_Gajavelli.png",
  },
  {
    id: "zidio-experience",
    label: "Experience Letter",
    href: "/zidio-experience-letter.png",
    downloadName:
      "Zidio_Development_Web_Internship_Experience_Letter_Sai_Teja_Gajavelli.png",
  },
] as const;

/* ── IBM SkillsBuild × Edunet × AICTE internship ──────────────────────── */
const ibmExperience = {
  role: "AI & Full Stack Development Intern",
  org: "IBM SkillsBuild × Edunet Foundation × AICTE",
  period: "June 2026 – Present",
  status: "Ongoing",
  highlights: [
    "AI & Machine Learning — model building and evaluation",
    "Full Stack Development — React, Node.js, FastAPI",
    "Python Programming — scripts, APIs, data processing",
    "Industry Project Experience — real-world deliverables",
    "Cloud & DevOps — Git, GitHub, deployment workflows",
  ],
  description:
    "AICTE University Engagement Internship Program through IBM SkillsBuild and Edunet Foundation — working on production-oriented AI and full stack projects with industry guidance.",
};

export function ExperienceCertificates() {
  return (
    <section id="experience" className="py-2">
      <MacWindowFrame title="Work Experience & Verified Internship Documents">
        <div className="space-y-6">
          {/* Intro notice */}
          <div className="border border-black bg-[#F5F5F5] p-3 font-retro text-[11px] text-black/80">
            Formal engineering internships with verified credentials issued by UptoSkills, Zidio Development, and IBM SkillsBuild × AICTE.
          </div>

          <div className="grid gap-6">
            {/* 1. UptoSkills Card */}
            <article className="border-2 border-black bg-white p-5 shadow-[2px_2px_0_#000]">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-black pb-3">
                <div>
                  <h3 className="font-retro text-base font-bold text-black sm:text-lg">
                    {experience.role}
                  </h3>
                  <p className="mt-1 font-sans text-xs font-semibold text-black/70">
                    {experience.org} · {experience.period} · {experience.duration}
                  </p>
                </div>
                <span className="retro-badge retro-badge-cyan">
                  {experience.status}
                </span>
              </div>

              <ul className="mt-4 space-y-2 font-sans text-xs text-black/80">
                {experience.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-retro font-bold text-black">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-black/20 pt-4">
                {documentActions.map((doc) => (
                  <div key={doc.id} className="flex gap-2">
                    <a
                      href={encodeURI(doc.href)}
                      target="_blank"
                      rel="noreferrer"
                      className="retro-btn"
                    >
                      Preview {doc.label} ↗
                    </a>
                    <a
                      href={encodeURI(doc.href)}
                      download={doc.downloadName}
                      className="retro-btn retro-btn-primary"
                    >
                      Download 💾
                    </a>
                  </div>
                ))}
              </div>
            </article>

            {/* 2. Zidio Card */}
            <article className="border-2 border-black bg-white p-5 shadow-[2px_2px_0_#000]">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-black pb-3">
                <div>
                  <h3 className="font-retro text-base font-bold text-black sm:text-lg">
                    {zidioExperience.role}
                  </h3>
                  <p className="mt-1 font-sans text-xs font-semibold text-black/70">
                    {zidioExperience.org} · {zidioExperience.period} · {zidioExperience.duration}
                  </p>
                </div>
                <span className="retro-badge retro-badge-cyan">
                  {zidioExperience.status}
                </span>
              </div>

              <ul className="mt-4 space-y-2 font-sans text-xs text-black/80">
                {zidioExperience.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-retro font-bold text-black">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-black/20 pt-4">
                {zidioDocuments.map((doc) => (
                  <div key={doc.id} className="flex gap-2">
                    <a
                      href={encodeURI(doc.href)}
                      target="_blank"
                      rel="noreferrer"
                      className="retro-btn"
                    >
                      Preview {doc.label} ↗
                    </a>
                    <a
                      href={encodeURI(doc.href)}
                      download={doc.downloadName}
                      className="retro-btn retro-btn-primary"
                    >
                      Download 💾
                    </a>
                  </div>
                ))}
              </div>
            </article>

            {/* 3. IBM SkillsBuild Card */}
            <article className="border-2 border-black bg-white p-5 shadow-[2px_2px_0_#000]">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-black pb-3">
                <div>
                  <h3 className="font-retro text-base font-bold text-black sm:text-lg">
                    {ibmExperience.role}
                  </h3>
                  <p className="mt-1 font-sans text-xs font-semibold text-black/70">
                    {ibmExperience.org} · {ibmExperience.period}
                  </p>
                </div>
                <span className="retro-badge retro-badge-mint">
                  🟢 {ibmExperience.status}
                </span>
              </div>

              <p className="mt-3 font-sans text-xs text-black/80 leading-relaxed">
                {ibmExperience.description}
              </p>

              <ul className="mt-3 space-y-2 font-sans text-xs text-black/80">
                {ibmExperience.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-retro font-bold text-black">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-black/20 pt-4">
                <a
                  href="/ibm-completion-certificate.jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="retro-btn"
                >
                  Preview Certificate ↗
                </a>
                <a
                  href="/ibm-completion-certificate.jpg"
                  download="IBM_SkillsBuild_Edunet_AICTE_Completion_Certificate_Sai_Teja_Gajavelli.jpg"
                  className="retro-btn retro-btn-primary"
                >
                  Download Certificate 💾
                </a>
                <a
                  href="https://skillsbuild.org"
                  target="_blank"
                  rel="noreferrer"
                  className="retro-btn"
                >
                  IBM Program ↗
                </a>
              </div>
            </article>
          </div>
        </div>
      </MacWindowFrame>
    </section>
  );
}
